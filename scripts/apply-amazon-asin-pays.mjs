#!/usr/bin/env node
// apply-amazon-asin-pays.mjs (04/12/2026)
// Avant go-links : sur les pages traduites, remplace le domaine Amazon d'un lien /dp/
// par la boutique de la langue de la page, seulement si le même ASIN est confirmé
// disponible sur cette boutique (scripts/asin-dispo-par-pays.json).
// Ne touche pas aux pages FR (ni fr-régions), ni aux pages /partenaires/, ni à US/CA
// (disponibilité non vérifiée), ni aux ASIN sans prix relevé.
// Ne change pas l'ASIN. Les tags sont ensuite posés par apply-amazon-tags-site.mjs.
// Usage : node scripts/apply-amazon-asin-pays.mjs <dist> --site <id> [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const site = args[args.indexOf('--site') + 1];
const dist = args.find((a) => !a.startsWith('--') && a !== site) || 'dist';
const here = path.dirname(fileURLToPath(import.meta.url));

if (!site) { console.error('apply-amazon-asin-pays : --site <id> requis'); process.exit(2); }

const allowFile = path.join(here, 'asin-dispo-par-pays.json');
if (!fs.existsSync(allowFile)) { console.error('apply-amazon-asin-pays : asin-dispo-par-pays.json introuvable'); process.exit(2); }
const allow = JSON.parse(fs.readFileSync(allowFile, 'utf8')).sites[site] || {};

const LANG_MARKET = {
  en: 'us', uk: 'uk', ca: 'ca', de: 'de', it: 'it', es: 'es', nl: 'nl',
  belgique: 'fr', suisse: 'fr', luxembourg: 'fr', monaco: 'fr',
};
const HOST = {
  fr: 'www.amazon.fr', de: 'www.amazon.de', it: 'www.amazon.it', es: 'www.amazon.es',
  nl: 'www.amazon.nl', uk: 'www.amazon.co.uk', us: 'www.amazon.com', ca: 'www.amazon.ca',
};
const HOST_MARKET = {
  'amazon.fr': 'fr', 'amazon.de': 'de', 'amazon.it': 'it', 'amazon.es': 'es',
  'amazon.nl': 'nl', 'amazon.co.uk': 'uk', 'amazon.com': 'us', 'amazon.ca': 'ca',
};
// pays sans compte : on ne crée pas de lien vers ces boutiques
const NO_ACCOUNT = /amazon\.(com\.be|com\.au|co\.jp|se|pl|com\.br|com\.mx|sg|in|ae|sa|com\.tr)\b/i;

const DP_RE = /((?:https?:)?(?:\\?\/){2}(?:www\.)?(amazon\.(?:fr|de|it|es|nl|co\.uk|com|ca|com\.be))(?![.\w-])[^"'\s<>]*?\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(\b[^"'\s<>]*)?)/gi;

const GO_HREF_RE = /((?:href\s*=\s*)(["']))(\/(?:[^"']+\/)?go\/(az-[a-z]+-[a-z0-9]+))\/?(\2)/gi;

function loadGoTable() {
  const candidates = [
    path.join(here, 'go-table.json'),
    path.join(root, 'go-table.php'),
  ];
  const map = {};
  const jsonFile = path.join(here, 'go-table.json');
  if (fs.existsSync(jsonFile)) {
    const raw = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
    const links = raw.links || raw;
    for (const [id, e] of Object.entries(links)) {
      if (e && e.url) map[id] = e.url;
    }
  }
  return map;
}

const stats = { files: 0, changed: 0, replaced: 0, goExpanded: 0, skipped_us_ca: 0, skipped_nondispo: 0, skipped_fr: 0, skipped_be: 0 };

function marketOfPage(rel) {
  const segs = rel.replaceAll('\\', '/').split('/').filter(Boolean);
  if (segs[0] === 'partenaires' || segs.includes('partenaires')) return null;
  const a = segs[0] || '';
  if (LANG_MARKET[a]) return LANG_MARKET[a];
  return 'fr';
}

function marketOfHost(host) {
  const h = host.toLowerCase();
  if (h === 'amazon.com.be') return 'be';
  return HOST_MARKET[h] || '';
}

function shouldRetarget(asin, fromMarket, toMarket) {
  if (!toMarket || toMarket === 'fr') { stats.skipped_fr++; return false; }
  if (toMarket === 'us' || toMarket === 'ca') { stats.skipped_us_ca++; return false; }
  if (fromMarket === toMarket) return false;
  const ok = allow[asin] || [];
  if (!ok.includes(toMarket)) { stats.skipped_nondispo++; return false; }
  return true;
}

function rewriteUrl(full, host, asin, toMarket) {
  const from = marketOfHost(host);
  if (!shouldRetarget(asin, from, toMarket)) return full;
  const wantHost = HOST[toMarket];
  if (!wantHost) return full;
  stats.replaced++;
  return full.replace(/^(https?:)?((?:\\?\/){2})(?:www\.)?amazon\.[a-z.]+/i, (_, proto, slashes) => {
    const p = proto || 'https:';
    return p + slashes.replace(/\\\//g, '/') + wantHost;
  }).replace(/^(https?:\/\/)(?:www\.)?amazon\.[a-z.]+/i, 'https://' + wantHost);
}

let goTable = {};

function expandGoIfNeeded(text, toMarket) {
  if (!toMarket || !Object.keys(goTable).length) return text;
  return text.replace(/((?:href\s*=\s*)(["']))(\/(?:[^"']*?\/)?go\/(az-[a-z]+-[a-z0-9]+))\/?(\2)/gi, (full, pre, q, _path, id, q2) => {
    const url = goTable[id];
    if (!url || !/amazon\./i.test(url)) return full;
    const m = url.match(/amazon\.(fr|de|it|es|nl|co\.uk|com|ca)\b[^\s"']*\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})/i);
    if (!m) return full;
    const host = 'amazon.' + m[1].toLowerCase();
    const asin = m[2];
    const from = marketOfHost(host);
    if (!shouldRetarget(asin, from, toMarket)) return full;
    const next = rewriteUrl(url, host, asin, toMarket);
    if (next === url) return full;
    stats.goExpanded++;
    return pre + next + q;
  });
}

function fixHtml(text, toMarket) {
  if (!toMarket) return text;
  let o = expandGoIfNeeded(text, toMarket);
  o = o.replace(DP_RE, (full, _u, host, asin) => rewriteUrl(full, host, asin, toMarket));
  return o;
}

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['_astro', 'pagefind', 'images', 'go'].includes(e.name)) continue;
      walk(p, out);
    } else if (/\.(html|php|xml|txt)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const root = path.resolve(dist);
if (!fs.existsSync(root)) { console.error('apply-amazon-asin-pays : dist introuvable ' + root); process.exit(2); }
goTable = loadGoTable();

for (const f of walk(root, [])) {
  const rel = path.relative(root, f);
  const toMarket = marketOfPage(rel);
  const t = fs.readFileSync(f, 'utf8');
  if (!/amazon\./i.test(t)) continue;
  stats.files++;
  const o = fixHtml(t, toMarket);
  if (o !== t) {
    stats.changed++;
    if (!CHECK) fs.writeFileSync(f, o);
  }
}

console.log(`apply-amazon-asin-pays ${site}${CHECK ? ' (check)' : ''} :`, JSON.stringify(stats));
