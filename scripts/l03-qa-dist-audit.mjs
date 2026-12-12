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

	const frLeak =
		/(Carte programmable|Écran LED intégré|formes prédéfinies|Tout-terrain avec|Relevé le|Tarif indicatif|Points forts|Voir le prix|Lien affilié|Notre choix|Produit du test|\d+\s*ans\b)/i;
	if (loc !== 'fr' && frLeak.test(main)) {
		const rxBlock = main.match(/rx-t2[\s\S]{0,8000}/)?.[0] || main;
		if (frLeak.test(rxBlock)) {
			const m = rxBlock.match(frLeak);
			issues.push({ path: rel, check: 'i18n', msg: `texte FR probable dans comparatif: ${m?.[0]}` });
		}
	}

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

	const rxTables = (main.match(/class="rtable rx-t2"/g) || []).length;
	const hasRxmPick = main.includes('rxm-pick-block');
	const gscTables = (main.match(/gsc-intent-table/g) || []).length;
	if (hasRxmPick && gscTables > 1) {
		issues.push({ path: rel, check: 'table', msg: 'plusieurs blocs gsc-intent-table' });
	}
	if (hasRxmPick && rxTables > 1) {
		issues.push({ path: rel, check: 'table', msg: 'plusieurs tableaux rx-t2' });
	}
	if (hasRxmPick && rxTables === 0 && main.includes('rxm-prod')) {
		issues.push({ path: rel, check: 'table', msg: 'tableau rxm attendu après cartes' });
	}
	if (main.includes('suivre ce tutoriel') || main.includes('Quel robot pour suivre')) {
		issues.push({ path: rel, check: 'legacy', msg: 'bloc tutoriel hérité après FAQ' });
	}
	if (main.includes('article-inpage-nav') || /Repères et liens utiles/i.test(main)) {
		issues.push({ path: rel, check: 'nav', msg: 'sommaire ou bloc Repères encore présent' });
	}
	const hasBodyH2 = /<h2[^>]*id=/i.test(main.replace(/gsc-intent|rxm-pick|gt-faq|gt-readalso/gi, ''));
	if (hasBodyH2 && !main.includes('rxm-prose-split') && !main.includes('st-band')) {
		issues.push({ path: rel, check: 'rxm-prose', msg: 'corps sans cartes rxm (rehype)' });
	}
	if (loc !== 'fr') {
		const priceBlocks = [
			...(main.matchAll(/class="price sm"[\s\S]*?<\/span>/g) || []),
			...(main.matchAll(/class="price"[\s\S]*?<\/span>/g) || []),
			...(main.matchAll(/rx-t2[\s\S]*?<\/tr>/g) || []),
		].map((m) => m[0]);
		for (const blk of priceBlocks) {
			if (/\d[\d\s,.]*\s*€/.test(blk)) {
				issues.push({ path: rel, check: 'prix', msg: 'badge/tableau rxm avec € sur page non-FR' });
				break;
			}
		}
	}

	if (main.includes('hero-desc') && /\u2026|\.{3}/.test(main.match(/hero-desc[^>]*>[\s\S]*?<\/p>/)?.[0] || '')) {
		issues.push({ path: rel, check: 'chapeau', msg: 'chapeau tronqué (…)' });
	}

	ok += 1;
}

const report = { pages: paths.length, scanned: ok, issueCount: issues.length, issues };
console.log(JSON.stringify(report, null, 2));
process.exit(issues.length ? 1 : 0);