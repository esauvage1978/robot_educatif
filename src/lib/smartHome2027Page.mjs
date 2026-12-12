import { marketFromPathname } from './amazonMarket.mjs';

const SLUG_RE =
	/smart-home-2027-home-assistant-homey-jeedom-alexa|hogar-inteligente-2027-home-assistant-homey-jeedom-alexa|casa-intelligente-2027-home-assistant-homey-jeedom-alexa|maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/;

export function isSmartHome2027Path(pathname = '') {
	const p = (pathname || '').replace(/^\/site_vitrine\/robot_educatif/, '');
	return SLUG_RE.test(p);
}

/** @returns {{ market: string; locale: string } | null} */
export function smartHome2027Context(pathname = '') {
	if (!isSmartHome2027Path(pathname)) return null;
	const market = marketFromPathname(pathname);
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	let locale = 'fr';
	if (p.startsWith('/domotique/')) locale = 'fr';
	else if (p.startsWith('/de/')) locale = 'de';
	else if (p.startsWith('/es/')) locale = 'es';
	else if (p.startsWith('/it/')) locale = 'it';
	else if (p.startsWith('/nl/')) locale = 'nl';
	else if (p.startsWith('/uk/')) locale = 'uk';
	else if (p.startsWith('/ca/')) locale = 'ca';
	else if (p.startsWith('/en/') || p.startsWith('/us/')) locale = 'en';
	return { market, locale };
}