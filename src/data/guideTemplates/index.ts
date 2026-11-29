import type { GuideTemplate } from './types';
import { guideRobotEnfant5Ans } from './quel-robot-enfant-5-ans';

/**
 * Articles branchés sur le gabarit « guide d'achat » (GuideArticleLayout).
 * Un seul article pour l'instant, en attente de validation avant de l'étendre.
 */
export const GUIDE_TEMPLATES: Record<string, GuideTemplate> = {
	'quel-robot-acheter-enfant-5-ans-guide-achat': guideRobotEnfant5Ans,
};

export function guideTemplateFor(slug: string | undefined): GuideTemplate | null {
	if (!slug) return null;
	return GUIDE_TEMPLATES[slug] ?? null;
}
