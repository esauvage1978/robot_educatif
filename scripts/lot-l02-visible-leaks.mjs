#!/usr/bin/env node
/** Fuites techniques dans le HTML visible (lot L02). */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';

const DIST = path.join(process.cwd(), 'dist');
const NEEDLES = ['products.json', 'amazon-latest', 'gscIntent', 'TODO', 'gsc-intent'];
const NEEDLES_RXM_TEXT = ['rxmVisual', 'catalog-pilot']; // classes OK; text leaks only

function strip(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]+>/g, ' ');
}

let bad = false;
for (const p of LOT_L02_RXM_PATHS) {
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) {
		console.log('MISSING', p);
		bad = true;
		continue;
	}
	const visible = strip(fs.readFileSync(f, 'utf8'));
	for (const n of NEEDLES) {
		if (visible.includes(n)) {
			console.log('LEAK', p, n);
			bad = true;
		}
	}
	for (const n of NEEDLES_RXM_TEXT) {
		if (visible.includes(n)) {
			console.log('LEAK', p, n);
			bad = true;
		}
	}
	const hasSplit = fs.readFileSync(f, 'utf8').includes('rxm-prose-split');
	const hasCard = fs.readFileSync(f, 'utf8').includes('rx-prose rxm-card');
	if (!hasSplit || !hasCard) {
		console.log('NO_RXM_PROSE', p, { hasSplit, hasCard });
		bad = true;
	}
}
console.log(bad ? 'FAIL' : 'OK');
process.exit(bad ? 1 : 0);