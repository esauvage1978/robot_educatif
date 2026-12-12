#!/usr/bin/env node
/**
 * Détecte des phrases anglaises types des cartes smart-home sur pages non /en/|/uk/|/ca/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS } from '../src/data/lotL01ComparatifReprisePaths.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, process.env.DIST_DIR || 'dist');
const NEEDLES = [
	'Households that want Home Assistant',
	'Popular USB stick',
	'Rooms where PIR sensors miss',
	'First Matter accessories',
	'Confirm the exact listing title',
	'Affiliate link',
	'local hub',
	'Zigbee coordinator',
	'Matter plug',
];

const leaks = [];
for (const urlPath of LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS) {
	if (/^\/(en|uk|ca)\//.test(urlPath) || urlPath.startsWith('/domotique/') === false && !urlPath.match(/^\/(de|es|it|nl|fr)/) && !urlPath.startsWith('/c-') && !urlPath.startsWith('/mbot2')) continue;
	if (/^\/(en|uk|ca)\//.test(urlPath)) continue;
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	const file = path.join(DIST, rel, 'index.html');
	if (!fs.existsSync(file)) continue;
	const html = fs.readFileSync(file, 'utf8');
	for (const n of NEEDLES) {
		if (html.includes(n)) leaks.push(`${urlPath}\t${n}`);
	}
}
const out = path.join(ROOT, 'lot-l01-english-leaks.json');
fs.writeFileSync(out, JSON.stringify({ count: leaks.length, leaks }, null, 2));
console.log(`[L01 en-leaks] ${leaks.length} → ${out}`);
if (leaks.length) process.exit(2);