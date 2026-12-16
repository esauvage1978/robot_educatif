/** Signature éditoriale et sous-ligne du logotype (8 langues). */
export const BRAND_TAGLINE = {
	fr: 'APPRENDRE · PROGRAMMER · INVENTER',
	en: 'LEARN · CODE · INVENT',
	uk: 'LEARN · CODE · INVENT',
	ca: 'LEARN · CODE · INVENT',
	de: 'LERNEN · PROGRAMMIEREN · ERFINDEN',
	it: 'IMPARARE · PROGRAMMARE · INVENTARE',
	es: 'APRENDER · PROGRAMAR · INVENTAR',
	nl: 'LEREN · PROGRAMMEREN · ONTDEKKEN',
};

export function brandLangFromPath(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/uk' || p.startsWith('/uk/')) return 'uk';
	if (p === '/ca' || p.startsWith('/ca/')) return 'ca';
	if (p === '/de' || p.startsWith('/de/')) return 'de';
	if (p === '/it' || p.startsWith('/it/')) return 'it';
	if (p === '/es' || p.startsWith('/es/')) return 'es';
	if (p === '/nl/' || p.startsWith('/nl/')) return 'nl';
	if (p === '/en' || p.startsWith('/en/')) return 'en';
	return 'fr';
}