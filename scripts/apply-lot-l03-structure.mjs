#!/usr/bin/env node
/**
 * Fusionne les champs structure du lot L03 dans le frontmatter des fichiers listés.
 * Usage: node scripts/apply-lot-l03-structure.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L03_PATHS } from '../src/data/lotL03Frontmatter.mjs';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

for (const [urlPath, cfg] of Object.entries(LOT_L03_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) {
		console.warn(`[L03] manquant: ${cfg.file} (${urlPath})`);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	if (cfg.stripSelectors?.length) {
		for (const sel of cfg.stripSelectors) {
			if (sel === 'nav.breadcrumb') raw = raw.replace(/<nav class="breadcrumb"[\s\S]*?<\/nav>\s*/i, '');
			if (sel === 'div.article-toc') raw = raw.replace(/<div class="article-toc"[\s\S]*?<\/div>\s*/i, '');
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
		heroImage: cfg.heroImage,
	};
	for (const [k, v] of Object.entries(merge)) {
		if (v !== undefined) parsed.data[k] = v;
	}
	if (cfg.faq?.length) {
		delete parsed.data.faqSchema;
	}
	const next = matter.stringify(parsed.content, parsed.data, { lineWidth: 120 });
	if (dryRun) {
		console.log(`[L03] dry-run ${cfg.file}`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[L03] mis à jour ${cfg.file} (${urlPath})`);
}