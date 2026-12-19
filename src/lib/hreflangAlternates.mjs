/**
 * Source unique des balises hreflang (HTML + sitemap xhtml:link).
 * Locales : fr, en, en-US (us→/en/), en-GB, en-CA, fr-CA, de, it, es, nl, x-default.
 */
import { expandLangPair, findPair } from './i18n.mjs';

/** Clés de paire i18n → code hreflang BCP47. */
export const HREFLANG_BY_LOCALE = {
	fr: 'fr',
	en: 'en',
	us: 'en-US',
	uk: 'en-GB',
	ca: 'en-CA',
	frCa: 'fr-CA',
	de: 'de',
	it: 'it',
	es: 'es',
	nl: 'nl',
};

const LOCALE_ORDER = ['fr', 'en', 'us', 'uk', 'ca', 'frCa', 'de', 'it', 'es', 'nl'];

/**
 * @param {string} pathname chemin public (ex. /quel-robot-…/)
 * @param {{ site?: string, pageExists?: (path: string) => boolean }} [opts]
 * @returns {{ hreflang: string, href: string }[] | null}
 */
export function alternateLinksForPath(pathname, opts = {}) {
	const site = (opts.site || 'https://robot-educatif.info').replace(/\/$/, '');
	const exists = opts.pageExists || (() => true);
	const pair = expandLangPair(findPair(pathname));
	if (!pair) return null;

	const links = [];
	for (const loc of LOCALE_ORDER) {
		const path = pair[loc];
		if (!path) continue;
		const hreflang = HREFLANG_BY_LOCALE[loc];
		if (!hreflang) continue;
		if (!exists(path)) continue;
		links.push({
			hreflang,
			href: `${site}${path.startsWith('/') ? path : `/${path}`}`,
		});
	}

	const xDefaultPath = pair.fr || pair.en || pair.it;
	if (xDefaultPath && exists(xDefaultPath)) {
		links.push({
			hreflang: 'x-default',
			href: `${site}${xDefaultPath.startsWith('/') ? xDefaultPath : `/${xDefaultPath}`}`,
		});
	}

	return links.length >= 2 ? links : null;
}

/** Balises <link rel="alternate" …> pour injection dans le <head>. */
export function alternateLinkTagsForPath(pathname, opts = {}) {
	const links = alternateLinksForPath(pathname, opts);
	if (!links) return '';
	return links
		.map(
			({ hreflang, href }) =>
				`<link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
		)
		.join('\n\t\t');
}