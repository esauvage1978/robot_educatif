/**
 * Fiches partenaires retirées du registre (statut non publiable) — 301 vers le hub par locale.
 * Couvre le sitemap live et les anciennes URL indexées.
 */
export const PARTENAIRES_RETIRES_SLUGS = [
	'circuitmess',
	'enabot-us',
	'esseeffe-it',
	'hifi-regler-de',
	'paj-gps-es-pt',
	'paj-gps-france',
	'paj-gps-italy',
];

const HUB_PAR_PREFIX = [
	'/partenaires/',
	'/en/partners/',
	'/uk/partners/',
	'/ca/partners/',
	'/de/partner/',
	'/it/partner/',
	'/es/socios/',
	'/nl/partners/',
];

/** @returns {Record<string, string>} chemins Astro redirects (from → hub) */
export function redirectsPartenairesRetires() {
	const out = {};
	for (const hub of HUB_PAR_PREFIX) {
		for (const slug of PARTENAIRES_RETIRES_SLUGS) {
			out[`${hub}${slug}/`] = hub;
		}
	}
	return out;
}

export function pathsPartenairesRetires() {
	return Object.keys(redirectsPartenairesRetires());
}