#!/usr/bin/env node
/**
 * Compare les liens sortants (href) dans dist entre un baseline et le build courant.
 * Usage: node scripts/lot-refonte-link-diff.mjs --lot=l04 --baseline=/path/to/dist-before
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const lotArg = process.argv.find((a) => a.startsWith('--lot='));
const lot = lotArg?.split('=')[1] || 'l04';
const baselineArg = process.argv.find((a) => a.startsWith('--baseline='));
const baselineRoot = baselineArg?.split('=')[1];
const currentRoot = path.join(ROOT, 'dist');

const PATHS = lot === 'l02' ? LOT_L02_RXM_PATHS : LOT_L04_RXM_PATHS;

function htmlPathsForUrl(urlPath) {
	const clean = urlPath.replace(/^\/|\/$/g, '');
	return [
		path.join('domotique', clean, 'index.html'),
		path.join(clean, 'index.html'),
		path.join('en', clean.replace(/^en\//, ''), 'index.html'),
	];
}

function findHtml(urlPath) {
	const tries = [
		path.join(currentRoot, urlPath.replace(/^\/|\/$/g, ''), 'index.html'),
		path.join(currentRoot, urlPath.replace(/^\//, '').replace(/\/$/, ''), 'index.html'),
	];
	for (const p of tries) {
		if (fs.existsSync(p)) return p;
	}
	for (const rel of htmlPathsForUrl(urlPath)) {
		const p = path.join(currentRoot, rel);
		if (fs.existsSync(p)) return p;
	}
	return null;
}

function findBaselineHtml(urlPath) {
	if (!baselineRoot) return null;
	const tries = [
		path.join(baselineRoot, urlPath.replace(/^\/|\/$/g, ''), 'index.html'),
		path.join(baselineRoot, urlPath.replace(/^\//, '').replace(/\/$/, ''), 'index.html'),
	];
	for (const p of tries) {
		if (fs.existsSync(p)) return p;
	}
	return null;
}

const HREF_RE = /href\s*=\s*["']([^"']+)["']/gi;

function extractHrefs(file) {
	if (!file || !fs.existsSync(file)) return new Set();
	const html = fs.readFileSync(file, 'utf8');
	const out = new Set();
	let m;
	while ((m = HREF_RE.exec(html))) {
		const h = m[1].trim();
		if (h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('javascript:')) continue;
		out.add(h);
	}
	return out;
}

let totalLost = 0;
const report = [];

for (const urlPath of PATHS) {
	const cur = findHtml(urlPath);
	const base = findBaselineHtml(urlPath);
	if (!cur) {
		report.push({ urlPath, status: 'missing-current' });
		continue;
	}
	const curH = extractHrefs(cur);
	if (!base) {
		report.push({ urlPath, status: 'no-baseline', count: curH.size });
		continue;
	}
	const baseH = extractHrefs(base);
	const lost = [...baseH].filter((h) => !curH.has(h));
	if (lost.length) totalLost += lost.length;
	report.push({ urlPath, lost: lost.length, lostSample: lost.slice(0, 8) });
}

console.log(JSON.stringify({ lot, totalLost, pages: report.length, report }, null, 2));
process.exit(totalLost > 0 ? 1 : 0);