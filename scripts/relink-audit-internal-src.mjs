#!/usr/bin/env node
/**
 * Remplace dans src/ les liens internes listés dans auditInternalLinkReplacements.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	AUDIT_INTERNAL_LINK_REPLACEMENTS,
} from '../src/lib/auditInternalLinkReplacements.mjs';
import { DEBUTER_GUIDE_LOSER_SOURCE_PATH_FRAGMENTS } from '../src/lib/debuterGuideRedirectPaths.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcRoot = path.join(root, 'src');

const SKIP_DIR_FRAGMENTS = ['content/live-import', 'catalog-owner'];

const EXT = new Set(['.astro', '.md', '.mdx', '.mjs', '.js', '.json', '.ts']);

function shouldSkipFile(rel) {
	if (rel.endsWith('auditInternalLinkReplacements.mjs')) return true;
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

/** Variantes sans slash final pour les paires chemins absolus. */
function expandPairs(pairs) {
	const out = [];
	for (const [from, to] of pairs) {
		out.push([from, to]);
		if (from.startsWith('/') && from.endsWith('/') && from.length > 1) {
			const bare = from.slice(0, -1);
			out.push([bare, to]);
		}
	}
	return out;
}

const pairs = expandPairs(AUDIT_INTERNAL_LINK_REPLACEMENTS);
// Plus long d’abord pour éviter les remplacements partiels.
pairs.sort((a, b) => b[0].length - a[0].length);

let changed = 0;
for (const file of walk(srcRoot)) {
	const rel = path.relative(srcRoot, file);
	let text = fs.readFileSync(file, 'utf8');
	let next = text;
	for (const [from, to] of pairs) {
		if (!from.startsWith('/') || !next.includes(from)) continue;
		// Ne jamais altérer les chemins de fichiers statiques (/images/, /downloads/, …).
		const re = new RegExp(
			`(${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[)"'\\s>]|$)`,
			'g',
		);
		next = next.replace(re, to);
	}
	// /us/ → /en/ (301 en prod) : chemins internes absolus uniquement.
	if (!shouldSkipFile(rel)) {
		const usRe = /(?<=['"`(])\/us\//g;
		if (usRe.test(next)) {
			next = next.replace(/(?<=['"`(])\/us\//g, '/en/');
		}
	}
	if (next !== text) {
		fs.writeFileSync(file, next);
		changed++;
	}
}
console.log(`relink-audit-internal-src: ${changed} fichier(s) mis à jour`);