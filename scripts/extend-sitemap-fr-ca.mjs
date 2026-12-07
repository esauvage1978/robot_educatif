#!/usr/bin/env node
/**
 * Ajoute au sitemap les URLs /fr-ca/ miroir des pages FR racine.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] || 'dist';
const site = 'https://robot-educatif.info';
const frCaRoot = join(dist, 'fr-ca');
if (!existsSync(frCaRoot)) {
	console.warn('[extend-sitemap-fr-ca] pas de dist/fr-ca — ignoré');
	process.exit(0);
}

function walkHtml(dir, base = '', out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walkHtml(p, base ? `${base}/${name}` : name, out);
		else if (name === 'index.html') {
			out.push(base ? `/fr-ca/${base}/` : '/fr-ca/');
		}
	}
	return out;
}

const urls = walkHtml(frCaRoot);

for (const name of readdirSync(dist)) {
	if (!/^sitemap.*\.xml$/.test(name)) continue;
	const abs = join(dist, name);
	let xml = readFileSync(abs, 'utf8');
	const inserts = [];
	for (const path of urls) {
		const loc = `${site}${path}`;
		if (!xml.includes(`<loc>${loc}</loc>`)) {
			inserts.push(`  <url><loc>${loc}</loc></url>`);
		}
	}
	if (inserts.length) {
		xml = xml.replace('</urlset>', `${inserts.join('\n')}\n</urlset>`);
		writeFileSync(abs, xml);
		console.log(`[extend-sitemap-fr-ca] ${name} +${inserts.length} urls`);
	}
}