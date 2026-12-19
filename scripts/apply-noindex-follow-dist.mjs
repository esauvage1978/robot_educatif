#!/usr/bin/env node
/** Injecte noindex,follow sur les pages désindexées si live-sync a écrasé le head Astro. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { excludeFromSitemap } from '../src/lib/sitemapExclude.mjs';

const dist = path.resolve(process.argv[2] || 'dist');
const META = '<meta name="robots" content="noindex, follow">';

function walkHtmlPaths(dir, prefix, acc = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtmlPaths(full, `${prefix}/${ent.name}`, acc);
		else if (ent.name === 'index.html') acc.push(prefix === '' ? '/' : `${prefix}/`);
	}
	return acc;
}

let patched = 0;
for (const urlPath of walkHtmlPaths(dist, '')) {
	if (!excludeFromSitemap(urlPath)) continue;
	const file =
		urlPath === '/'
			? path.join(dist, 'index.html')
			: path.join(dist, urlPath.slice(1).replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(file)) continue;
	let html = fs.readFileSync(file, 'utf8');
	if (/name=["']robots["'][^>]+noindex/i.test(html)) continue;
	html = html.replace(/<head([^>]*)>/i, `<head$1>${META}`);
	fs.writeFileSync(file, html);
	patched++;
}
console.log(`apply-noindex-follow-dist: patched ${patched} page(s)`);