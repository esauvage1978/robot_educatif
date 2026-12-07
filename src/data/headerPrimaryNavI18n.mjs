/**
 * Navigation principale type maquette (Accueil, Robots, Programmation, Domotique, Maker, Enseignants).
 * Hrefs uniquement vers des pages existantes — voir HOME_UNIVERS / HOME_RE / navDomotique.
 */
import { HOME_UNIVERS } from './homeUniversI18n.mjs';
import { HOME_RE } from './homeRefonteI18n.mjs';

const HOME = {
	fr: '/',
	en: '/en/',
	uk: '/uk/',
	ca: '/ca/',
	de: '/de/',
	it: '/it/',
	es: '/es/',
	nl: '/nl/',
};

const LABELS = {
	fr: {
		home: 'Accueil',
		robots: 'Robots éducatifs',
		code: 'Programmation',
		smart: 'Domotique',
		maker: 'Maker / ESP32',
		teachers: 'Enseignants',
	},
	en: {
		home: 'Home',
		robots: 'Educational robots',
		code: 'Programming',
		smart: 'Smart home',
		maker: 'Maker / ESP32',
		teachers: 'Teachers',
	},
	uk: {
		home: 'Home',
		robots: 'Educational robots',
		code: 'Programming',
		smart: 'Smart home',
		maker: 'Maker / ESP32',
		teachers: 'Teachers',
	},
	ca: {
		home: 'Home',
		robots: 'Educational robots',
		code: 'Programming',
		smart: 'Smart home',
		maker: 'Maker / ESP32',
		teachers: 'Teachers',
	},
	de: {
		home: 'Startseite',
		robots: 'Lernroboter',
		code: 'Programmieren',
		smart: 'Smart Home',
		maker: 'Maker / ESP32',
		teachers: 'Lehrkräfte',
	},
	it: {
		home: 'Home',
		robots: 'Robot educativi',
		code: 'Programmazione',
		smart: 'Domotica',
		maker: 'Maker / ESP32',
		teachers: 'Insegnanti',
	},
	es: {
		home: 'Inicio',
		robots: 'Robots educativos',
		code: 'Programación',
		smart: 'Domótica',
		maker: 'Maker / ESP32',
		teachers: 'Docentes',
	},
	nl: {
		home: 'Home',
		robots: 'Leerrobots',
		code: 'Programmeren',
		smart: 'Domotica',
		maker: 'Maker / ESP32',
		teachers: 'Leerkrachten',
	},
};

/** @param {string} pathname */
export function headerLangFromPath(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '') || '/';
	if (p === '/nl' || p.startsWith('/nl/')) return 'nl';
	if (p === '/de' || p.startsWith('/de/')) return 'de';
	if (p === '/it' || p.startsWith('/it/')) return 'it';
	if (p === '/es' || p.startsWith('/es/')) return 'es';
	if (p === '/uk' || p.startsWith('/uk/')) return 'uk';
	if (p === '/ca' || p.startsWith('/ca/')) return 'ca';
	if (p === '/en' || p.startsWith('/en/')) return 'en';
	return 'fr';
}

function teachersHref(lang) {
	const t = HOME_RE[lang] || HOME_RE.en;
	if (t?.teachers?.guideHref) return t.teachers.guideHref;
	const first = t?.teachers?.items?.[0]?.href;
	if (first) return first;
	return lang === 'fr' ? '/equiper-classe-robots-budget-packs-2026/' : '/en/equip-a-classroom-robot-packs-2026/';
}

function universHref(lang, theme) {
	const u = HOME_UNIVERS[lang] || HOME_UNIVERS.en;
	const item = u.items.find((i) => i.theme === theme);
	return item?.href || (theme === 'violet' ? '/programmation/' : '/domotique/rubrique/esp32/');
}

/**
 * @param {string} lang
 * @returns {Array<{ type: 'link', id: string, label: string, href: string, home?: boolean } | { type: 'dropdown', id: string, label: string, menu: 'guides' | 'domotique' }>}
 */
export function headerPrimaryNav(lang) {
	const L = LABELS[lang] || LABELS.en;
	return [
		{ type: 'link', id: 'home', label: L.home, href: HOME[lang] || HOME.fr, home: true },
		{ type: 'dropdown', id: 'robots', label: L.robots, menu: 'guides' },
		{ type: 'link', id: 'code', label: L.code, href: universHref(lang, 'violet') },
		{ type: 'dropdown', id: 'smart', label: L.smart, menu: 'domotique' },
		{ type: 'link', id: 'maker', label: L.maker, href: universHref(lang, 'maker') },
		{ type: 'link', id: 'teachers', label: L.teachers, href: teachersHref(lang) },
	];
}