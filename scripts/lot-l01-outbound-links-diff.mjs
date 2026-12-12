#!/usr/bin/env node
/**
 * Compare les liens sortants (href) des pages L01 dans deux répertoires dist.
 * Usage:
 *   node scripts/lot-l01-outbound-links-diff.mjs --before dist-before --after dist
 * Sortie JSON : { lost: string[], gained: string[], byPath: {...} }
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS } from '../src/data/lotL01ComparatifReprisePaths.mjs';

const LOT_L01_COMPARATIF_PUBLIC_PATHS = [...LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS];

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function parseArgs() {
	const a = process.argv.slice(2);
	let before = '';
	let after = path.join(ROOT, 'dist');
	for (let i = 0; i < a.length; i++) {
		if (a[i] === '--before') before = a[++i];
		else if (a[i] === '--after') after = a[++i];
	}
	if (!before) {
		console.error('Usage: --before <dir> [--after dist]');
		process.exit(1);
	}
	return {
		before: path.resolve(before),
		after: path.resolve(after),
	};
}

const HREF_RE = /href\s*=\s*["']([^"']+)["']/gi;

function extractLinks(html) {
	const set = new Set();
	let m;
	while ((m = HREF_RE.exec(html))) {
		const h = m[1].trim();
		if (h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('javascript:')) continue;
		set.add(h);
	}
	return set;
}

function htmlFileForPublicPath(distRoot, urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(distRoot, rel, 'index.html');
}

function linksForDist(distRoot) {
	const byPath = {};
	for (const urlPath of LOT_L01_COMPARATIF_PUBLIC_PATHS) {
		const file = htmlFileForPublicPath(distRoot, urlPath);
		if (!fs.existsSync(file)) {
			byPath[urlPath] = { missing: true, links: [] };
			continue;
		}
		const html = fs.readFileSync(file, 'utf8');
		byPath[urlPath] = { missing: false, links: [...extractLinks(html)].sort() };
	}
	return byPath;
}

function isIgnorableHref(href) {
	if (href.startsWith('/fonts/') || href.endsWith('sitemap-index.xml')) return true;
	return false;
}

function asinsInHtml(html) {
	const set = new Set();
	const re = /\/dp\/([A-Z0-9]{10})/gi;
	let m;
	while ((m = re.exec(html))) set.add(m[1].toUpperCase());
	const goRe = /\/go\/[^"'\s]+/g;
	while ((m = goRe.exec(html))) {
		const asin = m[0].match(/([A-Z0-9]{10})/i);
		if (asin) set.add(asin[1].toUpperCase());
	}
	return set;
}

function normalizeForCompare(href) {
	if (href.includes('/dp/')) {
		const asin = href.match(/\/dp\/([A-Z0-9]{10})/i);
		if (asin) return `asin:${asin[1].toUpperCase()}`;
	}
	if (href.includes('/go/')) return href.split('?')[0];
	return href.split('?')[0];
}

const { before, after } = parseArgs();
const b = linksForDist(before);
const a = linksForDist(after);
const lost = [];
const gained = [];
const detail = {};

for (const urlPath of LOT_L01_COMPARATIF_PUBLIC_PATHS) {
	const beforeLinks = (b[urlPath]?.links || []).filter((h) => !isIgnorableHref(h));
	const afterLinks = (a[urlPath]?.links || []).filter((h) => !isIgnorableHref(h));
	const bl = new Set(beforeLinks.map(normalizeForCompare));
	const al = new Set(afterLinks.map(normalizeForCompare));
	const afterAsins = a[urlPath]?.missing
		? new Set()
		: asinsInHtml(fs.readFileSync(htmlFileForPublicPath(after, urlPath), 'utf8'));
	let pathLost = [...bl].filter((x) => {
		if (al.has(x)) return false;
		if (x.startsWith('asin:') && afterAsins.has(x.slice(5))) return false;
		return true;
	});
	const pathGained = [...al].filter((x) => !bl.has(x));
	if (pathLost.length || pathGained.length || b[urlPath]?.missing || a[urlPath]?.missing) {
		detail[urlPath] = {
			beforeMissing: Boolean(b[urlPath]?.missing),
			afterMissing: Boolean(a[urlPath]?.missing),
			lost: pathLost,
			gained: pathGained,
		};
	}
	for (const x of pathLost) lost.push(`${urlPath}\t${x}`);
	for (const x of pathGained) gained.push(`${urlPath}\t${x}`);
}

const report = {
	lostCount: lost.length,
	gainedCount: gained.length,
	lost,
	gained,
	byPath: detail,
};
const outFile = process.env.OUT || path.join(ROOT, 'lot-l01-links-diff.json');
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log(`[L01 links] lost=${lost.length} gained=${gained.length} → ${outFile}`);
if (lost.length) process.exit(2);