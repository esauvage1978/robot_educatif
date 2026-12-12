#!/usr/bin/env node
/** Fuites techniques + rxm-prose dans le HTML (lots refonte). */
import fs from 'node:fs';
import path from 'node:path';
import { REFONTE_LOT_RXM_PATHS } from '../src/data/refonteLotRxmPaths.mjs';

import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';

const lotArg = process.argv.find((a) => a.startsWith('--lot='));
const lot = lotArg?.split('=')[1];
const PATHS = lot === 'l04' ? LOT_L04_RXM_PATHS : lot === 'l02' ? LOT_L02_RXM_PATHS : REFONTE_LOT_RXM_PATHS;

const DIST = path.join(process.cwd(), 'dist');
const NEEDLES = ['products.json', 'amazon-latest', 'gscIntent', 'TODO'];
const GO_TEXT = /(?<![\w-])\/go\/(?![\w-])/;

function strip(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]+>/g, ' ');
}

let bad = false;
let ok = 0;
for (const p of PATHS) {
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) {
		console.log('MISSING', p);
		bad = true;
		continue;
	}
	const raw = fs.readFileSync(f, 'utf8');
	const visible = strip(raw);
	for (const n of NEEDLES) {
		if (visible.includes(n)) {
			console.log('LEAK', p, n);
			bad = true;
		}
	}
	if (GO_TEXT.test(visible)) {
		console.log('LEAK', p, '/go/ as visible text');
		bad = true;
	}
	const hasSplit = raw.includes('rxm-prose-split') || raw.includes('rx-prose rxm-card');
	if (!hasSplit && !p.includes('rubrique/robots-aspirateurs')) {
		console.log('NO_RXM_PROSE', p);
		bad = true;
	} else {
		ok += 1;
	}
}
console.log(`checked ${PATHS.size} pages, ok ${ok}`);
process.exit(bad ? 1 : 0);