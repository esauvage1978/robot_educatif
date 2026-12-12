#!/usr/bin/env node
/**
 * Vérifie que chaque URL Amazon dans scripts/go-table.json porte le tag du marché (robot_educatif).
 * Usage: node scripts/verify-amazon-affiliate-tags.mjs [--fix]
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	assertAmazonUrlsTagged,
	migrateGoTableFile,
} from './lib/amazon-affiliate-tags.mjs';
import fs from 'node:fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const TABLE = path.join(here, 'go-table.json');
const fix = process.argv.includes('--fix');

if (fix) {
	const { changed } = migrateGoTableFile(TABLE, { fix: true });
	console.log(`[verify-amazon-tags] go-table.json : ${changed} entrées retaguées`);
}

const data = JSON.parse(fs.readFileSync(TABLE, 'utf8'));
const links = data.links || data;
assertAmazonUrlsTagged(links);
console.log(`[verify-amazon-tags] OK — ${Object.keys(links).length} ids, tags marché conformes`);