import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroFr: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Comparatifs', href: '/categorie/comparatif/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+ : quel robot programmable choisir en 2026 ?',
	lede:
		"Deux philosophies : le mBot2 Makeblock, robot à assembler avec carte CyberPi et Python, face au Sphero BOLT+, sphère étanche guidée par blocs et capteurs embarqués. Budget, âge et objectifs pédagogiques ne sont pas les mêmes : ce comparatif vous aide à trancher avant Noël ou la rentrée.",
	authorRole: 'Rédacteur spécialisé en robots éducatifs et programmation pour les enfants',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Robot Makeblock mBot2 et sphère Sphero BOLT+ sur un tapis de programmation.',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"<strong>Choisissez le mBot2</strong> si vous voulez un <strong>châssis à monter</strong>, des <strong>capteurs sur le robot</strong>, le passage progressif <strong>Scratch → Python</strong> avec la <strong>CyberPi</strong> et un budget autour de <strong>168&nbsp;€</strong> sur Amazon. <strong>Choisissez le Sphero BOLT+</strong> si vous privilégiez une <strong>sphère prête à rouler</strong>, des <strong>ateliers ludiques sans montage</strong>, la <strong>résistance à l’eau</strong> et des activités de <strong>course et labyrinthe</strong> dès la sortie de la boîte — en acceptant un prix souvent plus élevé et moins d’extensions mécaniques.",
		ctaLabel: 'Voir les deux modèles',
		ctaHref: '#modeles',
		ctaProductLabel: 'Voir le mBot2 sur Amazon',
		ctaProductHref: '/go/az-fr-16fead80c0/',
	},
	pointsTitle: 'Les 4 points à vérifier',
	pointsIntro: 'Avant d’acheter l’un ou l’autre, ces quatre critères évitent le mauvais robot sur l’étagère.',
	points: [
		{
			icon: 'learn',
			title: 'Âge et autonomie',
			text:
				"Le mBot2 convient mieux à partir de <strong>9–10 ans</strong> (montage, câbles, projets plus longs). Le BOLT+ se prête dès <strong>8 ans</strong> avec blocs visuels et pilotage immédiat sur table ou sol.",
		},
		{
			icon: 'puzzle',
			title: 'Montage ou zéro outil',
			text:
				"Le mBot2 demande une <strong>vingtaine de minutes de montage</strong> : intérêt pédagogique pour comprendre moteurs et capteurs. Le Sphero est <strong>prêt à l’emploi</strong> : idéal pour un atelier court ou un cadeau le jour J.",
		},
		{
			icon: 'screen',
			title: 'Écosystème logiciel',
			text:
				"Les deux passent par des <strong>blocs</strong>, mais le mBot2 s’intègre à <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero utilise l’<strong>appli Sphero Edu</strong> centrée sur la sphère — voir aussi notre guide <a href=\"/logiciel-mblock-makeblock-mbot-quel-choisir/\">quel logiciel mBlock choisir</a>.",
		},
		{
			icon: 'battery',
			title: 'Budget et durée de vie',
			text:
				"Le mBot2 reste le <strong>meilleur rapport extensions / prix</strong> pour un parcours collège (mBuild, Python). Le BOLT+ mise sur le <strong>plaisir immédiat</strong> ; prévoyez piles ou charge et moins de pièces mécaniques à personnaliser.",
		},
	],
	productsTitle: 'Les deux robots comparés',
	productsIntro: 'Prix relevés sur Amazon.fr le 04/11/2026 pour le mBot2 ; Sphero : famille BOLT sur les fiches produit du site.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, Wi-Fi, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Robot éducatif Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Enfants et collégiens qui veulent monter un robot, brancher des capteurs et monter en puissance vers Python et des projets IoT.',
			strengths:
				'Carte CyberPi avec écran, ultrason et suiveur de ligne, écosystème mBuild, programmation Scratch puis Python dans mBlock 5.',
			toKnow:
				'Montage et premier branchement USB/Bluetooth demandent un adulte au début ; budget plus serré que le mBot v1 mais moins « jouet instantané » que une sphère.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · sphère programmable étanche',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphère Sphero BOLT+ sur tapis de code couleur',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Familles et classes qui veulent coder en déplaçant une sphère robuste, sans vis ni châssis, avec des défis de vitesse et de capteurs.',
			strengths:
				'Matrice LED, capteurs de mouvement, activités Sphero Edu, forme roulante motivante pour les plus jeunes.',
			toKnow:
				'Peu d’extensions mécaniques ; le prix d’entrée est élevé pour un seul corps de robot, et la suite passe surtout par des activités numériques.',
		},
	],
	faqTitle: 'FAQ — mBot2 ou Sphero BOLT+ ?',
	faq: [
		{
			question: 'Lequel est le mieux pour apprendre Python ?',
			answerHtml:
				'Le <strong>mBot2</strong> avec mBlock 5 : mode Python sur la CyberPi, capteurs réels et projets du site Makeblock. Le BOLT+ reste surtout sur des blocs et activités Sphero Edu.',
		},
		{
			question: 'Faut-il monter le robot soi-même ?',
			answerHtml:
				'Oui pour le <strong>mBot2</strong> (châssis aluminium, quelques vis). Non pour le <strong>Sphero BOLT+</strong>, livré chargé et prêt à appairer.',
		},
		{
			question: 'Quel modèle pour une classe de primaire ?',
			answerHtml:
				'Le <strong>BOLT+</strong> si vous manquez de temps et voulez rouler tout de suite. Le <strong>mBot2</strong> si vous avez un projet sur plusieurs semaines avec montage et capteurs.',
		},
		{
			question: 'Les deux fonctionnent sur tablette ?',
			answerHtml:
				'Sphero Edu et mBlock proposent des applis mobiles ; pour le firmware mBot2, l’<strong>application bureau</strong> reste la plus fiable — voir <a href="/logiciel-mblock-makeblock-mbot-quel-choisir/">notre comparatif logiciel</a>.',
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/',
			text: 'Si vous hésitez encore entre les générations Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot programmable 10 ans',
			href: '/quel-robot-acheter-enfant-10-ans-guide-achat/',
			text: 'Autres idées d’âge autour du mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Quel logiciel mBlock ?',
			href: '/logiciel-mblock-makeblock-mbot-quel-choisir/',
			text: 'Application, web ou Python pour brancher le mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Guide robot programmable 2026',
			href: '/meilleur-robot-programmable-enfant-2026/',
			text: 'Vue d’ensemble par tranche d’âge.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};