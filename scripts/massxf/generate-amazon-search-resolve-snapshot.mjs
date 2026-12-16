#!/usr/bin/env node
/** Génère scripts/massxf/amazon-search-resolve-snapshot.json (baseline 43b247b). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'amazon-search-resolve-snapshot.json');
const worker = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dump-amazon-search-resolve-snapshot.mjs');

const REF = '43b247b';
const resolvePath = path.join(root, 'src/lib/amazonSearchResolve.mjs');
const asinPath = path.join(root, 'src/data/amazon-search-asin.json');
const curR = fs.readFileSync(resolvePath, 'utf8');
const curA = fs.readFileSync(asinPath, 'utf8');

const rOut = spawnSync('git', ['show', `${REF}:src/lib/amazonSearchResolve.mjs`], { cwd: root, encoding: 'utf8' });
const aOut = spawnSync('git', ['show', `${REF}:src/data/amazon-search-asin.json`], { cwd: root, encoding: 'utf8' });
if (rOut.status !== 0 || aOut.status !== 0) throw new Error(`git show ${REF} failed`);
fs.writeFileSync(resolvePath, rOut.stdout);
fs.writeFileSync(asinPath, aOut.stdout);

const run = spawnSync(process.execPath, [worker], { cwd: root, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
fs.writeFileSync(resolvePath, curR);
fs.writeFileSync(asinPath, curA);

if (run.status !== 0) {
	console.error(run.stderr || run.stdout);
	process.exit(run.status || 1);
}

const resolutions = JSON.parse(run.stdout);
const payload = {
	baseRef: REF,
	note: 'Résolutions resolveSearchQuery pour requêtes projets ; seuls DE/IT water-leak peuvent devenir null après exactOnly ES.',
	resolutions,
};

fs.writeFileSync(out, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log('wrote', path.relative(root, out), Object.keys(resolutions).length, 'entries');