#!/usr/bin/env node
/**
 * Contrôle l’intégrité HTML du dist après build (coque site, fuites frontmatter, résidus interdits).
 *
 * Usage: node scripts/check-html-integrity.mjs [dist]
 *
 * Ignore uniquement les fichiers techniques non-contenu (redirect /go/, recherche, pagefind, …).
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { isSearchPagePath } from '../src/lib/siteSearch.mjs';
import { relPosix, toPosixPath } from './rel-posix.mjs';

const dist = path.resolve(process.argv[2] || 'dist');

const META_REFRESH_RE = /<meta\s+http-equiv\s*=\s*["']refresh["']/i;

if (!fs.existsSync(dist)) {
	console.error(`[check-html-integrity] Dossier introuvable : ${dist}`);
	process.exit(1);
}

/** Segments URL (chemins dist relatifs) exclus du contrôle contenu. */
const SKIP_REL_PREFIXES = [
	'pagefind/',
	'go/',
];

const SKIP_REL_CONTAINS = [
	'/go/',
];

const SKIP_REL_EXACT_PREFIX = [
	'stats-articles-interne',
	'404.html',
	'404/index.html',
];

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
		if (rel === pref.slice(0, -1) || rel.startsWith(pref)) return 'technical:pagefind-or-go-root';
	}
	for (const frag of SKIP_REL_CONTAINS) {
		if (rel.includes(frag)) return 'technical:go-redirect';
	}
	for (const pref of SKIP_REL_EXACT_PREFIX) {
		if (rel === pref || rel.startsWith(`${pref}/`)) return `technical:${pref}`;
	}
	const urlPath = normalizeUrlPath(rel);
	if (isSearchPagePath(urlPath)) return 'technical:search-page';
	if (/\/apercu\//i.test(urlPath)) return 'technical:apercu';
	return null;
}

const LEAK_RESIDUE = [
	{ id: 'frontmatter_layout_rel', re: /layout:\s*\.\.\/\.\.\/layouts\//i },
	{ id: 'frontmatter_layout_parent', re: /layout:\s*\.\.\/layouts\//i },
	{ id: 'frontmatter_layout_heading', re: /<h2\s+id=["']layout-/i },
];

const CULTURA_BANNER_RE = /\.cultura-banner\b|class=["'][^"']*cultura-banner/i;

const BODY_RXM_RE = /<body[^>]*\bclass="[^"]*\brxm\b/i;
const RXM_CSS_RE = /\/rxm\/rxm-v1\.css/i;
/** Marqueur posé par massxf postbuild : RXM shell exigé seulement si présent (évite faux positifs avant postbuild). */
const META_RXM_RE = /<meta\s+name=["']rxm["']/i;

function visibleHtml(html) {
	return html
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}

/** Pages hub Black Friday : le slug dans l’URL est attendu. */
function isBlackFridayDistPage(rel) {
	const dir = rel.replace(/\/index\.html$/i, '');
	return dir === 'black-friday' || dir.endsWith('/black-friday');
}

function isRedirectStub(html) {
	return META_REFRESH_RE.test(html);
}

function checkPage(rel, html) {
	const reasons = [];
	const $ = cheerio.load(html, { decodeEntities: false });

	const title = ($('title').first().text() || '').replace(/\s+/g, ' ').trim();
	if (!title) reasons.push('missing_or_empty_title');

	const h1Text = ($('h1').first().text() || '').replace(/\s+/g, ' ').trim();
	if (!h1Text) reasons.push('missing_or_empty_h1');

	if (!$('header').length && !/<header[\s>]/i.test(html)) reasons.push('missing_header');

	if (!$('footer').length && !/<footer[\s>]/i.test(html)) reasons.push('missing_footer');

	const bodyHtml = $('body').html() || '';
	for (const { id, re } of LEAK_RESIDUE) {
		if (re.test(bodyHtml)) reasons.push(id);
	}

	const visible = visibleHtml(html);
	if (CULTURA_BANNER_RE.test(visible)) reasons.push('cultura_banner');
	if (!isBlackFridayDistPage(rel) && visible.includes('/black-friday/')) reasons.push('black_friday');

	const expectsRxm = META_RXM_RE.test(html);
	if (expectsRxm) {
		if (!BODY_RXM_RE.test(html)) reasons.push('missing_body_rxm');
		if (!RXM_CSS_RE.test(html)) reasons.push('missing_rxm_v1_css');
	}

	const trimmed = html.trimEnd();
	if (!/<\/html>\s*$/i.test(trimmed)) reasons.push('missing_closing_html');

	return reasons;
}

const skipped = [];
const skippedReasons = new Map();
const offenders = [];
let checked = 0;

for (const htmlFile of walkHtml(dist)) {
	const rel = distRel(htmlFile);
	const html = fs.readFileSync(htmlFile, 'utf8');
	const skip = shouldSkip(rel);
	if (skip) {
		skipped.push(rel);
		skippedReasons.set(rel, skip);
		continue;
	}
	if (isRedirectStub(html)) {
		skipped.push(rel);
		skippedReasons.set(rel, 'technical:meta-refresh-redirect');
		continue;
	}
	checked++;
	const reasons = checkPage(rel, html);
	if (reasons.length) offenders.push({ path: rel, reasons });
}

const skipByKind = {};
for (const [p, kind] of skippedReasons) {
	(skipByKind[kind] ??= []).push(p);
}
for (const k of Object.keys(skipByKind)) skipByKind[k].sort();

const report = {
	dist: toPosixPath(dist),
	checked,
	skipped: skipped.length,
	skipByKind,
	offenderCount: offenders.length,
	offenders: offenders.slice(0, 80),
	truncated: offenders.length > 80,
};
console.log(JSON.stringify(report, null, 2));

if (offenders.length) {
	console.error(`[check-html-integrity] ${offenders.length} page(s) invalide(s) :`);
	for (const o of offenders.slice(0, 40)) {
		console.error(`  ${o.path}: ${o.reasons.join(', ')}`);
	}
	if (offenders.length > 40) console.error(`  … et ${offenders.length - 40} autre(s)`);
	process.exit(1);
}