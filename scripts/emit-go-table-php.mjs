#!/usr/bin/env node
/**
 * Régénère dist/go-table.php depuis scripts/go-table.json (sans réécrire le HTML).
 * À lancer après live-sync ou toute étape qui pourrait écraser go-table.php.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dist = path.resolve(args.find((a) => !a.startsWith('--')) || 'dist');
const opt = (k, d) => {
	const i = args.indexOf('--' + k);
	return i >= 0 ? args[i + 1] : d;
};
const SITE = opt('site', 'robot-educatif.info');
const TABLE_FILE = path.resolve(opt('table', path.join(ROOT, 'scripts/go-table.json')));

if (!fs.existsSync(TABLE_FILE)) {
	console.error('[emit-go-table-php] table introuvable :', TABLE_FILE);
	process.exit(1);
}
if (!fs.existsSync(dist)) {
	console.error('[emit-go-table-php] dist introuvable :', dist);
	process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(TABLE_FILE, 'utf8'));
const links = raw.links || raw;
const allIds = Object.keys(links).sort();

function phpStr(s) {
	return "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}
function phpArr(o) {
	const row = { ...o };
	delete row.legacyAlias;
	return (
		'[' +
		Object.entries(row)
			.map(([k, v]) => phpStr(k) + ' => ' + phpStr(v))
			.join(', ') +
		']'
	);
}

const php =
	'<?php\n// Généré par emit-go-table-php.mjs le ' +
	new Date().toISOString() +
	' pour ' +
	SITE +
	' — NE PAS MODIFIER À LA MAIN\nif (!defined(\'GO_LINKS\')) { http_response_code(404); exit; }\nreturn ' +
	'[\n' +
	allIds.map((id) => '  ' + JSON.stringify(id).replace(/\$/g, '\\$') + ' => ' + phpArr(links[id])).join(',\n') +
	'\n];\n';

const out = path.join(dist, 'go-table.php');
fs.writeFileSync(out, php);
console.log(`[emit-go-table-php] ${allIds.length} ids → ${path.relative(ROOT, out)}`);