import type { GuideTemplate } from './types';

/**
 * Gabarit « Kit robotique adulte débutant » (BKOB-54, 30/11/2026), aligné sur le modèle 5 ans.
 * Public : adulte qui débute en robotique ou en programmation. ASIN vérifiés via l'API Creators (Amazon.fr) le 30/11/2026.
 * Lien partenaire SunFounder (code LOYAL10) conservé dans le texte de l'article.
 */
export const guideKitRobotiqueAdulte: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel kit robotique pour un adulte débutant ?' },
	],
	h1: 'Quel kit robotique pour un adulte débutant ?',
	lede:
		"Vous n'avez jamais câblé un capteur ni écrit une ligne de code, mais vous avez envie de voir rouler un robot que vous avez programmé vous-même ? Bonne nouvelle : un kit bien documenté suffit, sans soudure ni bases en électronique. Voici comment choisir selon ce qui vous attire (l'électronique, le Python, le robot connecté ou l'IA), et les kits que nous conseillons.",
	authorRole: 'Rédacteur spécialisé en robotique éducative et programmation',
	illustration: {
		src: '/images/editorial/re-adulte-1200.webp',
		srcSmall: '/images/editorial/re-adulte-800.webp',
		width: 1200,
		height: 678,
		alt: "Illustration : un adulte assemble un petit robot à roues sur la table de la cuisine, à côté d'un ordinateur portable affichant des blocs de code et de boîtes de pièces.",
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Pour un premier kit, prenez une <strong>voiture robot Arduino complète</strong> avec tutoriels : l'<strong>ELEGOO Smart Robot Car V4.0</strong> se monte en un après-midi, sans soudure, et se programme par blocs puis en C. Vous préférez comprendre l'électronique d'abord ? Le <strong>Super Starter Kit UNO R3</strong>. Vous voulez apprendre <strong>Python</strong> ou faire de la vision ? Un kit pour <strong>Raspberry Pi</strong> (Freenove ou SunFounder), carte vendue à part.",
		ctaLabel: 'Découvrir les kits',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 4 points à vérifier',
	pointsIntro: "Adulte ou non, un débutant abandonne rarement par manque de talent : il abandonne quand le kit est mal documenté ou incomplet.",
	points: [
		{
			icon: 'learn',
			title: 'Des tutoriels de qualité',
			text:
				"Schémas de câblage, code d'exemple commenté, progression leçon par leçon. ELEGOO, Freenove et SunFounder publient leurs tutoriels en ligne et le code sur GitHub : vérifiez-les avant d'acheter.",
		},
		{
			icon: 'puzzle',
			title: 'Tout dans la boîte, sans soudure',
			text:
				"Châssis, moteurs, capteurs, carte, câbles et support de batterie. Les accus 18650 et la carte Raspberry Pi sont souvent vendus à part : lisez la fiche, sinon le robot ne roulera pas le jour J.",
		},
		{
			icon: 'screen',
			title: 'Le langage qui vous motive',
			text:
				"Blocs pour démarrer sans syntaxe, C/C++ sur Arduino pour comprendre ce qui se passe dans les fils, Python sur Raspberry Pi pour la data, l'IA et l'automatisation. Nos cours gratuits accompagnent les trois.",
		},
		{
			icon: 'clock',
			title: 'Du temps régulier plutôt que beaucoup',
			text:
				"Comptez un après-midi pour le montage, puis une ou deux soirées par projet. Quelques heures par semaine suffisent pour avoir un robot autonome en un mois.",
		},
	],
	productsTitle: 'Cinq kits selon votre objectif, et la carte Raspberry Pi',
	productsIntro:
		"Du kit Arduino le plus simple au robot Raspberry Pi avec caméra et IA. Les ASIN ont été vérifiés sur Amazon.fr ; le prix du jour s'affiche sur la fiche lorsqu'un relevé de moins de 24 h est disponible.",
	products: [
		{
			id: 'elegoo-robot-car',
			name: 'ELEGOO Smart Robot Car V4.0',
			kicker: 'ELEGOO · voiture robot Arduino, meilleur premier kit',
			asin: 'B078Y9RYM2',
			image: '/images/products/elegoo-robot-car.webp',
			imageAlt: "Kit voiture robot ELEGOO Smart Robot Car V4.0 avec carte compatible Arduino UNO R3",
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Le grand débutant qui veut un robot qui roule ce week-end et apprendre au passage l'électronique et le code.",
			strengths:
				"Kit complet (carte compatible UNO R3, châssis, moteurs, ultrason, suivi de ligne, télécommande IR), montage sans soudure, programmation par blocs ou en C dans l'IDE Arduino, tutoriels pas à pas.",
			toKnow:
				"Vérifiez sur la fiche si les batteries rechargeables sont fournies avec la version proposée. Un câble USB de données est indispensable.",
		},
		{
			id: 'elegoo-uno-super-starter',
			name: 'ELEGOO UNO R3 Super Starter Kit',
			kicker: "ELEGOO · apprendre l'électronique avant le robot",
			asin: 'B01JD2Z5XW',
			image: '/images/products/elegoo-uno-super-starter.webp',
			imageAlt: 'Coffret ELEGOO UNO R3 Super Starter Kit avec carte, plaque d’essai et composants',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Le curieux qui veut comprendre ce que fait chaque composant avant de l'assembler dans un robot.",
			strengths:
				"Carte UNO R3 compatible Arduino, composants de base, écran LCD, tutoriel de plus de 22 leçons avec guide en français annoncé, aucun fer à souder. Le budget le plus bas de la sélection.",
			toKnow:
				"Ce n'est pas un robot : il faudra ensuite un châssis et des moteurs, ou passer à la voiture robot ELEGOO.",
		},
		{
			id: 'freenove-esp32-car',
			name: 'Freenove 4WD Car Kit pour ESP32 (caméra incluse)',
			kicker: 'Freenove · robot connecté en Wi-Fi',
			asin: 'B08X6PTQFM',
			image: '/images/products/freenove-esp32-car.webp',
			imageAlt: 'Voiture robot Freenove 4WD avec carte ESP32 WROVER et caméra',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Celui qui veut piloter son robot depuis le téléphone, avec le retour vidéo, et s'intéresse aux objets connectés.",
			strengths:
				"Carte ESP32 avec caméra, réseau Wi-Fi propre au robot, appli de pilotage, évitement d'obstacles, suivi de ligne et de lumière, programmation dans l'IDE Arduino.",
			toKnow:
				"Batterie non incluse. Un peu plus de réglages qu'un Arduino classique au premier démarrage.",
		},
		{
			id: 'freenove-4wd-rpi',
			name: 'Freenove 4WD Smart Car Kit pour Raspberry Pi',
			kicker: 'Freenove · Python et caméra',
			asin: 'B07YD2LT9D',
			image: '/images/products/freenove-4wd-rpi.webp',
			imageAlt: 'Voiture robot Freenove 4WD pour Raspberry Pi avec caméra',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"L'adulte qui veut apprendre Python sur un vrai projet, plutôt que dans des exercices abstraits.",
			strengths:
				"Programmation en Python sur un vrai Linux, caméra pour le suivi de visage et de ligne, pilotage depuis un ordinateur ou un téléphone, compatible Raspberry Pi 5, 4, 3 B+ et Zero 2 W.",
			toKnow:
				"Carte Raspberry Pi, carte microSD et batterie vendues séparément : le budget total dépasse celui d'un kit Arduino complet.",
		},
		{
			id: 'sunfounder-picar-x',
			name: 'SunFounder PiCar-X pour Raspberry Pi',
			kicker: "SunFounder · vision et IA",
			asin: 'B0CGLPF29H',
			image: '/images/products/sunfounder-picar-x.webp',
			imageAlt: 'Robot SunFounder PiCar-X pour Raspberry Pi avec caméra orientable',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Celui qui a déjà touché à Python, ou dont la vraie motivation est l'IA et la vision par ordinateur.",
			strengths:
				"Caméra orientable, exemples de vision, projets avec modèles de langage et reconnaissance vocale mis en avant par le fabricant, programmation en Python ou par blocs.",
			toKnow:
				"Carte Raspberry Pi non incluse. Plus ambitieux que le kit Freenove : ce n'est pas le plus simple pour un tout premier robot.",
		},
		{
			id: 'raspberry-pi-5-4gb',
			name: 'Raspberry Pi 5 (4 Go)',
			kicker: 'Raspberry Pi · la carte pour les deux kits Python',
			asin: 'B0CK3L9WD3',
			image: '/images/products/raspberry-pi-5-4gb.webp',
			imageAlt: 'Carte Raspberry Pi 5 modèle B 4 Go',
			imageWidth: 600,
			imageHeight: 600,
			forWho: 'Indispensable avec les kits Freenove et SunFounder pour Raspberry Pi, vendus sans la carte.',
			strengths: 'Assez puissante pour la caméra et la vision, réutilisable ensuite pour la domotique ou un petit serveur.',
			toKnow: 'Ajoutez une carte microSD et une alimentation USB-C adaptée.',
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: "Peut-on apprendre la robotique à l'âge adulte sans bases ?",
			answerHtml:
				"Oui. Les kits de cette sélection partent de zéro, sans soudure ni connaissances préalables en électronique. La seule condition est la régularité : quelques heures par semaine suffisent pour avoir un robot autonome en un mois.",
		},
		{
			question: 'Je ne sais pas programmer : par où commencer ?',
			answerHtml:
				"Commencez par les blocs proposés avec la voiture ELEGOO, puis passez au C sur Arduino avec notre <a href=\"/programmation/arduino-c/\">parcours Arduino C</a>, ou à Python avec nos <a href=\"/programmation/python/\">cours Python</a> gratuits. Modifier un paramètre du code d'exemple (vitesse, distance) et observer l'effet est le meilleur premier exercice.",
		},
		{
			question: 'Arduino ou Raspberry Pi pour débuter ?',
			answerHtml:
				"Arduino si vous voulez comprendre l'électronique et avoir un résultat rapide ; Raspberry Pi si vous voulez programmer en Python et utiliser une caméra. Beaucoup de makers commencent par Arduino, puis ajoutent un Raspberry Pi pour les projets de vision. Notre article <a href=\"/raspberry-pi-ou-kit-robot-ado-guide/\">Raspberry Pi ou kit robot ?</a> compare les deux approches.",
		},
		{
			question: 'Faut-il savoir souder ?',
			answerHtml:
				"Non pour tous les kits présentés ici, qui utilisent des connecteurs et des borniers. La soudure devient utile plus tard, pour des montages personnalisés.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Kit robot Arduino : le comparatif',
			href: '/meilleur-robot-educatif-arduino-kit-choisir/',
			text: 'Les voitures robots Arduino comparées en détail.',
			image: '/images/blog-thumbnails/meilleur-robot-educatif-arduino-kit-choisir.webp',
		},
		{
			title: 'Raspberry Pi ou kit robot ?',
			href: '/raspberry-pi-ou-kit-robot-ado-guide/',
			text: 'Deux approches pour programmer en Python et utiliser une caméra.',
			image: '/images/blog-thumbnails/raspberry-pi-ou-kit-robot-ado-guide.webp',
		},
		{
			title: 'Robot programmable dès 14 ans',
			href: '/robot-programmable-14-ans-ado/',
			text: 'Arduino, Python et projets autonomes pour les ados.',
			image: '/images/blog-thumbnails/robot-programmable-14-ans-ado.webp',
		},
	],
};