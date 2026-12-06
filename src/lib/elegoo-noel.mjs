/**
 * Soldes de Noël ELEGOO 2026 (Awin promotion 4190992) — relevé boutique 06/12/2026.
 * Aucun code promo : remises automatiques sur la sélection officielle.
 */

export const ELEGOO_MAJ = '06/12/2026';
export const ELEGOO_MAJ_ISO = '2026-12-06';
export const ELEGOO_PCT_MAX = 54;
/** Début 1er déc. 2026 9 h CET ; fin 25 déc. 2026 9 h CET (exclusif en UTC pour le script client). */
export const ELEGOO_DEBUT = '2026-12-01T08:00:00.000Z';
export const ELEGOO_FIN = '2026-12-25T08:00:00.000Z';
export const ELEGOO_SOURCE_AW = 'promotion partenaire ELEGOO n° 4190992 (fin 25/12/2026)';
export const ELEGOO_SOURCE_SHOP =
	'page officielle « ELEGOO Christmas Sales » de la boutique ELEGOO, consultée le 06/12/2026';

/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'|'uk'|'ca'} LangPage */

/** @type {Record<LangPage, string>} */
export const URL_PAGE_ELEGOO = {
	fr: '/codes-promo/soldes-noel-elegoo-2026/',
	en: '/en/deals/elegoo-christmas-sale-2026/',
	uk: '/uk/deals/elegoo-christmas-sale-2026/',
	ca: '/ca/deals/elegoo-christmas-sale-2026/',
	de: '/de/angebote/elegoo-weihnachts-sale-2026/',
	it: '/it/offerte/saldi-natale-elegoo-2026/',
	es: '/es/ofertas/rebajas-navidad-elegoo-2026/',
	nl: '/nl/aanbiedingen/elegoo-kerst-sale-2026/',
};

/** @type {Record<LangPage, string>} */
export const GO_ELEGOO = {
	fr: '/go/aw-61127-062a870c89/',
	de: '/go/aw-61127-a7eeaab8af/',
	es: '/go/aw-61127-d52f44b4d5/',
	it: '/go/aw-61127-d52f44b4d5/',
	nl: '/go/aw-61127-d52f44b4d5/',
	en: '/go/aw-61127-1e8516ac27/',
	uk: '/go/aw-61127-a8cb91a6ef/',
	ca: '/go/aw-61127-6e71f4c33a/',
};

/** @type {Record<LangPage, string>} */
export const BOUTIQUE_ELEGOO = {
	fr: 'https://fr.elegoo.com/pages/elegoo-christmas-sales',
	de: 'https://de.elegoo.com/pages/elegoo-christmas-sales',
	es: 'https://eu.elegoo.com/pages/elegoo-christmas-sales',
	it: 'https://eu.elegoo.com/pages/elegoo-christmas-sales',
	nl: 'https://eu.elegoo.com/pages/elegoo-christmas-sales',
	en: 'https://us.elegoo.com/pages/elegoo-christmas-sales',
	uk: 'https://uk.elegoo.com/pages/elegoo-christmas-sales',
	ca: 'https://ca.elegoo.com/pages/elegoo-christmas-sales',
};

const PRIX_EU = {
	'Saturn 4 Ultra 16K': { prix: '€419,00', barre: '€648,00' },
	'Centauri Carbon 2 Combo': { prix: '€359,00', barre: '€439,00' },
	'Centauri 2 Combo': { prix: '€279,00', barre: '€349,00' },
	'Neptune 3 Pro': { prix: '€139,00', barre: '€187,00' },
	'Mars 5 Ultra': { prix: '€249,00', barre: '€362,00' },
};

/** @param {string} prix @param {string} barre */
export function remiseExacteDepuisPrix(prix, barre) {
	const n = (s) => parseFloat(String(s).replace(/[^\d,]/g, '').replace(',', '.'));
	const p = n(prix);
	const b = n(barre);
	if (!Number.isFinite(p) || !Number.isFinite(b) || b <= p) return null;
	return Math.round((1 - p / b) * 100);
}

export const PRODUITS_ELEGOO = [
	{
		id: 'centauri-carbon-2',
		nom: 'Centauri Carbon 2 Combo',
		image: '/images/partenaires/elegoo-noel/centauri-carbon-2-combo.webp',
		w: 1600,
		h: 1600,
	},
	{
		id: 'centauri-2',
		nom: 'Centauri 2 Combo',
		image: '/images/partenaires/elegoo-noel/centauri-2-combo.webp',
		w: 1024,
		h: 1024,
	},
	{
		id: 'neptune-3-pro',
		nom: 'Neptune 3 Pro',
		image: '/images/partenaires/elegoo-noel/neptune-3-pro.webp',
		w: 1024,
		h: 1024,
	},
	{
		id: 'saturn-4-ultra-16k',
		nom: 'Saturn 4 Ultra 16K',
		image: '/images/partenaires/elegoo-noel/saturn-4-ultra-16k.webp',
		w: 1024,
		h: 1024,
	},
	{
		id: 'mars-5-ultra',
		nom: 'Mars 5 Ultra',
		image: '/images/partenaires/elegoo-noel/mars-5-ultra.webp',
		w: 1024,
		h: 1024,
	},
];

/** @param {LangPage} lang */
export function prixProduit(lang, nom) {
	if (lang === 'fr' || lang === 'de' || lang === 'es' || lang === 'it' || lang === 'nl') {
		const row = PRIX_EU[nom];
		return row ? { ...row, devise: 'EUR' } : null;
	}
	return null;
}

/** @param {number} [now] */
export function elegooOffreActive(now = Date.now()) {
	return now >= Date.parse(ELEGOO_DEBUT) && now < Date.parse(ELEGOO_FIN);
}

/** @param {LangPage} lang */
export function elegooLangContenu(lang) {
	if (lang === 'uk' || lang === 'ca') return 'en';
	return lang;
}