#!/usr/bin/env node
/**
 * Rafraîchit les snapshots live-import/full (et heads, guide-suffix) depuis dist/
 * pour les URLs dont les sources Astro/Markdown ont changé depuis une date de référence.
 *
 * Usage: node scripts/live-sync/refresh-touched-src-snapshots.mjs dist [YYYY-MM-DD]
 * À lancer après build:site + massxf/postbuild.mjs, avant live-sync/run.mjs.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifestPath = path.join(ROOT, 'src/content/live-import/manifest.json');
const since = process.argv[3] || '2026-11-01';

const dist = process.argv[2];
if (!dist || !fs.existsSync(dist)) {
	console.error('usage: refresh-touched-src-snapshots.mjs DIST [SINCE-DATE]');
	process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const fullDir = path.join(ROOT, 'src/content/live-import/full');
const fromDisk = fs.existsSync(fullDir)
	? fs
			.readdirSync(fullDir)
			.filter((f) => f.endsWith('.html.gz'))
			.map((f) => {
				const fl = f.slice(0, -'.html.gz'.length);
				return fl === 'home' ? '/' : `/${fl.replace(/__/g, '/')}/`;
			})
	: [];
const fullSet = new Set([...(manifest.fullDocumentPaths || []), ...fromDisk]);

function gitChangedFiles() {
	const paths = ['src/content/blog', 'src/pages', 'src/content/domotique'];
	const r = spawnSync(
		'git',
		['log', `--since=${since}`, '--name-only', '--pretty=format:', ...paths],
		{ cwd: ROOT, encoding: 'utf8' },
	);
	if (r.status !== 0) {
		console.error(r.stderr || r.stdout);
		process.exit(1);
	}
	const fromLog = r.stdout.split('\n').map((l) => l.trim()).filter(Boolean);
	const unstaged = spawnSync('git', ['diff', '--name-only', 'HEAD', '--', ...paths], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	const staged = spawnSync('git', ['diff', '--cached', '--name-only', '--', ...paths], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	const extra = []
		.concat(unstaged.stdout?.split('\n') ?? [], staged.stdout?.split('\n') ?? [])
		.map((l) => l.trim())
		.filter(Boolean);
	return [...new Set([...fromLog, ...extra])];
}

function pathFromBlog(rel) {
	const base = path.basename(rel).replace(/\.(md|mdx)$/, '');
	return `/${base}/`;
}

function pathFromPage(rel) {
	// src/pages/en/foo.md → /en/foo/
	// src/pages/de/smart-home/foo.mdx → /de/smart-home/foo/
	const sub = rel.replace(/^src\/pages\//, '').replace(/\.(md|mdx|astro)$/, '');
	if (sub.endsWith('/index')) return `/${sub.slice(0, -'/index'.length)}/`;
	const parts = sub.split('/');
	return `/${parts.join('/')}/`;
}

const paths = new Set();
for (const rel of gitChangedFiles()) {
	if (rel.startsWith('src/content/blog/')) {
		const p = pathFromBlog(rel);
		if (fullSet.has(p)) paths.add(p);
	} else if (rel.startsWith('src/content/domotique/')) {
		const base = path.basename(rel).replace(/\.(md|mdx)$/, '');
		const p = `/domotique/${base}/`;
		if (fullSet.has(p)) paths.add(p);
	} else if (rel.startsWith('src/pages/') && /\.(md|mdx|astro)$/i.test(rel)) {
		const p = pathFromPage(rel);
		if (fullSet.has(p)) paths.add(p);
	}
}

const sorted = [...paths].sort();
if (!sorted.length) {
	console.log('refresh-touched-src-snapshots: no full-document paths to refresh');
	process.exit(0);
}

console.log(`refresh-touched-src-snapshots: exporting ${sorted.length} path(s) since ${since}…`);
const exportScript = path.join(ROOT, 'scripts/live-sync/export-dist-snapshots.mjs');
const chunk = 80;
for (let i = 0; i < sorted.length; i += chunk) {
	const slice = sorted.slice(i, i + chunk);
	const r = spawnSync(process.execPath, [exportScript, dist, ...slice], {
		cwd: ROOT,
		stdio: 'inherit',
	});
	if (r.status !== 0) process.exit(r.status ?? 1);
}
console.log(`refresh-touched-src-snapshots: done (${sorted.length} paths)`);