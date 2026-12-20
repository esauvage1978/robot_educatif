#!/usr/bin/env node
/**
 * Corrige les chemins relatifs images/_astro après massxf ou live-sync
 * (contenu ajouté sur dist/index → dist/fr-ca sans repasser par mirror-fr-to-fr-ca).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
	normalizeFrCaAssetPaths,
	relBaseFromDistHtml,
} from './mirror-fr-to-fr-ca.mjs';
import { resolve } from 'node:path';

const dist = process.argv[2] || 'dist';
const frCaRoot = join(dist, 'fr-ca');
if (!existsSync(frCaRoot)) {
	console.log('[fix-fr-ca-relative-assets] pas de dist/fr-ca — ignoré');
	process.exit(0);
}

function walkHtml(dir, out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walkHtml(p, out);
		else if (name.endsWith('.html')) out.push(p);
	}
	return out;
}

const distRoot = resolve(dist);
let patched = 0;
for (const file of walkHtml(frCaRoot)) {
	const before = readFileSync(file, 'utf8');
	const relBase = relBaseFromDistHtml(distRoot, file);
	const next = normalizeFrCaAssetPaths(before, relBase);
	if (next !== before) {
		writeFileSync(file, next);
		patched++;
	}
}
console.log(`[fix-fr-ca-relative-assets] ${patched} fichier(s) corrigé(s)`);