#!/usr/bin/env node
/**
 * Vérifie que 100 % des pages HTML de dist/ ont le visuel RXM complet.
 * Usage: node scripts/massxf/verify-rxm-dist.mjs [dist-dir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

const BODY_RXM = /<body[^>]*\bclass="[^"]*\brxm\b/i;
const RXM_CSS = /\/rxm\/rxm-v1\.css/i;
const META_REFRESH = /<meta\s+http-equiv\s*=\s*["']refresh["']/i;
const BAD_PATTERNS = [
	{ re: /cultura-article-ads|data-cultura-article-ads|<div[^>]*class="[^"]*cultura-banner/i, label: 'bannière Cultura' },
	{ re: /black-friday-banner|blackfriday-banner|promo-black-friday/i, label: 'Black Friday' },
	{ re: /\/images\/blog-placeholder\.|blog-placeholder\.(jpg|png|webp)/i, label: 'blog-placeholder' },
];

/** Pages BF dédiées : le slug dans l’URL est attendu. */
function isBlackFridayPage(file) {
	const rel = path.relative(dist, path.dirname(file)).replace(/\\/g, '/');
	return rel === 'black-friday' || /\/black-friday$/.test(rel);
}

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name === 'index.html') out.push(p);
	}
	return out;
}

if (!fs.existsSync(dist)) {
	console.error('dist manquant:', dist);
	process.exit(1);
}

const files = walkHtml(dist);
let contentPages = 0;
let missingRxm = 0;
let missingCss = 0;
const badHits = [];
let redirects = 0;

function visibleHtml(html) {
	return html
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}

for (const f of files) {
	const html = fs.readFileSync(f, 'utf8');
	if (META_REFRESH.test(html)) {
		redirects++;
		continue;
	}
	contentPages++;
	if (!BODY_RXM.test(html)) {
		missingRxm++;
		if (missingRxm <= 15) badHits.push({ file: f, issue: 'no body.rxm' });
	}
	if (!RXM_CSS.test(html)) {
		missingCss++;
		if (missingCss <= 15) badHits.push({ file: f, issue: 'no rxm-v1.css' });
	}
	const body = visibleHtml(html);
	for (const { re, label } of BAD_PATTERNS) {
		if (re.test(body)) badHits.push({ file: f, issue: label });
	}
	if (!isBlackFridayPage(f) && body.includes('/black-friday/')) {
		badHits.push({ file: f, issue: 'lien /black-friday/' });
	}
}

let blackFridayLinkPages = 0;
for (const f of files) {
	if (isBlackFridayPage(f)) continue;
	const html = fs.readFileSync(f, 'utf8');
	if (META_REFRESH.test(html)) continue;
	if (visibleHtml(html).includes('/black-friday/')) blackFridayLinkPages++;
}

const guide10 = path.join(dist, 'quel-robot-acheter-enfant-10-ans-guide-achat/index.html');
let guide10Report = null;
if (fs.existsSync(guide10)) {
	const h = fs.readFileSync(guide10, 'utf8');
	const notreChoix = (h.match(/class="mnz-choix-t"[^>]*>\s*(Notre choix|Mon choix)/gi) || []).length
		+ (h.match(/gsc-intent-pick[\s\S]{0,400}?(Notre choix|Mon choix)/gi) || []).length;
	const mnz = (h.match(/class="mnz-choix"/gi) || []).length;
	guide10Report = {
		bodyRxm: BODY_RXM.test(h),
		rxmCss: RXM_CSS.test(h),
		notreChoixCount: notreChoix,
		mnzChoixCount: mnz,
	};
}

const report = {
	dist,
	htmlFiles: files.length,
	redirectPages: redirects,
	contentPages,
	missingBodyRxm: missingRxm,
	missingRxmCss: missingCss,
	blackFridayLinkPages,
	guide10: guide10Report,
	sampleIssues: badHits.slice(0, 30),
	ok:
		missingRxm === 0 &&
		missingCss === 0 &&
		blackFridayLinkPages === 0 &&
		badHits.length === 0 &&
		(guide10Report?.bodyRxm ?? false) &&
		(guide10Report?.rxmCss ?? false) &&
		(guide10Report?.notreChoixCount ?? 99) <= 3 &&
		(guide10Report?.mnzChoixCount ?? 99) === 0,
};

console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);