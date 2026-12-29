/** Locale BCP 47 pour FormattedDate sur les fiches codes erreur. */
export const ERROR_PAGE_DATE_LOCALE = {
	fr: 'fr-FR',
	de: 'de-DE',
	es: 'es-ES',
	it: 'it-IT',
	nl: 'nl-NL',
	uk: 'en-GB',
	ca: 'en-GB',
	en: 'en-US',
};

/** @param {string} pageLang */
export function errorPageDateLocale(pageLang) {
	const locale = ERROR_PAGE_DATE_LOCALE[pageLang];
	if (!locale) throw new Error(`errorPageDateLocale: langue non gérée « ${pageLang} »`);
	return locale;
}