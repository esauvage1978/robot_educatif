/**
 * Pages pilote L01 + guides refonte : cartes produits au format catalogue en ligne (rxm / cmp-c).
 */
import { isArticleRefonte, slugFromPagePath } from './articleRefonte.mjs';
import { REFONTE_LOT_RXM_PATHS } from '../data/refonteLotRxmPaths.mjs';

const LOT_L01_RXM_PATHS = new Set([
	'/mbot2-vs-cyberpi-comparatif/',
	'/en/mbot2-vs-cyberpi/',
	'/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
	'/c-arduino-boucles-timing/',
]);

export function normalizePilotPath(pathname = '') {
	return (pathname || '')
		.replace(/^\/site_vitrine\/robot_educatif/, '')
		.replace(/\/$/, '')
		+ '/';
}

/** @param {{ pathname?: string; slug?: string; frontmatter?: { articleTheme?: string } }} opts */
export function useLotL01RxmVisual(opts = {}) {
	const p = normalizePilotPath(opts.pathname || '');
	if (LOT_L01_RXM_PATHS.has(p) || REFONTE_LOT_RXM_PATHS.has(p)) return true;
	if (isArticleRefonte(opts)) return true;
	const tail = opts.slug || slugFromPagePath(p);
	return tail === 'quel-robot-acheter-enfant-5-ans-guide-achat'
		|| tail === 'best-robot-for-a-5-year-old'
		|| tail === 'lernroboter-5-jahre'
		|| tail === 'robot-programmabile-5-anni'
		|| tail === 'robot-programable-5-anos';
}