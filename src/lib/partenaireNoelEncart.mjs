import { LANG_PAIRS } from './i18n.mjs';
import { domotiquePath } from './domotiqueI18n.mjs';
import { normalizePathname } from './christmasBannerPaths.mjs';

const ELEGOO_FR_PATHS = [
	'/atelier-stem-imprimante-3d-neuheiten-2026-2027/',
	'/marque-elegoo/',
	'/robot-educatif-cadeau-noel-2026/',
	'/idees-cadeaux-robotique-noel-rentree-anniversaire/',
	'/cadeau-geek-ado-programmation/',
	'/black-friday/',
	'/categorie/cadeaux/',
];

const ECOVACS_DOM_SLUGS = [
	'robot-aspirateur-compatible-home-assistant',
	'robot-aspirateur-moins-de-200-euros',
	'robot-aspirateur-laveur-serpilliere-station',
	'robot-aspirateur-navigation-lidar-camera-gyroscope',
];

/** @param {string[]} frPaths @returns {Set<string>} */
function expandFromFrPaths(frPaths) {
	const out = new Set();
	for (const fr of frPaths) {
		const pair = LANG_PAIRS.find((x) => x.fr === fr);
		if (pair) {
			for (const v of Object.values(pair)) if (typeof v === 'string' && v) out.add(v);
		} else {
			out.add(fr);
		}
	}
	return out;
}

function expandEcovacsDomotique() {
	const out = new Set();
	for (const slug of ECOVACS_DOM_SLUGS) {
		out.add(`/domotique/${slug}/`);
		for (const lang of ['en', 'de', 'it', 'es']) {
			const p = domotiquePath(lang, slug);
			if (p) out.add(p);
		}
	}
	const bf = LANG_PAIRS.find((x) => x.fr === '/black-friday/');
	if (bf) for (const v of Object.values(bf)) if (typeof v === 'string') out.add(v);
	return out;
}

export const PAGES_ENCART_ELEGOO = expandFromFrPaths(ELEGOO_FR_PATHS);
export const PAGES_ENCART_ECOVACS = expandEcovacsDomotique();

/** @param {string} pathname @returns {'elegoo'|'ecovacs'|null} */
export function encartPartenaireNoelPour(pathname) {
	const p = normalizePathname(pathname);
	if (PAGES_ENCART_ELEGOO.has(p)) return 'elegoo';
	if (PAGES_ENCART_ECOVACS.has(p)) return 'ecovacs';
	return null;
}