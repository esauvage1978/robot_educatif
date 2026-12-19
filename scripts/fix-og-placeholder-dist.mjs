#!/usr/bin/env node
/** Remplace les og:image / twitter:image blog-placeholder-1 par l’image hero du site. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(process.argv[2] || 'dist');
const FALLBACK = 'https://robot-educatif.info/mbot2-hero-v2.webp';
const RE = /blog-placeholder-1[^"'\s]*/gi;

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

let files = 0;
let replaces = 0;
for (const file of walkHtml(dist)) {
	let html = fs.readFileSync(file, 'utf8');
	if (!RE.test(html)) continue;
	const next = html.replace(RE, FALLBACK);
	if (next === html) continue;
	fs.writeFileSync(file, next);
	files++;
	replaces += (html.match(RE) || []).length;
}
console.log(`fix-og-placeholder-dist: ${files} file(s), ~${replaces} substitution(s)`);