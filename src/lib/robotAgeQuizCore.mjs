import goCatalog from '../data/robot-finder-go.json' with { type: 'json' };

/** Quiz result id → clé dans robot-finder-go.json */
export const QUIZ_GO_CATALOG_ID = {
	'tale-bot': 'tale-bot',
	'code-and-go': 'code-and-go',
	botley: 'botley-2',
	'codey-rocky': 'codey-rocky',
	mbot2: 'mbot2',
	cyberpi: 'cyberpi',
	'elegoo-car': 'elegoo-car',
	'elegoo-penguin': 'elegoo-penguin',
	rpi5: 'raspberry-pi-5-4gb',
};

const GO_MARKET = {
	fr: 'fr',
	en: 'us',
	uk: 'uk',
	ca: 'ca',
	de: 'de',
	es: 'es',
	it: 'it',
	nl: 'nl',
};

export function quizMarketForLang(lang) {
	return GO_MARKET[lang] || GO_MARKET.fr;
}

export function goLinksForQuizResult(quizId, lang, max = 3) {
	const catId = QUIZ_GO_CATALOG_ID[quizId];
	if (!catId) return [];
	const entry = goCatalog.robots?.[catId];
	if (!entry) return [];
	const market = quizMarketForLang(lang);
	const links = [];
	if (entry[market]) links.push(entry[market]);
	else if (entry.fr) links.push(entry.fr);
	else if (entry.us) links.push(entry.us);
	return links.slice(0, max);
}

/**
 * Recommandations sans Makeblock mBot (mCore), retiré du catalogue 2027.
 * @param {string} age
 * @param {string} screen
 * @param {string} budget
 * @param {Record<string, unknown>} results
 */
export function pickQuizResults(age, screen, budget, results) {
	const ids = [];
	if (age === '4-6') {
		ids.push(screen === 'tablet' ? 'codey-rocky' : 'tale-bot', 'code-and-go');
	} else if (age === '7-9') {
		if (screen === 'no-screen') ids.push('botley', 'code-and-go');
		else if (budget === 'lt100') ids.push('elegoo-penguin', 'codey-rocky');
		else if (budget === '100-200') ids.push('codey-rocky', 'elegoo-penguin');
		else ids.push('codey-rocky', 'mbot2');
	} else if (age === '10-13') {
		if (budget === 'lt100') ids.push('elegoo-penguin', 'codey-rocky');
		else if (budget === '500+') ids.push('mbot2', 'cyberpi');
		else ids.push('mbot2', 'cyberpi');
	} else {
		if (budget === 'lt100' || budget === '100-200') ids.push('elegoo-car', 'mbot2');
		else if (budget === '500+') ids.push('rpi5', 'mbot2');
		else ids.push('mbot2', 'elegoo-car');
	}
	const uniq = [...new Set(ids)].filter((id) => results[id]);
	return uniq.length ? uniq : ['mbot2', 'codey-rocky'].filter((id) => results[id]);
}

export const QUIZ_UI = {
	fr: {
		submit: 'Voir ma recommandation',
		resultTitle: 'Notre recommandation',
		altTitle: 'Alternatives à comparer',
		agesLabel: 'Âge',
		langsLabel: 'Langages',
		whyLabel: 'Pourquoi ce choix',
		guideCta: 'Guide sur le site',
		amazonCta: 'Amazon',
		partnerCta: 'Boutique',
		altRead: 'Lire',
		compare2027: 'Comparatif robots 2027',
		compare2026: 'Édition 2026',
		pickHint: 'Choisissez une réponse par ligne — la suggestion se met à jour tout de suite.',
		releveLabel: 'Relevé le',
	},
	en: {
		submit: 'See my recommendation',
		resultTitle: 'Our recommendation',
		altTitle: 'Worth comparing',
		agesLabel: 'Age',
		langsLabel: 'Languages',
		whyLabel: 'Why it fits',
		guideCta: 'Read our guide',
		amazonCta: 'Amazon',
		partnerCta: 'Store',
		altRead: 'Read',
		compare2027: 'Best educational robots 2027',
		compare2026: '2026 edition',
		pickHint: 'Pick one card per row — your suggestion updates instantly.',
		releveLabel: 'Checked on',
	},
};

QUIZ_UI.uk = QUIZ_UI.en;
QUIZ_UI.ca = QUIZ_UI.en;