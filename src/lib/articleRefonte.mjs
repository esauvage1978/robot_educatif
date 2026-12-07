/**
 * Catalogue validé (blocs-robot-educatif.html) — déployé sur tout le site.
 */
import { isCatalogActive, normalizeSitePath } from './catalogSite.mjs';

/** Pages pilotes historiques (témoins visuels / scripts). */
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
	return normalizeSitePath(pathname);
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
	void slug;
	void frontmatter;
	return isCatalogActive(pathname || '');
}

export { isCatalogActive } from './catalogSite.mjs';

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