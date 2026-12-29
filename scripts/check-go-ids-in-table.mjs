#!/usr/bin/env node
/**
 * Échoue si un lien /go/<id>/ du dist HTML n'existe pas dans dist/go-table.php.
 *
 * Usage: node scripts/check-go-ids-in-table.mjs [dist]
 */
import fs from 'node:fs';
import path from 'node:path';
import { relPosix } from './rel-posix.mjs';

const dist = path.resolve(process.argv[2] || 'dist');
const GO_ID_RE = /\/go\/([a-z0-9-]{4,40})\//gi;
const TABLE_ID_RE = /['"]([a-z0-9-]{4,40})['"]\s*=>/g;

const tablePath = path.join(dist, 'go-table.php');
if (!fs.existsSync(dist)) {
	console.error(`[check-go-ids-in-table] Dossier introuvable : ${dist}`);
	process.exit(1);
}
if (!fs.existsSync(tablePath)) {
	console.error('[check-go-ids-in-table] dist/go-table.php absent');
	process.exit(1);
}

const tableBody = fs.readFileSync(tablePath, 'utf8');
const tableIds = new Set();
let m;
while ((m = TABLE_ID_RE.exec(tableBody)) !== null) tableIds.add(m[1]);

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

/** id -> Set of dist-relative paths */
const refs = new Map();

for (const htmlFile of walkHtml(dist)) {
	const rel = relPosix(dist, htmlFile);
	const html = fs.readFileSync(htmlFile, 'utf8');
	GO_ID_RE.lastIndex = 0;
	let hit;
	while ((hit = GO_ID_RE.exec(html)) !== null) {
		const id = hit[1].toLowerCase();
		if (!refs.has(id)) refs.set(id, new Set());
		refs.get(id).add(rel);
	}
}

const missing = [];
for (const [id, pages] of [...refs.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
	if (!tableIds.has(id)) missing.push({ id, pages: [...pages].sort() });
}

console.log(
	JSON.stringify(
		{
			dist: dist.replace(/\\/g, '/'),
			tableIds: tableIds.size,
			referencedGoIds: refs.size,
			missingCount: missing.length,
		},
		null,
		2,
	),
);

if (missing.length) {
	console.error(`[check-go-ids-in-table] ${missing.length} id(s) /go/ absent(s) de go-table.php :`);
	for (const { id, pages } of missing) {
		console.error(`  ${id}:`);
		for (const p of pages.slice(0, 8)) console.error(`    - ${p}`);
		if (pages.length > 8) console.error(`    … et ${pages.length - 8} autre(s)`);
	}
	process.exit(1);
}