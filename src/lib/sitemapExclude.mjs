/**
 * Chemins exclus du sitemap et ciblés noindex,follow (hubs promo Black Friday, fiches partenaires fines).
 */
import { PREFIX } from '../data/partenaires/site.mjs';

const PARTNER_HUBS = new Set(Object.values(PREFIX));

/** @param {string} pathname */
export function isBlackFridayPath(pathname) {
	const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
	return p === '/black-friday/' || /\/black-friday\/$/.test(p);
}

/** Fiche partenaire (pas l’index hub). */
/** @param {string} pathname */
export function isPartnerFinePath(pathname) {
	const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
	if (PARTNER_HUBS.has(p)) return false;
	return (
		/^\/partenaires\/[^/]+\/$/.test(p) ||
		/^\/(?:en|uk|ca|de|it|es|nl)\/(?:partners?|socios)\/[^/]+\/$/.test(p)
	);
}

/** @param {string} pathname */
export function excludeFromSitemap(pathname) {
	return isBlackFridayPath(pathname) || isPartnerFinePath(pathname);
}

/** @param {string} href */
export function isMaillageLinkExcluded(href) {
	const p = href.endsWith('/') ? href : `${href}/`;
	return excludeFromSitemap(p);
}