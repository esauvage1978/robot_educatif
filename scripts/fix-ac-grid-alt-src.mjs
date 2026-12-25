#!/usr/bin/env node
/**
 * Renseigne alt="" sur les vignettes ac-cover (titre du h3 frère).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const SKIP = ['content/live-import', 'catalog-owner'];

function walk(dir, out = []) {
	for (const name of fs.readdirSync(dir)) {
		if (SKIP.some((s) => name.includes(s))) continue;
		const p = path.join(dir, name);
		if (fs.statSync(p).isDirectory()) walk(p, out);
		else if (/\.(astro|md|mdx|html)$/.test(name)) out.push(p);
	}
	return out;
}

function strip(s) {
	return s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

let changed = 0;
for (const file of walk(root)) {
	let text = fs.readFileSync(file, 'utf8');
	if (!text.includes('ac-cover') || !text.includes('alt=""')) continue;
	const next = text.replace(
		/(<a class="ac"[^>]*>[\s\S]*?<div class="ac-cover">[\s\S]*?<img\b[^>]*?)alt=""([^>]*>[\s\S]*?<div class="ac-body">\s*<h3>)([\s\S]*?)(<\/h3>)/gi,
		(m, before, mid, title, end) => {
			const alt = strip(title).replace(/"/g, '&quot;');
			if (!alt) return m;
			return `${before}alt="${alt}"${mid}${title}${end}`;
		},
	);
	if (next !== text) {
		fs.writeFileSync(file, next);
		changed++;
	}
}
console.log(`fix-ac-grid-alt-src: ${changed} fichier(s)`);