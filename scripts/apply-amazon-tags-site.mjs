#!/usr/bin/env node
// apply-amazon-tags-site.mjs (04/12/2026) — dernière étape du build.
// Pose sur chaque lien Amazon du dist (HTML, go-table.php, go-table.json) le tag du site
// pour le pays de la boutique du lien, lu dans scripts/amazon-tags-par-site.json
// (copie de prix-central/amazon-tags-par-site.json). Ne change ni la boutique ni l'ASIN.
// Les anciens tags des comptes restent valides ; ils sont seulement remplacés dans les liens.
// Usage : node scripts/apply-amazon-tags-site.mjs <dist> --site <id_site> [--check]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const dist = args.find((a) => !a.startsWith('--') && a !== args[args.indexOf('--site') + 1]) || 'dist';
const site = args[args.indexOf('--site') + 1];
const here = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'amazon-tags-par-site.json'), 'utf8'));
if (!site || !cfg.sites[site]) { console.error('apply-amazon-tags-site : --site <id> requis (' + Object.keys(cfg.sites).join(', ') + ')'); process.exit(2); }
const NEW = cfg.sites[site].tags; // pays -> tag
const OLD = cfg.anciens_tags;
const HOST2PAYS = { 'amazon.fr': 'fr', 'amazon.de': 'de', 'amazon.it': 'it', 'amazon.es': 'es', 'amazon.nl': 'nl', 'amazon.co.uk': 'uk', 'amazon.com': 'us', 'amazon.ca': 'ca' };
// tous les tags connus (anciens + nouveaux de tous les sites) : un tag inconnu est laissé tel quel
const KNOWN = new Set(Object.values(OLD));
for (const s of Object.values(cfg.sites)) for (const t of Object.values(s.tags)) KNOWN.add(t);

const URL_RE = /((?:https?:)?(?:\\?\/){2}(?:www\.)?(amazon\.(?:fr|de|it|es|nl|co\.uk|com|ca))(?![.\w-])[^"'\s<>]*?)([?&](?:amp;)?tag=)([A-Za-z0-9_.-]+)/gi;
const stats = { files: 0, changed: 0, replaced: 0, already: 0, unknown: 0 };
const unknownTags = {};
const LEGACY_FR_TAG = OLD.fr; // manuso06-21 — citations en clair + partnerTag dans bundles _astro

function stripLegacyFrTagId(text) {
  const want = NEW.fr;
  if (!want || !LEGACY_FR_TAG || LEGACY_FR_TAG === want) return text;
  return text.includes(LEGACY_FR_TAG) ? text.replaceAll(LEGACY_FR_TAG, want) : text;
}

function fix(text) {
  return text.replace(URL_RE, (m, pre, host, sep, tag) => {
    const pays = HOST2PAYS[host.toLowerCase()];
    const want = NEW[pays];
    if (!want) return m;
    if (tag === want) { stats.already++; return m; }
    if (!KNOWN.has(tag)) { stats.unknown++; unknownTags[tag] = (unknownTags[tag] || 0) + 1; return m; }
    stats.replaced++;
    return pre + sep + want;
  });
}
function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (['pagefind', 'images'].includes(e.name)) continue; walk(p, out); }
    else if (/\.(html|php|json|xml|txt|js|mjs|css)$/i.test(e.name)) out.push(p);
  }
  return out;
}
// Mentions en clair d'un ancien tag dans le TEXTE d'une page (« liens Amazon.es avec le tag roboteducat07-21 ») :
// remplacées par le tag du site pour le marché de la page (/de/ -> de, /uk/ -> uk, /en/ -> us…). Seuls les nœuds texte
// sont touchés (jamais un attribut ni une URL, déjà traités par fix()).
const OLD_TAGS = Object.values(OLD).filter(Boolean);
const OLD_TEXT_RE = new RegExp('\\b(' + OLD_TAGS.map((t) => t.replace(/[.-]/g, '\\$&')).join('|') + ')\\b', 'g');
const SEG2PAYS = { de: 'de', it: 'it', es: 'es', nl: 'nl', uk: 'uk', ca: 'ca', en: 'us' };
stats.texte = 0;
function fixTextTags(text, file) {
  const rel = path.relative(path.resolve(dist), file).split(path.sep);
  const want = NEW[SEG2PAYS[rel[0]] || 'fr'];
  if (!want) return text;
  const swap = (h) => h.replace(/(^|>)([^<]+)/g, (m, a, body) => a + body.replace(OLD_TEXT_RE, () => { stats.texte++; return want; }));
  // les <script>/<style> sont laissés tels quels, sauf les données structurées (application/ld+json, texte affiché par Google)
  return text.split(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>)/i).map((part, i) =>
    i % 2 === 0 ? swap(part) : (/^<script[^>]*application\/ld\+json/i.test(part) ? part.replace(OLD_TEXT_RE, () => { stats.texte++; return want; }) : part)).join('');
}
for (const f of walk(path.resolve(dist), [])) {
  const t = fs.readFileSync(f, 'utf8');
  if (!/amazon\./i.test(t)) continue;
  stats.files++;
  let o = fix(t);
  if (/\.html$/i.test(f)) o = fixTextTags(o, f);
  o = stripLegacyFrTagId(o);
  if (o !== t) { stats.changed++; if (!CHECK) fs.writeFileSync(f, o); }
}
// champ 'tag' => '...' des go-table.php / "tag": "..." des go-table.json : aligné sur l'URL de la même entrée
for (const f of [path.join(dist, 'go-table.php')]) {
  if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  const o = t.replace(/'url'\s*=>\s*'([^']*)'([^\]]*?)'tag'\s*=>\s*'([^']*)'/g, (m, url, mid, tag) => {
    const h = (url.match(/amazon\.(?:fr|de|it|es|nl|co\.uk|com|ca)(?![.\w-])/i) || [])[0];
    const want = h && NEW[HOST2PAYS[h.toLowerCase()]];
    if (!want || tag === want || !KNOWN.has(tag)) return m;
    return `'url' => '${url}'${mid}'tag' => '${want}'`;
  });
  if (o !== t && !CHECK) fs.writeFileSync(f, o);
}
console.log(`apply-amazon-tags-site ${site}${CHECK ? ' (check)' : ''} :`, JSON.stringify(stats), Object.keys(unknownTags).length ? 'tags inconnus laisses : ' + JSON.stringify(unknownTags) : '');
