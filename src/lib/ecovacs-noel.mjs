/**
 * Promotion officielle de Noël ECOVACS FR (Awin n° 4198720) — page shop consultée le 06/12/2026.
 * Aucun prix ni code affiché sur robot-educatif.info.
 */

export const ECOVACS_MAJ = '06/12/2026';
export const ECOVACS_MAJ_ISO = '2026-12-06';
export const ECOVACS_PCT_MAX = 58;
/** 7 déc. 2026 00:00 Paris → 6 déc. 23:00 UTC ; fin 20 déc. 23:59 Paris = 2026-12-20T22:59:00Z */
export const ECOVACS_DEBUT = '2026-12-07T00:00:00+01:00';
export const ECOVACS_FIN = '2026-12-20T22:59:00.000Z';
export const ECOVACS_FIN_PARIS = '20/12/2026';
export const ECOVACS_SOURCE_AW = 'promotion partenaire ECOVACS FR n° 4198720';
export const ECOVACS_SOURCE_SHOP =
	'page https://www.ecovacs.com/fr/shop/promotion, consultée le 06/12/2026';

/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'|'uk'|'ca'} LangPage */

/** @type {Record<LangPage, string>} */
export const URL_PAGE_ECOVACS = {
	fr: '/codes-promo/promotion-noel-ecovacs-2026/',
	en: '/en/deals/ecovacs-christmas-promotion-2026/',
	uk: '/uk/deals/ecovacs-christmas-promotion-2026/',
	ca: '/ca/deals/ecovacs-christmas-promotion-2026/',
	de: '/de/angebote/ecovacs-weihnachtsaktion-2026/',
	it: '/it/offerte/promozione-natale-ecovacs-2026/',
	es: '/es/ofertas/promocion-navidad-ecovacs-2026/',
	nl: '/nl/aanbiedingen/ecovacs-kerstactie-2026/',
};

export const GO_ECOVACS = '/go/aw-131716-2057991771/';
export const BOUTIQUE_ECOVACS = 'https://www.ecovacs.com/fr/shop/promotion';

export const PRODUITS_ECOVACS = [
	{
		id: 'deebot-t90',
		nom: 'DEEBOT T90 MAX PRO OMNI',
		detail: '(noir / blanc, packs)',
		image: '/images/partenaires/ecovacs-noel/deebot-t90-max-pro-omni.webp',
		w: 920,
		h: 920,
	},
	{
		id: 'deebot-x12s',
		nom: 'Pack DEEBOT X12S OmniCyclone',
		image: '/images/partenaires/ecovacs-noel/deebot-x12s-omnicyclone.webp',
		w: 920,
		h: 920,
	},
	{
		id: 'deebot-t50',
		nom: 'DEEBOT T50 PRO OMNI Gen3',
		detail: '(noir)',
		image: '/images/partenaires/ecovacs-noel/deebot-t50-pro-omni-gen3.webp',
		w: 920,
		h: 920,
	},
	{
		id: 'deebot-t90s-pack',
		nom: 'Pack DEEBOT T90S PRO OMNI',
		detail: '(blanc)',
		image: '/images/partenaires/ecovacs-noel/deebot-t90-max-pro-omni.webp',
		w: 920,
		h: 920,
	},
	{
		id: 'winbot-w3',
		nom: 'Pack WINBOT W3 OMNI',
		detail: '(lave-vitres)',
		image: '/images/partenaires/ecovacs-noel/winbot-w3-omni.webp',
		w: 920,
		h: 920,
	},
];

/** @returns {'upcoming'|'active'|'ended'} */
export function ecovacsEtatOffre(now = Date.now()) {
	if (now < Date.parse(ECOVACS_DEBUT)) return 'upcoming';
	if (now < Date.parse(ECOVACS_FIN)) return 'active';
	return 'ended';
}

/** @param {LangPage} lang */
export function ecovacsLangContenu(lang) {
	if (lang === 'uk' || lang === 'ca') return 'en';
	return lang;
}