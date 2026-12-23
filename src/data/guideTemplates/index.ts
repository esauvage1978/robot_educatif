import type { GuideTemplate } from './types';
import { guideRobotEnfant4Ans } from './quel-robot-enfant-4-ans';
import { guideRobotEnfant5Ans } from './quel-robot-enfant-5-ans';
import { guideRobotEnfant6Ans } from './quel-robot-enfant-6-ans';
import { guideRobotEnfant7Ans } from './quel-robot-enfant-7-ans';
import { guideRobotEnfant8Ans } from './quel-robot-enfant-8-ans';
import { guideRobotEnfant10Ans } from './quel-robot-enfant-10-ans';
import { guideRobotEnfant12Ans } from './quel-robot-enfant-12-ans';
import { guideRobotProgrammable14Ans } from './quel-robot-programmable-14-ans';
import { guideKitRobotiqueAdulte } from './kit-robotique-adulte-debutant';
import { logicielMblockGuides } from './logiciel-mblock/index';
import { mbot2VsSpheroBoltPlusGuides } from './duels/mbot2-vs-sphero-bolt-plus-comparatif/index';
import { thymioVsMbotGuides } from './duels/thymio-vs-mbot-comparatif/index';
import { guideMeilleurRobotProgrammableEnfant2026 } from './meilleur-robot-programmable-enfant-2026';

/**
 * Articles branchés sur le gabarit « guide d'achat » (GuideArticleLayout).
 * Lot 1 : guides d'âge FR alignés sur le modèle 5 ans (lot 0 : sommaire sticky).
 */
export const GUIDE_TEMPLATES: Record<string, GuideTemplate> = {
	'robot-enfant-4-ans': guideRobotEnfant4Ans,
	'quel-robot-acheter-enfant-5-ans-guide-achat': guideRobotEnfant5Ans,
	'quel-robot-acheter-enfant-6-ans-guide-achat': guideRobotEnfant6Ans,
	'quel-robot-acheter-enfant-7-ans-guide-achat': guideRobotEnfant7Ans,
	'quel-robot-acheter-enfant-8-ans-guide-achat': guideRobotEnfant8Ans,
	'quel-robot-acheter-enfant-10-ans-guide-achat': guideRobotEnfant10Ans,
	'quel-robot-acheter-enfant-12-ans-guide-achat': guideRobotEnfant12Ans,
	'robot-programmable-14-ans-ado': guideRobotProgrammable14Ans,
	'kit-robotique-adulte-debutant': guideKitRobotiqueAdulte,
	'logiciel-mblock-makeblock-mbot-quel-choisir': logicielMblockGuides.fr,
	'mbot2-vs-sphero-bolt-plus-comparatif': mbot2VsSpheroBoltPlusGuides.fr,
	'thymio-vs-mbot-comparatif': thymioVsMbotGuides.fr,
	'meilleur-robot-programmable-enfant-2026': guideMeilleurRobotProgrammableEnfant2026,
};

export function guideTemplateFor(slug: string | undefined): GuideTemplate | null {
	if (!slug) return null;
	return GUIDE_TEMPLATES[slug] ?? null;
}
