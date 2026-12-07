/**
 * Pilotes catalogue validés (blocs-robot-educatif.html) — uniquement ces pages FR.
 */
import { DOMOTIQUE_SLUGS } from './domotiqueI18n.mjs';

/** Articles live avec gabarit catalogue (45 blocs). */
export const CATALOG_PILOT_FR_SLUGS = new Set([
	'robot-enfant-4-ans',
	'test-homey-pro-deballage-installation',
]);

/** @deprecated — alias pilotes catalogue */
export const ARTICLE_REFONTE_FR_SLUGS = CATALOG_PILOT_FR_SLUGS;

export const ARTICLE_REFONTE_WITNESS_PATHS = [
	'/robot-enfant-4-ans/index.html',
	'/domotique/test-homey-pro-deballage-installation/index.html',
];

const HOMEY_I18N_SLUGS = new Set([
	'homey-pro-unboxing-setup',
	'homey-pro-auspacken-einrichtung',
	'test-homey-pro-unboxing-installazione',
	'test-homey-pro-unboxing-instalacion',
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
		return CATALOG_PILOT_FR_SLUGS.has(s) ? s : null;
	}
	const tail = slugFromPagePath(p);
	if (tail === 'robot-enfant-4-ans') return tail;
	if (HOMEY_I18N_SLUGS.has(tail)) return 'test-homey-pro-deballage-installation';
	return null;
}

export function isCatalogPilot({ slug, pathname, frontmatter } = {}) {
	if (slug && CATALOG_PILOT_FR_SLUGS.has(slug)) return true;
	const tail = slug || slugFromPagePath(pathname || '');
	if (tail === 'robot-enfant-4-ans') return true;
	if (tail === 'test-homey-pro-deballage-installation') return true;
	const fr = frSlugFromPagePath(pathname || '');
	return Boolean(fr && CATALOG_PILOT_FR_SLUGS.has(fr));
}

/** Pilotes catalogue uniquement — ne pas activer sur les autres pages refonte legacy. */
export function isArticleRefonte(opts = {}) {
	return isCatalogPilot(opts);
}

export function articleRefonteFrSlug({ slug, pathname } = {}) {
	if (slug && CATALOG_PILOT_FR_SLUGS.has(slug)) return slug;
	const fr = frSlugFromPagePath(pathname || '');
	if (fr && CATALOG_PILOT_FR_SLUGS.has(fr)) return fr;
	return null;
}