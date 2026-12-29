import { detectContentLang } from './maillageLocales.mjs';

/** Pages utilitaires / légales : pas de colonne sommaire ni TOC mobile injecté. */
export const UTILITY_PAGE_PATHS = new Set([
	'/contact/',
	'/mentions-legales/',
	'/politique-de-confidentialite/',
	'/gestion-des-cookies/',
	'/about/',
	'/en/about/',
	'/de/impressum/',
	'/it/note-legali/',
	'/es/aviso-legal/',
]);

const HOME_CRUMB = {
	fr: { label: 'Accueil', href: '/' },
	en: { label: 'Home', href: '/en/' },
	uk: { label: 'Home', href: '/uk/' },
	ca: { label: 'Home', href: '/ca/' },
	de: { label: 'Startseite', href: '/de/' },
	it: { label: 'Home', href: '/it/' },
	es: { label: 'Inicio', href: '/es/' },
	nl: { label: 'Home', href: '/nl/' },
};

const BREADCRUMB_ARIA = {
	fr: "Fil d'Ariane",
	en: 'Breadcrumb',
	uk: 'Breadcrumb',
	ca: 'Breadcrumb',
	de: 'Brotkrumen-Navigation',
	it: 'Percorso di navigazione',
	es: 'Ruta de navegación',
	nl: 'Kruimelpad',
};

export function normalizePath(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	return p.endsWith('/') ? p : `${p}/`;
}

export function isUtilityPagePath(pathname) {
	return UTILITY_PAGE_PATHS.has(normalizePath(pathname));
}

export function breadcrumbAriaForLang(lang) {
	return BREADCRUMB_ARIA[lang] ?? BREADCRUMB_ARIA.fr;
}

/** Fil d'Ariane standard : accueil (locale) · titre de la page. */
export function utilityCrumbsForPath(pathname, pageTitle) {
	const lang = detectContentLang(normalizePath(pathname));
	const home = HOME_CRUMB[lang] ?? HOME_CRUMB.fr;
	return [
		{ label: home.label, href: home.href },
		{ label: pageTitle },
	];
}