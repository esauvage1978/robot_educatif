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

const THUMB_FR = 'blog-thumbnails/glossaire-domotique';

let bad = 0;
for (const p of LOT_L04_RXM_PATHS) {
	const lang = langFromPath(p);
	if (lang === 'fr') continue;
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) continue;
	const html = fs.readFileSync(f, 'utf8');
	const text = strip(html);
	for (const m of FR_MARKERS) {
		if (text.includes(m)) {
			console.log('FR_LEAK', p, m);
			bad++;
		}
	}
	if (html.includes(THUMB_FR)) {
		console.log('FR_LEAK', p, `thumbnail:${THUMB_FR}`);
		bad++;
	}
	if (/architecture-matter-thread-zigbee-wifi-2027\.svg/i.test(html)) {
		console.log('FR_LEAK', p, 'architecture-svg-ref');
		bad++;
	}
	if (/gt-readalso__title[^>]*>Glosario Domotica</i.test(html)) {
		console.log('FR_LEAK', p, 'glosario-title-slug');
		bad++;
	}
}
if (!bad) console.log('lot-l04-french-leaks: ok (0 leak)');
process.exit(bad ? 1 : 0);