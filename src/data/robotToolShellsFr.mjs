/** Gabarits RXM des outils robot (FR uniquement). */

import { localizeReadAlsoCards } from '../lib/robotReadAlsoCards.mjs';

const FR_SHELLS = {
	budget: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Indiquez le nombre d’élèves, le modèle de robot, comme le mBot ou le mBot2, et les dépenses annexes telles que les piles et le rangement. Le <strong>calculateur</strong> estime un budget TTC indicatif pour 2026, par élève et pour toute la classe.',
		answerCta: 'Ouvrir le calculateur',
		pointsTitle: 'À prévoir en plus',
		points: [
			{ icon: 'ti-cart', title: 'Kits', text: 'Les prix des kits neufs sont indicatifs. Vérifiez le prix du jour sur la fiche produit.' },
			{ icon: 'ti-home', title: 'Consommables', text: 'Pensez aux piles rechargeables ou alcalines, aux câbles et à l’étiquetage.' },
			{ icon: 'ti-target', title: 'Postes fixes', text: 'Prévoyez le rangement, les tapis de suivi de ligne et, si besoin, le SAV ou des pièces de rechange.' },
		],
		kitsTitle: 'Les kits et leurs prix indicatifs en 2026',
		calcTitle: 'Calculateur interactif',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/equiper-classe-robots-budget-packs-2026/',
				title: 'Équiper une classe avec des packs de robots',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/configurateur-kit-robotique-classe/',
				title: 'Le configurateur de kit robotique',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/robot-pedagogique-ecole/',
				title: 'Le robot pédagogique à l’école',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	kit: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Choisissez le robot, le nombre de postes et les accessoires, comme les piles, le chargeur ou le rangement. Le <strong>configurateur</strong> compose un kit cohérent pour votre classe et vous renvoie vers nos comparatifs.',
		answerCta: 'Configurer le kit',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/calculateur-budget-robot-classe/',
				title: 'Le calculateur de budget pour la classe',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/compatibilite-makeblock/',
				title: 'La matrice de compatibilité Makeblock',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/equiper-classe-robots-budget-packs-2026/',
				title: 'Les packs de robots pour la classe en 2026',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
		],
	},
	quiz: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Répondez à trois questions sur <strong>l’âge de l’enfant, l’usage d’un écran et votre budget</strong>. Vous obtenez aussitôt une recommandation et des liens vers nos guides d’achat détaillés.',
		answerCta: 'Lancer le quiz',
		guidesTitle: 'Nos guides pour chaque tranche d’âge',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
				title: 'Quel robot acheter pour un enfant de 5 ans ?',
				image: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
			},
			{
				href: '/quel-robot-educatif-choisir/',
				title: 'Le comparateur interactif de robots',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/meilleur-robot-programmable-enfant-2026/',
				title: 'Les meilleurs robots programmables de 2026',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	makeblock: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Avant d’acheter un capteur Makeblock, vérifiez sa <strong>connectique</strong> : le mBot classique utilise le RJ25 et le mBot2 le <strong>mBuild</strong>. Contrôlez ensuite dans la matrice ci-dessous qu’il est compatible avec votre robot.',
		answerCta: 'Voir la matrice',
		pointsTitle: 'Les points à vérifier',
		points: [
			{ icon: 'ti-target', title: 'Connecteur', text: 'Le mBot utilise des connecteurs RJ25, tandis que le mBot2 dispose d’une prise mBuild.' },
			{ icon: 'ti-watch', title: 'Logiciel', text: 'La programmation se fait avec mBlock 5, Scratch ou Python sur CyberPi.' },
			{ icon: 'ti-cart', title: 'Alimentation', text: 'Selon le châssis, le robot fonctionne avec des piles AA ou une batterie.' },
		],
		matrixTitle: 'Matrice de compatibilité',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Filtrez la matrice par robot avant d’ajouter un capteur à votre panier. Si vous hésitez entre les deux châssis, consultez notre',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
				title: 'mBot ou mBot2 : lequel choisir ?',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/accessoires-mbot-par-ou-commencer/',
				title: 'Par où commencer avec les accessoires mBot ?',
				image: '/images/products/mbot.webp',
			},
			{
				href: '/marque-makeblock/',
				title: 'Notre avis sur la marque Makeblock',
				image: '/images/products/mbot2.webp',
			},
		],
	},
	parcours: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Ce parcours dure <strong>six semaines</strong>, à raison d’environ une heure par séance. La première semaine est consacrée à Scratch, puis les semaines 2 et 3 au mBot avec mBlock. La semaine 4 fait la transition vers Python dans mBlock, la semaine 5 passe à Python dans le terminal et la semaine 6 est réservée à un projet libre. Une checklist vous permet de cocher chaque étape.',
		answerCta: 'Voir la checklist',
		tutorielTitle: 'Le déroulé semaine par semaine',
		checklistTitle: 'Checklist interactive',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/generateur-fiche-seance-robotique-pdf/',
				title: 'Générer une fiche de séance en PDF',
				image: '/images/schemas/fiche-seance.svg',
			},
			{
				href: '/calculateur-budget-robot-classe/',
				title: 'Calculer le budget robotique d’une classe',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/programmation/',
				title: 'Tous nos contenus sur la programmation',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	sessionPdf: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Choisissez le cycle, le robot et la durée pour obtenir une fiche exportable en <strong>PDF</strong>. Elle comprend quatre blocs : le cycle et le robot, les compétences, le déroulé minuté et la grille d’évaluation.',
		answerCta: 'Générer la fiche',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/parcours-scratch-python-6-semaines/',
				title: 'Le parcours de Scratch à Python',
				image: '/images/models/makeblock-mbot-mcore.webp',
			},
			{
				href: '/ressources-svg-schemas-mbot-capteurs/',
				title: 'Les schémas SVG des capteurs',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/10-projets-mbot-gratuits-classe-faciles/',
				title: '10 projets mBot pour la classe',
				image: '/images/models/makeblock-mbot2.webp',
			},
		],
	},
	sensorSvg: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Cette bibliothèque réunit des <strong>schémas SVG</strong> des capteurs à ultrasons, de suivi de ligne et de lumière. Ces fichiers vectoriels sont réutilisables dans vos fiches de séance et sur vos affiches de classe.',
		answerCta: 'Parcourir les schémas',
		libraryTitle: 'La bibliothèque de schémas SVG',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml: 'Téléchargez les schémas SVG dont vous avez besoin pour votre séance, puis complétez-les avec notre',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/tableau-reglages-capteurs-mbot2-depannage/',
				title: 'Régler les capteurs du mBot2',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/generateur-fiche-seance-robotique-pdf/',
				title: 'Générer une fiche de séance en PDF',
				image: '/images/schemas/fiche-seance.svg',
			},
			{
				href: '/accessoires-mbot-par-ou-commencer/',
				title: 'Par où commencer avec les accessoires mBot ?',
				image: '/images/products/mbot.webp',
			},
		],
	},
	sensorCalib: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Ce <strong>tableau interactif</strong> vous aide à régler et à dépanner le suiveur de ligne Quad RGB, le capteur à ultrasons, le gyroscope du CyberPi et le capteur de lumière sur mBot et mBot2. Filtrez les lignes par capteur et par symptôme.',
		answerCta: 'Ouvrir le tableau',
		pointsTitle: 'Ce qu’il faut vérifier avant d’étalonner',
		points: [
			{ icon: 'ti-cart', title: 'Batterie', text: 'Utilisez des piles AA ou une batterie chargée, car un robot ralenti fausse les mesures du capteur à ultrasons et du gyroscope.' },
			{ icon: 'ti-home', title: 'Surface', text: 'Travaillez sur un tapis propre avec une ligne bien contrastée. La poussière sur le Quad RGB perturbe le suivi de ligne.' },
			{ icon: 'ti-watch', title: 'Profil mBlock', text: 'Sélectionnez le mBot ou le mBot2 avec CyberPi dans le menu « Périphériques » avant d’utiliser les blocs des capteurs.' },
		],
		tableTitle: 'Tableau interactif',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Quand un capteur semble « mort », le problème vient souvent d’un seuil ou d’un profil de robot incorrect. Appliquez la solution indiquée dans le tableau sur un tapis propre avant de remplacer le module.',
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/ressources-svg-schemas-mbot-capteurs/',
				title: 'Les schémas SVG des capteurs',
				image: '/images/products/mbot2.webp',
			},
			{
				href: '/compatibilite-makeblock/',
				title: 'La compatibilité des accessoires Makeblock',
				image: '/images/models/makeblock-mbot2.webp',
			},
			{
				href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
				title: 'mBot ou mBot2 : lequel choisir ?',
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