#!/usr/bin/env node
/**
 * Réinjecte liens sortants présents en ligne mais absents du dist (lot L03).
 * — /go/, partenaires, ancres (#) via mini-nav non sticky en tête du corps.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L03_PATHS } from '../src/data/lotL03Frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://robot-educatif.info';

const NAV_TITLE = {
	fr: 'Sur cette page',
	en: 'On this page',
	de: 'Auf dieser Seite',
	it: 'In questa pagina',
	es: 'En esta página',
};

function pageLang(urlPath) {
	if (urlPath.startsWith('/de/')) return 'de';
	if (urlPath.startsWith('/es/')) return 'es';
	if (urlPath.startsWith('/it/')) return 'it';
	if (urlPath.startsWith('/en/') || urlPath.startsWith('/uk/') || urlPath.startsWith('/ca/')) return 'en';
	return 'fr';
}

function norm(h, base) {
	h = h.replace(/&amp;/g, '&').trim();
	if (/^(mailto:|tel:|javascript:)/i.test(h)) return null;
	try {
		h = new URL(h, base).href;
	} catch {
		return null;
	}
	if (h.startsWith(SITE)) h = h.slice(SITE.length) || '/';
	return h.replace(/\/index\.html$/, '/');
}

function allLinks(html, base) {
	const s = new Set();
	for (const m of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1/gi)) {
		const n = norm(m[2], base);
		if (n) s.add(n);
	}
	return s;
}

function anchorLabel(href, liveHtml) {
	const esc = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const re = new RegExp(`<a[^>]+href=["']${esc}["'][^>]*>([\\s\\S]*?)</a>`, 'i');
	const m = liveHtml.match(re);
	if (m) return m[1].replace(/<[^>]+>/g, '').trim().slice(0, 80) || href;
	const hash = href.includes('#') ? href.split('#')[1] : href;
	return decodeURIComponent(hash).replace(/-/g, ' ');
}

for (const [urlPath, cfg] of Object.entries(LOT_L03_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) continue;
	const distPath = path.join(ROOT, 'dist', urlPath.replace(/^\//, ''), 'index.html');
	if (!fs.existsSync(distPath)) {
		console.warn('[restore-links] pas de dist pour', urlPath);
		continue;
	}
	const liveUrl = SITE + urlPath;
	let liveHtml;
	try {
		const res = await fetch(liveUrl, { headers: { 'user-agent': 'restore-l03-links/1.0' } });
		if (!res.ok) continue;
		liveHtml = await res.text();
	} catch {
		continue;
	}
	const before = allLinks(liveHtml, liveUrl);
	const after = allLinks(fs.readFileSync(distPath, 'utf8'), liveUrl);
	const missing = [...before].filter((h) => !after.has(h));
	if (!missing.length) {
		console.log('[restore-links] OK', urlPath);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	const parsed = matter(raw);
	if (parsed.content.includes('<!-- l03-preserved-outbound-links -->')) {
		console.log('[restore-links] skip (déjà fait)', urlPath);
		continue;
	}
	const lang = pageLang(urlPath);
	const anchorItems = [];
	const footItems = [];
	for (const href of missing) {
		const label = anchorLabel(href, liveHtml);
		if (href.includes('#') && (href.startsWith('#') || href.startsWith(urlPath + '#'))) {
			const hash = href.startsWith('#') ? href : '#' + href.split('#')[1];
			anchorItems.push(`<li><a href="${hash}">${label}</a></li>`);
		} else {
			footItems.push(`- [${label}](${href})`);
		}
	}
	const parts = ['<!-- l03-preserved-outbound-links -->', ''];
	if (anchorItems.length) {
		parts.push(
			`<nav class="article-inpage-nav" aria-label="${NAV_TITLE[lang] || NAV_TITLE.fr}">`,
			`<p class="article-inpage-nav-title">${NAV_TITLE[lang] || NAV_TITLE.fr}</p>`,
			`<ul>${anchorItems.join('')}</ul>`,
			`</nav>`,
			'',
		);
	}
	if (footItems.length) {
		parts.push('### Repères et liens utiles', '', ...footItems, '');
	}
	parsed.content = parts.join('\n') + '\n' + parsed.content.trimStart();
	fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data, { lineWidth: 120 }));
	console.log('[restore-links]', urlPath, 'anchors', anchorItems.length, 'links', footItems.length);
}