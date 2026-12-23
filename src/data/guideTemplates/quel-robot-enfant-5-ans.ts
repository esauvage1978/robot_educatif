import type { GuideTemplate } from './types';

/** Données du gabarit pour « Quel robot choisir pour un enfant de 5 ans ? ». ASIN vérifiés sur Amazon.fr le 29/11/2026. */
export const guideRobotEnfant5Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 5 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 5 ans ?',
	lede:
		"À 5 ans, un bon robot éducatif se pilote sans écran, se relève après une chute et donne une petite victoire en quelques minutes. Voici ce qu'un enfant de cet âge sait vraiment faire, les points à vérifier avant d'acheter et les deux modèles que nous conseillons.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/quel-robot-enfant-5-ans-illustration-1200.webp',
		srcSmall: '/images/illustrations/quel-robot-enfant-5-ans-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: "Un enfant accoudé à une table basse observe deux petits robots éducatifs posés sur un tapis quadrillé, dans une chambre avec des étagères de livres et de jouets en bois.",
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Choisissez un robot <strong>programmable sans écran</strong> : l'enfant appuie sur des flèches pour lui donner une suite de déplacements, puis lance le parcours et regarde le résultat. <strong>Botley 2.0</strong> convient bien dès 5 ans grâce à ses défis et à sa détection d'obstacles ; <strong>Code &amp; Go</strong> est une porte d'entrée plus douce et moins chère, dès 4 ans.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 4 points à vérifier',
	pointsIntro: "Avant de comparer les prix, ces quatre repères évitent la plupart des déceptions à cet âge.",
	points: [
		{
			icon: 'age',
			title: 'Un usage adapté à 5 ans',
			text:
				"Des gros boutons, des flèches et des couleurs plutôt que du texte, car la lecture débute à peine. L'enfant doit pouvoir lancer un premier parcours seul au bout de quelques minutes.",
		},
		{
			icon: 'learn',
			title: 'Des apprentissages concrets',
			text:
				"Le robot fait travailler la gauche et la droite, le « avant / après » et l'idée de séquence, c'est-à-dire une suite d'ordres exécutés dans l'ordre. C'est la base de la programmation, sans jargon.",
		},
		{
			icon: 'shield',
			title: 'Robuste et sûr',
			text:
				"Un boîtier fermé, des roues protégées et peu de petites pièces. Vérifiez l'âge indiqué par le fabricant et le type de piles, et gardez le changement de piles pour un adulte.",
		},
		{
			icon: 'family',
			title: 'Un temps de jeu partagé',
			text:
				"À 5 ans, l'attention tient environ 10 à 20 minutes. Prévoyez les deux premières séances avec un adulte qui commente ce que fait le robot, puis laissez l'enfant inventer ses propres parcours.",
		},
	],
	productsTitle: 'Deux robots, deux façons d’apprendre',
	productsIntro:
		"Nous avons retenu deux robots de sol de la marque Learning Resources, faciles à trouver en France. Ils se programment directement sur le dos du robot, sans tablette ni téléphone.",
	products: [
		{
			id: 'botley-2',
			name: 'Botley 2.0',
			kicker: 'Learning Resources · robot de sol programmable',
			asin: 'B083T58PKM',
			ean: '0765023029383',
			image: '/images/products/cutouts/botley-2.webp',
			imageAlt: 'Robot Botley 2.0 de Learning Resources avec sa télécommande à flèches',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les enfants de 5 à 7 ans qui aiment les défis et veulent un robot qui « réagit » : il évite les obstacles et suit une ligne noire tracée au feutre.",
			strengths:
				"Une télécommande à flèches pour enregistrer une séquence jusqu'à 150 étapes, un capteur d'obstacles (un petit « œil » qui repère ce qui se trouve devant lui), 40 cartes de programmation, six plaques de jeu et 27 pièces pour construire des obstacles.",
			toKnow:
				"Plus cher que la souris Code & Go. Il faut un peu de place au sol, et l'adulte doit accompagner les premières séances pour expliquer les cartes de défis.",
			partners: [
				{
					label: 'Cultura',
					url: '/go/aw-113876-917273f955/',
					mid: '113876',
				},
			],
		},
		{
			id: 'code-and-go',
			name: 'Code & Go, la souris robot',
			kicker: 'Learning Resources · kit souris et labyrinthe',
			asin: 'B01A5YMCH4',
			ean: '0765023028317',
			image: '/images/products/cutouts/code-and-go-souris.webp',
			imageAlt: 'Souris robot Code & Go de Learning Resources avec son labyrinthe modulable',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les enfants de 4 à 6 ans qui découvrent la programmation, ou ceux qui préfèrent les jeux de plateau aux grands parcours au sol.",
			strengths:
				"Un plateau modulable avec murs, tunnels et cartes défis ; la souris se programme avec des boutons colorés sur son dos. Le principe se comprend en quelques minutes et le prix reste doux.",
			toKnow:
				"Pas de capteur : la souris suit exactement les ordres donnés, sans s'adapter. Les enfants à l'aise s'en lassent plus vite, et le labyrinthe comporte de petites pièces à ranger.",
			partners: [
				{
					label: 'Cultura',
					url: '/go/aw-113876-9f1cc2866b/',
					mid: '113876',
				},
			],
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Un robot est-il vraiment utile à 5 ans ?',
			answerHtml:
				"Oui, s'il reste un jeu. Il aide à se repérer dans l'espace, à anticiper une suite d'actions et à corriger une erreur sans se décourager. L'objectif n'est pas d'apprendre un langage informatique, mais de comprendre qu'une machine suit des ordres dans l'ordre où on les donne. Pour situer chaque étape, lisez <a href=\"/programmation-enfant-a-quel-age-commencer/\">programmation enfant : à quel âge commencer ?</a>.",
		},
		{
			question: 'Faut-il un écran ou une tablette ?',
			answerHtml:
				"Non. Botley 2.0, Code &amp; Go ou le <a href=\"/go/az-fr-3e59444d8c/\" rel=\"sponsored nofollow noopener\" target=\"_blank\">Bee-Bot</a> se programment au sol avec des boutons. Les logiciels à blocs comme Scratch, où l'on assemble des briques de code à l'écran, viennent plutôt vers 7 ou 8 ans. Notre <a href=\"/robot-educatif-sans-ecran-guide/\">guide des robots sans écran</a> détaille les autres options.",
		},
		{
			question: 'Combien de temps peut-il jouer ?',
			answerHtml:
				"Comptez 10 à 20 minutes par séance à 5 ans. Mieux vaut enchaîner deux petits défis réussis qu'un long parcours qui finit en frustration. Pensez aussi aux piles : la souris Code &amp; Go fonctionne avec des piles AAA, non fournies.",
		},
		{
			question: 'Et si mon enfant se lasse ?',
			answerHtml:
				"Changez de terrain plutôt que de robot : un parcours dans le couloir, un trésor à atteindre, une histoire à raconter avec le robot. Les cartes défis aident aussi à varier. Quand les parcours deviennent trop faciles, passez au guide <a href=\"/quel-robot-acheter-enfant-6-ans-guide-achat/\">robot enfant 6 ans</a>, où l'on trouve des robots un peu plus riches comme Codey Rocky.",
		},
		{
			question: 'Mon enfant a plutôt 4 ans, que choisir ?',
			answerHtml:
				"Les mêmes principes s'appliquent avec des séances encore plus courtes, autour de 5 à 10 minutes, et un adulte à côté. Code &amp; Go est souvent le plus simple pour commencer. Le guide <a href=\"/robot-enfant-4-ans/\">robot enfant 4 ans</a> détaille cette tranche d'âge.",
		},
	],
	quickPicks: [
		{
			kind: 'best',
			image: '/images/products/cutouts/botley-2.webp',
			imageAlt: 'Robot Botley 2.0 de Learning Resources',
			text: '<strong>Botley 2.0</strong> — défis et obstacles dès 5 ans, programmation sans écran à la télécommande.',
		},
		{
			kind: 'budget',
			image: '/images/products/cutouts/code-and-go-souris.webp',
			imageAlt: 'Souris robot Code & Go de Learning Resources',
			text: '<strong>Code &amp; Go</strong> — souris et labyrinthe modulable, entrée douce dès 4 ans.',
		},
		{
			kind: 'further',
			image: '/images/products/tale-bot-pro-kit.webp',
			imageAlt: 'Tale-Bot Pro Matatalab',
			text: 'Le <a href="/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/">Tale-Bot Pro</a> pour des histoires scénarisées ; <a href="/quel-robot-acheter-enfant-6-ans-guide-achat/">guide 6 ans</a> quand l’enfant lit un peu.',
		},
	],
	warningBandHtml:
		'À 5 ans, visez la simplicité, la réussite rapide et un écran absent ou très encadré. Les prix bougent souvent, surtout avant Noël : ouvrez la fiche le jour de l’achat et vérifiez toujours l’âge indiqué par le fabricant.',
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Quel robot pour un enfant de 4 ans ?',
			href: '/robot-enfant-4-ans/',
			text: 'Les premiers robots de sol, quand les consignes doivent rester très courtes.',
			image: '/images/blog-thumbnails/robot-enfant-4-ans.webp',
		},
		{
			title: 'Quel robot pour un enfant de 6 ans ?',
			href: '/quel-robot-acheter-enfant-6-ans-guide-achat/',
			text: 'Botley 2.0, Codey Rocky et Code & Go comparés pour l’entrée au CP.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-6-ans-guide-achat.webp',
		},
		{
			title: 'Robots éducatifs sans écran',
			href: '/robot-educatif-sans-ecran-guide/',
			text: 'Comment apprendre la logique de la programmation sans tablette.',
			image: '/images/blog-thumbnails/robot-educatif-sans-ecran-guide.webp',
		},
	],
};
