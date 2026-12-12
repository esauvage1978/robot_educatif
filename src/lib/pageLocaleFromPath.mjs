/** Locale éditoriale à partir du pathname public (hors préfixe site_vitrine). */
export function pageLocaleFromPath(pathname = '') {
	const p = (pathname || '').replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p.startsWith('/de/')) return 'de';
	if (p.startsWith('/es/')) return 'es';
	if (p.startsWith('/it/')) return 'it';
	if (p.startsWith('/nl/')) return 'nl';
	if (p.startsWith('/en/') || p.startsWith('/uk/') || p.startsWith('/ca/')) return 'en';
	return 'fr';
}