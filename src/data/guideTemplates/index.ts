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
import { mbotClassroomGuide } from './mbot-classroom-projects';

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
	'10-projets-mbot-gratuits-classe-faciles': mbotClassroomGuide('fr', {
		title: '10 projets mBot gratuits pour la classe (fiches PDF + corrigés)',
		description:
			'10 activités mBot progressives pour le cycle 3 et le collège : durée, compétences et défi pour chaque séance, fiches élèves et corrigés mBlock en PDF à télécharger gratuitement.',
		faqSchema: [
			{
				question: 'Combien de temps pour les 10 projets mBot en classe ?',
				answer:
					'Comptez 4 à 6 séances de 45 minutes selon le niveau ; au moins deux séances pour les trois premiers projets (installation et premiers blocs).',
			},
			{
				question: 'Faut-il un mBot par élève ?',
				answer: 'Non : 1 robot pour 2 à 3 élèves favorise la collaboration ; environ 8 mBots pour une classe de 24.',
			},
			{
				question: 'Les PDF sont-ils gratuits ?',
				answer: 'Oui, téléchargement et impression libres en cadre pédagogique, sans inscription.',
			},
		],
	}),
};

export function guideTemplateFor(slug: string | undefined): GuideTemplate | null {
	if (!slug) return null;
	return GUIDE_TEMPLATES[slug] ?? null;
}
