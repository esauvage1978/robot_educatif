import type { GuideTemplate } from './types';

/** Gabarit du guide 14 ans / ado. Lien partenaire SparkFun du catalogue conservé pour le Raspberry Pi 5. */
export const guideRobotProgrammable14Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot programmable dès 14 ans ?' },
	],
	h1: 'Quel robot programmable dès 14 ans ?',
	lede:
		"À 14 ans, on choisit une plateforme ouverte. L'ado cherche un tuto, reste bloqué une demi-heure, et lit de l'anglais : une grande partie des bonnes docs Arduino et Raspberry Pi n'est pas traduite. La motivation vient du projet, pas du jouet.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/robot-programmable-14-ans-ado.webp',
		srcSmall: '/images/illustrations/robot-programmable-14-ans-ado.webp',
		width: 1200, height: 800,
		alt: 'Illustration du guide : robot programmable et plateformes ouvertes dès 14 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Choisissez une <strong>plateforme ouverte</strong>. L'<strong>ELEGOO</strong> si les fils et les moteurs attirent, le <strong>Raspberry Pi 5 8 Go</strong> si l'ordinateur compte plus que le robot du premier jour, la <strong>CyberPi</strong> si Python doit arriver sans installer Linux.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Ce qui compte à cet âge',
	points: [
		{ icon: 'learn', title: 'Une plateforme, pas un jouet fermé', text: "Arduino, Raspberry Pi ou CyberPi : l'ado doit pouvoir aller au-delà de l'activité du premier jour." },
		{ icon: 'puzzle', title: 'Un projet qui a un sens', text: "Suivi de ligne, station météo, petit serveur, script qui rend service : la motivation vient du projet." },
		{ icon: 'clock', title: 'Savoir rester bloqué', text: "Chercher un tuto, lire de l'anglais, débloquer une erreur : c'est prévu, et c'est là qu'on apprend." },
		{ icon: 'family', title: 'Le budget réel', text: "Pour le Pi 5, l'alimentation, la carte mémoire et les capteurs en plus ne sont pas additionnés au prix de la carte seule." },
	],
	productsTitle: 'Trois entrées',
	productsIntro: "Les fiches reprennent la sélection déjà publiée. Les prix de carte ou de kit déjà cités dans l'article (relevé Amazon.fr du 6 novembre 2026, et montants du 10 novembre pour l'ELEGOO et le Pi 5) restent dans le texte.",
	products: [
		{
			id: 'elegoo-robot-car', name: 'ELEGOO Kit Voiture Robot Intelligent V4.0', kicker: 'ELEGOO · meilleur choix Arduino',
			asin: 'B078Y9RYM2', image: '/images/products/elegoo-robot-car.webp',
			imageAlt: 'Kit voiture robot ELEGOO V4.0 avec carte UNO',
			imageWidth: 600, imageHeight: 600,
			forWho: "Quand les fils et les moteurs attirent, pour comprendre l'électronique avec un robot qui roule dès les premiers essais.",
			strengths: "Châssis, UNO R3, moteurs et capteurs dans la boîte ; suivi de ligne, ultrason et télécommande infrarouge ; notice et code proches du C++ ; pas de soudure sur le montage d'origine.",
			toKnow: "Le kit ELEGOO V4.0 est à 79,99 € le 10 novembre 2026 (ASIN B078Y9RYM2), comme le 6 novembre.",
		},
		{
			id: 'raspberry-pi-5-8gb', name: 'Raspberry Pi 5 (8 Go)', kicker: 'Raspberry Pi · projets avancés',
			asin: 'B0CK2FCG1K', image: '/images/products/raspberry-pi-5-8gb.webp',
			imageAlt: 'Carte Raspberry Pi 5 8 Go',
			imageWidth: 600, imageHeight: 600,
			forWho: "Quand l'ordinateur compte plus que le robot du premier jour : Linux, vision par caméra, petit serveur.",
			strengths: "8 Go pour plusieurs programmes à la fois, Linux complet, caméra et HAT possibles ensuite, documentation et entraide très larges.",
			toKnow: "La carte 8 Go est à 209,09 € le 10 novembre 2026 (ASIN B0CK2FCG1K), seule, comme le 6 novembre. Alimentation, microSD et boîtier sont en plus.",
			partners: [{ label: 'Voir chez SparkFun', url: 'https://www.sparkfun.com/?aff=WRBz4h1uMN' }],
		},
		{
			id: 'cyberpi', name: 'Makeblock CyberPi', kicker: 'Makeblock · Python accessible',
			asin: 'B0BBZY9L59', image: '/images/products/cyberpi.webp',
			imageAlt: 'Carte Makeblock CyberPi avec écran et capteurs',
			imageWidth: 600, imageHeight: 600,
			forWho: "Quand Python doit arriver sans installer un système Linux, avec écran et capteurs déjà sur la carte.",
			strengths: "Écran et capteurs déjà sur la carte, Wi-Fi intégré, blocs puis Python, tenue en main sans châssis à monter.",
			toKnow: "La CyberPi ou le mBot2 conviennent si l'on veut rester dans l'écosystème Makeblock.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Faut-il un robot qui roule ou un vrai ordinateur ?',
			answerHtml: "L'ELEGOO si l'ado veut un robot qui roule et du C++ proche de l'embarqué. Le Pi 5 si Linux, la caméra ou un petit serveur comptent davantage. La CyberPi si Python doit arriver sans installer un système.",
		},
		{
			question: 'Que faut-il ajouter autour du Raspberry Pi 5 ?',
			answerHtml: "L'alimentation, la carte mémoire et les capteurs en plus ne sont pas additionnés : leur prix se consulte le jour de la commande, comme déjà indiqué dans l'article (relevé du 6 novembre 2026, 11 h 23).",
		},
		{
			question: 'Et après 14 ans ?',
			answerHtml: "Vers 16-18 ans, les projets tenus peuvent alimenter un dossier si l'ado en a envie. Des châssis plus ouverts, ESP32 ou Pi avec caméra, sont présentés dans le <a href=\"/kit-robotique-adulte-debutant/\">kit robotique pour débutant adulte</a>. Le <a href=\"/meilleur-robot-programmable-enfant-2026/\">comparatif des robots programmables</a> remet ces choix à côté des âges plus jeunes.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{ title: 'Quel robot pour un enfant de 12 ans ?', href: '/quel-robot-acheter-enfant-12-ans-guide-achat/', text: 'mBot2, ELEGOO et premiers projets Linux, juste avant 14 ans.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp' },
		{ title: 'Comparatif des robots programmables', href: '/meilleur-robot-programmable-enfant-2026/', text: 'Tous les âges, côte à côte.', image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp' },
		{ title: 'Kit robotique pour débutant adulte', href: '/kit-robotique-adulte-debutant/', text: 'Châssis plus ouverts, utile aussi pour un lycéen déjà à l’aise.', image: '/images/blog-thumbnails/kit-robotique-adulte-debutant.webp' },
	],
};
