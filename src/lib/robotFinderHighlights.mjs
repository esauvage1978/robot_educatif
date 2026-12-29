const HIGHLIGHT_FR_I18N = {
	'Grille au sol, très répandu en maternelle.': {
		en: 'Floor grid — common in preschool.',
		de: 'Bodenraster — verbreitet in der Vorschule.',
		es: 'Cuadrícula en el suelo — habitual en infantil.',
		it: 'Griglia a terra — comune in prescolare.',
		nl: 'Vloerrooster — gebruikelijk in het kleuteronderwijs.',
	},
	'Souvent cité dans nos guides 2026.': {
		en: 'Often featured in our 2026 guides.',
		de: 'Häufig in unseren Ratgebern 2026 erwähnt.',
		es: 'A menudo citado en nuestras guías 2026.',
		it: 'Spesso citato nelle nostre guide 2026.',
		nl: 'Vaak aanbevolen in onze gidsen voor 2026.',
	},
};

const TAG_LABELS = {
	'screen-free': {
		fr: 'Sans écran',
		en: 'Screen-free',
		de: 'Bildschirmfrei',
		es: 'Sin pantalla',
		it: 'Senza schermo',
		nl: 'Zonder scherm',
	},
	compact: { fr: 'Compact', en: 'Compact', de: 'Kompakt', es: 'Compacto', it: 'Compatto', nl: 'Compact' },
	preschool: {
		fr: 'Maternelle',
		en: 'Preschool',
		de: 'Vorschule',
		es: 'Infantil',
		it: 'Prescolare',
		nl: 'Kleuters',
	},
	classroom: {
		fr: 'Classe',
		en: 'Classroom',
		de: 'Klassenzimmer',
		es: 'Aula',
		it: 'Classe',
		nl: 'Klaslokaal',
	},
	'editor-pick': {
		fr: 'Choix rédaction',
		en: 'Editor pick',
		de: 'Redaktionstipp',
		es: 'Selección editorial',
		it: 'Scelta della redazione',
		nl: 'Redactiekeuze',
	},
	lego: { fr: 'LEGO', en: 'LEGO', de: 'LEGO', es: 'LEGO', it: 'LEGO', nl: 'LEGO' },
	budget: { fr: 'Budget', en: 'Budget', de: 'Budget', es: 'Presupuesto', it: 'Budget', nl: 'Budget' },
	competition: {
		fr: 'Compétition',
		en: 'Competition',
		de: 'Wettbewerb',
		es: 'Competición',
		it: 'Competizione',
		nl: 'Wedstrijd',
	},
	research: {
		fr: 'Recherche',
		en: 'Research',
		de: 'Forschung',
		es: 'Investigación',
		it: 'Ricerca',
		nl: 'Onderzoek',
	},
};

function uiLang(lang) {
	if (lang === 'uk' || lang === 'ca') return 'en';
	return lang;
}

/** @param {import('../data/robot-finder-catalog.json').robots[0]} r @param {string} lang */
export function robotHighlightForLang(r, lang) {
	const l = uiLang(lang);
	if (l === 'fr' && r.highlightFr) return r.highlightFr;
	if (r.highlightFr && HIGHLIGHT_FR_I18N[r.highlightFr]?.[l]) {
		return HIGHLIGHT_FR_I18N[r.highlightFr][l];
	}
	const tag = r.tags?.[0];
	if (tag && TAG_LABELS[tag]?.[l]) return TAG_LABELS[tag][l];
	if (l === 'en' && tag) return tag;
	return '';
}