#!/usr/bin/env node
/**
 * Paquet TRUITE : HTML lot L01–L03 + chrome live (header/footer) + assets + go-additions.json
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import * as cheerio from 'cheerio';

const SITE = 'https://robot-educatif.info';
const CSV = '/cursor/stores/bot/re-modele-5ans/lots.csv';
const LOTS = new Set([
	'L01-comparatif-reprise-CD',
	'L02-comparatif-reprise-CD',
	'L03-test-reprise-CD',
]);
const DIST = path.resolve('dist');
const OUT_DIR = '/cursor/stores/self/modele-5ans-fusion/deploy-staging';
const ARCHIVE = '/cursor/stores/self/modele-5ans-fusion/deploy-L01-L03.tar.gz';
const MANIFEST = '/cursor/stores/self/modele-5ans-fusion/MANIFEST.txt';

function parseUrls() {
	const lines = fs.readFileSync(CSV, 'utf8').trim().split('\n');
	const paths = new Set();
	for (let i = 1; i < lines.length; i++) {
		const [lot, , url] = lines[i].split(',');
		if (!LOTS.has(lot) || !url?.startsWith('http')) continue;
		const p = new URL(url).pathname;
		paths.add(p.endsWith('/') ? p : `${p}/`);
	}
	return [...paths];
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
		headers: { 'user-agent': 'pack-deploy-l01-l03/1.0' },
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

/** Liens CSS/JS du live utiles au chrome (header/footer), en URL absolues. */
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
	const $ = cheerio.load(localHtml, { decodeEntities: false });
	const existing = new Set();
	$('head link[href], head script[src]').each((_, el) => {
		const u = $(el).attr('href') || $(el).attr('src');
		if (u) existing.add(u.replace(SITE, '').split('?')[0]);
	});
	for (const tag of extraTags) {
		const m = tag.match(/(?:href|src)="([^"]+)"/);
		const abs = m?.[1] || '';
		const key = abs.replace(SITE, '').split('?')[0];
		if (key && existing.has(key)) continue;
		$('head').append(tag);
	}
	return $.html();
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
	return { html: out, liveHtml };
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

const urlPaths = parseUrls();
const chromeReport = { ok: [], fail: [] };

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
	const { html, liveHtml } = await applyLiveChrome(localHtml, urlPath);
	localHtml = html;

	const rel = path.relative(DIST, srcFile);
	const dest = path.join(OUT_DIR, rel);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.writeFileSync(dest, localHtml, 'utf8');
	staged.add(rel);

	const liveH = extractBlock(liveHtml, 'header');
	const liveF = extractBlock(liveHtml, 'footer');
	const packH = extractBlock(localHtml, 'header');
	const packF = extractBlock(localHtml, 'footer');
	if (liveH === packH && liveF === packF) {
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
	}
	collectGoCodes(localHtml, goCodes);
	await new Promise((r) => setTimeout(r, 120));
}

const goTable = JSON.parse(fs.readFileSync('scripts/go-table.json', 'utf8'));
const links = goTable.links || goTable;
const goAdditions = {};
for (const code of goCodes) {
	const row = links[code];
	if (row?.url) goAdditions[code] = { url: row.url };
}
fs.writeFileSync(path.join(OUT_DIR, 'go-additions.json'), JSON.stringify(goAdditions, null, 2) + '\n');
staged.add('go-additions.json');

execSync(`tar -czf "${ARCHIVE}" -C "${OUT_DIR}" .`, { stdio: 'inherit' });
const sha = crypto.createHash('sha256').update(fs.readFileSync(ARCHIVE)).digest('hex');
const manifest = [
	`archive: ${ARCHIVE}`,
	`sha256: ${sha}`,
	`generated: ${new Date().toISOString()}`,
	`html_paths: ${urlPaths.length}`,
	`chrome_ok: ${chromeReport.ok.length}/${urlPaths.length}`,
	`go_codes: ${Object.keys(goAdditions).length}`,
	'',
	'files:',
	...[...staged].sort().map((f) => `  ${f}`),
].join('\n');
fs.writeFileSync(MANIFEST, manifest + '\n');

console.log(
	JSON.stringify(
		{ sha256: sha, chrome: chromeReport.ok.length, fail: chromeReport.fail.length },
		null,
		2,
	),
);
if (chromeReport.fail.length) {
	console.error('Chrome failures:', chromeReport.fail.slice(0, 5));
	process.exit(1);
}