#!/usr/bin/env node
/**
 * Échec si un gabarit duel de/es/it/nl reprend trop de chaînes de texte identiques à en.ts.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const duelsDir = path.join(root, 'src/data/guideTemplates/duels');
const LOCALES = ['de', 'es', 'it', 'nl'];

const MAX_RATIO = 0.22;
const MIN_STRING_LEN = 14;

function extractStrings(src) {
	const out = new Set();
	const re = /'([^'\\]{14,})'|"([^"\\]{14,})"/g;
	let m;
	while ((m = re.exec(src))) {
		const s = (m[1] ?? m[2]).trim();
		if (s.length < MIN_STRING_LEN) continue;
		if (/^\/(go|images|en\/|de\/|es\/|it\/|nl\/|domotique)/.test(s)) continue;
		if (/^https?:\/\//.test(s)) continue;
		if (/^[A-Z0-9]{10}$/.test(s)) continue;
		if (/^B0[A-Z0-9]{8}$/.test(s)) continue;
		if (/^(learn|puzzle|screen|family|battery|shield|age|clock)$/.test(s)) continue;
		if (/^Makeblock |^Thymio |^Homey |^Sphero /.test(s)) continue;
		out.add(s);
	}
	return out;
}

function identicalRatio(localeSrc, enSrc) {
	const enSet = extractStrings(enSrc);
	const locSet = extractStrings(localeSrc);
	if (!locSet.size) return 0;
	let same = 0;
	for (const s of locSet) {
		if (enSet.has(s)) same += 1;
	}
	return same / locSet.size;
}

const folders = fs.readdirSync(duelsDir, { withFileTypes: true }).filter((d) => d.isDirectory());

let checked = 0;
const failures = [];

for (const dir of folders) {
	const enPath = path.join(duelsDir, dir.name, 'en.ts');
	if (!fs.existsSync(enPath)) continue;
	const enSrc = fs.readFileSync(enPath, 'utf8');

	for (const locale of LOCALES) {
		const file = path.join(duelsDir, dir.name, `${locale}.ts`);
		if (!fs.existsSync(file)) continue;
		const src = fs.readFileSync(file, 'utf8');
		const ratio = identicalRatio(src, enSrc);
		checked += 1;
		if (ratio > MAX_RATIO) {
			failures.push(
				`${dir.name}/${locale}.ts → ${(ratio * 100).toFixed(1)} % chaînes identiques à en.ts (max ${MAX_RATIO * 100} %)`,
			);
		}
	}
}

if (failures.length) {
	console.error('[check-duel-guide-locales] Échec — gabarits trop proches de en.ts :');
	for (const f of failures) console.error('  -', f);
	process.exit(1);
}
console.log(`[check-duel-guide-locales] OK — ${checked} fichiers de/es/it/nl.`);