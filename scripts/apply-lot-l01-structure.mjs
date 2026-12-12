#!/usr/bin/env node
/**
 * Fusionne les champs structure du lot L01 dans le frontmatter des fichiers listés.
 * Usage: node scripts/apply-lot-l01-structure.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { LOT_L01_PATHS } from '../src/data/lotL01Frontmatter.mjs';

const dryRun = process.argv.includes('--dry-run');
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

for (const [urlPath, cfg] of Object.entries(LOT_L01_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) {
		console.warn(`[L01] manquant: ${cfg.file} (${urlPath})`);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	if (cfg.stripSelectors?.length) {
		for (const sel of cfg.stripSelectors) {
			if (sel === 'nav.breadcrumb') raw = raw.replace(/<nav class="breadcrumb"[\s\S]*?<\/nav>\s*/i, '');
			if (sel === 'div.article-toc') raw = raw.replace(/<div class="article-toc"[\s\S]*?<\/div>\s*/i, '');
			if (sel === 'blockquote.direct-answer')
				raw = raw.replace(/^> \*\*Direct answer[\s\S]*?\n\n/m, '');
		}
	}
	const parsed = matter(raw);
	const merge = {
		answer30: cfg.answer30,
		points: cfg.points,
		pointsIntro: cfg.pointsIntro,
		conclusion: cfg.conclusion,
		faq: cfg.faq,
		structureSkip: cfg.structureSkip,
	};
	for (const [k, v] of Object.entries(merge)) {
		if (v !== undefined) parsed.data[k] = v;
	}
	const next = matter.stringify(parsed.content, parsed.data, { lineWidth: 120 });
	if (dryRun) {
		console.log(`[L01] dry-run ${cfg.file}`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[L01] mis à jour ${cfg.file} (${urlPath})`);
}