/**
 * Liens « À lire aussi » et libellés carte produit pour la série mBot2.
 */
import { NOEL_PRODUCT_COPY } from '../data/noelGuideI18n.mjs';
import {
	MBOT2_SERIES_PROGRAMS,
	MBOT2_SERIES_UI,
	findMbot2SeriesPage,
	mbot2HubPath,
	mbot2ProgramPath,
} from '../data/mbot2Series.mjs';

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

/** Vignette sans texte FR : capture mBlock de la langue ou photo produit. */
export function mbot2SeriesReadAlsoCardImage(href, lang) {
	const page = findMbot2SeriesPage(href);
	if (!page) return '/images/products/cutouts/mbot2.webp';
	const loc = lang in MBOT2_SERIES_UI ? lang : 'en';
	if (page.index < 0) {
		return `/images/blog/mbot2-series/hello-${loc}.webp`;
	}
	const program = MBOT2_SERIES_PROGRAMS[page.index];
	return `/images/blog/mbot2-series/${program.id}-${loc}.webp`;
}

/** Liens « À lire aussi » : hub + autres tutoriels de la série, même marché uniquement. */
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