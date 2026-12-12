#!/usr/bin/env node
/**
 * Paquet TRUITE : HTML d’un lot + chrome live (header/footer) + assets + go-additions.json
 *
 * Usage :
 *   node scripts/pack-deploy-lot.mjs --lot L05-tutoriel-reprise-CD \\
 *     --csv /cursor/stores/bot/re-modele-5ans/lots.csv \\
 *     --list scripts/data/lot-l05-paths.txt \\
 *     --out-dir /cursor/stores/self/modele-5ans-L05/deploy-staging \\
 *     --archive /cursor/stores/self/modele-5ans-L05/deploy-L05.tar.gz \\
 *     --manifest /cursor/stores/self/modele-5ans-L05/MANIFEST.txt
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import * as cheerio from 'cheerio';

const SITE = 'https://robot-educatif.info';
const DIST = path.resolve('dist');

const a = process.argv.slice(2);
const opt = (k, d) => {
	const i = a.indexOf(`--${k}`);
	return i >= 0 ? a[i + 1] : d;
};

const LOT = opt('lot');
const CSV = opt('csv', '/cursor/stores/bot/re-modele-5ans/lots.csv');
const LIST = opt('list');
const OUT_DIR = path.resolve(opt('out-dir', 'deploy-staging'));
const ARCHIVE = path.resolve(opt('archive', 'deploy-lot.tar.gz'));
const MANIFEST = path.resolve(opt('manifest', path.join(path.dirname(ARCHIVE), 'MANIFEST.txt')));

if (!LOT) {
	console.error('--lot obligatoire');
	process.exit(2);
}

const MARKET_TAG = {
	'amazon.fr': 'robotedu-21',
	'amazon.com': 'roboteduus-20',
	'amazon.co.uk': 'roboteduuk-21',
	'amazon.ca': 'roboteduca-20',
	'amazon.de': 'robotedude-21',
	'amazon.es': 'robotedues-21',
	'amazon.it': 'roboteduit-21',
	'amazon.nl': 'robotedunl-21',
};

const FORBIDDEN_TAG = /(?:roboteducat\d+-21|manuso06-21|roboteducatif-20)/i;

function parseCsvUrls() {
	const lines = fs.readFileSync(CSV, 'utf8').trim().split('\n');
	const groups = new Map();
	const lotPaths = new Set();
	for (let i = 1; i < lines.length; i++) {
		const cols = lines[i].split(',');
		const [lot, , url, , , , , groupe] = cols;
		if (!url?.startsWith('http')) continue;
		const p = new URL(url).pathname;
		const norm = p.endsWith('/') ? p : `${p}/`;
		if (lot === LOT) lotPaths.add(norm);
		const g = (groupe || url).trim();
		if (!groups.has(g)) groups.set(g, []);
		groups.get(g).push(norm);
	}
	const mirrorPaths = new Set(lotPaths);
	for (const p of lotPaths) {
		let groupKey = null;
		for (const [g, paths] of groups) {
			if (paths.includes(p)) {
				groupKey = g;
				break;
			}
		}
		if (!groupKey) continue;
		for (const other of groups.get(groupKey) || []) {
			if (other.startsWith('/uk/') || other.startsWith('/ca/')) mirrorPaths.add(other);
		}
	}
	return [...mirrorPaths].sort();
}

function parseListUrls() {
	if (!LIST || !fs.existsSync(LIST)) return [];
	return fs
		.readFileSync(LIST, 'utf8')
		.split(/\r?\n/)
		.map((l) => l.trim().replace(/\\/g, '/'))
		.filter(Boolean)
		.map((l) => l.replace(/^dist\//, '').replace(/index\.html$/, '').replace(/^\/?/, '/'))
		.map((p) => (p.endsWith('/') ? p : `${p}/`));
}

function mergeUrlPaths() {
	const fromCsv = parseCsvUrls();
	const fromList = parseListUrls();
	const all = new Set([...fromCsv, ...fromList]);
	return [...all].filter((p) => fs.existsSync(htmlPath(p))).sort();
}

function langFromPath(urlPath) {
	if (urlPath.startsWith('/de/')) return 'de';
	if (urlPath.startsWith('/es/')) return 'es';
	if (urlPath.startsWith('/it/')) return 'it';
	if (urlPath.startsWith('/nl/')) return 'nl';
	if (urlPath.startsWith('/uk/') || urlPath.startsWith('/ca/') || urlPath.startsWith('/en/')) return 'en';
	return 'fr';
}

const FALLBACK_BY_LANG = {
	fr: '/mbot2-vs-cyberpi-comparatif/',
	en: '/en/mbot2-vs-cyberpi/',
	de: '/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
	es: '/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa/',
	it: '/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa/',
	nl: '/nl/mbot-vs-lego-robot/',
};

const liveCache = new Map();

async function fetchLive(urlPath) {
	if (liveCache.has(urlPath)) return liveCache.get(urlPath);
	const res = await fetch(`${SITE}${urlPath}`, {
		headers: { 'user-agent': 'pack-deploy-lot/1.0' },
		redirect: 'follow',
	});
	if (!res.ok) throw new Error(`${res.status} ${urlPath}`);
	const html = await res.text();
	liveCache.set(urlPath, html);
	return html;
}

function extractBlock(html, tag) {
	const re = new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, 'i');
	const m = html.match(re);
	return m ? m[0] : '';
}

function toAbsoluteUrl(href) {
	if (!href || href.startsWith('http') || href.startsWith('data:')) return href;
	if (href.startsWith('//')) return `https:${href}`;
	if (href.startsWith('/')) return `${SITE}${href}`;
	return href;
}

function chromeHeadTags(liveHtml) {
	const $ = cheerio.load(liveHtml);
	const tags = [];
	$('head link[rel="stylesheet"][href]').each((_, el) => {
		const href = $(el).attr('href');
		if (!href) return;
		tags.push(
			`<link rel="stylesheet" href="${toAbsoluteUrl(href.split('?')[0])}${href.includes('?') ? '?' + href.split('?').slice(1).join('?') : ''}">`,
		);
	});
	$('head script[src]').each((_, el) => {
		const src = $(el).attr('src');
		if (!src) return;
		tags.push(`<script src="${toAbsoluteUrl(src)}" defer></script>`);
	});
	return [...new Set(tags)];
}

function replaceBlock(html, tag, replacement) {
	const re = new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, 'i');
	if (!re.test(html)) return html;
	return html.replace(re, replacement);
}

function mergeHeadTags(localHtml, extraTags) {
	if (!extraTags.length) return localHtml;
	const existing = new Set();
	for (const m of localHtml.matchAll(/<(?:link|script)[^>]+(?:href|src)=["']([^"']+)["']/gi)) {
		existing.add(m[1].replace(SITE, '').split('?')[0]);
	}
	let inject = '';
	for (const tag of extraTags) {
		const m = tag.match(/(?:href|src)="([^"]+)"/);
		const abs = m?.[1] || '';
		const key = abs.replace(SITE, '').split('?')[0];
		if (key && existing.has(key)) continue;
		inject += `${tag}\n`;
	}
	if (!inject) return localHtml;
	return localHtml.replace(/<\/head>/i, `${inject}</head>`);
}

async function applyLiveChrome(localHtml, urlPath) {
	const lang = langFromPath(urlPath);
	let liveHtml;
	try {
		liveHtml = await fetchLive(urlPath);
	} catch {
		liveHtml = await fetchLive(FALLBACK_BY_LANG[lang] || FALLBACK_BY_LANG.fr);
	}
	let header = extractBlock(liveHtml, 'header');
	let footer = extractBlock(liveHtml, 'footer');
	if (!header || !footer) {
		const fb = await fetchLive(FALLBACK_BY_LANG[lang] || FALLBACK_BY_LANG.fr);
		header = header || extractBlock(fb, 'header');
		footer = footer || extractBlock(fb, 'footer');
		liveHtml = fb;
	}
	if (!header || !footer) {
		throw new Error(`chrome manquant pour ${urlPath}`);
	}
	let out = replaceBlock(localHtml, 'header', header);
	out = replaceBlock(out, 'footer', footer);
	const headTags = chromeHeadTags(liveHtml);
	out = mergeHeadTags(out, headTags);
	return { html: out, header, footer };
}

function htmlPath(urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(DIST, rel, 'index.html');
}

const ASSET_RE =
	/(?:src|href)=["']((?:\/_astro\/[^"']+|\/rxm\/[^"']+|\/images\/[^"']+))["']/gi;

function collectAssets(html, bag) {
	let m;
	while ((m = ASSET_RE.exec(html))) {
		bag.add(m[1].split('?')[0]);
	}
}

const GO_RE = /\/go\/([a-z0-9][a-z0-9-]*)/gi;

function collectGoCodes(html, bag) {
	let m;
	while ((m = GO_RE.exec(html))) bag.add(m[1]);
}

function amazonMarketTag(hostname) {
	for (const [host, tag] of Object.entries(MARKET_TAG)) {
		if (hostname === host || hostname.endsWith(`.${host}`)) return tag;
	}
	return null;
}

function sanitizeAmazonUrl(raw) {
	let u;
	try {
		u = new URL(raw);
	} catch {
		return { url: raw, ok: false, reason: 'url invalide' };
	}
	if (!u.hostname.includes('amazon.')) return { url: raw, ok: true };
	const tag = amazonMarketTag(u.hostname);
	if (!tag) return { url: raw, ok: false, reason: `marché amazon inconnu: ${u.hostname}` };
	u.searchParams.set('tag', tag);
	const out = u.toString();
	if (FORBIDDEN_TAG.test(out)) return { url: out, ok: false, reason: 'tag interdit' };
	return { url: out, ok: true };
}

const imgCheckCache = new Map();

async function imgReachable(src) {
	const key = src.split('?')[0];
	if (imgCheckCache.has(key)) return imgCheckCache.get(key);
	let ok = false;
	if (key.startsWith('/')) {
		const local = path.join(DIST, key.replace(/^\//, ''));
		ok = fs.existsSync(local);
		if (!ok) {
			try {
				const res = await fetch(`${SITE}${key}`, {
					method: 'HEAD',
					headers: { 'user-agent': 'pack-deploy-lot-img/1.0' },
					redirect: 'follow',
				});
				ok = res.ok;
			} catch {
				ok = false;
			}
		}
	}
	imgCheckCache.set(key, ok);
	return ok;
}

const urlPaths = mergeUrlPaths();
const chromeReport = { ok: [], fail: [] };
const imgReport = { fail: [] };

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const staged = new Set();
const goCodes = new Set();

for (const urlPath of urlPaths) {
	const srcFile = htmlPath(urlPath);
	if (!fs.existsSync(srcFile)) {
		chromeReport.fail.push({ urlPath, reason: 'dist absent' });
		continue;
	}
	let localHtml = fs.readFileSync(srcFile, 'utf8');
	const { html, header, footer } = await applyLiveChrome(localHtml, urlPath);
	localHtml = html;

	const rel = path.relative(DIST, srcFile);
	const dest = path.join(OUT_DIR, rel);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.writeFileSync(dest, localHtml, 'utf8');
	staged.add(rel);

	const packH = extractBlock(localHtml, 'header');
	const packF = extractBlock(localHtml, 'footer');
	if (header === packH && footer === packF) {
		chromeReport.ok.push(urlPath);
	} else {
		chromeReport.fail.push({ urlPath, reason: 'header/footer ≠ live' });
	}

	const assetBag = new Set();
	collectAssets(localHtml, assetBag);
	for (const u of assetBag) {
		const norm = u.replace(/^\//, '');
		const abs = path.join(DIST, norm);
		if (!fs.existsSync(abs)) continue;
		const d = path.join(OUT_DIR, norm);
		fs.mkdirSync(path.dirname(d), { recursive: true });
		fs.copyFileSync(abs, d);
		staged.add(norm);
		if (!(await imgReachable(u))) {
			imgReport.fail.push({ page: urlPath, src: u, reason: 'asset copié absent du dist source' });
		}
	}
	collectGoCodes(localHtml, goCodes);

	for (const m of localHtml.matchAll(/<img\b[^>]*\ssrc=["']([^"']+)["']/gi)) {
		const src = m[1].split('?')[0];
		if (!src.startsWith('/') || src.startsWith('data:')) continue;
		if (!(await imgReachable(src))) {
			imgReport.fail.push({ page: urlPath, src, reason: 'img 404 dist et live' });
		}
	}
	await new Promise((r) => setTimeout(r, 80));
}

const goTable = JSON.parse(fs.readFileSync('scripts/go-table.json', 'utf8'));
const links = goTable.links || goTable;
const goAdditions = {};
const tagReport = { fail: [] };

for (const code of goCodes) {
	const row = links[code];
	if (!row?.url) continue;
	const { url, ok, reason } = sanitizeAmazonUrl(row.url);
	if (!ok) tagReport.fail.push({ code, url: row.url, reason });
	else if (/amazon\./i.test(url)) {
		const host = new URL(url).hostname;
		const expected = amazonMarketTag(host);
		const got = new URL(url).searchParams.get('tag');
		if (expected && got !== expected) {
			tagReport.fail.push({ code, url, reason: `tag ${got} ≠ ${expected}` });
		}
	}
	goAdditions[code] = { url };
}

fs.writeFileSync(path.join(OUT_DIR, 'go-additions.json'), JSON.stringify(goAdditions, null, 2) + '\n');
staged.add('go-additions.json');

fs.mkdirSync(path.dirname(ARCHIVE), { recursive: true });
execSync(`tar -czf "${ARCHIVE}" -C "${OUT_DIR}" .`, { stdio: 'inherit' });
const sha = crypto.createHash('sha256').update(fs.readFileSync(ARCHIVE)).digest('hex');
const manifest = [
	`archive: ${ARCHIVE}`,
	`sha256: ${sha}`,
	`lot: ${LOT}`,
	`generated: ${new Date().toISOString()}`,
	`html_paths: ${urlPaths.length}`,
	`chrome_ok: ${chromeReport.ok.length}/${urlPaths.length}`,
	`go_codes: ${Object.keys(goAdditions).length}`,
	`img_failures: ${imgReport.fail.length}`,
	`tag_failures: ${tagReport.fail.length}`,
	'',
	'files:',
	...[...staged].sort().map((f) => `  ${f}`),
].join('\n');
fs.writeFileSync(MANIFEST, manifest + '\n');

console.log(
	JSON.stringify(
		{
			sha256: sha,
			urlPaths: urlPaths.length,
			chrome: chromeReport.ok.length,
			chromeFail: chromeReport.fail.length,
			imgFail: imgReport.fail.length,
			tagFail: tagReport.fail.length,
		},
		null,
		2,
	),
);

if (chromeReport.fail.length) {
	console.error('Chrome failures:', chromeReport.fail.slice(0, 8));
}
if (imgReport.fail.length) {
	console.error('Image failures:', imgReport.fail.slice(0, 8));
}
if (tagReport.fail.length) {
	console.error('Amazon tag failures:', tagReport.fail.slice(0, 8));
}

const fatal =
	chromeReport.fail.some((f) => f.reason !== 'dist absent') ||
	imgReport.fail.length > 0 ||
	tagReport.fail.length > 0;
process.exit(fatal ? 1 : 0);