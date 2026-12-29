#!/usr/bin/env node
/**
 * Remplace dans src/ les liens internes vers les anciennes URL « guide complet » domotique.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	DEBUTER_GUIDE_INTERNAL_REPLACEMENTS,
	DEBUTER_GUIDE_LOSER_SOURCE_PATH_FRAGMENTS,
} from '../src/lib/debuterGuideRedirectPaths.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcRoot = path.join(root, 'src');

const SKIP_DIR_FRAGMENTS = ['content/live-import', 'catalog-owner'];

const EXT = new Set(['.astro', '.md', '.mdx', '.mjs', '.js', '.json']);

function shouldSkipFile(rel) {
	if (rel.endsWith('debuterGuideRedirectPaths.mjs')) return true;
	if (DEBUTER_GUIDE_LOSER_SOURCE_PATH_FRAGMENTS.some((f) => rel.includes(f))) return true;
	return SKIP_DIR_FRAGMENTS.some((d) => rel.includes(d));
}

function walk(dir, out = []) {
	for (const name of fs.readdirSync(dir)) {
		const p = path.join(dir, name);
		const rel = path.relative(srcRoot, p);
		if (fs.statSync(p).isDirectory()) {
			if (!SKIP_DIR_FRAGMENTS.some((d) => rel === d || rel.startsWith(`${d}/`))) walk(p, out);
		} else if (EXT.has(path.extname(name)) && !shouldSkipFile(rel)) {
			out.push(p);
		}
	}
	return out;
}

let changed = 0;
for (const file of walk(srcRoot)) {
	let text = fs.readFileSync(file, 'utf8');
	let next = text;
	for (const [from, to] of DEBUTER_GUIDE_INTERNAL_REPLACEMENTS) {
		if (next.includes(from)) next = next.split(from).join(to);
	}
	if (next !== text) {
		fs.writeFileSync(file, next);
		changed++;
	}
}
console.log(`relink-debuter-guides-src: ${changed} fichier(s) mis à jour`);