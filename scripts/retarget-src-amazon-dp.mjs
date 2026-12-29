#!/usr/bin/env node
/**
 * Remplace les liens Amazon /dp/…?tag=… dans src/ par /go/az-…/ (go-table.json).
 * Usage: node scripts/retarget-src-amazon-dp.mjs [--write]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AMAZON_DP_RE, GoAmazonResolver } from './lib/go-amazon-resolve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const WRITE = process.argv.includes('--write');

const SKIP_FILES = new Set([
	path.join(SRC, 'data', 'product-image-sources.json'),
]);

function walk(dir, acc = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) {
			if (ent.name === 'catalog-owner' || ent.name === 'node_modules') continue;
			walk(p, acc);
		} else if (/\.(md|mdx|astro|mjs|ts|tsx|json)$/i.test(ent.name)) {
			acc.push(p);
		}
	}
	return acc;
}

const resolver = new GoAmazonResolver(WRITE);
let linkReplacements = 0;
let filesChanged = 0;
const unresolved = new Set();

function replaceInText(text) {
	return text.replace(AMAZON_DP_RE, (match) => {
		const resolved = resolver.resolveDpUrl(match);
		if (!resolved) {
			unresolved.add(match.slice(0, 120));
			return match;
		}
		linkReplacements++;
		return resolved.goPath;
	});
}

for (const file of walk(SRC)) {
	if (SKIP_FILES.has(file)) continue;
	const before = fs.readFileSync(file, 'utf8');
	if (!AMAZON_DP_RE.test(before)) continue;
	AMAZON_DP_RE.lastIndex = 0;
	const after = replaceInText(before);
	if (after !== before) {
		filesChanged++;
		if (WRITE) fs.writeFileSync(file, after, 'utf8');
	}
}

const tableSaved = WRITE ? resolver.saveTableIfDirty() : false;

console.log(
	JSON.stringify(
		{
			write: WRITE,
			linkReplacements,
			filesChanged,
			newGoTableEntries: resolver.newEntries,
			goTableSaved: tableSaved,
			unresolvedSamples: [...unresolved].slice(0, 10),
			unresolvedCount: unresolved.size,
		},
		null,
		2,
	),
);

if (!WRITE) {
	console.error('\nDry-run only. Re-run with --write to apply.');
	process.exit(unresolved.size > 0 ? 2 : 0);
}
if (unresolved.size > 0) process.exit(2);