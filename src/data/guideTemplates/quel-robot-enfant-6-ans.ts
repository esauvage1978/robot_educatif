import type { GuideTemplate } from './types';

/** Gabarit du guide 6 ans (page conservée d'après le GSC 90 jours). Liens affiliés et textes repris des deux pages d'origine, au contenu identique. */
export const guideRobotEnfant6Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 6 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 6 ans ?',
	lede:
		"À 6 ans, le meilleur robot est celui que l'enfant peut programmer seul en moins de dix minutes, alors qu'il commence tout juste à lire. C'est l'âge du CP : il déchiffre des mots courts, mais pas encore une consigne entière ; l'envie de « faire tout seul » explose, et la patience reste courte. Voici les critères qui comptent et les trois modèles que nous conseillons.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/robot-enfant-6-ans.webp',
		srcSmall: '/images/illustrations/robot-enfant-6-ans.webp',
		width: 1200,
		height: 800,
		alt: "Un enfant de 6 ans programme un petit robot éducatif au sol, dans une chambre avec un tapis et des jeux.",
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Choisissez un robot que l'enfant programme <strong>seul en moins de dix minutes</strong>, sans avoir à bien lire. <strong>Botley 2.0</strong> est le choix le plus sûr sans écran ; <strong>Codey Rocky</strong> l'accompagnera le plus longtemps, jusqu'à Scratch puis Python ; la <strong>souris Code &amp; Go</strong> est la porte d'entrée à petit prix, aussi proposée chez Cultura.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 5 critères qui comptent à 6 ans',
	pointsIntro: "Six ans, c'est le pont entre les séquences courtes de 5 ans et les blocs Scratch de 7-8 ans.",
	points: [
		{
			icon: 'learn',
			title: 'Une programmation adaptée au début de la lecture',
			text:
				"Cartes fléchées, boutons sur le dos du robot, blocs de couleur ou pictogrammes, avec au plus quelques mots courts (« avance », « tourne ») qu'il s'amuse à déchiffrer : l'enfant doit comprendre l'interface sans vous demander de lire à sa place. C'est le critère numéro un.",
		},
		{
			icon: 'screen',
			title: 'Sans écran, ou un écran maîtrisé',
			text:
				"Les robots sans écran rassurent les parents qui limitent la tablette. Un robot piloté par appli peut convenir si l'appli propose un mode « blocs à images » et que vous fixez des créneaux.",
		},
		{
			icon: 'puzzle',
			title: 'Pas, ou très peu, de montage',
			text:
				"À 6 ans, l'envie est de jouer tout de suite. Un robot prêt à l'emploi ou un montage de quelques minutes est préférable à un kit de 80 pièces vissées, qui reste un projet parent.",
		},
		{
			icon: 'clock',
			title: 'De quoi progresser pendant deux ans',
			text:
				"Le bon robot propose plusieurs niveaux : séquences simples, puis boucles, puis conditions. Certains modèles passent à Scratch, ce qui prolonge leur vie jusqu'à 9-10 ans.",
		},
		{
			icon: 'battery',
			title: 'Solidité et recharge',
			text:
				"Chutes de table, roues tirées, piles oubliées : préférez une batterie rechargeable par USB ou prévoyez des piles rechargeables, et un châssis fermé.",
		},
	],
	productsTitle: 'Trois robots, trois façons de commencer',
	productsIntro:
		"Nous avons retenu un robot de sol sans écran, un robot déjà assemblé qui mène jusqu'à Scratch, et un kit à petit budget. Les prix datés déjà publiés sur cette page restent dans le texte ; le prix du jour s'affiche sur la fiche lorsqu'un relevé de moins de 24 h est disponible.",
	products: [
		{
			id: 'botley-2',
			name: 'Botley 2.0',
			kicker: 'Learning Resources · robot de sol programmable',
			asin: 'B083T58PKM',
			ean: '0765023029383',
			image: '/images/products/botley-2.webp',
			imageAlt: 'Robot Botley 2.0 de Learning Resources avec sa télécommande à flèches',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les enfants de 5 à 7 ans qui n'ont jamais « codé » et pour qui vous voulez zéro écran. Il reste intéressant pendant deux à trois ans grâce aux défis de plus en plus longs.",
			strengths:
				"Télécommande à flèches, aucun écran, prêt à jouer dès la sortie de la boîte, suivi de ligne et détection d'obstacles, cartes de codage illustrées, défis progressifs.",
			toKnow:
				"Il existe plusieurs boîtes Botley 2.0. Celle que nous retenons (46 pièces) contient le robot, la télécommande, des bras amovibles, des cartes de codage et des accessoires de parcours ; une version plus fournie ajoute des plateaux de jeu, pour environ 40 € de plus. Les piles ne sont pas fournies. Prix relevé : 103,20 € sur Amazon.fr le 9 novembre 2026.",
		},
		{
			id: 'codey-rocky',
			name: 'Codey Rocky',
			kicker: 'Makeblock · robot expressif, blocs puis Python',
			asin: 'B07CGH8NZ7',
			ean: '6928819507647',
			image: '/images/products/codey-rocky.webp',
			imageAlt: 'Robot Codey Rocky de Makeblock, déjà assemblé, avec écran LED',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les enfants qui adorent les tablettes et les jeux vidéo, à condition de fixer des séances courtes. C'est le robot de cette sélection qui durera le plus longtemps, jusqu'à 10-12 ans.",
			strengths:
				"Aucun montage, écran LED, capteurs de couleur, de son et de lumière, programmation mBlock (blocs) puis Python, batterie rechargeable par USB.",
			toKnow:
				"À 6 ans, il demande un adulte pour les premières séances. Tarif indicatif déjà indiqué sur cette page : environ 139–159 €, à vérifier sur la fiche le jour de l'achat.",
		},
		{
			id: 'code-and-go',
			name: 'Code & Go, la souris robot',
			kicker: 'Learning Resources · kit souris et labyrinthe',
			asin: 'B01A5YMCH4',
			ean: '0765023028317',
			image: '/images/products/code-and-go-souris.webp',
			imageAlt: 'Souris robot Code & Go de Learning Resources avec son labyrinthe modulable',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Un enfant de 6 ans qui découvre le codage, ou un cadeau à partager entre frères et sœurs. Un enfant déjà à l'aise s'en lassera plus vite qu'avec Botley.",
			strengths:
				"Sans écran et sans appli, plateau modulable, cartes de défis classées par difficulté, se joue très bien à deux ou trois enfants.",
			toKnow:
				"Annoncé dès 4 ans (piles AAA non fournies). Tarif indicatif déjà indiqué sur cette page : environ 55–69 €, à vérifier le jour de l'achat.",
			partners: [
				{
					label: 'Cultura',
					url: 'https://www.awin1.com/cread.php?awinmid=113876&awinaffid=3126073&ued=https%3A%2F%2Fwww.cultura.com%2Fp-robot-souris-code-go-10951811.html',
					mid: '113876',
				},
			],
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'À partir de quel âge un enfant peut-il programmer un robot ?',
			answerHtml:
				"Dès 4-5 ans avec des robots à boutons ou à cartes, sans lecture. À 6 ans, l'enfant peut enchaîner des séquences plus longues et comprendre la répétition. Les blocs type Scratch deviennent vraiment confortables vers 7-8 ans. Le guide <a href=\"/quel-robot-acheter-enfant-5-ans-guide-achat/\">robot enfant 5 ans</a> détaille la tranche juste en dessous.",
		},
		{
			question: 'Un robot avec appli, est-ce trop d\'écran à 6 ans ?',
			answerHtml:
				"Pas forcément : programmer un robot sur tablette est une activité de création, très différente d'un dessin animé. Fixez des créneaux courts (20 minutes) et alternez avec des robots ou jeux sans écran. Notre <a href=\"/robot-educatif-sans-ecran-guide/\">guide des robots éducatifs sans écran</a> détaille cette approche.",
		},
		{
			question: 'Faut-il un robot à monter soi-même ?',
			answerHtml:
				"Pas à 6 ans. Le montage avec tournevis devient intéressant vers 8 ans, avec un adulte. À cet âge, l'enjeu est de programmer vite et souvent. Si l'enfant a presque 7 ans et lit déjà bien, le <a href=\"/mbot-mon-premier-robot-educatif/\">mBot</a> apparaît dans le <a href=\"/quel-robot-acheter-enfant-8-ans-guide-achat/\">guide 7-8 ans</a>.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Quel robot pour un enfant de 5 ans ?',
			href: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
			text: 'Robots sans écran, Botley 2.0 et Code & Go, pour les premières séquences.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
		},
		{
			title: 'Quel robot pour un enfant de 8 ans ?',
			href: '/quel-robot-acheter-enfant-8-ans-guide-achat/',
			text: 'Scratch, capteurs et premier montage : la suite logique après 6 ans.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		},
		{
			title: 'Quel robot pour un enfant de 7 ans ?',
			href: '/quel-robot-acheter-enfant-7-ans-guide-achat/',
			text: 'Quand il lit seul : les premiers blocs à l’écran, ou un robot à monter à deux.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-7-ans-guide-achat.webp',
		},
	],
};
