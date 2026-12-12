/**
 * Pages pilote L01–L03 + guides refonte : cartes produits au format catalogue en ligne (rxm / cmp-c).
 */
import { isArticleRefonte, slugFromPagePath } from './articleRefonte.mjs';
import {
	isLotL01ComparatifReprisePath,
	normalizeLotL01Path,
} from '../data/lotL01ComparatifReprisePaths.mjs';
import { LOT_L02_RXM_PATHS } from '../data/lotL02RxmPaths.mjs';
import { LOT_L03_RXM_PATHS } from '../data/lotL03RxmPaths.mjs';

export function normalizePilotPath(pathname = '') {
	return normalizeLotL01Path(pathname);
}

/** @param {{ pathname?: string; slug?: string; frontmatter?: { articleTheme?: string } }} opts */
export function useLotL01RxmVisual(opts = {}) {
	const p = normalizePilotPath(opts.pathname || '');
	if (isLotL01ComparatifReprisePath(p)) return true;
	if (LOT_L02_RXM_PATHS.has(p)) return true;
	if (LOT_L03_RXM_PATHS.has(p)) return true;
	if (isArticleRefonte(opts)) return true;
	const tail = opts.slug || slugFromPagePath(p);
	return tail === 'quel-robot-acheter-enfant-5-ans-guide-achat'
		|| tail === 'best-robot-for-a-5-year-old'
		|| tail === 'lernroboter-5-jahre'
		|| tail === 'robot-programmabile-5-anni'
		|| tail === 'robot-programable-5-anos';
}