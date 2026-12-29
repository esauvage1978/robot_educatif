/**
 * Détecte les URL boutique partenaire qui ne sont pas des fiches produit
 * (homepage, segment locale /fr, chemin trop court).
 */

export const LOCALE_PATH_SEGMENTS = new Set([
	'fr',
	'en',
	'de',
	'es',
	'it',
	'nl',
	'uk',
	'ca',
	'us',
	'eu',
	'fr-fr',
	'en-us',
	'en-gb',
	'de-de',
	'es-es',
	'it-it',
	'nl-nl',
	'pt',
	'pl',
	'be',
	'ch',
	'at',
	'www',
]);

export function isLocaleOrShortSegment(seg) {
	const s = String(seg || '')
		.toLowerCase()
		.replace(/\.(html?|php)$/i, '');
	if (!s) return true;
	if (s.length <= 3) return true;
	if (LOCALE_PATH_SEGMENTS.has(s)) return true;
	if (/^[a-z]{2}(-[a-z]{2})?$/.test(s) && s.length <= 5) return true;
	return false;
}

/** @param {string} pathname */
export function isNonProductPartnerPath(pathname) {
	const segs = String(pathname || '')
		.replace(/\/$/, '')
		.split('/')
		.filter(Boolean);
	if (!segs.length) return true;
	if (segs.length === 1 && isLocaleOrShortSegment(segs[0])) return true;
	const last = segs[segs.length - 1];
	if (isLocaleOrShortSegment(last)) return true;
	return false;
}

/** @param {string} uedUrl */
export function productTitleFromPartnerDestUrl(uedUrl) {
	try {
		const dest = new URL(uedUrl);
		if (isNonProductPartnerPath(dest.pathname)) return '';
		const last =
			dest.pathname
				.replace(/\/$/, '')
				.split('/')
				.filter(Boolean)
				.pop() || '';
		const slug = last.replace(/\.(html?|php)$/i, '');
		if (!slug || isLocaleOrShortSegment(slug)) return '';
		return slug
			.split('-')
			.filter(Boolean)
			.map((w) => (/^(n100|n150|nvme|ha|frigate|pc|ssd|ram|go|ai|usb|wifi)$/i.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
			.join(' ');
	} catch {
		return '';
	}
}