#!/usr/bin/env node
/** ZIP delta o2switch pour un seul pilote catalogue (+ assets partagés minimaux). */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pilot = process.argv[2];
if (!pilot || !['robot-enfant-4-ans', 'homey'].includes(pilot)) {
	console.error('Usage: node pack-o2switch-pilot-single.mjs <robot-enfant-4-ans|homey>');
	process.exit(1);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = '/opt/cursor/artifacts';
fs.mkdirSync(outDir, { recursive: true });

const pilotDist =
	pilot === 'homey' ? 'domotique/test-homey-pro-deballage-installation' : 'robot-enfant-4-ans';

const include = new Set([
	pilotDist,
	'relightbox.js',
	'catalog-article.js',
]);

/** Bundles Astro référencés par les pages pilotes (hashés). */
function astroFromHtml(relDir) {
	const html = fs.readFileSync(path.join(dist, relDir, 'index.html'), 'utf8');
	const re = /\/_astro\/[^"'\s)]+/g;
	const found = new Set();
	for (const m of html.matchAll(re)) {
		found.add(m[0].replace(/^\//, ''));
	}
	return [...found];
}

for (const f of astroFromHtml(pilotDist)) {
	if (fs.existsSync(path.join(dist, f))) include.add(f);
}

function addToZip(zipPath, rel) {
	const abs = path.join(dist, rel);
	if (!fs.existsSync(abs)) return;
	if (fs.statSync(abs).isDirectory()) {
		execSync(`cd "${dist}" && zip -qr "${zipPath}" "${rel}"`, { stdio: 'inherit' });
	} else {
		execSync(`cd "${dist}" && zip -q "${zipPath}" "${rel}"`, { stdio: 'inherit' });
	}
}

const baseName =
	pilot === 'homey' ? 'o2switch-pilot-homey-delta' : 'o2switch-pilot-robot-4ans-delta';
const tmpZip = `/tmp/${baseName}.zip`;
if (fs.existsSync(tmpZip)) fs.unlinkSync(tmpZip);
for (const f of fs.readdirSync(outDir)) {
	if (f.startsWith(baseName)) fs.unlinkSync(path.join(outDir, f));
}

for (const p of include) addToZip(tmpZip, p);

for (const opt of ['sitemap-index.xml', 'sitemap-0.xml']) {
	if (fs.existsSync(path.join(dist, opt))) addToZip(tmpZip, opt);
}

const bytes = fs.statSync(tmpZip).size;
const SPLIT = 38 * 1024 * 1024;
const parts = [];
if (bytes > SPLIT) {
	const prefix = path.join(outDir, `${baseName}.zip.part-`);
	execSync(`split -b 38m "${tmpZip}" "${prefix}"`, { stdio: 'inherit' });
	parts.push(
		...fs
			.readdirSync(outDir)
			.filter((f) => f.startsWith(`${baseName}.zip.part-`))
			.sort(),
	);
} else {
	const dest = path.join(outDir, `${baseName}.zip`);
	fs.copyFileSync(tmpZip, dest);
	parts.push(`${baseName}.zip`);
}

const stat = (name) => {
	const p = path.join(outDir, name);
	return { name, path: p, bytes: fs.statSync(p).size };
};
console.log(
	JSON.stringify({ pilot, parts: parts.map(stat), files: [...include].sort(), totalBytes: bytes }, null, 2),
);