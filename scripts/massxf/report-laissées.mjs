#!/usr/bin/env node
/**
 * Synthèse des pages « laissee » dans massxf-rapport.json (postbuild).
 * Usage: node scripts/massxf/report-laissées.mjs [rapport.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const reportPath = path.resolve(process.argv[2] || path.join(ROOT, 'massxf-rapport.json'));

const rep = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const left = rep.filter((r) => r.statut === 'laissee');

const byReason = new Map();
for (const r of left) {
	const key = (r.raison || '(vide)').split(' : ')[0];
	if (!byReason.has(key)) byReason.set(key, []);
	byReason.get(key).push(r);
}

console.log(JSON.stringify({ total: rep.length, laissee: left.length, buckets: [...byReason.entries()].map(([k, v]) => ({ reason: k, count: v.length })) }, null, 2));

if (left.length && process.argv.includes('--urls')) {
	for (const r of left) console.log(r.url);
}