/**
 * QA L01-style sur le lot L03 (dist/) : i18n rxm, prix, tableau, chapeau.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const pathsFile = join(ROOT, 'scripts/l03-lot-dist-paths.txt');
const paths = readFileSync(pathsFile, 'utf8')
	.trim()
	.split('\n')
	.map((l) => l.trim())
	.filter(Boolean);

const FR_UI = [
	'Tarif indicatif',
	'Relevé le',
	'Voir le prix',
	'sur Amazon',
	'Lien affilié',
	'Notre choix',
	'Comparatif rapide',
	'Produit du test',
	'Points forts',
];
const EN_UI = ['Affiliate link', 'Our pick', 'Quick comparison', 'Indicative price', 'Checked on', 'See price', 'See today'];
const DE_UI = ['Richtpreis', 'Affiliate-Link', 'Unsere Wahl'];
const ES_UI = ['Precio orientativo', 'Enlace de afiliado', 'Nuestra elección', 'Consultado el'];
const IT_UI = ['Prezzo indicativo', 'Link affiliato', 'La nostra scelta', 'Rilevato il'];

function localeFromPath(rel) {
	if (rel.startsWith('de/')) return 'de';
	if (rel.startsWith('es/')) return 'es';
	if (rel.startsWith('it/')) return 'it';
	if (rel.startsWith('en/') || rel.startsWith('uk/') || rel.startsWith('ca/')) return 'en';
	return 'fr';
}

const issues = [];
let ok = 0;

for (const rel of paths) {
	const loc = localeFromPath(rel);
	const htmlPath = join(DIST, rel, 'index.html');
	let html;
	try {
		html = readFileSync(htmlPath, 'utf8');
	} catch {
		issues.push({ path: rel, check: 'build', msg: 'index.html absent' });
		continue;
	}

	const main = html.split('<main')[1]?.split('</main>')[0] || html;

	if (loc === 'fr') {
		for (const en of EN_UI) {
			if (main.includes(en)) issues.push({ path: rel, check: 'i18n', msg: `anglais sur page FR: ${en}` });
		}
	} else if (loc === 'en') {
		for (const fr of FR_UI) {
			if (main.includes(fr)) issues.push({ path: rel, check: 'i18n', msg: `français sur page EN: ${fr}` });
		}
	} else if (loc === 'de') {
		for (const fr of FR_UI) {
			if (main.includes(fr)) issues.push({ path: rel, check: 'i18n', msg: `français sur page DE: ${fr}` });
		}
		for (const en of EN_UI) {
			if (main.includes(en)) issues.push({ path: rel, check: 'i18n', msg: `anglais sur page DE: ${en}` });
		}
		if (!main.includes('Richtpreis') && main.includes('rxm-prod') && main.includes('price sm')) {
			issues.push({ path: rel, check: 'i18n', msg: 'carte prix sans libellé DE attendu' });
		}
	} else if (loc === 'es') {
		for (const fr of FR_UI) {
			if (main.includes(fr)) issues.push({ path: rel, check: 'i18n', msg: `français sur page ES: ${fr}` });
		}
	} else if (loc === 'it') {
		for (const fr of FR_UI) {
			if (main.includes(fr)) issues.push({ path: rel, check: 'i18n', msg: `français sur page IT: ${fr}` });
		}
	}

	const hasRxm = main.includes('rxm-pick-block') || main.includes('rxm-b1');
	const multiProduct =
		(main.match(/rxm-prod/g) || []).length >= 2 ||
		(main.match(/class="cmp-c/g) || []).length >= 2;
	if (hasRxm && multiProduct && !main.includes('rx-t2') && !main.includes('rtable rx-t2')) {
		issues.push({ path: rel, check: 'table', msg: 'comparatif rxm absent (multi-produits)' });
	}

	if (main.includes('hero-desc') && /\u2026|\.{3}/.test(main.match(/hero-desc[^>]*>[\s\S]*?<\/p>/)?.[0] || '')) {
		issues.push({ path: rel, check: 'chapeau', msg: 'chapeau tronqué (…)' });
	}

	ok += 1;
}

const report = { pages: paths.length, scanned: ok, issueCount: issues.length, issues };
console.log(JSON.stringify(report, null, 2));
process.exit(issues.length ? 1 : 0);