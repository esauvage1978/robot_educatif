import type { GuideTemplate } from './types';
import type { GuideMarket } from './domotique';
import { logicielMblockGuides } from './logiciel-mblock/index';

/**
 * Articles « quel logiciel mBlock » branchés sur GuideArticleLayout (modèle 5 ans).
 * Clé : slug FR de la collection blog. Valeur : gabarit par marché.
 */
export const MBLOCK_SOFTWARE_GUIDE_TEMPLATES: Record<string, Partial<Record<GuideMarket, GuideTemplate>>> = {
	'logiciel-mblock-makeblock-mbot-quel-choisir': logicielMblockGuides,
};

export function mblockSoftwareGuideFor(slug: string | undefined, market: GuideMarket = 'fr'): GuideTemplate | null {
	if (!slug) return null;
	return MBLOCK_SOFTWARE_GUIDE_TEMPLATES[slug]?.[market] ?? null;
}