/**
 * Gabarit d'article RRI-17 (opt-in) — seuls les pilotes listés utilisent les composants src/components/article/.
 */
import { DOMOTIQUE_SLUGS } from './domotiqueI18n.mjs';
import { ALL_STEM_HUB_PATHS } from '../data/stemAgeHubs/paths.mjs';

/** Slugs FR canoniques des articles pilotes passe 3. */
export const ARTICLE_REFONTE_FR_SLUGS = new Set([
	'test-homey-pro-deballage-installation',
	'quel-robot-acheter-enfant-5-ans-guide-achat',
	'home-assistant-raspberry-pi-5-installation',
]);

/** Chemins dist/HTML témoins (toutes langues connues). */
export const ARTICLE_REFONTE_WITNESS_PATHS = [
	'/domotique/test-homey-pro-deballage-installation/index.html',
	'/en/smart-home/homey-pro-unboxing-setup/index.html',
	'/de/smart-home/homey-pro-auspacken-einrichtung/index.html',
	'/it/domotica/test-homey-pro-unboxing-installazione/index.html',
	'/es/domotica/test-homey-pro-unboxing-instalacion/index.html',
	'/quel-robot-acheter-enfant-5-ans-guide-achat/index.html',
	'/en/best-robot-for-a-5-year-old/index.html',
	'/de/lernroboter-5-jahre/index.html',
	'/it/robot-programmabile-5-anni/index.html',
	'/es/robot-programable-5-anos/index.html',
	'/nl/beste-educatieve-robot-5-jaar/index.html',
];

const HOMEY_I18N_SLUGS = new Set([
	'homey-pro-unboxing-setup',
	'homey-pro-auspacken-einrichtung',
	'test-homey-pro-unboxing-installazione',
	'test-homey-pro-unboxing-instalacion',
]);

const GUIDE_5_I18N_SLUGS = new Set([
	'best-robot-for-a-5-year-old',
	'lernroboter-5-jahre',
	'robot-programmabile-5-anni',
	'robot-programable-5-anos',
	'beste-educatieve-robot-5-jaar',
]);

function normalizePath(pathname) {
	return (pathname || '')
		.replace(/^\/site_vitrine\/robot_educatif/, '')
		.replace(/\/$/, '')
		|| '/';
}

export function slugFromPagePath(pathname) {
	const p = normalizePath(pathname);
	const parts = p.split('/').filter(Boolean);
	return parts[parts.length - 1] || '';
}

export function frSlugFromPagePath(pathname) {
	const p = normalizePath(pathname);
	if (p.startsWith('/domotique/')) {
		const s = slugFromPagePath(p);
		return ARTICLE_REFONTE_FR_SLUGS.has(s) ? s : null;
	}
	for (const [frSlug, locales] of Object.entries(DOMOTIQUE_SLUGS)) {
		if (!ARTICLE_REFONTE_FR_SLUGS.has(frSlug)) continue;
		for (const loc of Object.values(locales)) {
			if (p.endsWith(`/${loc}`)) return frSlug;
		}
	}
	const tail = slugFromPagePath(p);
	if (tail === 'quel-robot-acheter-enfant-5-ans-guide-achat') return tail;
	if (GUIDE_5_I18N_SLUGS.has(tail)) return 'quel-robot-acheter-enfant-5-ans-guide-achat';
	if (HOMEY_I18N_SLUGS.has(tail)) return 'test-homey-pro-deballage-installation';
	return null;
}

/** @param {{ articleTheme?: string }} [frontmatter] */
const REFONTE_PATHS = new Set([
	'/domotique/rubrique/esp32',
	'/domotique/rubrique/robots-aspirateurs',
	'/en/smart-home/robot-vacuums',
]);

export function isArticleRefonte({ slug, pathname, frontmatter } = {}) {
	if (frontmatter?.articleTheme === 'refonte') return true;
	const norm = normalizePath(pathname || '');
	const normSlash = norm === '/' ? norm : `${norm}/`;
	if (ALL_STEM_HUB_PATHS.has(normSlash)) return true;
	if (REFONTE_PATHS.has(norm)) return true;
	if (slug && ARTICLE_REFONTE_FR_SLUGS.has(slug)) return true;
	const tail = slug || slugFromPagePath(pathname || '');
	if (HOMEY_I18N_SLUGS.has(tail) || GUIDE_5_I18N_SLUGS.has(tail)) return true;
	const fr = frSlugFromPagePath(pathname || '');
	return Boolean(fr && ARTICLE_REFONTE_FR_SLUGS.has(fr));
}

export function articleRefonteFrSlug({ slug, pathname, frontmatter } = {}) {
	if (slug && ARTICLE_REFONTE_FR_SLUGS.has(slug)) return slug;
	const fr = frSlugFromPagePath(pathname || '');
	if (fr && ARTICLE_REFONTE_FR_SLUGS.has(fr)) return fr;
	if (frontmatter?.articleTheme === 'refonte' && slug) return slug;
	return null;
}