#!/usr/bin/env node
/**
 * Lot L03 : retire sommaire « Sur cette page » et bloc « Repères et liens utiles »
 * (plus blocs l03-preserved-*). Les ancres # restent sur les h2 du corps.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L03_PATHS } from '../src/data/lotL03Frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function cleanBody(body) {
	let out = body;
	out = out.replace(/<!-- l03-preserved-outbound-links -->\s*\n?/g, '');
	out = out.replace(/<nav class="article-inpage-nav"[\s\S]*?<\/nav>\s*\n*/gi, '');
	out = out.replace(
		/^### Repères et liens utiles\s*\n+(?:- \[[^\n]+\n)+/gm,
		'',
	);
	out = out.replace(/<div class="l03-preserved-links" hidden>[\s\S]*?<\/div>\s*\n*/gi, '');
	out = out.replace(/<div class="l03-mirror-go-links" hidden>[\s\S]*?<\/div>\s*\n*/gi, '');
	out = out.replace(/\n{3,}/g, '\n\n');
	return out.trimStart();
}

let changed = 0;
for (const [, cfg] of Object.entries(LOT_L03_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) continue;
	const raw = fs.readFileSync(filePath, 'utf8');
	const parsed = matter(raw);
	const next = cleanBody(parsed.content);
	if (next === parsed.content) continue;
	fs.writeFileSync(filePath, matter.stringify(next, parsed.data, { lineWidth: 120 }));
	console.log('[clean-l03]', cfg.file);
	changed += 1;
}
console.log('[clean-l03] fichiers modifiés:', changed);