/**
 * Données Schema.org partagées (GEO / E-E-A-T) — source unique pour Organization & WebSite.
 */
export const SITE_ORIGIN = 'https://robot-educatif.info';

export const ORGANIZATION_SAME_AS = [
	'https://www.facebook.com/roboteducatif.info',
	'https://www.pinterest.fr/roboteducatif/',
	'https://youtube.com/@roboteducatif6268',
];

/** Compétences éditoriales du site (robotique éducative + domotique locale). */
export const ORGANIZATION_KNOWS_ABOUT = [
	'Educational robotics for children aged 3–16',
	'mBlock and Scratch programming for kids',
	'Arduino and Raspberry Pi starter kits',
	'Local smart home with ESP32 and ESPHome',
	'Zigbee, Thread, Matter and Wi-Fi smart home protocols',
	'Home Assistant, Homey, Jeedom and Shelly',
	'Heatzy fil pilote heating',
	'Smart home troubleshooting and error codes',
];

const CONTACT_EMAIL = 'contact@robot-educatif.info';

/** @param {string} pathname */
export function inLanguageFromPathname(pathname) {
	const p = pathname.replace(/\/$/, '') || '/';
	if (p === '/uk' || p.startsWith('/uk/')) return 'en-GB';
	if (p === '/ca' || p.startsWith('/ca/')) return 'en-CA';
	if (p === '/en' || p.startsWith('/en/')) return 'en-US';
	if (p === '/de' || p.startsWith('/de/')) return 'de-DE';
	if (p === '/it' || p.startsWith('/it/')) return 'it-IT';
	if (p === '/es' || p.startsWith('/es/')) return 'es-ES';
	if (p === '/nl' || p.startsWith('/nl/')) return 'nl-NL';
	return 'fr-FR';
}

/** Pages outils / fiches techniques → TechArticle plutôt que BlogPosting. */
const TECH_ARTICLE_RE =
	/\/(simulateur-couverture|generateur-projet-esp32|matrice-protocoles-hubs|matrice-compatibilite|codes-erreurs|diagnostic-par-symptome|configurateur-projet|code-erreur|error\/|esp32-project-bom|zigbee-coverage|protocols-hubs|compatibilit|foutcodes|fehlercodes|codici-errore|codigos-error|simulatore-copertura|simulador-cobertura|quel-robot-educatif-choisir|outil-quel-robot)/i;

/** @param {string} pathname */
export function schemaArticleTypeForPath(pathname) {
	return TECH_ARTICLE_RE.test(pathname) ? 'TechArticle' : 'BlogPosting';
}

/**
 * @param {string} siteUrl base avec slash final
 * @param {{ name?: string, description?: string, inLanguage?: string, searchUrlTemplate?: string }} [opts]
 */
export function buildWebsiteJsonLd(siteUrl, opts = {}) {
	const url = (opts.url ?? siteUrl).replace(/\/$/, '') + '/';
	const searchTemplate =
		opts.searchUrlTemplate ?? `${siteUrl.replace(/\/$/, '')}/recherche/?q={search_term_string}`;
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_ORIGIN}/#website`,
		name: opts.name ?? 'ROBOT éducatif',
		description: opts.description,
		url,
		inLanguage: opts.inLanguage ?? 'fr-FR',
		publisher: { '@id': `${SITE_ORIGIN}/#organization` },
		potentialAction: {
			'@type': 'SearchAction',
			target: { '@type': 'EntryPoint', urlTemplate: searchTemplate },
			'query-input': 'required name=search_term_string',
		},
	};
}

/**
 * @param {string} siteUrl
 * @param {{ name?: string }} [opts]
 */
export function buildOrganizationJsonLd(siteUrl, opts = {}) {
	const base = siteUrl.replace(/\/$/, '');
	return {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': `${SITE_ORIGIN}/#organization`,
		name: opts.name ?? 'ROBOT éducatif',
		url: `${SITE_ORIGIN}/`,
		logo: {
			'@type': 'ImageObject',
			url: `${SITE_ORIGIN}/favicon-a-512.png`,
		},
		email: CONTACT_EMAIL,
		sameAs: ORGANIZATION_SAME_AS,
		knowsAbout: ORGANIZATION_KNOWS_ABOUT,
	};
}

/** Publisher JSON-LD imbriqué dans Article / BlogPosting / TechArticle. */
export function buildArticlePublisherJsonLd(site) {
	const base = (site?.toString() || SITE_ORIGIN).replace(/\/$/, '');
	return {
		'@type': 'Organization',
		'@id': `${SITE_ORIGIN}/#organization`,
		name: 'ROBOT éducatif',
		url: `${SITE_ORIGIN}/`,
		logo: {
			'@type': 'ImageObject',
			url: `${SITE_ORIGIN}/favicon-a-512.png`,
		},
		sameAs: ORGANIZATION_SAME_AS,
	};
}