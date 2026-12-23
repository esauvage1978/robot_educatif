/**
 * Filtrage strict marché ↔ locale pour hubs et fiches partenaires.
 */
import { PREFIX } from './site.mjs';

/** Marchés éligibles sur la locale (une fiche n’est générée que si partner.marche ∈ ensemble). */
export function marchesPourLocale(lang) {
	if (lang === 'fr') return new Set(['fr']);
	if (lang === 'fr-ca') return new Set(['ca']);
	if (lang === 'de') return new Set(['de']);
	if (lang === 'it') return new Set(['it']);
	if (lang === 'es') return new Set(['es']);
	if (lang === 'nl') return new Set(['nl']);
	if (lang === 'uk') return new Set(['uk']);
	if (lang === 'ca') return new Set(['ca']);
	if (lang === 'en' || lang === 'us') return new Set(['us', 'international', 'eu']);
	return new Set(['international']);
}

export function partenairePourLocale(partner, lang) {
	if (!partner?.marche) return false;
	return marchesPourLocale(lang).has(partner.marche);
}

/** Préfixe URL de la fiche pour le marché du partenaire (liens « autre pays »). */
export const PREFIX_PAR_MARCHE = {
	fr: '/partenaires/',
	de: '/de/partner/',
	it: '/it/partner/',
	es: '/es/socios/',
	nl: '/nl/partners/',
	uk: '/uk/partners/',
	us: '/en/partners/',
	ca: '/ca/partners/',
	eu: '/en/partners/',
	international: '/en/partners/',
};

export function cheminFichePartenaire(partner) {
	const base = PREFIX_PAR_MARCHE[partner.marche] || PREFIX.en || '/en/partners/';
	return `${base}${partner.slug}/`;
}

export function slugsPourLocale(lang, publies) {
	return publies.filter((p) => partenairePourLocale(p, lang)).map((p) => p.slug);
}

/** Locales Astro qui publient des fiches (hors miroir EN→UK/CA). */
export const LOCALES_FICHES = ['fr', 'en', 'de', 'it', 'es', 'nl', 'uk', 'ca'];

export function prefixPourLocale(lang) {
	if (lang === 'uk') return '/uk/partners/';
	if (lang === 'ca') return '/ca/partners/';
	return PREFIX[lang in PREFIX ? lang : 'fr'] || '/en/partners/';
}