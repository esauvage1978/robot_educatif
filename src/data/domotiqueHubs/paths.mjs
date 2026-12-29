/** Chemins publics des hubs domotique / smart home (slash final). */

/** @type {Record<string, string>} */
export const DOMOTIQUE_HUB_PATH = {
	fr: '/domotique/',
	en: '/en/smart-home/',
	de: '/de/smart-home/',
	it: '/it/domotica/',
	es: '/es/domotica/',
	nl: '/nl/smart-home/',
};

/** @param {string} lang */
export function domotiqueHubPath(lang) {
	return DOMOTIQUE_HUB_PATH[lang] || DOMOTIQUE_HUB_PATH.fr;
}