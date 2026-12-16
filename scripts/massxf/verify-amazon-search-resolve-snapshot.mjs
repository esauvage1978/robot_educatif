#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import snap from './amazon-search-resolve-snapshot.json' with { type: 'json' };
import { buildSearchAsinIndexWithMeta, resolveSearchQuery } from '../../src/lib/amazonSearchResolve.mjs';
import { listAmazonSearchProjectQueries, snapshotKey } from './amazon-search-project-queries.mjs';

const allowNull = new Set([
	snapshotKey('de', 'Wassersensor Modul analog Arduino'),
	snapshotKey('it', 'modulo sensore livello acqua analogico Arduino'),
]);

const { index, exactOnly } = buildSearchAsinIndexWithMeta();
const bad = [];
for (const { lang, query } of listAmazonSearchProjectQueries()) {
	const k = snapshotKey(lang, query);
	const expect = snap.resolutions[k];
	if (expect === undefined) {
		bad.push(`nouvelle requête ${k}`);
		continue;
	}
	const got = resolveSearchQuery(query, index, exactOnly);
	if (got === expect) continue;
	if (allowNull.has(k) && expect === 'B07474MMB5' && got == null) continue;
	bad.push(`${k}: ${expect}→${got}`);
}
if (bad.length) {
	console.error(bad.join('\n'));
	process.exit(1);
}
console.log(`${Object.keys(snap.resolutions).length} requêtes OK`);