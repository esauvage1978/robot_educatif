/** Gabarits RXM des outils robot (FR uniquement). */

import { localizeReadAlsoCards } from '../lib/robotReadAlsoCards.mjs';

const FR_SHELLS = {
	budget: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Indiquez le nombre d’élèves, le modèle (mBot, mBot2…) et les postes (piles, rangement). Le <strong>calculateur</strong> additionne un budget TTC indicatif 2026 par élève et pour la classe.',
		answerCta: 'Ouvrir le calculateur',
		pointsTitle: 'À prévoir en plus',
		points: [
			{ icon: 'ti-cart', title: 'Kits', text: 'Prix kit neuf indicatifs — vérifiez la fiche produit du jour.' },
			{ icon: 'ti-home', title: 'Consommables', text: 'Piles rechargeables ou alcalines, câbles, étiquetage.' },
			{ icon: 'ti-target', title: 'Postes fixes', text: 'Rangement, tapis de ligne, éventuel SAV ou pièces de rechange.' },
		],
		kitsTitle: 'Kits et prix indicatifs (2026)',
		calcTitle: 'Calculateur interactif',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/equiper-classe-robots-budget-packs-2026/',
				title: 'Équiper une classe (packs)',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/configurateur-kit-robotique-classe/',
				title: 'Configurateur de kit',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/robot-pedagogique-ecole/',
				title: 'Robot pédagogique à l’école',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	kit: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Choisissez le robot, le nombre de postes et les accessoires (piles, chargeur, rangement). Le <strong>configurateur</strong> liste un kit cohérent pour votre classe avec liens vers nos comparatifs.',
		answerCta: 'Configurer le kit',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/calculateur-budget-robot-classe/',
				title: 'Calculateur budget',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/compatibilite-makeblock/',
				title: 'Matrice Makeblock',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/equiper-classe-robots-budget-packs-2026/',
				title: 'Packs classe 2026',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
		],
	},
	quiz: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Trois questions — <strong>âge, écran ou sans écran, budget</strong> — pour une recommandation immédiate et des liens vers nos guides d’achat détaillés.',
		answerCta: 'Lancer le quiz',
		guidesTitle: 'Relier chaque tranche d’âge à un guide',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
				title: 'Guide 5 ans',
				image: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
			},
			{
				href: '/quel-robot-educatif-choisir/',
				title: 'Comparateur interactif',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/meilleur-robot-programmable-enfant-2026/',
				title: 'Meilleurs robots 2026',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	makeblock: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Avant d’acheter un capteur Makeblock, vérifiez la <strong>connectique</strong> (RJ25 sur mBot classique, <strong>mBuild</strong> sur mBot2) et le robot cible dans la matrice ci-dessous.',
		answerCta: 'Voir la matrice',
		pointsTitle: 'Les points à vérifier',
		points: [
			{ icon: 'ti-target', title: 'Connecteur', text: 'RJ25 (mBot) vs prise mBuild (mBot2).' },
			{ icon: 'ti-watch', title: 'Logiciel', text: 'mBlock 5, Scratch ou Python sur CyberPi.' },
			{ icon: 'ti-cart', title: 'Alimentation', text: 'Piles AA ou batterie selon le châssis.' },
		],
		matrixTitle: 'Matrice de compatibilité',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Filtrez la matrice par robot avant d’ajouter un capteur au panier. En cas de doute entre châssis, comparez mBot et mBot2 dans notre guide dédié.',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
				title: 'mBot vs mBot2',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/accessoires-mbot-par-ou-commencer/',
				title: 'Accessoires mBot',
				image: '/images/products/mbot.webp',
			},
			{
				href: '/marque-makeblock/',
				title: 'Marque Makeblock',
				image: '/images/products/mbot2.webp',
			},
		],
	},
	parcours: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'<strong>Six semaines</strong> : Scratch (S1), mBot en mBlock (S2–3), pont Python dans mBlock (S4), Python au terminal (S5), projet libre (S6) — checklist à cocher, ~1 h par séance.',
		answerCta: 'Voir la checklist',
		tutorielTitle: 'Déroulé semaine par semaine',
		checklistTitle: 'Checklist interactive',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/generateur-fiche-seance-robotique-pdf/',
				title: 'Fiche séance PDF',
				image: '/images/schemas/fiche-seance.svg',
			},
			{
				href: '/calculateur-budget-robot-classe/',
				title: 'Budget classe',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/programmation/',
				title: 'Hub programmation',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	sessionPdf: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Quatre blocs — cycle et robot, compétences, déroulé minuté, grille d’évaluation — exportables en <strong>PDF</strong> à partir du cycle, du robot et de la durée choisis.',
		answerCta: 'Générer la fiche',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/parcours-scratch-python-6-semaines/',
				title: 'Parcours Scratch → Python',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/ressources-svg-schemas-mbot-capteurs/',
				title: 'Schémas SVG capteurs',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/10-projets-mbot-gratuits-classe-faciles/',
				title: '10 projets mBot',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	sensorSvg: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Bibliothèque de <strong>schémas SVG</strong> (ultrason, ligne, lumière) pour fiches de séance et affiches classe — fichiers vectoriels réutilisables.',
		answerCta: 'Parcourir les schémas',
		libraryTitle: 'Bibliothèque SVG',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Téléchargez les SVG pour une séance, puis croisez avec le tableau de réglages mBot2 si vous calibrez les capteurs en classe.',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/tableau-reglages-capteurs-mbot2-depannage/',
				title: 'Réglages capteurs mBot2',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/generateur-fiche-seance-robotique-pdf/',
				title: 'Fiche séance PDF',
				image: '/images/schemas/fiche-seance.svg',
			},
			{
				href: '/accessoires-mbot-par-ou-commencer/',
				title: 'Accessoires mBot',
				image: '/images/products/mbot.webp',
			},
		],
	},
	sensorCalib: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'<strong>Tableau interactif</strong> : réglages et dépannage ligne Quad RGB, ultrason, gyro CyberPi et lumière sur mBot et mBot2. Filtrez par capteur et symptôme.',
		answerCta: 'Ouvrir le tableau',
		pointsTitle: 'À vérifier avant d’étalonner',
		points: [
			{ icon: 'ti-cart', title: 'Batterie', text: 'AA ou pack chargé : un robot lent fausse ultrason et gyro.' },
			{ icon: 'ti-home', title: 'Surface', text: 'Tapis propre, ligne contrastée ; poussière sur le Quad RGB fausse le suiveur.' },
			{ icon: 'ti-watch', title: 'Profil mBlock', text: 'Choisissez mBot ou mBot2/CyberPi dans Périphériques avant les blocs capteurs.' },
		],
		tableTitle: 'Tableau interactif',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Un capteur « mort » est souvent un seuil ou un profil robot incorrect. Appliquez la ligne du tableau sur tapis propre avant de remplacer le module.',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/ressources-svg-schemas-mbot-capteurs/',
				title: 'Schémas SVG capteurs',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/compatibilite-makeblock/',
				title: 'Compatibilité Makeblock',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
				title: 'mBot vs mBot2',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
};

export const ROBOT_FR_TOOL_SHELL = FR_SHELLS;

export function robotFrToolShell(key) {
	if (!FR_SHELLS[key]) throw new Error(`robotFrToolShell: clé inconnue « ${key} »`);
	const shell = FR_SHELLS[key];
	if (!shell.readAlso) return shell;
	return { ...shell, readAlso: localizeReadAlsoCards(shell.readAlso, 'fr') };
}