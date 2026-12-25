/**
 * Textes alternatifs RXM (source unique) — par locale du contenu.
 */

const MASCOT = {
	fr: {
		idee: 'Mascotte B0T, idée ou conseil — ROBOT éducatif',
		accueil: 'Mascotte B0T sur la page d’accueil — ROBOT éducatif',
		newsletter: 'Mascotte B0T pour la newsletter — ROBOT éducatif',
		default: 'Mascotte B0T — ROBOT éducatif',
	},
	en: {
		idee: 'B0T mascot, tip or idea — ROBOT éducatif',
		accueil: 'B0T mascot on the home page — ROBOT éducatif',
		newsletter: 'B0T mascot for the newsletter — ROBOT éducatif',
		default: 'B0T mascot — ROBOT éducatif',
	},
	de: {
		idee: 'Maskottchen B0T, Tipp oder Idee — ROBOT éducatif',
		accueil: 'Maskottchen B0T auf der Startseite — ROBOT éducatif',
		newsletter: 'Maskottchen B0T für den Newsletter — ROBOT éducatif',
		default: 'Maskottchen B0T — ROBOT éducatif',
	},
	it: {
		idee: 'Mascotte B0T, suggerimento o idea — ROBOT éducatif',
		accueil: 'Mascotte B0T in homepage — ROBOT éducatif',
		newsletter: 'Mascotte B0T per la newsletter — ROBOT éducatif',
		default: 'Mascotte B0T — ROBOT éducatif',
	},
	es: {
		idee: 'Mascota B0T, consejo o idea — ROBOT éducatif',
		accueil: 'Mascota B0T en la página de inicio — ROBOT éducatif',
		newsletter: 'Mascota B0T para el boletín — ROBOT éducatif',
		default: 'Mascota B0T — ROBOT éducatif',
	},
	nl: {
		idee: 'Maskotte B0T, tip of idee — ROBOT éducatif',
		accueil: 'Maskotte B0T op de startpagina — ROBOT éducatif',
		newsletter: 'Maskotte B0T voor de nieuwsbrief — ROBOT éducatif',
		default: 'Maskotte B0T — ROBOT éducatif',
	},
};

const AUTHOR = {
	fr: 'Portrait d’Emmanuel Sauvage, rédacteur de ROBOT éducatif',
	en: 'Portrait of Emmanuel Sauvage, editor of ROBOT éducatif',
	de: 'Porträt von Emmanuel Sauvage, Herausgeber von ROBOT éducatif',
	it: 'Ritratto di Emmanuel Sauvage, editore di ROBOT éducatif',
	es: 'Retrato de Emmanuel Sauvage, editor de ROBOT éducatif',
	nl: 'Portret van Emmanuel Sauvage, redacteur van ROBOT éducatif',
};

const MBOT2_HERO = {
	fr: 'Robot éducatif Makeblock mBot2 sur socle — visuel d’accueil',
	en: 'Makeblock mBot2 educational robot on a stand — home hero',
	de: 'Makeblock mBot2 Lernroboter auf Sockel — Startseiten-Visual',
	it: 'Robot educativo Makeblock mBot2 su piedistallo — hero homepage',
	es: 'Robot educativo Makeblock mBot2 en soporte — imagen de inicio',
	nl: 'Makeblock mBot2 leerrobot op voet — hero startpagina',
};

const HERO_HOUSE = {
	fr: 'Maison connectée illustrée — domotique et smart home',
	en: 'Illustrated smart home — home automation',
	de: 'Illustriertes Smart Home — Hausautomation',
	it: 'Casa connessa illustrata — domotica',
	es: 'Hogar conectado ilustrado — domótica',
	nl: 'Illustratie van een slim huis — domotica',
};

function langKey(lang) {
	if (!lang || lang === 'uk' || lang === 'ca' || lang === 'fr-ca') return lang === 'fr-ca' ? 'fr' : 'en';
	return MASCOT[lang] ? lang : 'fr';
}

/** @param {string} [lang] @param {string} [variant] mascotte b0t-* */
export function mascotAlt(lang = 'fr', variant = 'default') {
	const L = MASCOT[langKey(lang)] || MASCOT.fr;
	const key = variant === 'original' ? 'default' : variant;
	return L[key] || L.default;
}

export function authorPhotoAlt(lang = 'fr') {
	return AUTHOR[langKey(lang)] || AUTHOR.fr;
}

export function mbot2HeroAlt(lang = 'fr') {
	return MBOT2_HERO[langKey(lang)] || MBOT2_HERO.fr;
}

export function heroHouseAlt(lang = 'fr') {
	return HERO_HOUSE[langKey(lang)] || HERO_HOUSE.fr;
}

/** Vignette « À lire aussi » : le titre du lien cible. */
export function readAlsoCoverAlt(title) {
	const t = String(title || '').trim();
	return t || 'Article recommandé — ROBOT éducatif';
}

export function categoryHeroAlt(categoryLabel, lang = 'fr') {
	const label = String(categoryLabel || '').trim();
	if (langKey(lang) === 'en') return `Category: ${label} — educational robotics guides`;
	return `Catégorie ${label} — guides robotique éducative`;
}