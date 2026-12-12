#!/usr/bin/env node
/** Titres de section RXM ou FAQ dans la mauvaise langue (lot L04). */
import fs from 'node:fs';
import path from 'node:path';
import { LOT_L04_RXM_PATHS } from '../src/data/lotL04RxmPaths.mjs';

const DIST = path.join(process.cwd(), 'dist');

const EXPECT = {
	fr: [/Our conclusion|Frequently asked questions?|Preguntas frecuentes|Unser Fazit|Domande frequenti/i],
	en: [/Notre conclusion|Preguntas frecuentes|Unser Fazit|Domande frequenti|Nuestra conclusión/i],
	de: [/Notre conclusion|Our conclusion|Preguntas frecuentes|Nuestra conclusión/i],
	es: [/Our conclusion|Frequently asked questions?|Notre conclusion|Unser Fazit|Notre conclusion/i],
	it: [/Our conclusion|Frequently asked|Notre conclusion|Unser Fazit|Nuestra conclusión/i],
};

function langFromPath(p) {
	if (p.startsWith('/de/')) return 'de';
	if (p.startsWith('/es/')) return 'es';
	if (p.startsWith('/it/')) return 'it';
	if (p.startsWith('/en/') || p.startsWith('/uk/') || p.startsWith('/ca/')) return 'en';
	return 'fr';
}

function strip(html) {
	return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
}

let bad = 0;
for (const p of LOT_L04_RXM_PATHS) {
	const lang = langFromPath(p);
	const f = path.join(DIST, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
	if (!fs.existsSync(f)) {
		console.log('MISSING', p);
		bad++;
		continue;
	}
	const html = strip(fs.readFileSync(f, 'utf8'));
	for (const rx of EXPECT[lang] || []) {
		if (rx.test(html)) {
			console.log('WRONG_LANG_TITLE', p, rx.toString());
			bad++;
		}
	}
	if (/Configurez un réseau Thread|También en \[Francés\]|Also available in \[French\]/i.test(html) && lang !== 'fr') {
		console.log('WRONG_LANG_IMAGE_OR_LINK', p);
		bad++;
	}
}
console.log(bad ? `FAIL ${bad}` : 'OK locale sections');
process.exit(bad ? 1 : 0);