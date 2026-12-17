import { normalizePathname } from './christmasBannerPaths.mjs';

/** Pages FR racine : guides idées cadeaux / sélections robots & STEM (pas /en, /uk, etc.). */
export const CULTURA_BANNER_PATHS = new Set([
	'/robot-educatif-cadeau-noel-2026/',
	'/idees-cadeaux-robotique-noel-rentree-anniversaire/',
	'/cadeau-robot-enfant-8-ans/',
	'/cadeau-robot-enfant-10-ans/',
	'/cadeau-geek-ado-programmation/',
	'/quel-robot-acheter-enfant-5-ans-guide-achat/',
	'/quel-robot-acheter-enfant-6-ans-guide-achat/',
	'/quel-robot-acheter-enfant-7-ans-guide-achat/',
	'/quel-robot-acheter-enfant-8-ans-guide-achat/',
	'/quel-robot-acheter-enfant-10-ans-guide-achat/',
	'/quel-robot-acheter-enfant-11-ans-guide-achat/',
	'/quel-robot-acheter-enfant-12-ans-guide-achat/',
	'/meilleur-robot-programmable-enfant-2026/',
	'/robot-moins-de-50-euros/',
	'/robot-moins-de-100-euros/',
	'/robot-educatif-pas-cher-compromis/',
	'/categorie/cadeaux/',
	'/black-friday/',
]);

const LOCALE_PREFIX = /^\/(en|uk|ca|us|de|it|es|nl)(\/|$)/;

export function isFrCulturaBannerPage(pathname) {
	const p = normalizePathname(pathname);
	if (LOCALE_PREFIX.test(p)) return false;
	return CULTURA_BANNER_PATHS.has(p);
}

export function isFrCulturaBannerSlug(articleSlug) {
	if (!articleSlug) return false;
	return CULTURA_BANNER_PATHS.has(`/${articleSlug}/`);
}