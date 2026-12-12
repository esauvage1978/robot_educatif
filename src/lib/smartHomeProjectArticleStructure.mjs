/**
 * Blocs gabarit rxm (answer30, points, conclusion, FAQ) pour les fiches projet L05.
 */
import { pickRxmProseIcon } from './rxmProseIcons.mjs';

const POINT_ICONS = ['bolt', 'tools', 'check', 'wifi'];

/**
 * @param {{
 *   content: {
 *     geoAnswer?: string;
 *     expectedOutcomes?: string[];
 *     limits?: string[];
 *     prerequisites?: { label: string; detail: string }[];
 *     faq?: { question: string; answer: string }[];
 *     scenarios?: { title: string; description: string }[];
 *   };
 *   useCase?: { title?: string };
 * }} opts
 */
export function structureForSmartHomeProject({ content, useCase }) {
	if (!content?.geoAnswer) return undefined;

	const pointsFromPrereq = (content.prerequisites || []).slice(0, 4).map((p, i) => ({
		icon: POINT_ICONS[i % POINT_ICONS.length],
		title: p.label,
		text: p.detail,
	}));

	const pointsFromOutcomes =
		pointsFromPrereq.length >= 4
			? pointsFromPrereq
			: (content.expectedOutcomes || []).slice(0, 4).map((text, i) => ({
					icon: POINT_ICONS[i % POINT_ICONS.length],
					title: `Objectif ${i + 1}`,
					text,
				}));

	const points = pointsFromPrereq.length >= 2 ? pointsFromPrereq : pointsFromOutcomes;

	const scenario = content.scenarios?.[0];
	const conclusion = scenario
		? `Pour « ${useCase?.title || 'ce projet'} », le scénario <strong>${scenario.title}</strong> résume l’usage : ${scenario.description} Poursuivez avec le tutoriel pas à pas ci-dessous puis ajustez le matériel dans le configurateur intégré.`
		: `Vous avez cadré « ${useCase?.title || 'ce projet'} » : validez le matériel du profil recommandé, suivez les huit étapes du tutoriel, puis enregistrez vos automatisations dans Home Assistant.`;

	const faq = (content.faq || []).map((item) => ({
		question: item.question,
		answer: typeof item.answer === 'string' ? item.answer : String(item.answer ?? ''),
	}));

	return {
		answer30: content.geoAnswer,
		pointsIntro: 'Avant d’acheter ou de câbler, vérifiez ces quatre points pour ce projet domotique.',
		points: points.slice(0, 4),
		conclusion,
		faq: faq.length ? faq : undefined,
	};
}

/** Titres de section → icônes rxm (ordre stable dans ShppRxmSection). */
export function shppSectionIcon(title, index) {
	const [icon] = pickRxmProseIcon(title, index);
	return icon;
}