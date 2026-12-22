#!/usr/bin/env node
/**
 * Ajoute au sitemap les pages indexables présentes dans dist/ mais absentes
 * (ex. après apply-committed-sitemap qui écrase le sitemap Astro).
 *
 * Usage: node scripts/sync-sitemap-indexable-dist.mjs [dist]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listIndexableDistPages } from './lib/indexable-dist-pages.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const site = 'https://robot-educatif.info';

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

if (!fs.existsSync(dist)) {
	console.error('[sync-sitemap-indexable-dist] dist manquant');
	process.exit(1);
}

const indexable = listIndexableDistPages(dist);
const inSitemap = locsFromSitemaps(dist);
const missing = indexable.map((p) => p.urlPath).filter((u) => !inSitemap.has(u));
missing.sort();

let added = 0;
const sm0 = path.join(dist, 'sitemap-0.xml');
if (!fs.existsSync(sm0)) {
	console.error('[sync-sitemap-indexable-dist] sitemap-0.xml manquant');
	process.exit(1);
}

if (missing.length) {
	let xml = fs.readFileSync(sm0, 'utf8');
	const inserts = [];
	for (const urlPath of missing) {
		const loc = `${site}${urlPath}`;
		if (!xml.includes(`<loc>${loc}</loc>`)) {
			inserts.push(`  <url><loc>${loc}</loc></url>`);
		}
	}
	if (inserts.length) {
		xml = xml.replace('</urlset>', `${inserts.join('\n')}\n</urlset>`);
		fs.writeFileSync(sm0, xml);
		added = inserts.length;
	}
}

console.log(
	JSON.stringify({
		indexablePages: indexable.length,
		sitemapUrlsBefore: inSitemap.size,
		missingAdded: added,
		missingSample: missing.slice(0, 25),
	}),
);