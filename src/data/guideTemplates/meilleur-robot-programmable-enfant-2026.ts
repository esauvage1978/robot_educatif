import type { GuideTemplate } from './types';

/** Hub comparatif robots programmables 5–14 ans. Prix indicatifs : relevé Amazon.fr du 19 décembre 2026. */
export const guideMeilleurRobotProgrammableEnfant2026: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Guides', href: '/categorie/guide/' },
		{ label: 'Comparatifs', href: '/categorie/comparatif/' },
		{ label: 'Meilleur robot programmable enfant 2026' },
	],
	h1: 'Meilleur robot programmable enfant 2026 : comparatif par âge (5–14 ans)',
	lede:
		'Quel robot programmable offrir à un enfant ? Ce hub compare Botley 2.0, mBot, mBot2, Codey Rocky et ELEGOO par tranche d’âge, avec Scratch, mBlock et Python — et renvoie vers le guide détaillé de chaque âge.',
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/meilleur-robot-programmable-enfant-2026.webp',
		srcSmall: '/images/illustrations/meilleur-robot-programmable-enfant-2026.webp',
		width: 1200,
		height: 800,
		alt: 'Illustration : robots éducatifs programmables pour enfants de 5 à 14 ans sur un tapis de jeu',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			'<strong>5–7 ans</strong> : <strong>Botley 2.0</strong> (~103&nbsp;€) sans écran. <strong>8–12 ans</strong> : <strong>mBot</strong> (~90&nbsp;€) en blocs mBlock. <strong>10–14 ans</strong> : <strong>mBot2</strong> (~168&nbsp;€) pour Python et CyberPi. <strong>Ado Arduino</strong> : voiture <strong>ELEGOO</strong> (~80&nbsp;€). Prix relevé le <strong>19 décembre 2026</strong> — le tableau comparatif en dessous détaille chaque tranche.',
		ctaLabel: 'Voir les fiches produits',
		ctaHref: '#modeles',
		ctaProductLabel: 'Voir le mBot2',
		ctaProductHref: '/go/az-fr-1aa86e758c/',
	},
	pointsTitle: 'Les points à vérifier avant d’acheter',
	pointsIntro:
		'Robot programmable enfant : trois critères qui comptent plus que la marque sur la boîte.',
	points: [
		{
			icon: 'age',
			title: 'Âge et patience',
			text: 'Trop complexe = placard ; ouvrez le guide par âge avant la fiche produit (5 ans, 8 ans, 10 ans).',
		},
		{
			icon: 'puzzle',
			title: 'Logiciel',
			text: 'Installez mBlock ou l’app avant le déballage — voir installer mBlock 5 sous Windows.',
		},
		{
			icon: 'battery',
			title: 'Budget total',
			text: 'Piles rechargeables, extensions et temps adulte comptent autant que le prix affiché sur la fiche.',
		},
	],
	productsTitle: 'Trois références à comparer en premier',
	productsIntro:
		'Prix indicatifs relevés le 19 décembre 2026 sur Amazon.fr — le bloc « Comparer les prix du jour » liste aussi Codey Rocky et ELEGOO.',
	products: [
		{
			id: 'botley-2',
			name: 'Botley 2.0',
			kicker: 'Learning Resources · 5–7 ans sans écran',
			asin: 'B083T58PKM',
			ean: '0765023029383',
			image: '/images/products/cutouts/botley-2.webp',
			imageAlt: 'Robot Botley 2.0 de Learning Resources avec sa télécommande',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Les 5–7 ans qui découvrent les séquences sans tablette : parcours au sol, obstacles et ligne noire.',
			strengths:
				'Télécommande à flèches, capteur d’obstacles, cartes de défis et obstacles à assembler ; aucune application obligatoire.',
			toKnow:
				'Peu de pont vers Scratch ou Python à long terme — prévoir un passage vers mBot vers 8 ans si l’enfant accroche.',
			partners: [
				{ label: 'Cultura', url: '/go/aw-113876-917273f955/', mid: '113876' },
			],
		},
		{
			id: 'mbot',
			name: 'mBot',
			kicker: 'Makeblock · référence 8–12 ans',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Robot mBot de Makeblock, châssis bleu à monter',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Premier kit roulant avec montage accompagné, Scratch/mBlock et capteurs ultrason et suivi de ligne.',
			strengths:
				'Montage d’environ 15 minutes, blocs mBlock, capteurs variés, nombreux tutoriels et projets sur ce site.',
			toKnow:
				'Python limité — le mBot2 monte en gamme ; piles AA ou batterie LiPo souvent à part.',
			partners: [
				{ label: 'Cultura', url: '/go/aw-113876-d7b82f968c/', mid: '113876' },
			],
		},
		{
			id: 'mbot2',
			name: 'mBot2',
			kicker: 'Makeblock · 10–14 ans, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/cutouts/mbot2.webp',
			imageAlt: 'Robot mBot2 de Makeblock avec carte CyberPi',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Les 10–14 ans qui visent Python, Wi-Fi, IoT et projets plus longs avec la carte CyberPi.',
			strengths:
				'Écran couleur, gyroscope, micro, autonomie batterie plus longue qu’un mBot classique, écosystème mBuild.',
			toKnow:
				'Accessoires mBuild — pas les connecteurs RJ25 du mBot v1 ; prix plus élevé que le mBot.',
			partners: [
				{ label: 'Cultura', url: '/go/aw-113876-95d1d0fabf/', mid: '113876' },
			],
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Quel robot programmable pour un enfant de 8 ans ?',
			answerHtml:
				'Le <strong>mBot</strong> en blocs mBlock convient souvent dès 8 ans avec un adulte pour la première installation. Voir le <a href="/quel-robot-acheter-enfant-8-ans-guide-achat/">guide robot 8 ans</a> pour Codey Rocky et alternatives.',
		},
		{
			question: 'mBot ou mBot2 pour un enfant de 10 ans ?',
			answerHtml:
				'<strong>mBot</strong> pour le budget et les blocs ; <strong>mBot2</strong> si vous visez Python, CyberPi et projets plus longs. Le comparatif <a href="/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/">mBot vs mBot2</a> détaille les écarts.',
		},
		{
			question: 'Où vérifier le prix du jour sur Amazon.fr ?',
			answerHtml:
				'Utilisez les liens de cette page (boutons Amazon et tableau comparatif) — montants indicatifs relevés le <strong>19 décembre 2026</strong>. Le prix affiché sur la fiche au moment de l’achat fait foi.',
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Quel robot pour un enfant de 5 ans ?',
			href: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
			text: 'Botley, Code & Go et robots sans écran pour la maternelle.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
		},
		{
			title: 'Quel robot pour un enfant de 10 ans ?',
			href: '/quel-robot-acheter-enfant-10-ans-guide-achat/',
			text: 'mBot2, ELEGOO et la transition vers Python.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Programmation enfant : à quel âge commencer ?',
			href: '/programmation-enfant-a-quel-age-commencer/',
			text: 'Repères par tranche d’âge avant d’acheter un kit.',
			image: '/images/blog-thumbnails/programmation-enfant-a-quel-age-commencer.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
			text: 'Comparer les deux générations Makeblock avant de commander.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
	],
	warningBandHtml:
		'Les prix et stocks bougent souvent en période de fêtes : ouvrez la fiche Amazon le jour de l’achat. Installez le logiciel (mBlock ou application fabricant) avant de déballer le robot avec l’enfant.',
};