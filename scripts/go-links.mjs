#!/usr/bin/env node
/**
 * go-links v1 : réécrit en postbuild tous les liens affiliés Amazon et Awin du HTML final
 * en /go/<id>/ et génère la table id -> URL d'origine (liste blanche lue par go.php).
 *
 * Usage (dernière étape de "npm run build") :
 *   node scripts/go-links.mjs dist --site robot-educatif.info [--base /] [--check]
 *
 * Fichier partagé : /workspace/shared/go-links/go-links.mjs — à copier tel quel sur chaque site.
 * Aucune dépendance (Node >= 18).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { applyLegacyToTable, loadLegacyAliases } from './go-legacy-lib.mjs';
import {
	buildSearchAsinIndex,
	isGenericPythonBookQuery,
	resolveSearchQuery,
} from './lib/amazon-search-resolve.mjs';

const SEARCH_ASIN_INDEX = buildSearchAsinIndex();

const args = process.argv.slice(2);
const dist = path.resolve(args.find((a) => !a.startsWith('--')) || 'dist');
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const SITE = opt('site', '');
let BASE = opt('base', process.env.ASTRO_BASE || '/');
if (!BASE.startsWith('/')) BASE = '/' + BASE;
if (!BASE.endsWith('/')) BASE += '/';
const CHECK_ONLY = args.includes('--check');
if (!SITE) { console.error('[go-links] --site obligatoire'); process.exit(1); }
if (!fs.existsSync(dist)) { console.error('[go-links] dossier introuvable : ' + dist); process.exit(1); }

const AMAZON_HOST = /(^|\.)amazon\.(fr|de|it|es|nl|se|pl|com\.be|com\.tr|co\.uk|com|ca|com\.mx|com\.br|com\.au|co\.jp|in|ae|sa|sg|eg)$/i;
const AMZN_SHORT = /^(amzn\.to|amzn\.eu|amzn\.asia|a\.co)$/i;
const AWIN_HOST = /(^|\.)awin1\.com$/i;
const TLD_COUNTRY = { fr: 'FR', de: 'DE', it: 'IT', es: 'ES', nl: 'NL', se: 'SE', pl: 'PL', 'com.be': 'BE', 'com.tr': 'TR', 'co.uk': 'GB', com: 'US', ca: 'CA', 'com.mx': 'MX', 'com.br': 'BR', 'com.au': 'AU', 'co.jp': 'JP', in: 'IN', ae: 'AE', sa: 'SA', sg: 'SG', eg: 'EG' };

/** Décode les entités HTML d'une valeur d'attribut ; répète si l'URL est doublement encodée (&#38;amp; / &amp;amp;). */
function decodeEntities(s) {
  const once = (x) => x
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
  let out = once(s), repaired = false;
  for (let i = 0; i < 4 && /&(amp|#38|#x26);/i.test(out); i++) { out = once(out); repaired = true; }
  // caractères non ASCII / espaces : encodés en %XX (même URL pour Amazon, en-tête Location valide)
  return { url: out.trim().replace(/[^\x21-\x7E]/gu, (c) => encodeURIComponent(c)), repaired };
}
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Amazon (12/11/2026) : tag partenaire obligatoire et tag propre à la boutique.
// amazon.ca utilise roboteducat03-20 (et non le tag US) ; un lien sans tag reçoit celui de sa boutique.
const AMAZON_TAGS = { fr: 'manuso06-21', 'co.uk': 'roboteducatif-21', com: 'roboteducatif-20', ca: 'roboteducat03-20', de: 'roboteducat00-21', it: 'roboteducat0f-21', es: 'roboteducat07-21', nl: 'manuso0607-21' };
function normalizeAmazon(url) {
  let u;
  try { u = new URL(url); } catch { return url; }
  const m = u.hostname.toLowerCase().match(/(^|\.)amazon\.(fr|co\.uk|com|ca|de|it|es|nl)$/);
  if (!m) return url;
  const want = AMAZON_TAGS[m[2]];
  const cur = u.searchParams.get('tag');
  if (cur === want) return url;
  if (cur) return url.replace(/([?&]tag=)[^&#]*/, '$1' + want);
  return url.replace(/^([^#]*?)(#.*)?$/, (_, a, h) => a + (a.includes('?') ? '&' : '?') + 'tag=' + want + (h || ''));
}

function classify(url) {
  let u;
  try { u = new URL(url); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const h = u.hostname.toLowerCase();
  const m = h.match(AMAZON_HOST);
  if (m) return { merchant: 'amazon', country: TLD_COUNTRY[m[2].toLowerCase()] || '', tag: u.searchParams.get('tag') || '', prefix: 'az-' + (TLD_COUNTRY[m[2].toLowerCase()] || 'xx').toLowerCase() };
  if (AMZN_SHORT.test(h)) return { merchant: 'amazon', country: '', tag: '', prefix: 'az-short' };
  if (AWIN_HOST.test(h)) {
    const mid = (u.searchParams.get('awinmid') || u.searchParams.get('mid') || '').replace(/\D/g, '');
    let country = '', dest = '';
    const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
    try { if (ued) { const d = new URL(ued); dest = d.hostname; const t = d.hostname.split('.').pop().toUpperCase(); country = t.length === 2 ? (t === 'UK' ? 'GB' : t) : ''; } } catch {}
    return { merchant: 'awin', mid, dest, country, affid: u.searchParams.get('awinaffid') || '', prefix: 'aw-' + (mid || 'x') };
  }
  return null;
}
const idFor = (prefix, url) => prefix + '-' + crypto.createHash('sha1').update(url).digest('hex').slice(0, 10);

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc); else if (e.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const table = new Map(); // id -> {url, merchant, country, ...}
// Table CUMULATIVE (31/10/2026) : on recharge la table versionnée, on garde tous les ids existants,
// on ajoute les nouveaux et on ne supprime jamais rien. Une même URL garde toujours le même id.
const TABLE_FILE = path.resolve(opt('table', path.join(path.dirname(fileURLToPath(import.meta.url)), 'go-table.json')));
const urlToId = new Map();
let prevCount = 0;
if (fs.existsSync(TABLE_FILE)) {
  const old = JSON.parse(fs.readFileSync(TABLE_FILE, 'utf8'));
  const links = old.links || old;
  for (const [id, e] of Object.entries(links)) { table.set(id, e); if (e && e.url && !urlToId.has(e.url)) urlToId.set(e.url, id); }
  prevCount = table.size;
} else console.warn('[go-links] ATTENTION : table précédente absente (' + TABLE_FILE + '), elle sera créée');
const legacyCount = applyLegacyToTable(table, urlToId);
if (legacyCount) console.log(`[go-links] ${legacyCount} alias legacy chargés`);
const usedIds = new Set();
const stats = { files: 0, filesChanged: 0, amazon: 0, awin: 0, repaired: 0, relFixed: 0, collisions: 0, invalid: 0 };
const A_TAG = /<a\b[^>]*>/gi;
const HREF = /(\shref\s*=\s*)(["'])(.*?)\2/i;
// Toute URL Amazon/Awin encore présente hors <a href> (JSON-LD, script, autre attribut).
const LOOSE = /https?:(?:\\\/|\/){2}(?:(?!&quot;|&#34;|&#x22;)[^"'\\\s<>},]|\\\/)+/g;

/** Coupe JSON / parenthèses Markdown collés après une URL (ex. tag=manuso06-21"},"code-and-go"). */
function trimLooseUrl(raw) {
  let s = raw.replace(/\\\//g, '/');
  const m = s.match(/^(https?:\/\/[^"'}\s]+)/);
  if (m) return m[1];
  for (const sep of ['"}', '",', '})', '))']) {
    const i = s.indexOf(sep);
    if (i > 12) return s.slice(0, i);
  }
  return s.replace(/"\}.*$/, '').replace(/\)+$/, '');
}

function searchToDpIfPossible(url) {
	if (!/\/s\?k=/i.test(url)) return url;
	try {
		const u = new URL(url);
		const k = decodeURIComponent(u.searchParams.get('k') || '');
		if (!k || isGenericPythonBookQuery(k)) return url;
		const asin = resolveSearchQuery(k, SEARCH_ASIN_INDEX);
		if (!asin) return url;
		u.pathname = `/dp/${asin}`;
		u.searchParams.delete('k');
		return u.toString();
	} catch {
		return url;
	}
}

/** Clé stable hors paramètre tag (tag affilié migré ou HTML legacy). */
function amazonLogicalKey(url) {
	try {
		const u = new URL(url);
		const host = u.hostname.toLowerCase();
		if (!AMAZON_HOST.test(host)) return null;
		const asin = u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i)?.[1];
		if (asin) return `${host}/dp/${asin.toUpperCase()}`;
		if (/\/gp\/browse\.html/i.test(u.pathname)) {
			const node = u.searchParams.get('node');
			if (node) return `${host}/browse/${node}`;
		}
		const k = u.searchParams.get('k');
		if (k && /\/s\b/i.test(u.pathname)) {
			return `${host}/search/${decodeURIComponent(k).trim().toLowerCase()}`;
		}
	} catch {
		/* ignore */
	}
	return null;
}

/** Index host+ASIN (ou recherche) → id pour éviter les collisions tag legacy vs tag canonique. */
const amazonKeyToId = new Map();
for (const [id, e] of table) {
	if (!e?.url) continue;
	const key = amazonLogicalKey(e.url);
	if (key && !amazonKeyToId.has(key)) amazonKeyToId.set(key, id);
}

function take(url, repaired) {
	url = searchToDpIfPossible(normalizeAmazon(trimLooseUrl(url)));
	const c = classify(url);
  if (!c) return null;
  let id = urlToId.get(url);
  if (!id) {
    const logKey = amazonLogicalKey(url);
    if (logKey) id = amazonKeyToId.get(logKey);
  }
  if (!id) {
    id = idFor(c.prefix, url);
    const leg = table.get(id);
    if (leg?.legacyAlias && leg.url !== url) {
      let salt = 0;
      while (salt < 32) {
        const alt = c.prefix + '-' + crypto.createHash('sha1').update(`${url}\0${salt}`).digest('hex').slice(0, 10);
        const prevAlt = table.get(alt);
        if (!prevAlt?.legacyAlias) {
          id = alt;
          break;
        }
        salt++;
      }
    }
  }
  const prev = table.get(id);
  if (prev?.legacyAlias) {
    if (prev.url === url) {
      usedIds.add(id);
      if (repaired) stats.repaired++;
      stats[c.merchant]++;
      return id;
    }
    return null;
  }
  if (prev && prev.url !== url) {
    // B14 : conserver une fiche /dp/ déjà enregistrée si le HTML pointe encore vers /s?k=
    if (prev.url && /\/dp\/|\/gp\/product\//i.test(prev.url) && /\/s\?k=/i.test(url)) {
      usedIds.add(id);
      stats[c.merchant]++;
      return id;
    }
    const sameAmazon =
      amazonLogicalKey(prev.url) && amazonLogicalKey(prev.url) === amazonLogicalKey(url);
    if (sameAmazon) {
      usedIds.add(id);
      urlToId.set(url, id);
      const logKey = amazonLogicalKey(url);
      if (logKey) amazonKeyToId.set(logKey, id);
      const row = { ...prev, url, merchant: c.merchant, country: c.country };
      if (c.tag) row.tag = c.tag;
      table.set(id, row);
      if (repaired) stats.repaired++;
      stats[c.merchant]++;
      return id;
    }
    stats.collisions++;
    console.error('[go-links] COLLISION ' + id);
    return null;
  }
  usedIds.add(id);
  if (!prev) urlToId.set(url, id);
  const logKeyNew = amazonLogicalKey(url);
  if (logKeyNew) amazonKeyToId.set(logKeyNew, id);
  if (!prev) table.set(id, { url, merchant: c.merchant, country: c.country, ...(c.tag ? { tag: c.tag } : {}), ...(c.mid ? { mid: c.mid, dest: c.dest, affid: c.affid } : {}) });
  else if (prev.url !== url) {
    const row = { ...prev, url };
    if (c.tag) row.tag = c.tag;
    table.set(id, row);
  }
  if (repaired) stats.repaired++;
  stats[c.merchant]++;
  return id;
}

for (const file of walk(dist)) {
  stats.files++;
  const html = fs.readFileSync(file, 'utf8');
  let changed = false;
  A_TAG.lastIndex = 0;
  LOOSE.lastIndex = 0;
  let out = html.replace(A_TAG, (tag) => {
    const hm = tag.match(HREF);
    if (!hm) return tag;
    const { url, repaired } = decodeEntities(hm[3]);
    const id = take(url, repaired);
    if (!id) return tag;
    let t = tag.replace(HREF, `$1"${BASE}go/${id}/"`);
    // rel : garantit sponsored nofollow noopener (sans toucher aux autres tokens)
    const rm = t.match(/\srel\s*=\s*(["'])(.*?)\1/i);
    const need = ['sponsored', 'nofollow', 'noopener'];
    if (rm) {
      const toks = rm[2].split(/\s+/).filter(Boolean);
      const add = need.filter((n) => !toks.includes(n));
      if (add.length) { stats.relFixed++; t = t.replace(rm[0], ` rel="${[...toks, ...add].join(' ')}"`); }
    } else { stats.relFixed++; t = t.replace(/^<a\b/i, '<a rel="sponsored nofollow noopener"'); }
    // garde l'info marchand pour le tracker JS (lecture seule, n'influe pas sur la redirection)
    if (!/\sdata-go=/.test(t)) t = t.replace(/^<a\b/i, `<a data-go="${table.get(id).merchant}"`);
    changed = true;
    return t;
  });
  out = out.replace(LOOSE, (raw) => {
    let core = trimLooseUrl(raw), trail = '';
    const tm = core.match(/^(.*?)([)\].,;:]+)$/);
    if (tm) { core = tm[1]; trail = tm[2]; }
    const { url, repaired } = decodeEntities(core);
    const id = take(url, repaired);
    if (!id) return raw;
    changed = true;
    return `${BASE}go/${id}/${trail}`;
  });
  if (changed) { stats.filesChanged++; if (!CHECK_ONLY) fs.writeFileSync(file, out); }
}

function phpStr(s) { return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function phpArr(o) {
  const row = { ...o };
  delete row.legacyAlias;
  return '[' + Object.entries(row).map(([k, v]) => phpStr(k) + ' => ' + phpStr(v)).join(', ') + ']';
}

if (!CHECK_ONLY) {
  applyLegacyToTable(table, urlToId);
  const allIds = [...table.keys()].sort();
  const php = '<?php\n// Généré par go-links.mjs le ' + new Date().toISOString() + ' pour ' + SITE + ' — NE PAS MODIFIER À LA MAIN\nif (!defined(\'GO_LINKS\')) { http_response_code(404); exit; }\nreturn ' +
    '[\n' + allIds.map((id) => '  ' + JSON.stringify(id).replace(/\$/g, '\\$') + ' => ' + phpArr(table.get(id))).join(',\n') + '\n];\n';
  const linksOut = Object.fromEntries(
    allIds.map((i) => {
      const e = { ...table.get(i) };
      delete e.legacyAlias;
      return [i, e];
    }),
  );
  fs.writeFileSync(path.join(dist, 'go-table.php'), php);
  fs.writeFileSync(TABLE_FILE, JSON.stringify({ site: SITE, updated: new Date().toISOString(), count: allIds.length, links: linksOut }, null, 1));
  fs.writeFileSync(path.join(path.dirname(dist), 'go-links-report.json'), JSON.stringify({ site: SITE, generated: new Date().toISOString(), stats, links: linksOut }, null, 1));
}

// Contrôle : plus aucune URL Amazon/Awin dans le HTML (lien, JSON-LD, script).
let left = 0;
if (!CHECK_ONLY) for (const file of walk(dist)) {
  const h = fs.readFileSync(file, 'utf8');
  const seen = new Set();
  LOOSE.lastIndex = 0;
  for (const raw of h.match(LOOSE) || []) {
    let core = trimLooseUrl(raw);
    const tm = core.match(/^(.*?)([)\].,;:]+)$/);
    if (tm) core = tm[1];
    const url = decodeEntities(core).url;
    if (!classify(url) || seen.has(url)) continue;
    seen.add(url);
    left++;
    if (left < 10) console.error('[go-links] lien direct restant : ' + path.relative(dist, file) + ' ' + url.slice(0, 140));
  }
}
console.log(`[go-links] ${SITE} : ${stats.files} pages, ${stats.filesChanged} modifiées, ${stats.amazon} liens Amazon + ${stats.awin} liens Awin réécrits, ${table.size} ids uniques, ${stats.repaired} URL réparées (double encodage), ${stats.relFixed} rel complétés, collisions=${stats.collisions}, restants=${left}, table=${table.size} (avant ${prevCount}, nouveaux ${table.size - prevCount}, utilisés ${usedIds.size})`);
if (table.size < prevCount) { console.error('[go-links] ERREUR : la table a perdu des ids'); process.exit(3); }
if ((stats.collisions || left) && process.env.GO_LINKS_STRICT === '1') process.exit(2);
if (stats.collisions || left) console.warn('[go-links] collisions ou liens restants (non bloquant ; GO_LINKS_STRICT=1 pour échouer)');
