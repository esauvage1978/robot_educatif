#!/usr/bin/env node
/**
 * Échoue si un href pointant vers amazon.* (hors /go/) est présent dans les HTML de dist/.
 * Usage: node scripts/verify-zero-direct-amazon-dist.mjs [dist-dir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { relPosix } from './rel-posix.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

const DIRECT_HREF =
	/href\s*=\s*["']https?:\/\/(?:www\.)?amazon\.[a-z0-9.-]+[^"']*["']/gi;

const SKIP_REL_PREFIXES = ['go/', 'pagefind/'];

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

function shouldSkip(rel) {
	for (const pref of SKIP_REL_PREFIXES) {
		if (rel === pref.slice(0, -1) || rel.startsWith(pref)) return true;
	}
	return false;
}

if (!fs.existsSync(dist)) {
	console.error('[verify-zero-direct-amazon] dist manquant:', dist);
	process.exit(1);
}

/** @type {Map<string, number>} */
const pagesWithHits = new Map();
let totalHrefs = 0;
const samples = [];

for (const file of walkHtml(dist)) {
	const rel = relPosix(dist, file);
	if (shouldSkip(rel)) continue;
	const html = fs.readFileSync(file, 'utf8');
	let n = 0;
	for (const m of html.matchAll(DIRECT_HREF)) {
		n++;
		totalHrefs++;
		if (samples.length < 12) {
			samples.push({ page: rel, href: m[0].slice(0, 140) });
		}
	}
	if (n > 0) pagesWithHits.set(rel, n);
}

const report = {
	pagesWithDirectAmazonHref: pagesWithHits.size,
	directAmazonHrefCount: totalHrefs,
	samples,
};

console.log(JSON.stringify(report, null, 2));

if (pagesWithHits.size > 0) {
	console.error(
		`[verify-zero-direct-amazon] FAIL: ${pagesWithHits.size} page(s), ${totalHrefs} lien(s) amazon direct(s)`,
	);
	process.exit(1);
}

console.log('[verify-zero-direct-amazon] OK — 0 lien amazon direct dans dist');