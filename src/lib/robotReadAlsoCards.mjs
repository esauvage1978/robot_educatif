import { expandLangPair, findPair } from './i18n.mjs';

/** Vignettes par slug canonique FR — `default` sans texte FR pour l’i18n. */
const THUMB_BY_FR_SLUG = {
	'quel-robot-acheter-enfant-5-ans-guide-achat': {
		fr: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
		default: '/images/products/botley-2.webp',
	},
	'meilleur-robot-programmable-enfant-2026': {
		fr: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		default: '/images/products/mbot2.webp',
	},
	'outil-quel-robot-enfant': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'quel-robot-educatif-choisir': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'educatieve-robot-kiezer': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'buscador-robot-educativo': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'robot-educativo-menos-de-100-euros': {
		default: '/images/blog-thumbnails/robot-moins-de-100-euros.webp',
	},
	'robot-moins-de-100-euros': {
		fr: '/images/blog-thumbnails/robot-moins-de-100-euros.webp',
		default: '/images/blog-thumbnails/robot-moins-de-100-euros.webp',
	},
	'educatieve-robots-8-12-jaar': {
		default: '/images/models/makeblock-mbot-mcore.webp',
	},
	'lernroboter-finder': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'trova-robot-educativo': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'which-educational-robot-by-age': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'best-programmable-robot-for-kids': {
		default: '/images/products/mbot2.webp',
	},
	'beste-programmeerbare-robot-voor-kinderen': {
		default: '/images/products/mbot2.webp',
	},
	'bester-programmierbarer-roboter-fuer-kinder': {
		default: '/images/products/mbot2.webp',
	},
	'miglior-robot-programmabile-per-bambini': {
		default: '/images/products/mbot2.webp',
	},
	'mejor-robot-programable-para-ninos': {
		default: '/images/products/mbot2.webp',
	},
	'lernroboter-5-jahre': {
		default: '/images/products/botley-2.webp',
	},
	'lernroboter-8-jahre': {
		default: '/images/products/mbot2.webp',
	},
	'robot-programmabile-5-anni': {
		default: '/images/products/botley-2.webp',
	},
	'robot-programmabile-6-anni': {
		default: '/images/products/mbot2.webp',
	},
	'equiper-classe-robots-budget-packs-2026': {
		fr: '/images/blog-thumbnails/equiper-classe-robots-budget-packs-2026.webp',
		default: '/images/models/makeblock-mbot-mcore.webp',
	},
	'configurateur-kit-robotique-classe': {
		default: '/images/models/makeblock-mbot-mcore.webp',
	},
	'calculateur-budget-robot-classe': {
		default: '/images/models/makeblock-mbot-mcore.webp',
	},
	'compatibilite-makeblock': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'parcours-scratch-python-6-semaines': {
		default: '/images/models/makeblock-mbot2.webp',
	},
	'generer-fiche-seance-robot-educatif': {
		default: '/images/schemas/fiche-seance.svg',
	},
	'ressources-svg-schemas-mbot-capteurs': {
		default: '/images/products/mbot2.webp',
	},
};

function slugFromPath(href) {
	return String(href || '')
		.replace(/^\/(fr\/)?/, '')
		.replace(/^\/(en|uk|ca|de|it|es|nl)\//, '')
		.replace(/\/$/, '');
}

function localizeHref(href, lang) {
	const pair = expandLangPair(findPair(href) || { fr: href.startsWith('/') ? href : `/${href}` });
	if (lang === 'uk') return pair.uk || pair.en || href;
	if (lang === 'ca') return pair.ca || pair.en || href;
	if (lang === 'fr') return pair.fr || href;
	return pair[lang] || pair.en || pair.fr || href;
}

function thumbForSlug(slug, lang) {
	const entry = THUMB_BY_FR_SLUG[slug];
	if (!entry) return null;
	if (lang === 'fr' && entry.fr) return entry.fr;
	return entry.default || entry.fr || null;
}

/** @param {{ href: string, title: string, image?: string }} card @param {string} lang */
export function localizeReadAlsoCard(card, lang) {
	const href = localizeHref(card.href, lang);
	const pair = expandLangPair(findPair(card.href) || findPair(href) || { fr: card.href });
	const frSlug = slugFromPath(pair.fr || card.href);
	const localizedSlug = slugFromPath(href);
	const image =
		thumbForSlug(frSlug, lang) || thumbForSlug(localizedSlug, lang) || card.image || '/images/models/makeblock-mbot2.webp';
	return { ...card, href, image };
}

/** @param {Array<{ href: string, title: string, image?: string }>} cards @param {string} lang */
export function localizeReadAlsoCards(cards, lang) {
	return cards.map((c) => localizeReadAlsoCard(c, lang));
}