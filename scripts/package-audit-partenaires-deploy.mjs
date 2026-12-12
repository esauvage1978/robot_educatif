#!/usr/bin/env node
/**
 * Zip deploy + rollback audit partenaires : uniquement fichiers dist/ (racine site).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORE =
	process.env.AUDIT_PARTENAIRES_STORE ||
	'/cursor/stores/bc-855c6b3e-d70e-5538-914b-633d4dab239b/audit-partenaires-20261212';
const BASE = process.env.ROLLBACK_BASE || 'origin/cursor/gsc-audit-implementation-f5bd';
const HEAD_DIST = path.resolve(process.env.HEAD_DIST || path.join(ROOT, 'dist'));
const BASE_DIST = path.resolve(process.env.BASE_DIST || '/tmp/dist-audit-base/dist');
const SITE = 'https://robot-educatif.info';

const COMPONENT_PATTERNS = [
	/^domotique\/projets\/[^/]+\/index\.html$/,
	/^accessoires\/index\.html$/,
	/^en\/accessories\/index\.html$/,
	/^uk\/accessories\/index\.html$/,
	/^ca\/accessories\/index\.html$/,
	/^de\/zubehoer\/index\.html$/,
	/^es\/accesorios\/index\.html$/,
	/^it\/accessori\/index\.html$/,
	/^domotique\/index\.html$/,
	/^domotique\/configurateur-projet-domotique\/index\.html$/,
	/^en\/smart-home\/index\.html$/,
	/^de\/smart-home\/index\.html$/,
	/^it\/domotica\/index\.html$/,
	/^es\/domotica\/index\.html$/,
];

function normalizeText(s) {
	return s
		.replace(/Généré par go-links\.mjs le [^\n]+/g, 'Généré par go-links.mjs le BUILD_TS')
		.replace(/meta name="generator" content="Astro v[^"]+"/g, 'meta name="generator" content="Astro"')
		.replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z/g, 'BUILD_TS');
}

function readNorm(distRoot, rel) {
	const p = path.join(distRoot, rel);
	if (!fs.existsSync(p)) return null;
	const isText = /\.(html?|php|css|js|xml|json|txt|svg)$/i.test(rel);
	const buf = fs.readFileSync(p);
	return isText ? normalizeText(buf.toString('utf8')) : buf;
}

function contentEqual(a, b) {
	if (a === null || b === null) return a === b;
	if (Buffer.isBuffer(a) && Buffer.isBuffer(b)) return a.equals(b);
	return a === b;
}

function matchesComponent(rel) {
	return COMPONENT_PATTERNS.some((re) => re.test(rel));
}

function walkDir(dir, prefix, out) {
	for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
		const rel = prefix ? `${prefix}/${name.name}` : name.name;
		const abs = path.join(dir, name.name);
		if (name.isDirectory()) walkDir(abs, rel, out);
		else out.push(rel.replace(/\\/g, '/'));
	}
}

function srcPathToDistRel(src) {
	const site = 'https://robot-educatif.info';
	void site;
	if (src === 'src/pages/accessoires.astro') return 'accessoires/index.html';
	const page = src.match(/^src\/pages\/(en|uk|ca|de|es|it|nl)\/(accessories|zubehoer|accesorios|accessori)\.astro$/);
	if (page) {
		const slug = { accessories: 'accessories', zubehoer: 'zubehoer', accesorios: 'accesorios', accessori: 'accessori' }[page[2]];
		return `${page[1]}/${slug}/index.html`;
	}
	const mdx = src.match(/^src\/pages\/(en|uk|ca|de|es|it|nl)\/(.+)\.(md|mdx)$/);
	if (mdx) return `${mdx[1]}/${mdx[2]}/index.html`;
	const content = src.match(/^src\/content\/(.+)\.(md|mdx)$/);
	if (content) return `${content[1]}/index.html`;
	if (src.startsWith('src/components/')) return null;
	if (src === 'scripts/go-table.json') return 'go-table.php';
	return null;
}

function extractAssetRefs(html, distRel) {
	const refs = new Set();
	const re = /(?:href|src)=["']([^"']+)["']/gi;
	let m;
	while ((m = re.exec(html))) {
		const u = m[1];
		if (u.startsWith('http') || u.startsWith('data:') || u.startsWith('#')) continue;
		const resolved = path.normalize(path.join(path.dirname(distRel), u)).replace(/\\/g, '/');
		if (!resolved.startsWith('..') && resolved.includes('_astro/')) refs.add(resolved);
	}
	return refs;
}

function distPathToUrl(rel) {
	if (rel === 'go-table.php') return null;
	if (!rel.endsWith('.html')) return null;
	let p = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
	if (!p.endsWith('/')) p += '/';
	return SITE + p;
}

function zipFiles(zipPath, pairs) {
	const staging = path.join(STORE, '.zip-staging');
	fs.rmSync(staging, { recursive: true, force: true });
	for (const { rel, abs } of pairs) {
		const dest = path.join(staging, rel);
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		fs.copyFileSync(abs, dest);
	}
	if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
	execSync(`zip -q -r ${JSON.stringify(zipPath)} .`, { cwd: staging });
	fs.rmSync(staging, { recursive: true, force: true });
}

function main() {
	if (!fs.existsSync(HEAD_DIST) || !fs.existsSync(BASE_DIST)) {
		console.error('[package] HEAD_DIST ou BASE_DIST manquant');
		process.exit(1);
	}
	fs.mkdirSync(STORE, { recursive: true });

	const headAll = [];
	walkDir(HEAD_DIST, '', headAll);
	const headSet = new Set(headAll);

	const candidates = new Set();

	for (const rel of headAll) {
		if (matchesComponent(rel)) candidates.add(rel);
	}

	const srcChanged = execSync(`git diff --name-only ${BASE} HEAD`, { cwd: ROOT, encoding: 'utf8' })
		.trim()
		.split('\n')
		.filter(Boolean);
	for (const src of srcChanged) {
		const d = srcPathToDistRel(src);
		if (d && headSet.has(d)) candidates.add(d);
	}

	// Pages miroir uk/ca générées depuis EN
	const mirrorFromEn = [
		'robotics-gift-ideas-by-age',
		'smart-home/home-assistant-green-vs-raspberry-pi-5',
		'smart-home/heatzy-pilote-pro-review-pilot-wire-homey',
	];
	for (const slug of mirrorFromEn) {
		for (const loc of ['uk', 'ca']) {
			const rel = `${loc}/${slug}/index.html`;
			if (headSet.has(rel)) candidates.add(rel);
		}
	}

	if (headSet.has('go-table.php')) candidates.add('go-table.php');

	const deployList = [];
	for (const rel of candidates) {
		const h = readNorm(HEAD_DIST, rel);
		const b = readNorm(BASE_DIST, rel);
		if (matchesComponent(rel) || !contentEqual(h, b)) deployList.push(rel);
	}

	const assets = new Set();
	for (const rel of deployList) {
		if (!rel.endsWith('.html')) continue;
		const raw = fs.readFileSync(path.join(HEAD_DIST, rel), 'utf8');
		for (const a of extractAssetRefs(raw, rel)) {
			if (headSet.has(a)) assets.add(a);
		}
	}
	for (const a of assets) {
		if (!deployList.includes(a)) deployList.push(a);
	}
	deployList.sort();

	const deployPairs = deployList.map((rel) => ({ rel, abs: path.join(HEAD_DIST, rel) }));
	const rollbackPairs = deployList
		.filter((rel) => fs.existsSync(path.join(BASE_DIST, rel)))
		.map((rel) => ({ rel, abs: path.join(BASE_DIST, rel) }));

	const deployZip = path.join(STORE, 'deploy-audit-partenaires-20261212.zip');
	const rollbackZip = path.join(STORE, 'rollback-audit-partenaires-20261212.zip');

	zipFiles(deployZip, deployPairs);
	if (rollbackPairs.length) zipFiles(rollbackZip, rollbackPairs);

	const sumNames = ['deploy-audit-partenaires-20261212.zip'];
	if (rollbackPairs.length) sumNames.push('rollback-audit-partenaires-20261212.zip');
	fs.writeFileSync(
		path.join(STORE, 'SHA256SUMS.txt'),
		sumNames
			.map((name) => {
				const h = crypto.createHash('sha256').update(fs.readFileSync(path.join(STORE, name))).digest('hex');
				return `${h}  ${name}`;
			})
			.join('\n') + '\n',
	);

	const urls = [...new Set(deployList.map(distPathToUrl).filter(Boolean))].sort();
	fs.writeFileSync(path.join(STORE, 'urls-modifiees.txt'), urls.join('\n') + '\n');

	const deployHash = crypto.createHash('sha256').update(fs.readFileSync(deployZip)).digest('hex');
	const report = `Fichiers dist: ${deployList.length}\nSHA256 deploy: ${deployHash}\n`;
	fs.writeFileSync(path.join(STORE, 'rapport-deploiement-dist.txt'), report);
	fs.writeFileSync(path.join(STORE, 'rapport-court-fr.txt'), report);

	console.log(report);
}

main();