#!/usr/bin/env node
/** Détecte des chaînes FR connues sur les pages non-FR du lot L04. */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const DIST = path.join(process.cwd(), 'dist');

const FR_MARKERS = [
	'Nano-ordinateur',
	'Mini-ordinateur',
	'Processeur ARM',
	'Double sortie 4K',
	'Idéal pour projets',
	'Mini-PC Windows 11 Pro, testé',
	'Glossaire de la domotique',
	'Voir le prix du jour',
	'Points forts',
	'Tarif indicatif',
	'Notre conclusion',
	'Socle à sécuriser',
	'16 Go, 512 Go',
];

function langFromPath(p) {
	if (p.startsWith('/de/')) return 'de';
	if (p.startsWith('/es/')) return 'es';
	if (p.startsWith('/it/')) return 'it';
	if (p.startsWith('/en/') || p.startsWith('/uk/') || p.startsWith('/ca/')) return 'en';
	return 'fr';
}

function strip(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]+>/g, ' ');
}

let bad = 0;
for (const p of LOT_L04_RXM_PATHS) {
	const lang = langFromPath(p);
	if (lang === 'fr') continue;
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) continue;
	const text = strip(fs.readFileSync(f, 'utf8'));
	for (const m of FR_MARKERS) {
		if (text.includes(m)) {
			console.log('FR_LEAK', p, m);
			bad++;
		}
	}
}
if (!bad) console.log('lot-l04-french-leaks: ok (0 leak)');
process.exit(bad ? 1 : 0);