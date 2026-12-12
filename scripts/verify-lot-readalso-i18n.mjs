#!/usr/bin/env node
/** Vignettes « à lire aussi » : pas de slug FR sur pages non-FR, pas de titres humanisés absurdes. */
import fs from 'node:fs';
import path from 'node:path';

const a = process.argv.slice(2);
const opt = (k, d) => {
	const i = a.indexOf(`--${k}`);
	return i >= 0 ? a[i + 1] : d;
};
const dist = path.resolve(opt('dist', 'dist'));
const listFile = opt('list');
if (!listFile) {
	console.error('--list obligatoire');
	process.exit(2);
}

const FR_THUMB_SLUGS = [
	'quelle-carte-esp32-choisir-domotique',
	'mbot-vs-mbot2-comparatif',
];

function pageLang(p) {
	if (p.startsWith('de/')) return 'de';
	if (p.startsWith('es/')) return 'es';
	if (p.startsWith('it/')) return 'it';
	if (p.startsWith('nl/')) return 'nl';
	if (p.startsWith('en/') || p.startsWith('uk/') || p.startsWith('ca/')) return 'en';
	return 'fr';
}

const pages = fs
	.readFileSync(listFile, 'utf8')
	.split(/\r?\n/)
	.map((l) => l.trim().replace(/index\.html$/, '').replace(/^\/?/, ''))
	.filter(Boolean);

let issues = 0;
for (const p of pages) {
	const file = path.join(dist, p, 'index.html');
	if (!fs.existsSync(file)) continue;
	const html = fs.readFileSync(file, 'utf8');
	const lang = pageLang(p);
	const cards = [...html.matchAll(/<a class="gt-readalso__card"[^>]*href="([^"]+)"[\s\S]*?<img[^>]+src="([^"]+)"[\s\S]*?<span class="gt-readalso__title">([^<]*)</g)];
	for (const [, , img, title] of cards) {
		if (lang !== 'fr') {
			for (const slug of FR_THUMB_SLUGS) {
				if (img.includes(slug)) {
					console.error(`[readalso-i18n] ${p} : vignette FR ${slug} sur page ${lang}`);
					issues++;
				}
			}
		}
		if (lang === 'es' && /\bQUE\b/.test(title)) {
			console.error(`[readalso-i18n] ${p} : titre suspect « ${title} »`);
			issues++;
		}
	}
	const related = [...html.matchAll(/<div class="gt-related"[\s\S]*?<\/div>\s*<\/div>/g)];
	if (lang === 'es' && related.length) {
		const block = related[0][0];
		if (!block.includes('python-conecta-4') && p === 'es/domotica/proyectos/') {
			// liens « mismo tema » : Conecta 4 doit y être si présent sur la page
		}
	}
}

console.log(`[readalso-i18n] issues=${issues}`);
process.exit(issues ? 1 : 0);