/** Chemins publics (slash final) des hubs STEM par tranche × langue. */

/** @type {Record<string, Record<string, string>>} */
export const STEM_HUB_PATHS_BY_BAND = {
	'4-7': {
		fr: '/robots-educatifs-4-7-ans/',
		en: '/en/educational-robots-ages-4-7/',
		uk: '/uk/educational-robots-ages-4-7/',
		ca: '/ca/educational-robots-ages-4-7/',
		de: '/de/bildungsroboter-4-7-jahre/',
		it: '/it/robot-educativi-4-7-anni/',
		es: '/es/robots-educativos-4-7-anos/',
		nl: '/nl/educatieve-robots-4-7-jaar/',
	},
	'6-9': {
		fr: '/robots-educatifs-6-9-ans/',
		en: '/en/educational-robots-ages-6-9/',
		uk: '/uk/educational-robots-ages-6-9/',
		ca: '/ca/educational-robots-ages-6-9/',
		de: '/de/bildungsroboter-6-9-jahre/',
		it: '/it/robot-educativi-6-9-anni/',
		es: '/es/robots-educativos-6-9-anos/',
		nl: '/nl/educatieve-robots-6-9-jaar/',
	},
	'8-12': {
		fr: '/robots-educatifs-8-12-ans/',
		en: '/en/educational-robots-ages-8-12/',
		uk: '/uk/educational-robots-ages-8-12/',
		ca: '/ca/educational-robots-ages-8-12/',
		de: '/de/bildungsroboter-8-12-jahre/',
		it: '/it/robot-educativi-8-12-anni/',
		es: '/es/robots-educativos-8-12-anos/',
		nl: '/nl/educatieve-robots-8-12-jaar/',
	},
	'10-14': {
		fr: '/robots-educatifs-10-14-ans/',
		en: '/en/educational-robots-ages-10-14/',
		uk: '/uk/educational-robots-ages-10-14/',
		ca: '/ca/educational-robots-ages-10-14/',
		de: '/de/bildungsroboter-10-14-jahre/',
		it: '/it/robot-educativi-10-14-anni/',
		es: '/es/robots-educativos-10-14-anos/',
		nl: '/nl/educatieve-robots-10-14-jaar/',
	},
};

export const STEM_AGE_BANDS = /** @type {const} */ (['4-7', '6-9', '8-12', '10-14']);

export const ALL_STEM_HUB_PATHS = new Set(
	Object.values(STEM_HUB_PATHS_BY_BAND).flatMap((byLang) => Object.values(byLang)),
);

/** @param {string} band @param {string} lang */
export function stemHubPath(band, lang) {
	const row = STEM_HUB_PATHS_BY_BAND[band];
	if (!row) throw new Error(`Unknown STEM band: ${band}`);
	const path = row[lang];
	if (!path) throw new Error(`No STEM hub path for band ${band} lang ${lang}`);
	return path;
}

/** @param {string} pathname */
export function stemHubBandFromPath(pathname) {
	let p = pathname.endsWith('/') ? pathname : `${pathname}/`;
	for (const [band, langs] of Object.entries(STEM_HUB_PATHS_BY_BAND)) {
		if (Object.values(langs).includes(p)) return band;
	}
	return null;
}