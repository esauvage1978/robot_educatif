#!/usr/bin/env node
/**
 * Lit lots.csv (lot L01-comparatif-reprise-CD) et génère src/data/lotL01ComparatifReprisePaths.mjs
 * Usage: node scripts/generate-lot-l01-comparatif-paths.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV =
	process.env.LOT_CSV ||
	path.join('/cursor/stores/bot/re-modele-5ans/lots.csv');
const OUT = path.join(ROOT, 'src/data/lotL01ComparatifReprisePaths.mjs');
const LOT = 'L01-comparatif-reprise-CD';

function parseCsv(text) {
	const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
	const header = lines[0].split(',');
	const rows = [];
	for (let i = 1; i < lines.length; i++) {
		if (!lines[i].trim()) continue;
		const cols = [];
		let cur = '';
		let q = false;
		for (const ch of lines[i]) {
			if (ch === '"') {
				q = !q;
				continue;
			}
			if (ch === ',' && !q) {
				cols.push(cur);
				cur = '';
				continue;
			}
			cur += ch;
		}
		cols.push(cur);
		const row = {};
		header.forEach((h, j) => {
			row[h.trim()] = (cols[j] || '').trim();
		});
		rows.push(row);
	}
	return rows;
}

function urlPath(url) {
	try {
		let p = new URL(url).pathname;
		if (!p.endsWith('/')) p += '/';
		return p;
	} catch {
		return '';
	}
}

function sourceRel(raw) {
	if (!raw || raw.startsWith('donnees')) return '';
	const m = raw.match(/src\/[^\s,]+/);
	return m ? m[0] : '';
}

const csv = fs.readFileSync(CSV, 'utf8');
const rows = parseCsv(csv).filter((r) => r.lot === LOT);
const publicPaths = [];
const sourceFiles = [];
const byPath = {};

for (const r of rows) {
	const p = urlPath(r.url);
	if (!p) continue;
	publicPaths.push(p);
	const rel = sourceRel(r.fichier_source);
	byPath[p] = { lang: r.langue, file: rel || null, blocs: r.blocs_manquants || '' };
	if (rel && fs.existsSync(path.join(ROOT, rel))) sourceFiles.push(rel.replace(/\\/g, '/'));
}

const uniqPaths = [...new Set(publicPaths)].sort();
const uniqSources = [...new Set(sourceFiles)].sort();

const body = `/** Généré par scripts/generate-lot-l01-comparatif-paths.mjs — ne pas éditer à la main. */
export const LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS = new Set(${JSON.stringify(uniqPaths, null, '\t')});

export const LOT_L01_COMPARATIF_REPRISE_SOURCES = ${JSON.stringify(uniqSources, null, '\t')};

export const LOT_L01_COMPARATIF_REPRISE_META = ${JSON.stringify(byPath, null, '\t')};

export function normalizeLotL01Path(pathname = '') {
\treturn (pathname || '')
\t\t.replace(/^\\/site_vitrine\\/robot_educatif/, '')
\t\t.replace(/\\/$/, '')
\t\t+ '/';
}

export function isLotL01ComparatifReprisePath(pathname) {
\treturn LOT_L01_COMPARATIF_REPRISE_PUBLIC_PATHS.has(normalizeLotL01Path(pathname));
}

export function isLotL01RxmSourceFile(absOrRelPath) {
\tconst p = String(absOrRelPath || '').replace(/\\\\/g, '/');
\treturn LOT_L01_COMPARATIF_REPRISE_SOURCES.some((rel) => p.endsWith(rel));
}
`;

fs.writeFileSync(OUT, body);
console.log(`Wrote ${OUT}: ${uniqPaths.length} paths, ${uniqSources.length} source files`);