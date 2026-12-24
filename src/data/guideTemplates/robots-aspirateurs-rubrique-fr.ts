import type { GuideTemplate } from './types';

export const robotsAspirateursRubriqueFrGuide: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Domotique', href: '/domotique/' },
		{ label: 'Robots aspirateurs' },
	],
	h1: 'Robots aspirateurs : bien choisir et les intégrer à Home Assistant',
	lede:
		'Choisir un robot aspirateur : modèles à moins de 200 €, marques compatibles Home Assistant, navigation LiDAR ou caméra, serpillières et stations.',
	authorRole: 'Éditeur de ROBOT éducatif',
	illustration: {
		src: '/images/blog-thumbnails/domotique-hub.png',
		srcSmall: '/images/blog-thumbnails/domotique-hub.png',
		width: 960,
		height: 540,
		alt: 'Robots aspirateurs et Home Assistant',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			'<strong>Par défaut :</strong> robot <strong>LiDAR</strong> d’une marque <strong>intégrée à Home Assistant</strong> (Roborock en premier). <strong>Budget sous ~200 € :</strong> Roborock Q7 M5 — vérifier le prix du jour.',
		ctaLabel: 'Comparatif sous 200 €',
		ctaHref: '/domotique/meilleur-robot-aspirateur-lidar-moins-200-euros/',
		ctaProductLabel: 'Voir le Q7 M5',
		ctaProductHref: '/go/az-fr-1caf5599f8/',
	},
	pointsTitle: 'Les points à vérifier',
	pointsIntro: 'Trois critères d’achat :',
	points: [
		{ icon: 'puzzle', title: 'Navigation', text: 'Le LiDAR est plus prévisible que l’aléatoire à prix proche.' },
		{ icon: 'shield', title: 'Lavage', text: 'Sous 200 € : serpillière traînée, pas de station auto-lavante.' },
		{ icon: 'learn', title: 'Home Assistant', text: 'Privilégiez les intégrations officielles si vous avez déjà une box.' },
	],
	productsTitle: '',
	productsIntro: '',
	products: [],
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Un robot Wi‑Fi sans Home Assistant est-il une erreur ?',
			answerHtml:
				'<p>Pas si vous n’avez pas encore de box domotique. Dès que vous voulez des automatisations Zigbee, une marque intégrée officiellement (Roborock, etc.) évite un silo cloud de plus.</p>',
		},
		{
			question: 'LiDAR ou caméra dans un salon encombré ?',
			answerHtml:
				'<p>Le LiDAR gère mieux les obstacles bas et les tapis ; les robots caméra budget peuvent suffire sur un plan simple — voir notre guide navigation.</p>',
		},
	],
	readAlsoTitle: '',
	readAlso: [],
};