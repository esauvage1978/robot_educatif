/**
 * Liens « À lire aussi », temps de lecture et libellés carte produit pour la série mBot2.
 */
import { NOEL_PRODUCT_COPY } from '../data/noelGuideI18n.mjs';
import {
	MBOT2_SERIES_PROGRAMS,
	MBOT2_SERIES_UI,
	findMbot2SeriesPage,
	mbot2HubPath,
	mbot2ProgramPath,
} from '../data/mbot2Series.mjs';

const READ_ALSO_EXTRA = {
	fr: [
		{
			title: 'Le mBot2 Makeblock',
			href: '/mbot2-de-makeblock-le-robot-educatif-pour-apprendre-la-robotique/',
		},
		{ title: 'Quel logiciel mBlock choisir', href: '/logiciel-mblock-makeblock-mbot-quel-choisir/' },
		{ title: 'mBot vs mBot2', href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/' },
		{ title: 'Index des programmes mBlock', href: '/programmes/' },
	],
	en: [
		{ title: 'mBot2 Makeblock overview', href: '/en/mbot2-makeblock-what-it-teaches/' },
		{ title: 'Which mBlock software', href: '/en/mblock-software-which-to-choose/' },
		{ title: 'mBot vs mBot2', href: '/en/mbot-vs-mbot2/' },
		{ title: 'mBlock programs index', href: '/programmes/' },
	],
	de: [
		{ title: 'Welche mBlock-Software', href: '/de/mblock-software-welche-waehlen/' },
		{ title: 'mBot vs mBot2', href: '/de/mbot-vs-mbot2/' },
		{ title: 'CyberPi Überblick', href: '/de/makeblock-cyberpi-ueberblick/' },
		{ title: 'mBlock-Programme (Index)', href: '/programmes/' },
	],
	es: [
		{ title: 'Qué software mBlock', href: '/es/software-mblock-cual-elegir/' },
		{ title: 'mBot vs mBot2', href: '/es/mbot-vs-mbot2/' },
		{ title: 'Resumen CyberPi', href: '/es/makeblock-cyberpi-resumen/' },
		{ title: 'Programas mBlock (índice)', href: '/programmes/' },
	],
	it: [
		{ title: 'Quale software mBlock', href: '/it/software-mblock-quale-scegliere/' },
		{ title: 'mBot vs mBot2', href: '/it/mbot-vs-mbot2/' },
		{ title: 'Panoramica CyberPi', href: '/it/makeblock-cyberpi-panoramica/' },
		{ title: 'Programmi mBlock (indice)', href: '/programmes/' },
	],
	nl: [
		{ title: 'Welke mBlock-software', href: '/nl/mblock-software-welke-kiezen/' },
		{ title: 'mBot vs mBot2', href: '/nl/mbot-vs-mbot2/' },
		{ title: 'mBlock-programma’s (index)', href: '/programmes/' },
	],
};

const PRODUCT_BADGE = {
	fr: 'Meilleur choix 10 ans',
	en: 'Best for ages 10–14',
	de: 'Top 10–14 Jahre',
	es: 'Top 10–14 años',
	it: 'Top 10–14 anni',
	nl: 'Top 10–14 jaar',
};

function copyLocale(lang) {
	return lang === 'fr' ? 'fr' : lang;
}

export function mbot2SeriesReadingMinutes(pathname) {
	const page = findMbot2SeriesPage(pathname);
	if (!page) return undefined;
	return page.index < 0 ? 8 : 5;
}

/** Liens éditoriaux prioritaires (sans le maillage domotique). */
export function mbot2SeriesReadAlsoLinks(pathname) {
	const page = findMbot2SeriesPage(pathname);
	if (!page) return null;
	const lang = page.lang;
	const hub = mbot2HubPath(lang);
	const self = page.index < 0 ? hub : mbot2ProgramPath(MBOT2_SERIES_PROGRAMS[page.index], lang);
	const links = [];
	if (self !== hub) {
		links.push({
			title: MBOT2_SERIES_UI[lang].all,
			href: hub,
		});
	}
	const tutorialSlots = MBOT2_SERIES_PROGRAMS.filter((_, i) => i !== page.index).slice(0, 3);
	for (const program of tutorialSlots) {
		const href = mbot2ProgramPath(program, lang);
		if (href === self) continue;
		links.push({ title: program.pages[lang].title, href });
	}
	for (const extra of READ_ALSO_EXTRA[lang] ?? READ_ALSO_EXTRA.en) {
		if (extra.href.replace(/\/$/, '') === self.replace(/\/$/, '')) continue;
		links.push(extra);
	}
	const seen = new Set();
	return links.filter((l) => {
		const h = l.href.endsWith('/') ? l.href : `${l.href}/`;
		if (seen.has(h)) return false;
		seen.add(h);
		return true;
	});
}

export function mbot2ProductCardProps(lang) {
	const loc = copyLocale(lang);
	if (loc === 'fr') return {};
	const row = NOEL_PRODUCT_COPY[loc]?.mbot2;
	if (!row) return { lang: loc };
	return {
		lang: loc,
		badge: PRODUCT_BADGE[loc],
		ages: row.ages,
		pros: row.pros,
	};
}