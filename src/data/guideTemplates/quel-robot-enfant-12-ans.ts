import type { GuideTemplate } from './types';

/** Gabarit du guide 12 ans. Le lien partenaire SparkFun du catalogue Raspberry Pi est conservé, ainsi que les /go/ Creality et Amazon du MDX. */
export const guideRobotEnfant12Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 12 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 12 ans ?',
	lede:
		"À 12 ans, au collège, on cadre l'achat selon le profil : débuter avec Python, apprendre Arduino et l'électronique, ou viser des projets plus avancés (vision, Linux) avec un Raspberry Pi.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/quel-robot-acheter-enfant-12-ans-guide-achat.webp',
		srcSmall: '/images/illustrations/quel-robot-acheter-enfant-12-ans-guide-achat.webp',
		width: 1200, height: 800,
		alt: 'Illustration du guide d’achat : quel robot programmable pour un enfant de 12 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Pour débuter avec Python, le <strong>mBot2</strong> reste la référence collège (Scratch puis Python, IoT). Pour apprendre Arduino, le kit <strong>ELEGOO</strong> est le plus concret. Pour des projets avancés (vision, Linux), le <strong>Raspberry Pi 5 8 Go</strong> devient pertinent, en prévoyant alimentation, carte mémoire et boîtier.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
		ctaProductLabel: "Voir le mBot2",
		ctaProductHref: '/go/az-fr-1aa86e758c/',
	},
	pointsTitle: 'Critères sérieux à ce niveau',
	points: [
		{ icon: 'learn', title: 'Un langage qui servira au collège', text: "Python ou Arduino C, avec un chemin depuis les blocs s'il débute encore." },
		{ icon: 'puzzle', title: 'Un projet concret dès les premières séances', text: "Robot qui roule, capteurs, ou petit ordinateur Linux : l'enfant doit voir un résultat, pas seulement une carte nue." },
		{ icon: 'clock', title: 'La durée des projets', text: "On passe de l'activité d'une heure à un projet sur plusieurs semaines." },
		{ icon: 'family', title: 'L’accompagnement change', text: "L'adulte aide à débloquer, de moins en moins à tenir la main sur chaque bloc." },
	],
	productsTitle: 'Trois voies, selon le profil',
	productsIntro: "Les fiches reprennent la sélection déjà publiée. Les liens vers la boutique Creality et les fiches Amazon déjà présents dans l'article sont conservés dans le texte.",
	products: [
		{
			id: 'mbot2', name: 'Makeblock mBot2', kicker: 'Makeblock · référence collège',
			asin: 'B0919F9CKS', image: '/images/products/mbot2.webp',
			imageAlt: 'Robot mBot2 de Makeblock avec sa carte CyberPi',
			imageWidth: 600, imageHeight: 600,
			forWho: "Pour débuter avec Python tout en gardant Scratch, avec des projets IoT et un support visuel.",
			strengths: "Carte CyberPi avec écran couleur, Python et Scratch, Wi-Fi et IoT, extensions mBuild.",
			toKnow: "Retrouvez aussi le mBot2 sur Amazon via le lien /go/ déjà présent dans l'article.",
		},
		{
			id: 'elegoo-robot-car', name: 'ELEGOO Kit Voiture Robot Intelligent V4.0', kicker: 'ELEGOO · meilleur Arduino',
			asin: 'B078Y9RYM2', image: '/images/products/elegoo-robot-car.webp',
			imageAlt: 'Kit voiture robot ELEGOO V4.0 avec carte UNO',
			imageWidth: 600, imageHeight: 600,
			forWho: "Pour apprendre Arduino et l'électronique, dès 12 ans, idéalement avec un adulte au début.",
			strengths: "Kit complet avec UNO R3, tutoriels détaillés en français, suivi de ligne, ultrasons et télécommande infrarouge, excellent rapport qualité-prix.",
			toKnow: "Prévoir du temps pour le câblage et les premiers sketches.",
		},
		{
			id: 'raspberry-pi-5-8gb', name: 'Raspberry Pi 5 (8 Go)', kicker: 'Raspberry Pi · projets avancés',
			asin: 'B0CK2FCG1K', image: '/images/products/raspberry-pi-5-8gb.webp',
			imageAlt: 'Carte Raspberry Pi 5 8 Go',
			imageWidth: 600, imageHeight: 600,
			forWho: "Pour les projets avancés : vision par ordinateur, Linux, HAT, quand l'objectif dépasse le robot déjà monté.",
			strengths: "8 Go de RAM pour le multitâche, adapté à la vision par ordinateur, nombreux HAT, communauté immense.",
			toKnow: "C'est une carte seule : alimentation, microSD et boîtier ne sont pas dans ce prix. Un adulte aide à démarrer Linux.",
			partners: [{ label: 'Voir chez SparkFun', url: 'https://www.sparkfun.com/?aff=WRBz4h1uMN' }],
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Faut-il déjà passer au Raspberry Pi à 12 ans ?',
			answerHtml: "Seulement si l'objectif est un vrai Linux, la vision ou un petit serveur. Sinon, le mBot2 ou le kit ELEGOO donnent un résultat plus immédiat. Le comparatif <a href=\"/raspberry-pi-3-vs-4-vs-5-comparatif-2026/\">Raspberry Pi 3, 4 et 5</a> aide à situer la carte.",
		},
		{
			question: 'Comment enchaîner vers le lycée ?',
			answerHtml: "Gardez une plateforme ouverte. Le guide <a href=\"/robot-programmable-14-ans-ado/\">robot programmable 14 ans</a> présente l'ELEGOO, le Pi 5 et la CyberPi pour l'adolescent déjà autonome.",
		},
		{
			question: "Peut-on compléter l'atelier avec une imprimante 3D ?",
			answerHtml: "Oui, pour imprimer des pièces. L'article renvoie déjà vers un <a href=\"/go/az-fr-342eb0b054/\">kit Creality Ender 3 V3 SE</a> et la <a href=\"/go/aw-97013-2927968af3/\">boutique Creality</a>.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{ title: 'Quel robot pour un enfant de 11 ans ?', href: '/quel-robot-acheter-enfant-11-ans-guide-achat/', text: 'Passerelle CM2–6e avant les projets Linux.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-11-ans-guide-achat.webp' },
		{ title: 'Quel robot pour un enfant de 10 ans ?', href: '/quel-robot-acheter-enfant-10-ans-guide-achat/', text: 'mBot2, ELEGOO et Codey Rocky, juste avant la CM2.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp' },
		{ title: 'Robot programmable dès 14 ans', href: '/robot-programmable-14-ans-ado/', text: 'Plateformes ouvertes pour un ado déjà autonome.', image: '/images/blog-thumbnails/robot-programmable-14-ans-ado.webp' },
		{ title: 'Raspberry Pi 3 vs 4 vs 5', href: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', text: 'Quelle carte choisir pour un projet Linux.', image: '/images/blog-thumbnails/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp' },
	],
};
