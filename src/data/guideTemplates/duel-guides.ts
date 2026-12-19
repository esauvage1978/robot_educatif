import type { GuideTemplate } from './types';
import type { GuideMarket } from './domotique';
import { mbot2VsSpheroBoltPlusGuides } from './duels/mbot2-vs-sphero-bolt-plus-comparatif/index';
import { thymioVsMbotGuides } from './duels/thymio-vs-mbot-comparatif/index';
import { homeAssistantVsHomeyProGuides } from './duels/home-assistant-vs-homey-pro-comparatif/index';
import { homeyProVsMiniGuides } from './duels/homey-pro-vs-homey-pro-mini-comparatif/index';

/**
 * Comparatifs « A vs B » sur GuideArticleLayout — clé = slug FR (blog ou domotique).
 */
export const DUEL_GUIDE_TEMPLATES: Record<string, Partial<Record<GuideMarket, GuideTemplate>>> = {
	'mbot2-vs-sphero-bolt-plus-comparatif': mbot2VsSpheroBoltPlusGuides,
	'thymio-vs-mbot-comparatif': thymioVsMbotGuides,
	'home-assistant-vs-homey-pro-comparatif': homeAssistantVsHomeyProGuides,
	'homey-pro-vs-homey-pro-mini-comparatif': homeyProVsMiniGuides,
};

export function duelGuideFor(slug: string | undefined, market: GuideMarket = 'fr'): GuideTemplate | null {
	if (!slug) return null;
	return DUEL_GUIDE_TEMPLATES[slug]?.[market] ?? null;
}