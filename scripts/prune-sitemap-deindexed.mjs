#!/usr/bin/env node
/** Retire du sitemap-0.xml les URLs noindex (Black Friday, fiches partenaires fines). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { excludeFromSitemap } from '../src/lib/sitemapExclude.mjs';

const dist = path.resolve(process.argv[2] || 'dist');
const sm = path.join(dist, 'sitemap-0.xml');
if (!fs.existsSync(sm)) process.exit(0);

const site = 'https://robot-educatif.info';
let xml = fs.readFileSync(sm, 'utf8');
let removed = 0;

xml = xml.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
	const m = block.match(/<loc>([^<]+)<\/loc>/);
	if (!m) return block;
	const u = new URL(m[1]);
	if (excludeFromSitemap(u.pathname)) {
		removed++;
		return '';
	}
	return block;
});

fs.writeFileSync(sm, xml);
console.log(`prune-sitemap-deindexed: removed ${removed} url(s) from sitemap-0.xml`);