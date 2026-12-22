#!/usr/bin/env node
/**
 * Audit Bing on-page : sitemap couverture, titres dupliqués, titres courts.
 * Usage: node scripts/audit-bing-onpage-seo.mjs [dist] [--json out.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listIndexableDistPages } from './lib/indexable-dist-pages.mjs';
import { PAGE_TITLE_MIN_BING } from '../src/lib/pageTitleMarket.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const outIdx = process.argv.indexOf('--json');
const outFile = outIdx >= 0 ? process.argv[outIdx + 1] : null;

function titleFromHead(head) {
	const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
}

function locsFromSitemaps(distDir) {
	const urls = new Set();
	for (const name of fs.readdirSync(distDir)) {
		if (!/^sitemap.*\.xml$/.test(name)) continue;
		const xml = fs.readFileSync(path.join(distDir, name), 'utf8');
		for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
			try {
				const u = new URL(m[1]);
				let p = u.pathname;
				if (!p.endsWith('/')) p += '/';
				urls.add(p);
			} catch {
				/* ignore */
			}
		}
	}
	return urls;
}

const pages = listIndexableDistPages(dist);
const sitemap = locsFromSitemaps(dist);
const missingInSitemap = pages.map((p) => p.urlPath).filter((u) => !sitemap.has(u));

const byTitle = new Map();
const shortTitles = [];

for (const p of pages) {
	const t = titleFromHead(p.head);
	if (!t) continue;
	if (t.length < PAGE_TITLE_MIN_BING) shortTitles.push({ urlPath: p.urlPath, title: t, length: t.length });
	const list = byTitle.get(t) || [];
	list.push(p.urlPath);
	byTitle.set(t, list);
}

const duplicateTitles = [...byTitle.entries()]
	.filter(([, urls]) => urls.length > 1)
	.map(([title, urls]) => ({ title, count: urls.length, urls: urls.slice(0, 12) }));

const report = {
	indexablePages: pages.length,
	sitemapUrls: sitemap.size,
	missingInSitemapCount: missingInSitemap.length,
	missingInSitemapSample: missingInSitemap.slice(0, 40),
	duplicateTitleGroups: duplicateTitles.length,
	duplicateTitleUrls: duplicateTitles.reduce((n, g) => n + g.count, 0),
	duplicateTitlesSample: duplicateTitles.slice(0, 15),
	shortTitleCount: shortTitles.length,
	shortTitlesSample: shortTitles.slice(0, 25),
};

if (outFile) fs.writeFileSync(path.resolve(outFile), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));