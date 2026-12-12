#!/usr/bin/env node
/**
 * Paquet TRUITE : HTML des 80 URL (+ miroirs uk/ca) + assets référencés + go-additions.json
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const CSV = '/cursor/stores/bot/re-modele-5ans/lots.csv';
const LOTS = new Set([
	'L01-comparatif-reprise-CD',
	'L02-comparatif-reprise-CD',
	'L03-test-reprise-CD',
]);
const DIST = path.resolve('dist');
const OUT_DIR = '/cursor/stores/self/modele-5ans-fusion/deploy-staging';
const ARCHIVE = '/cursor/stores/self/modele-5ans-fusion/deploy-L01-L03.tar.gz';
const MANIFEST = '/cursor/stores/self/modele-5ans-fusion/MANIFEST.txt';

function parseUrls() {
	const lines = fs.readFileSync(CSV, 'utf8').trim().split('\n');
	const paths = new Set();
	for (let i = 1; i < lines.length; i++) {
		const [lot, , url] = lines[i].split(',');
		if (!LOTS.has(lot) || !url?.startsWith('http')) continue;
		const p = new URL(url).pathname;
		paths.add(p.endsWith('/') ? p : `${p}/`);
	}
	return [...paths];
}

function htmlPath(urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(DIST, rel, 'index.html');
}

const ASSET_RE =
	/(?:src|href)=["']((?:\/_astro\/[^"']+|\/rxm\/[^"']+|\/images\/[^"']+|\/public\/rxm\/[^"']+))["']/gi;

function collectAssets(html, bag) {
	let m;
	while ((m = ASSET_RE.exec(html))) {
		let u = m[1];
		if (u.startsWith('/public/')) u = u.slice('/public'.length);
		bag.add(u);
	}
	const cssRe = /href=["'](\/[^"']+\.css(?:\?[^"']*)?)["']/gi;
	while ((m = cssRe.exec(html))) {
		if (m[1].includes('_astro') || m[1].includes('rxm')) bag.add(m[1].split('?')[0]);
	}
	const jsRe = /src=["'](\/[^"']+\.js(?:\?[^"']*)?)["']/gi;
	while ((m = jsRe.exec(html))) {
		if (m[1].includes('_astro')) bag.add(m[1].split('?')[0]);
	}
}

const GO_RE = /\/go\/([a-z0-9][a-z0-9-]*)/gi;

function collectGoCodes(html, bag) {
	let m;
	while ((m = GO_RE.exec(html))) bag.add(m[1]);
}

const urlPaths = parseUrls();
const htmlFiles = new Set();
const assetUrls = new Set();
const goCodes = new Set();

for (const p of urlPaths) {
	const hf = htmlPath(p);
	if (!fs.existsSync(hf)) {
		console.warn('MISSING', p);
		continue;
	}
	htmlFiles.add(path.relative(DIST, hf));
	const html = fs.readFileSync(hf, 'utf8');
	collectAssets(html, assetUrls);
	collectGoCodes(html, goCodes);
}

const goTable = JSON.parse(fs.readFileSync('scripts/go-table.json', 'utf8'));
const links = goTable.links || goTable;
const goAdditions = {};
for (const code of goCodes) {
	const row = links[code];
	if (row?.url) goAdditions[code] = { url: row.url };
}

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const staged = [];
function stageRel(rel) {
	const norm = rel.replace(/^\//, '');
	const abs = path.join(DIST, norm);
	if (!fs.existsSync(abs)) return;
	const dest = path.join(OUT_DIR, norm);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.copyFileSync(abs, dest);
	staged.push(norm);
}
for (const rel of htmlFiles) stageRel(rel);
for (const u of assetUrls) stageRel(u);

fs.writeFileSync(path.join(OUT_DIR, 'go-additions.json'), JSON.stringify(goAdditions, null, 2) + '\n');
staged.push('go-additions.json');

execSync(`tar -czf "${ARCHIVE}" -C "${OUT_DIR}" .`, { stdio: 'inherit' });
const sha = crypto.createHash('sha256').update(fs.readFileSync(ARCHIVE)).digest('hex');
const manifest = [
	`archive: ${ARCHIVE}`,
	`sha256: ${sha}`,
	`generated: ${new Date().toISOString()}`,
	`html_paths: ${urlPaths.length} urls → ${staged.filter((f) => f.endsWith('index.html')).length} fichiers`,
	`go_codes: ${Object.keys(goAdditions).length}`,
	'',
	'files:',
	...staged.sort().map((f) => `  ${f}`),
].join('\n');
fs.writeFileSync(MANIFEST, manifest + '\n');
console.log(MANIFEST);
console.log('sha256', sha);