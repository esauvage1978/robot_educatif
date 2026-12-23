import type { GuideTemplate } from './types';
import { heatzyPiloteProGuides } from './heatzy-pilote-pro/index';
import { homeAssistantVsHomeyProGuides } from './duels/home-assistant-vs-homey-pro-comparatif/index';
import { homeyProVsMiniGuides } from './duels/homey-pro-vs-homey-pro-mini-comparatif/index';
import { homeAssistantPi5Guides } from './home-assistant-pi5/index';

/** Marchés (langue + boutique Amazon) des articles domotique traduits sur le gabarit « guide d'achat ». */
export type GuideMarket = 'fr' | 'us' | 'uk' | 'ca' | 'de' | 'it' | 'es' | 'nl';

/**
 * Articles domotique branchés sur GuideArticleLayout (modèle de forme : article 5 ans).
 * Clé : slug FR de la collection domotique. Valeur : données du gabarit par marché.
 * FR : rendu par src/pages/domotique/[...slug].astro ; autres langues : pages MDX avec layout GuideMdxPage.
 */
export const DOMOTIQUE_GUIDE_TEMPLATES: Record<string, Partial<Record<GuideMarket, GuideTemplate>>> = {
	'test-heatzy-pilote-pro-fil-pilote-homey': heatzyPiloteProGuides,
	'home-assistant-vs-homey-pro-comparatif': homeAssistantVsHomeyProGuides,
	'homey-pro-vs-homey-pro-mini-comparatif': homeyProVsMiniGuides,
	'home-assistant-raspberry-pi-5-installation': homeAssistantPi5Guides,
};

export function domotiqueGuideFor(slug: string | undefined, market: GuideMarket = 'fr'): GuideTemplate | null {
	if (!slug) return null;
	return DOMOTIQUE_GUIDE_TEMPLATES[slug]?.[market] ?? null;
}
