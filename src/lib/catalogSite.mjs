/**
 * Catalogue validé (blocs-robot-educatif) — actif sur tout le site public.
 */
const CATALOG_EXCLUDE_PREFIXES = [
	'/styleguide',
	'/stats-articles-interne',
];

export function normalizeSitePath(pathname) {
	return (pathname || '')
		.replace(/^\/site_vitrine\/robot_educatif/, '')
		.replace(/\/$/, '')
		|| '/';
}

/** Pages hors gabarit catalogue (interne / maquette seulement). */
export function isCatalogActive(pathname) {
	const p = normalizeSitePath(pathname);
	for (const prefix of CATALOG_EXCLUDE_PREFIXES) {
		if (p === prefix || p.startsWith(`${prefix}/`)) return false;
	}
	return true;
}