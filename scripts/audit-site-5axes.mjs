#!/usr/bin/env node
/**
 * Audit bloquant 5 axes sur 100 % des pages contenu HTML de dist/.
 * Usage: node scripts/audit-site-5axes.mjs [dist-dir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { isSearchPagePath } from '../src/lib/siteSearch.mjs';
import { relPosix, toPosixPath } from './rel-posix.mjs';
import { loadRobotEducatifAmazonTags } from './go-legacy-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const REPORT_JSON = path.join(dist, 'audit-5axes-report.json');
const REPORT_MD = path.join(ROOT, 'reports', 'audit-5axes-summary.md');

const TITLE_MIN = 35;
const TITLE_MAX = 70;

const BODY_RXM_RE = /<body[^>]*\bclass="[^"]*\brxm\b/i;
const RXM_CSS_RE = /\/rxm\/rxm-v1\.css/i;
const META_REFRESH_RE = /<meta\s+http-equiv\s*=\s*["']refresh["']/i;
const NOINDEX_RE = /<meta[^>]+name=["']robots["'][^>]+noindex/i;

const AZ_PREFIX = {
	fr: 'az-fr',
	en: 'az-us',
	uk: 'az-gb',
	ca: 'az-ca',
	'fr-ca': 'az-ca',
	de: 'az-de',
	es: 'az-es',
	it: 'az-it',
	nl: 'az-nl',
};

const LOCALE_TO_PAYS = {
	fr: 'fr',
	en: 'us',
	uk: 'uk',
	ca: 'ca',
	'fr-ca': 'ca',
	de: 'de',
	es: 'es',
	it: 'it',
	nl: 'nl',
};

const SKIP_REL_PREFIXES = ['pagefind/', 'go/'];
const SKIP_REL_CONTAINS = ['/go/'];
const SKIP_REL_EXACT_PREFIX = ['stats-articles-interne', '404.html', '404/index.html'];

const CULTURA_RE =
	/\.cultura-banner\b|class=["'][^"']*cultura-banner|cultura-article-ads|data-cultura-article-ads/i;
const BF_RE = /black-friday-banner|blackfriday-banner|promo-black-friday/i;

/** Ancien bandeau hero Satori (vignette latérale hero-article-media). */
const SATORI_DEPRECATED_RE = /\bhero-article-media\b/i;

const INTERNAL_NOTE_RES = [
	/\bconsolidation\s+interne\b/i,
	/\bnotification\s+push\s+à\s+manu\b/i,
	/\bTBD\s+premium\b/i,
	/reprennent la sélection|reprend la sélection|sélection déjà publiée/i,
	/\bTODO\b|\bFIXME\b/,
	/note interne|internal note|usage interne/i,
	/snapshot-year|snapshot\.m\.|\bTBD\b/i,
];

const FM_LEAK_RES = [
	/layout:\s*\.\.\/\.\.\/layouts\//i,
	/layout:\s*\.\.\/layouts\//i,
	/<h2\s+id=["']layout-/i,
	/\n---\r?\n[a-z_]+:\s/i,
];

const AMAZON_HOST2PAYS = {
	'amazon.fr': 'fr',
	'amazon.de': 'de',
	'amazon.it': 'it',
	'amazon.es': 'es',
	'amazon.nl': 'nl',
	'amazon.co.uk': 'uk',
	'amazon.com': 'us',
	'amazon.ca': 'ca',
	'amazon.com.be': 'be',
};

/** @typedef {{ id: string, total: number, ok: number, violations: number, samplePaths: string[] }} AxisStat */

/** @type {Record<string, AxisStat>} */
const axes = {
	visuel: { id: 'visuel', total: 0, ok: 0, violations: 0, samplePaths: [] },
	seo: { id: 'seo', total: 0, ok: 0, violations: 0, samplePaths: [] },
	contenu: { id: 'contenu', total: 0, ok: 0, violations: 0, samplePaths: [] },
	liens: { id: 'liens', total: 0, ok: 0, violations: 0, samplePaths: [] },
};

function bump(axis, rel, failed) {
	const a = axes[axis];
	a.total++;
	if (failed) {
		a.violations++;
		if (a.samplePaths.length < 10) a.samplePaths.push(rel);
	} else {
		a.ok++;
	}
}

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

function distRel(htmlFile) {
	return relPosix(dist, htmlFile);
}

function normalizeUrlPath(rel) {
	if (rel === 'index.html') return '/';
	let p = rel.replace(/index\.html$/i, '');
	if (!p.endsWith('/')) p += '/';
	if (!p.startsWith('/')) p = `/${p}`;
	return p;
}

function shouldSkip(distRelPath) {
	const rel = distRelPath;
	for (const pref of SKIP_REL_PREFIXES) {
		if (rel === pref.slice(0, -1) || rel.startsWith(pref)) return true;
	}
	for (const frag of SKIP_REL_CONTAINS) {
		if (rel.includes(frag)) return true;
	}
	for (const pref of SKIP_REL_EXACT_PREFIX) {
		if (rel === pref || rel.startsWith(`${pref}/`)) return true;
	}
	if (isSearchPagePath(normalizeUrlPath(rel))) return true;
	if (/\/apercu\//i.test(normalizeUrlPath(rel))) return true;
	if (rel === 'categorie/test/index.html' || rel.startsWith('categorie/test/')) return true;
	return false;
}

function visibleHtml(html) {
	return html
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}

function isBlackFridayDistPage(rel) {
	const dir = rel.replace(/\/index\.html$/i, '');
	return dir === 'black-friday' || dir.endsWith('/black-friday');
}

function pageLocale(rel) {
	const dir = rel.replace(/\/index\.html$/i, '');
	const seg = dir.split('/')[0];
	const known = new Set(['en', 'uk', 'ca', 'fr-ca', 'de', 'es', 'it', 'nl']);
	return known.has(seg) ? seg : 'fr';
}

function parseGoTablePhp(phpPath) {
	const body = fs.readFileSync(phpPath, 'utf8');
	/** @type {Map<string, { url?: string, tag?: string }>} */
	const links = new Map();
	for (const m of body.matchAll(/['"]([a-z0-9][a-z0-9-]*)['"]\s*=>\s*\[([^\]]+)\]/g)) {
		const id = m[1];
		const inner = m[2];
		const url =
			inner.match(/'url'\s*=>\s*'((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'") ||
			inner.match(/"url"\s*=>\s*"((?:\\"|[^"])*)"/)?.[1]?.replace(/\\"/g, '"');
		const tag =
			inner.match(/'tag'\s*=>\s*'([^']*)'/)?.[1] ||
			inner.match(/"tag"\s*=>\s*"([^"]*)"/)?.[1];
		links.set(id, { url, tag });
	}
	return links;
}

function loadGoTable() {
	const table = parseGoTablePhp(path.join(dist, 'go-table.php'));
	const jsonPath = path.join(ROOT, 'scripts', 'go-table.json');
	if (fs.existsSync(jsonPath)) {
		const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
		const links = data.links || data;
		for (const [id, entry] of Object.entries(links)) {
			if (!table.has(id)) {
				table.set(id, { url: entry?.url, tag: entry?.tag });
			}
		}
	}
	return table;
}

function normSitemapPath(loc) {
	let p = loc.split('#')[0].split('?')[0];
	p = p.replace(/^https?:\/\/[^/]+/i, '') || '/';
	if (!p.endsWith('/')) p += '/';
	return p;
}

function loadSitemapUrls() {
	/** @type {Set<string>} */
	const urls = new Set();
	if (!fs.existsSync(dist)) return urls;
	for (const ent of fs.readdirSync(dist, { withFileTypes: true })) {
		if (!ent.isFile() || !/^sitemap-\d+\.xml$/i.test(ent.name)) continue;
		const xml = fs.readFileSync(path.join(dist, ent.name), 'utf8');
		for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
			urls.add(normSitemapPath(m[1]));
		}
		for (const m of xml.matchAll(/hreflang=["'][^"']+["']\s+href=["']([^"']+)["']/gi)) {
			urls.add(normSitemapPath(m[1]));
		}
		for (const m of xml.matchAll(/href=["']([^"']+)["'][^>]*hreflang=/gi)) {
			urls.add(normSitemapPath(m[1]));
		}
	}
	return urls;
}

function resolveLocalImg(ref) {
	const clean = ref.split('#')[0].split('?')[0];
	if (!clean.startsWith('/')) return null;
	return path.join(dist, clean.replace(/^\//, '').split('/').join(path.sep));
}

function isMissingFile(target) {
	if (!target || !fs.existsSync(target)) return true;
	try {
		return fs.statSync(target).isDirectory();
	} catch {
		return true;
	}
}

function cardGoLinks(cardHtml) {
	/** @type {string[]} */
	const hrefs = [];
	const seen = new Set();
	for (const m of cardHtml.matchAll(/\bhref=["'](\/go\/[^"'#?]+)\/?["']/gi)) {
		const href = m[1].endsWith('/') ? m[1] : `${m[1]}/`;
		if (seen.has(href)) continue;
		seen.add(href);
		hrefs.push(href);
	}
	return hrefs;
}

function fingerprintBlock(html) {
	return html.replace(/\s+/g, ' ').trim().slice(0, 4000);
}

function tagAllowedForPays(tag, pays, amazonTags) {
	if (!tag || !pays) return true;
	const want = amazonTags.current[pays];
	const leg = amazonTags.legacy[pays];
	return tag === want || tag === leg;
}

function paysFromAmazonUrl(url) {
	if (!url) return null;
	const host = url.match(/amazon\.([a-z.]+)/i)?.[0]?.toLowerCase();
	if (!host) return null;
	return AMAZON_HOST2PAYS[host] || null;
}

function printDashboard({ dupCount, titleLenCount, seoBlocking }) {
	const lines = [
		'',
		'══════════════════════════════════════════════════════════════',
		'  Audit site 5 axes (dist/)',
		'══════════════════════════════════════════════════════════════',
	];
	const labels = {
		visuel: '1. Visuel (RXM)',
		seo: '2. SEO',
		contenu: '3. Contenu',
		liens: '4. Liens & partenaires',
	};
	for (const key of ['visuel', 'seo', 'contenu', 'liens']) {
		const a = axes[key];
		const pass = key === 'seo' ? seoBlocking === 0 : a.violations === 0;
		let rowDetail =
			pass && (key !== 'seo' || titleLenCount === 0)
				? `${a.ok}/${a.total} OK`
				: `${a.ok}/${a.total} OK, ${key === 'seo' ? seoBlocking : a.violations} violation(s)`;
		if (key === 'seo' && titleLenCount > 0) {
			rowDetail += ` · ${titleLenCount} titre(s) hors ${TITLE_MIN}–${TITLE_MAX} car. (signalés)`;
		}
		if (key === 'seo' && dupCount > 0) {
			rowDetail += ` · ${dupCount} titre(s) dupliqué(s) (signalés)`;
		}
		lines.push(`  ${labels[key].padEnd(28)} ${pass ? 'PASS' : 'FAIL'}  ${rowDetail}`);
		if (!pass && a.samplePaths.length) {
			lines.push(`      ↳ ${a.samplePaths.slice(0, 10).join(', ')}`);
		}
	}
	lines.push('══════════════════════════════════════════════════════════════');
	console.log(lines.join('\n'));
}

if (!fs.existsSync(dist)) {
	console.error('[audit-site-5axes] dist manquant:', dist);
	process.exit(1);
}

const goTablePath = path.join(dist, 'go-table.php');
if (!fs.existsSync(goTablePath)) {
	console.error('[audit-site-5axes] dist/go-table.php manquant — lancer npm run build d’abord');
	process.exit(1);
}

const goTable = loadGoTable();
const amazonTags = loadRobotEducatifAmazonTags();
const sitemapUrls = loadSitemapUrls();

/** @type {Map<string, string[]>} */
const titleToPaths = new Map();
/** @type {string[]} */
const globalGoMissing = [];
const globalGoMissingSeen = new Set();

const detail = {
	dist: toPosixPath(dist),
	contentPages: 0,
	skippedPages: 0,
	titleDuplicates: [],
	titleLengthIssues: [],
	sitemapMissing: [],
};

for (const htmlFile of walkHtml(dist)) {
	const rel = distRel(htmlFile);
	if (shouldSkip(rel)) {
		detail.skippedPages++;
		continue;
	}
	const html = fs.readFileSync(htmlFile, 'utf8');
	if (META_REFRESH_RE.test(html)) {
		detail.skippedPages++;
		continue;
	}

	detail.contentPages++;
	const urlPath = normalizeUrlPath(rel);
	const locale = pageLocale(rel);
	const pays = LOCALE_TO_PAYS[locale];
	const vis = visibleHtml(html);
	const head = html.split(/<\/head>/i)[0] || '';
	const indexable = !NOINDEX_RE.test(head);

	let failVisuel = false;
	let failSeo = false;
	let failContenu = false;
	let failLiens = false;

	// ——— Axe 1 Visuel ———
	if (!BODY_RXM_RE.test(html) || !RXM_CSS_RE.test(html)) failVisuel = true;
	if (SATORI_DEPRECATED_RE.test(vis)) failVisuel = true;

	for (const m of html.matchAll(/<img\b[^>]*\bsrc=["'](\/[^"']+)["']/gi)) {
		const ref = m[1];
		if (/^(?:\/pagefind\/|\/_astro\/)/i.test(ref)) continue;
		if (isMissingFile(resolveLocalImg(ref))) failVisuel = true;
	}

	bump('visuel', rel, failVisuel);

	// ——— Axe 2 SEO ———
	const $ = cheerio.load(html, { decodeEntities: false });
	const headTitles = $('head title')
		.map((_, el) => $(el).text().replace(/\s+/g, ' ').trim())
		.get()
		.filter(Boolean);
	if (!headTitles.length) failSeo = true;
	else if (headTitles.length > 1 && new Set(headTitles).size > 1) failSeo = true;
	else {
		const t = headTitles[0];
		const titleKey = `${locale}\0${t}`;
		const list = titleToPaths.get(titleKey) || [];
		list.push(rel);
		titleToPaths.set(titleKey, list);
		if (t.length < TITLE_MIN || t.length > TITLE_MAX) {
			detail.titleLengthIssues.push({ path: rel, len: t.length, title: t.slice(0, 80) });
		}
	}

	const h1Text = (
		$('main h1').first().text() ||
		$('article h1').first().text() ||
		$('h1').first().text() ||
		''
	)
		.replace(/\s+/g, ' ')
		.trim();
	if (!h1Text) failSeo = true;

	const mainHtml = $('main').html() || $('article').html() || '';
	for (const re of FM_LEAK_RES) {
		if (re.test(mainHtml)) {
			failSeo = true;
			break;
		}
	}

	if (indexable && sitemapUrls.size > 0 && !sitemapUrls.has(urlPath)) {
		detail.sitemapMissing.push(rel);
		failSeo = true;
	}

	bump('seo', rel, failSeo);

	// ——— Axe 3 Contenu ———
	if (CULTURA_RE.test(vis)) failContenu = true;
	if (BF_RE.test(vis)) failContenu = true;
	if (!isBlackFridayDistPage(rel) && vis.includes('/black-friday/')) failContenu = true;

	const plain = vis
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
	for (const re of INTERNAL_NOTE_RES) {
		if (re.test(plain)) {
			failContenu = true;
			break;
		}
	}

	const notreChoix = (vis.match(/>\s*(Notre choix|Mon choix|Our pick|Mi elección)/gi) || []).length;
	if (notreChoix > 4) failContenu = true;

	const blocks = [];
	for (const m of vis.matchAll(/<div class="rx rxm-prods">([\s\S]*?)<\/div>\s*<\/div>/gi)) {
		blocks.push(fingerprintBlock(m[0]));
	}
	const seenBlocks = new Set();
	for (const b of blocks) {
		if (seenBlocks.has(b)) {
			failContenu = true;
			break;
		}
		seenBlocks.add(b);
	}

	bump('contenu', rel, failContenu);

	// ——— Axe 4 Liens ———
	for (const m of html.matchAll(/\/go\/([a-z0-9][a-z0-9-]*)\//gi)) {
		const id = m[1];
		if (!goTable.has(id)) {
			const key = `${rel}\0${id}`;
			if (!globalGoMissingSeen.has(key)) {
				globalGoMissingSeen.add(key);
				globalGoMissing.push({ page: rel, id });
			}
			failLiens = true;
		} else if (id.startsWith('az-')) {
			const entry = goTable.get(id);
			const entryTag = entry?.tag;
			const linkPays = paysFromAmazonUrl(entry?.url);
			const expectPrefix = AZ_PREFIX[locale];
			const localePays = LOCALE_TO_PAYS[locale];
			if (
				expectPrefix &&
				id.startsWith(`${expectPrefix}-`) &&
				entryTag &&
				localePays &&
				!tagAllowedForPays(entryTag, localePays, amazonTags)
			) {
				failLiens = true;
			} else if (linkPays && entryTag && !tagAllowedForPays(entryTag, linkPays, amazonTags)) {
				failLiens = true;
			}
		}
	}

	for (const m of vis.matchAll(/<article\b[^>]*\brxm-prod\b[^>]*>([\s\S]*?)<\/article>/gi)) {
		const card = m[1];
		const links = cardGoLinks(card);
		if (!links.length) continue;
		if (!/^\/go\/(az-|aw-)/.test(links[0])) failLiens = true;
		if (links.length > 3) failLiens = true;
	}

	bump('liens', rel, failLiens);
}

for (const [titleKey, paths] of titleToPaths) {
	if (paths.length <= 1) continue;
	const [locale, title] = titleKey.split('\0');
	detail.titleDuplicates.push({ locale, title, count: paths.length, paths: paths.slice(0, 15) });
}

const dupCount = detail.titleDuplicates.length;
const titleLenCount = detail.titleLengthIssues.length;
// Titres dupliqués (même locale) et longueurs : signalés dans le rapport, pas ajoutés aux violations par page.

if (globalGoMissing.length && axes.liens.samplePaths.length < 10) {
	axes.liens.samplePaths.push(globalGoMissing[0].page);
}

const report = {
	generatedAt: new Date().toISOString(),
	dist: toPosixPath(dist),
	axes: Object.fromEntries(
		Object.entries(axes).map(([k, v]) => [k, { ...v, pass: v.violations === 0 }]),
	),
	summary: {
		contentPages: detail.contentPages,
		skippedPages: detail.skippedPages,
		sitemapUrlCount: sitemapUrls.size,
		goTableIds: goTable.size,
		goLinksMissingInTable: globalGoMissing.length,
		duplicateTitles: dupCount,
		titleLengthOffenders: detail.titleLengthIssues.length,
		sitemapMissingPages: detail.sitemapMissing.length,
	},
	detail: {
		titleDuplicates: detail.titleDuplicates.slice(0, 20),
		titleLengthIssues: detail.titleLengthIssues.slice(0, 20),
		sitemapMissing: detail.sitemapMissing.slice(0, 30),
		goMissingSample: globalGoMissing.slice(0, 30),
	},
};

const seoBlocking = axes.seo.violations;
const allPass =
	axes.visuel.violations === 0 &&
	axes.contenu.violations === 0 &&
	axes.liens.violations === 0 &&
	seoBlocking === 0;

report.pass = allPass;

fs.mkdirSync(path.dirname(REPORT_JSON), { recursive: true });
fs.writeFileSync(REPORT_JSON, `${JSON.stringify(report, null, 2)}\n`);

fs.mkdirSync(path.dirname(REPORT_MD), { recursive: true });
const md = [
	'# Audit site 5 axes',
	'',
	`Généré : ${report.generatedAt}`,
	'',
	`| Axe | Statut | Détail |`,
	`|-----|--------|--------|`,
	`| Visuel (RXM) | ${axes.visuel.violations ? 'FAIL' : 'PASS'} | ${axes.visuel.ok}/${axes.visuel.total} pages OK |`,
	`| SEO | ${axes.seo.violations || dupCount ? 'FAIL' : 'PASS'} | ${axes.seo.ok}/${axes.seo.total} pages OK |`,
	`| Contenu | ${axes.contenu.violations ? 'FAIL' : 'PASS'} | ${axes.contenu.ok}/${axes.contenu.total} pages OK |`,
	`| Liens & partenaires | ${axes.liens.violations ? 'FAIL' : 'PASS'} | ${axes.liens.ok}/${axes.liens.total} pages OK |`,
	'',
	`Pages contenu : ${detail.contentPages} (ignorées : ${detail.skippedPages})`,
	'',
	`Rapport JSON : \`dist/audit-5axes-report.json\``,
	'',
].join('\n');
fs.writeFileSync(REPORT_MD, md);

printDashboard({ dupCount, titleLenCount, seoBlocking });

if (!allPass) {
	console.error('[audit-site-5axes] Échec — voir dist/audit-5axes-report.json');
	if (dupCount) console.error(`  Titres dupliqués (même locale) : ${dupCount}`);
	if (titleLenCount) console.error(`  Titres hors ${TITLE_MIN}–${TITLE_MAX} car. : ${titleLenCount}`);
	if (globalGoMissing.length) console.error(`  Liens /go/ absents de go-table : ${globalGoMissing.length}`);
	process.exit(1);
}

console.log('[audit-site-5axes] Tous les axes OK');
process.exit(0);