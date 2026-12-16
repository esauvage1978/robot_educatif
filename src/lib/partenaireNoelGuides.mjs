import { findPair } from './i18n.mjs';
import { domotiquePath, frDomotiquePath } from './domotiqueI18n.mjs';

/**
 * @param {string} lang
 * @param {{ kind: string, fr?: string, slug?: string }} item
 * @param {(l: string) => string} contentLang
 * @returns {string | null}
 */
export function partenaireNoelGuideHref(lang, item, contentLang) {
	if (item.kind === 'hubCodes') return null;
	if (item.kind === 'dom' && item.slug) {
		const cl = contentLang(lang);
		if (cl === 'fr') return frDomotiquePath(item.slug);
		const p = domotiquePath(cl, item.slug);
		return p || frDomotiquePath(item.slug);
	}
	if (item.kind === 'pair' && item.fr) {
		const pair = findPair(item.fr);
		const cl = contentLang(lang);
		return pair?.[cl] || pair?.en || pair?.fr || item.fr;
	}
	return null;
}