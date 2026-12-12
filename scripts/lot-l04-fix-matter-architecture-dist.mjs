#!/usr/bin/env node
/** Remplace toute référence au SVG Matter architecture par PNG raster dans dist. */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const FROM = /architecture-matter-thread-zigbee-wifi-2027\.svg/gi;
const TO = 'architecture-matter-thread-zigbee-wifi-2027.png';

let n = 0;
function walk(dir) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walk(p);
		else if (ent.name === 'index.html' && p.includes('matter-thread')) {
			let s = fs.readFileSync(p, 'utf8');
			if (!FROM.test(s)) continue;
			FROM.lastIndex = 0;
			const next = s.replace(FROM, TO);
			if (next !== s) {
				fs.writeFileSync(p, next);
				n++;
			}
		}
	}
}
walk(DIST);
console.log(`lot-l04-fix-matter-architecture-dist: ${n} html`);