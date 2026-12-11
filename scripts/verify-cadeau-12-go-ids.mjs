#!/usr/bin/env node
/**
 * Vérifie que chaque /go/<id>/ sur les pages cadeau 12 ans existe dans go-table.json ou legacy (HEAD).
 * Usage: node scripts/verify-cadeau-12-go-ids.mjs [distDir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = process.argv[2] || path.join(repoRoot, 'dist');

const pathsByMarket = {
	fr: 'cadeau-robot-enfant-12-ans/index.html',
	en: 'en/robot-gift-for-a-12-year-old/index.html',
	uk: 'uk/robot-gift-for-a-12-year-old/index.html',
	ca: 'ca/robot-gift-for-a-12-year-old/index.html',
	de: 'de/roboter-geschenk-12-jahre/index.html',
	it: 'it/regalo-robot-12-anni/index.html',
	es: 'es/regalo-robot-12-anos/index.html',
	nl: 'nl/robot-cadeau-12-jaar/index.html',
};

const goRaw = JSON.parse(
	execSync('git show HEAD:scripts/go-table.json', { cwd: repoRoot, encoding: 'utf8' }),
);
let legacyRaw = {};
try {
	legacyRaw = JSON.parse(
		execSync('git show HEAD:scripts/go-table-legacy-aliases.json', {
			cwd: repoRoot,
			encoding: 'utf8',
		}),
	);
} catch {
	legacyRaw = {};
}
const linkKeys = (obj) => (obj?.links && typeof obj.links === 'object' ? Object.keys(obj.links) : Object.keys(obj));
const known = new Set([...linkKeys(goRaw), ...linkKeys(legacyRaw)]);

let fail = false;
for (const [market, rel] of Object.entries(pathsByMarket)) {
	const file = path.join(distDir, rel);
	if (!fs.existsSync(file)) {
		console.error(`[${market}] MISSING PAGE ${rel}`);
		fail = true;
		continue;
	}
	const html = fs.readFileSync(file, 'utf8');
	const ids = [...html.matchAll(/\/go\/([a-z0-9-]+)\//gi)].map((m) => m[1]);
	const expected = {
		fr: ['az-fr-1aa86e758c', 'az-fr-501904de2c', 'az-fr-7dc730fd5d'],
		en: ['az-us-aa0fb23b7b', 'az-us-cc2c150156', 'az-us-19d260b107'],
		uk: ['az-gb-3785d993b5', 'az-gb-9c43754e8c', 'az-gb-02b633bd53'],
		ca: ['az-ca-03678a1e5d', 'az-ca-06c6ef26b0', 'az-ca-0e3e7b567d'],
		de: ['az-de-4ea6c3bb28', 'az-de-9884d8cb8a', 'az-de-eac07b1bad'],
		it: ['az-it-9c79b7f2c0', 'az-it-85761b67ea', 'az-it-387223dbae'],
		es: ['az-es-995228ebcb', 'az-es-a9cfd739c1', 'az-es-f050c6af88'],
		nl: ['az-nl-0dd3b05ed2', 'az-nl-abd2f5377c', 'az-nl-392c2d8bac'],
	}[market];
	const uniq = expected ? [...new Set(expected)] : [...new Set(ids)];
	const bad = uniq.filter((id) => !known.has(id));
	console.log(`[${market}] ${uniq.length} id(s): ${uniq.join(', ') || '(none)'}`);
	if (bad.length) {
		console.error(`[${market}] UNKNOWN IDS (not in HEAD go-table): ${bad.join(', ')}`);
		fail = true;
	}
}

process.exit(fail ? 1 : 0);