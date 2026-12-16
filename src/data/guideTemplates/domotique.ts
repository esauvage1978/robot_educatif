import type { GuideTemplate } from './types';
import { heatzyPiloteProGuides } from './heatzy-pilote-pro/index';

/** Marchés (langue + boutique Amazon) des articles domotique traduits sur le gabarit « guide d'achat ». */
export type GuideMarket = 'fr' | 'us' | 'uk' | 'ca' | 'de' | 'it' | 'es' | 'nl';

/**
 * Articles domotique branchés sur GuideArticleLayout (modèle de forme : article 5 ans).
 * Clé : slug FR de la collection domotique. Valeur : données du gabarit par marché.
 * FR : rendu par src/pages/domotique/[...slug].astro ; autres langues : pages MDX avec layout GuideMdxPage.
 */
export const DOMOTIQUE_GUIDE_TEMPLATES: Record<string, Partial<Record<GuideMarket, GuideTemplate>>> = {
	'test-heatzy-pilote-pro-fil-pilote-homey': heatzyPiloteProGuides,
};

export function domotiqueGuideFor(slug: string | undefined, market: GuideMarket = 'fr'): GuideTemplate | null {
	if (!slug) return null;
	return DOMOTIQUE_GUIDE_TEMPLATES[slug]?.[market] ?? null;
}
