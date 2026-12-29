#!/usr/bin/env node
/**
 * Échec si un gabarit duel de/es/it/nl a encore un h1 ou lede manifestement en anglais.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const duelsDir = path.join(root, 'src/data/guideTemplates/duels');
const LOCALES = ['de', 'es', 'it', 'nl'];

const EN_MARKERS = [
	/\bwhich\b/i,
	/\bshould you\b/i,
	/\bthis duel\b/i,
	/\bwrites about\b/i,
	/\bthe 30-second answer\b/i,
	/\bfits your home\b/i,
	/\bpick the\b/i,
	/\bchoose the\b/i,
];

const folders = fs.readdirSync(duelsDir, { withFileTypes: true }).filter((d) => d.isDirectory());

let checked = 0;
const failures = [];

for (const dir of folders) {
	for (const locale of LOCALES) {
		const file = path.join(duelsDir, dir.name, `${locale}.ts`);
		if (!fs.existsSync(file)) continue;
		const src = fs.readFileSync(file, 'utf8');
		const h1 = src.match(/h1:\s*'([^']+)'|h1:\s*"([^"]+)"/)?.[1] ?? src.match(/h1:\s*"([^"]+)"/)?.[1];
		const lede = src.match(/lede:\s*\n?\s*'([^']{0,400})/)?.[1] ?? src.match(/lede:\s*\n?\s*"([^"]{0,400})/)?.[1];
		const hay = `${h1 ?? ''}\n${lede ?? ''}`;
		const bad = EN_MARKERS.filter((re) => re.test(hay));
		checked += 1;
		if (bad.length) {
			failures.push(`${dir.name}/${locale}.ts → ${bad.map((r) => r.source).join(', ')}`);
		}
	}
}

if (failures.length) {
	console.error('[check-duel-guide-locales] Échec — gabarits encore en anglais :');
	for (const f of failures) console.error('  -', f);
	process.exit(1);
}
console.log(`[check-duel-guide-locales] OK — ${checked} fichiers de/es/it/nl.`);