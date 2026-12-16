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
	answer: { title: '', html: '', ctaLabel: '', ctaHref: '#' },
	pointsTitle: '',
	pointsIntro: '',
	points: [],
	productsTitle: '',
	productsIntro: '',
	products: [],
	faqTitle: '',
	faq: [],
	readAlsoTitle: '',
	readAlso: [],
};