import { expandLangPair, findPair } from '../../lib/i18n.mjs';

/** Chemins FR canoniques des guides par âge (année entière). */
export const AGE_GUIDE_FR = {
	4: '/robot-enfant-4-ans/',
	5: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
	6: '/quel-robot-acheter-enfant-6-ans-guide-achat/',
	7: '/quel-robot-acheter-enfant-7-ans-guide-achat/',
	8: '/quel-robot-acheter-enfant-8-ans-guide-achat/',
	10: '/quel-robot-acheter-enfant-10-ans-guide-achat/',
	12: '/quel-robot-acheter-enfant-12-ans-guide-achat/',
	14: '/robot-programmable-14-ans-ado/',
};

const REVIEW_FR = {
	taleBot: '/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/',
	mbotReview: '/mbot-avis-faut-il-acheter-pour-un-enfant/',
	mbotVsMbot2: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
	hubBest: '/meilleur-robot-programmable-enfant-2026/',
	screenFree: '/robot-educatif-sans-ecran-guide/',
};

/** @param {string} frPath @param {string} lang */
function localizeHref(frPath, lang) {
	const pair = expandLangPair(findPair(frPath) || { fr: frPath });
	if (lang === 'uk' || lang === 'ca') return pair.uk || pair.ca || pair.en || frPath;
	if (lang === 'nl') return pair.nl || pair.en || frPath;
	return pair[lang] || pair.en || frPath;
}

/** @param {number} age @param {string} lang */
export function ageGuideHref(age, lang) {
	const fr = AGE_GUIDE_FR[age];
	if (!fr) return '/';
	return localizeHref(fr, lang);
}

/** @param {keyof typeof REVIEW_FR} key @param {string} lang */
export function reviewHref(key, lang) {
	return localizeHref(REVIEW_FR[key], lang);
}

/** Tranches d’âges (guides) par hub. */
export const BAND_AGE_GUIDES = {
	'4-7': [4, 5, 6, 7],
	'6-9': [5, 6, 7, 8],
	'8-12': [7, 8, 10, 12],
	'10-14': [10, 12, 14],
};

/** @type {Record<string, string[]>} */
export const BAND_PRODUCT_IDS = {
	'4-7': ['botley-2', 'code-and-go-souris', 'codey-rocky'],
	'6-9': ['botley-2', 'codey-rocky', 'code-and-go-souris'],
	'8-12': ['mbot', 'codey-rocky', 'elegoo-penguin'],
	'10-14': ['mbot2', 'elegoo-robot-car', 'mbot'],
};

export const BAND_GSC_KEYS = {
	'4-7': 'hub-stem-4-7',
	'6-9': 'hub-stem-6-9',
	'8-12': 'hub-stem-8-12',
	'10-14': 'hub-stem-10-14',
};