#!/usr/bin/env node
/**
 * Fusionne les champs structure du lot L02 dans le frontmatter des fichiers listés.
 * Usage: node scripts/apply-lot-l02-structure.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L02_PATHS } from '../src/data/lotL02Frontmatter.mjs';
import { stripLotL02Legacy } from './lot-l02-legacy-strip.mjs';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

for (const [urlPath, cfg] of Object.entries(LOT_L02_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) {
		console.warn(`[L02] manquant: ${cfg.file} (${urlPath})`);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	raw = stripLotL02Legacy(raw, cfg.legacyStrip);
	const parsed = matter(raw);
	const merge = {
		answer30: cfg.answer30,
		points: cfg.points,
		pointsIntro: cfg.pointsIntro,
		conclusion: cfg.conclusion,
		faq: cfg.faq,
		structureSkip: cfg.structureSkip,
	};
	if (cfg.heroImage) merge.heroImage = cfg.heroImage;
	for (const [k, v] of Object.entries(merge)) {
		if (v !== undefined) parsed.data[k] = v;
	}
	const next = matter.stringify(parsed.content, parsed.data, { lineWidth: 120 });
	if (dryRun) {
		console.log(`[L02] dry-run ${cfg.file}`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[L02] mis à jour ${cfg.file} (${urlPath})`);
}