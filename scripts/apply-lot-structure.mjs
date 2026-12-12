#!/usr/bin/env node
/**
 * Fusionne les champs structure d’un lot refonte dans le frontmatter des fichiers listés.
 * Usage: node scripts/apply-lot-structure.mjs --lot=l02|l04 [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L02_PATHS } from '../src/data/lotL02Frontmatter.mjs';
import { LOT_L04_PATHS } from '../src/data/lotL04Frontmatter.mjs';
import { stripLotL02Legacy } from './lot-l02-legacy-strip.mjs';
import { stripLotL04Legacy } from './lot-l04-legacy-strip.mjs';

const dryRun = process.argv.includes('--dry-run');
const lotArg = process.argv.find((a) => a.startsWith('--lot='));
const lot = lotArg?.split('=')[1] || process.env.LOT || 'l04';
const PATHS = lot === 'l02' ? LOT_L02_PATHS : LOT_L04_PATHS;
const stripLegacy = lot === 'l02' ? stripLotL02Legacy : stripLotL04Legacy;
const tag = lot.toUpperCase();

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

for (const [urlPath, cfg] of Object.entries(PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) {
		console.warn(`[${tag}] manquant: ${cfg.file} (${urlPath})`);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	raw = stripLegacy(raw, cfg.legacyStrip);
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
		console.log(`[${tag}] dry-run ${cfg.file}`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[${tag}] mis à jour ${cfg.file} (${urlPath})`);
}