#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const DIST = path.join(process.cwd(), 'dist');
let bad = 0;
for (const p of LOT_L04_RXM_PATHS) {
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) continue;
	const html = fs.readFileSync(f, 'utf8');
	if (html.includes('&amp;amp;')) {
		console.log('AMP_DOUBLE', p);
		bad++;
	}
	for (const m of html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/gi)) {
		const t = m[1].replace(/<[^>]+>/g, '');
		if (t.includes('&amp;')) {
			console.log('AMP_VISIBLE_FAQ_SUMMARY', p, t.slice(0, 80));
			bad++;
		}
	}
}
process.exit(bad ? 1 : 0);