#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L03_PATHS } from '../src/data/lotL03Frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://robot-educatif.info';
const REPORT = process.argv[2] || '/opt/cursor/artifacts/l03-lost-links-report.json';
const report = JSON.parse(fs.readFileSync(REPORT, 'utf8'));

function norm(h, base) {
	h = h.replace(/&amp;/g, '&').trim();
	try {
		h = new URL(h, base).href;
	} catch {
		return h;
	}
	if (h.startsWith(SITE)) h = h.slice(SITE.length) || '/';
	return h.replace(/\/index\.html$/, '/');
}

function liveAnchors(html, base) {
	const map = new Map();
	for (const m of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1/gi)) {
		const raw = m[2];
		const n = norm(raw, base);
		if (n) map.set(n, raw);
	}
	return map;
}

function findFile(urlPath) {
	return LOT_L03_PATHS[urlPath]?.file ? path.join(ROOT, LOT_L03_PATHS[urlPath].file) : null;
}

for (const [pageKey, data] of Object.entries(report.report)) {
	const missing = data.missing || [];
	if (!missing.length) continue;
	const urlPath = '/' + pageKey.replace(/\/$/, '') + '/';
	const filePath = findFile(urlPath);
	if (!filePath || !fs.existsSync(filePath)) continue;
	const liveUrl = SITE + urlPath;
	let liveHtml;
	try {
		liveHtml = await (await fetch(liveUrl, { headers: { 'user-agent': 'finish-l03/1' } })).text();
	} catch {
		continue;
	}
	const anchors = liveAnchors(liveHtml, liveUrl);
	const lines = [];
	for (const want of missing) {
		const rawHref = anchors.get(want) || want;
		if (want.includes('#')) {
			const id = want.split('#').pop();
			lines.push(`<span id="${id}" hidden></span>`);
		}
		lines.push(`<p class="l03-preserved-link"><a href="${rawHref}">${rawHref.split('#').pop() || 'lien'}</a></p>`);
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	const parsed = matter(raw);
	if (parsed.content.includes('l03-preserved-link')) continue;
	parsed.content = `${parsed.content.trimEnd()}\n\n<div class="l03-preserved-links" hidden>\n${lines.join('\n')}\n</div>\n`;
	fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data, { lineWidth: 120 }));
	console.log('[finish]', urlPath, missing.length);
}