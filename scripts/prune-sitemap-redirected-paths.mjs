#!/usr/bin/env node
/**
 * Retire du sitemap les <url> dont le <loc> est une page en 301 (SITEMAP_REDIRECTED_PATHS).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITEMAP_REDIRECTED_PATHS } from '../src/lib/sitemapRedirectedPaths.mjs';
import { debuterGuideSitemapExcludeExpanded } from '../src/lib/debuterGuideRedirectPaths.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const site = 'https://robot-educatif.info';

const EXCLUDE = new Set([...SITEMAP_REDIRECTED_PATHS, ...debuterGuideSitemapExcludeExpanded()]);

function locPath(loc) {
	try {
		const u = new URL(loc);
		let p = u.pathname;
		if (!p.endsWith('/')) p += '/';
		return p;
	} catch {
		return null;
	}
}

let removed = 0;
for (const name of fs.readdirSync(dist)) {
	if (!/^sitemap.*\.xml$/.test(name)) continue;
	const file = path.join(dist, name);
	let xml = fs.readFileSync(file, 'utf8');
	const next = xml.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
		const m = block.match(/<loc>([^<]+)<\/loc>/);
		if (!m) return block;
		const p = locPath(m[1]);
		if (p && EXCLUDE.has(p)) {
			removed++;
			return '';
		}
		return block;
	});
	if (next !== xml) fs.writeFileSync(file, next);
}

console.log(
	JSON.stringify({ excludeRules: EXCLUDE.size, removedUrlBlocks: removed, site }, null, 2),
);