#!/usr/bin/env node
/**
 * Compare les liens sortants dist vs page en ligne (href normalisés).
 */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const SITE = 'https://robot-educatif.info';
const DIST = path.join(process.cwd(), 'dist');

function normalizeHref(h) {
	try {
		if (h.startsWith('http')) return new URL(h).pathname + new URL(h).search;
		return h;
	} catch {
		return h;
	}
}

function extractHrefs(html) {
	const set = new Set();
	for (const m of html.matchAll(/\shref=["']([^"'#][^"']*)["']/gi)) {
		const h = normalizeHref(m[1].trim());
		if (h.startsWith('mailto:') || h.startsWith('javascript:')) continue;
		set.add(h);
	}
	return set;
}

function readDist(urlPath) {
	const f = path.join(DIST, urlPath.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
}

let totalLost = 0;
const rows = [];

for (const p of LOT_L04_RXM_PATHS) {
	const liveUrl = SITE + p;
	let liveHtml = '';
	try {
		liveHtml = await (await fetch(liveUrl, { redirect: 'follow' })).text();
	} catch (e) {
		rows.push({ p, error: String(e) });
		continue;
	}
	const distHtml = readDist(p);
	const liveH = extractHrefs(liveHtml);
	const distH = extractHrefs(distHtml);
	const lost = [...liveH].filter((h) => {
		if (!h.startsWith('/go/') && !h.includes('amazon.') && !h.startsWith('/domotique/') && !h.startsWith('/en/'))
			return false;
		return !distH.has(h) && ![...distH].some((d) => d.includes(h) || h.includes(d));
	});
	const goLost = lost.filter((h) => h.startsWith('/go/'));
	if (goLost.length) totalLost += goLost.length;
	rows.push({ p, live: liveH.size, dist: distH.size, goLost: goLost.length, sample: goLost.slice(0, 5) });
}

console.log(JSON.stringify({ totalGoLost: totalLost, rows }, null, 2));
process.exit(totalLost > 0 ? 1 : 0);