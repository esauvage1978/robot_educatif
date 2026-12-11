import type { GuideTemplate } from './types';

/** Gabarit du guide 11 ans (CM2 / entrée en 6e). Mêmes fiches produits que les guides 10 et 12 ans. */
export const guideRobotEnfant11Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 11 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 11 ans ?',
	lede:
		"À 11 ans, en fin de CM2 ou au début de la 6e, l'enfant tient des projets plus longs et peut aborder le code texte. Ce guide aide à choisir un robot qui prépare le collège sans sauter une étape.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/quel-robot-acheter-enfant-11-ans-guide-achat.webp',
		srcSmall: '/images/illustrations/quel-robot-acheter-enfant-11-ans-guide-achat.webp',
		width: 1200,
		height: 800,
		alt: 'Illustration du guide d’achat : quel robot programmable pour un enfant de 11 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Pour la majorité des familles, le <strong>mBot2</strong> reste le meilleur fil conducteur : Scratch puis Python, carte CyberPi et capteurs déjà câblés. Le kit <strong>ELEGOO</strong> convient si l'enfant veut vraiment monter et câbler, avec un adulte. <strong>Codey Rocky</strong> reste une porte d'entrée plus ludique si les blocs dominent encore.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
		ctaProductLabel: 'Voir le mBot2',
		ctaProductHref: '/go/az-fr-1aa86e758c/',
	},
	pointsTitle: 'Ce qui compte à cette étape',
	points: [
		{
			icon: 'learn',
			title: 'Blocs, puis texte progressif',
			text: "À 11 ans, beaucoup d'enfants restent à l'aise en blocs tout en goûtant Python. Le robot doit permettre les deux sans changer de machine.",
		},
		{
			icon: 'puzzle',
			title: 'Un projet visible au collège',
			text: "Parcours autonome, capteurs, parfois Wi‑Fi ou données : l'enfant doit pouvoir expliquer son robot en cours ou en club.",
		},
		{
			icon: 'clock',
			title: 'Encore deux années d’usage',
			text: "Visez un modèle évolutif (extensions mBuild, défis plus longs) plutôt qu'un jouet fermé que l'on a déjà exploré à 9 ans.",
		},
		{
			icon: 'family',
			title: 'Moins de main, plus de débogage',
			text: "L'adulte intervient surtout sur les pilotes, le premier message d'erreur en Python ou le câblage Arduino, pas sur chaque bloc.",
		},
	],
	productsTitle: 'Trois robots pour la passerelle CM2–6e',
	productsIntro: 'Les fiches reprennent la sélection déjà publiée sur les guides 10 et 12 ans.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · meilleur choix 11 ans',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Robot mBot2 de Makeblock avec sa carte CyberPi',
			imageWidth: 600,
			imageHeight: 600,
			forWho: "Les 10–14 ans qui passent de Scratch à Python, avec Wi‑Fi et projets IoT sur plusieurs séances.",
			strengths:
				'Carte CyberPi avec écran couleur, compatible Python et Scratch, Wi‑Fi et IoT intégrés, extensions mBuild.',
			toKnow: 'C’est la suite logique du guide 10 ans si le budget suit. Le comparatif mBot vs mBot2 reste utile avant d’acheter.',
		},
		{
			id: 'elegoo-robot-car',
			name: 'ELEGOO Kit Voiture Robot V4.0',
			kicker: 'ELEGOO · montage Arduino',
			asin: 'B078Y9RYM2',
			image: '/images/products/elegoo-robot-car.webp',
			imageAlt: 'Kit voiture robot ELEGOO V4.0 avec carte UNO',
			imageWidth: 600,
			imageHeight: 600,
			forWho: "Un enfant de 11 ans accompagné d'un adulte, attiré par le câblage et l'Arduino C avant la 5e.",
			strengths: 'Kit complet avec carte UNO, tutoriels détaillés, caméra et télécommande, suivi de ligne et ultrasons.',
			toKnow: "ELEGOO indique 13 ans et plus ; à 11 ans, prévoyez des séances à deux pour le montage et les premiers sketches.",
		},
		{
			id: 'codey-rocky',
			name: 'Codey Rocky',
			kicker: 'Makeblock · plus ludique',
			asin: 'B07CGH8NZ7',
			ean: '6928819507647',
			image: '/images/products/codey-rocky.webp',
			imageAlt: 'Robot Codey Rocky de Makeblock, déjà assemblé, avec écran LED',
			imageWidth: 600,
			imageHeight: 600,
			forWho: "Un enfant qui débute encore les blocs ou qui veut un robot déjà monté avant d'envisager le mBot2.",
			strengths: 'Design robuste, programmation sans écran possible, reconnaissance vocale selon les modes proposés par Makeblock.',
			toKnow: "Moins évolutif que le mBot2 si l'objectif est Python et des projets sur deux ans en 6e.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: '11 ans : mBot2 ou attendre le collège ?',
			answerHtml:
				"Si l'enfant tient déjà des projets Scratch de plusieurs séances, le mBot2 n'est pas trop tôt. S'il découvre à peine les blocs, repassez par le <a href=\"/quel-robot-acheter-enfant-10-ans-guide-achat/\">guide 10 ans</a> ou Codey Rocky.",
		},
		{
			question: 'Le kit ELEGOO est-il réaliste en CM2 ?',
			answerHtml:
				"Oui en famille : ELEGOO indique 13 ans et plus pour la Smart Robot Car V4.0. À 11 ans, l'adulte guide le câblage et l'IDE Arduino. Sinon, le mBot2 évite de noyer le projet sous les fils.",
		},
		{
			question: 'Et après, en 6e ?',
			answerHtml:
				"Gardez la même plateforme si l'enfant accroche. Le <a href=\"/quel-robot-acheter-enfant-12-ans-guide-achat/\">guide 12 ans</a> détaille la suite vers Arduino plus autonome et le Raspberry Pi pour les projets Linux.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Quel robot pour un enfant de 10 ans ?',
			href: '/quel-robot-acheter-enfant-10-ans-guide-achat/',
			text: 'Premiers pas en Python et comparatif fabricant, juste avant la CM2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Quel robot pour un enfant de 12 ans ?',
			href: '/quel-robot-acheter-enfant-12-ans-guide-achat/',
			text: 'Collège : Python, Arduino et Raspberry Pi selon le profil.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
			text: 'Comprendre l’écart entre les deux générations Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
	],
};