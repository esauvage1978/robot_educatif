#!/usr/bin/env node
/**
 * Compare les liens sortants (href) dans dist pour le lot L02 avant/après refonte.
 * Usage:
 *   node scripts/phase1-l02-link-diff.mjs --baseline-dir /tmp/l02-baseline-dist/dist
 *   node scripts/phase1-l02-link-diff.mjs --after-dir dist
 *   node scripts/phase1-l02-link-diff.mjs --baseline-dir A --after-dir B
 */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';

function arg(name, fallback) {
	const i = process.argv.indexOf(name);
	return i >= 0 ? process.argv[i + 1] : fallback;
}

const baselineDir = arg('--baseline-dir', '');
const afterDir = arg('--after-dir', path.join(process.cwd(), 'dist'));
const outFile = arg('--out', '/cursor/stores/self/modele-5ans-phase1/l02-link-diff.json');

/** @param {string} html */
function extractHrefs(html) {
	const set = new Set();
	for (const m of html.matchAll(/\shref=["']([^"'#][^"']*)["']/gi)) {
		let h = m[1].trim();
		if (h.startsWith('mailto:') || h.startsWith('javascript:')) continue;
		if (h.includes('.woff') || h.includes('sitemap')) continue;
		if (h.startsWith('../') || h.startsWith('../../')) continue;
		set.add(h);
	}
	return set;
}

function readPageLinks(distRoot, urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	const candidates = [
		path.join(distRoot, rel, 'index.html'),
		path.join(distRoot, rel + '.html'),
	];
	for (const f of candidates) {
		if (fs.existsSync(f)) {
			return { file: f, links: extractHrefs(fs.readFileSync(f, 'utf8')) };
		}
	}
	return { file: null, links: new Set() };
}

function loadDist(distRoot) {
	/** @type {Record<string, string[]>} */
	const map = {};
	for (const p of LOT_L02_RXM_PATHS) {
		const { file, links } = readPageLinks(distRoot, p);
		map[p] = { file, links: [...links].sort() };
	}
	return map;
}

if (!baselineDir || !fs.existsSync(baselineDir)) {
	console.error('Missing --baseline-dir with built dist from commit avant L02');
	process.exit(1);
}
if (!fs.existsSync(afterDir)) {
	console.error('Missing after dist at', afterDir);
	process.exit(1);
}

const before = loadDist(baselineDir);
const after = loadDist(afterDir);

/** @type {{ path: string, lost: string[], gained: string[] }[]} */
const pages = [];
let totalLost = 0;

for (const p of LOT_L02_RXM_PATHS) {
	const b = new Set(before[p]?.links || []);
	const a = new Set(after[p]?.links || []);
	const lost = [...b].filter((x) => !a.has(x));
	const gained = [...a].filter((x) => !b.has(x));
	totalLost += lost.length;
	pages.push({ path: p, lost, gained });
}

const report = {
	generatedAt: new Date().toISOString(),
	baselineDir,
	afterDir,
	totalLost,
	pages,
};
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log(`phase1-l02-link-diff: ${totalLost} lien(s) perdu(s) — ${outFile}`);
if (totalLost > 0) {
	for (const pg of pages.filter((x) => x.lost.length)) {
		console.log(pg.path, pg.lost.slice(0, 8).join(', '), pg.lost.length > 8 ? '…' : '');
	}
	process.exit(1);
}