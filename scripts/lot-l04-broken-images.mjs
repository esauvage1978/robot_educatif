#!/usr/bin/env node
/** Vérifie que chaque src d’img des pages lot L04 existe sous dist (ou public). */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const DIST = path.join(process.cwd(), 'dist');
const PUBLIC = path.join(process.cwd(), 'public');

function existsAsset(src) {
	if (!src || src.startsWith('data:') || src.startsWith('http')) return true;
	let p = src.split('?')[0];
	if (p.startsWith('/_astro/')) {
		return fs.existsSync(path.join(DIST, p.replace(/^\//, '')));
	}
	if (p.startsWith('/')) p = p.slice(1);
	return fs.existsSync(path.join(DIST, p)) || fs.existsSync(path.join(PUBLIC, p));
}

function extractImgs(html) {
	const out = [];
	for (const m of html.matchAll(/\ssrc=["']([^"']+)["']/gi)) {
		out.push(m[1]);
	}
	for (const m of html.matchAll(/srcset=["']([^"']+)["']/gi)) {
		for (const part of m[1].split(',')) {
			const u = part.trim().split(/\s+/)[0];
			if (u) out.push(u);
		}
	}
	return out;
}

let bad = 0;
for (const urlPath of LOT_L04_RXM_PATHS) {
	const f = path.join(DIST, urlPath.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) {
		console.log('MISSING_PAGE', urlPath);
		bad++;
		continue;
	}
	const html = fs.readFileSync(f, 'utf8');
	for (const src of extractImgs(html)) {
		const norm = src.replace(/^\//, '').startsWith('site_vitrine')
			? src
			: src.startsWith('http')
				? null
				: src;
		if (!norm) continue;
		const check = norm.startsWith('/') ? norm : `/${norm}`;
		if (!existsAsset(check)) {
			console.log('BROKEN_IMG', urlPath, check);
			bad++;
		}
	}
}
process.exit(bad ? 1 : 0);