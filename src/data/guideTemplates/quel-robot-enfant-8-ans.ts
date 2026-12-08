import type { GuideTemplate } from './types';

/** Gabarit du guide 8 ans. Prix datés du 9 novembre 2026 repris des encarts déjà publiés. */
export const guideRobotEnfant8Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 8 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 8 ans ?',
	lede:
		"Sept ou huit ans est souvent le bon moment pour passer de la petite séquence à de vrais petits projets : faire suivre une ligne au robot, éviter un obstacle, afficher un message sur une matrice de LEDs. Les enfants lisent mieux les consignes et tiennent 20 à 40 minutes sur une tâche motivante.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		srcSmall: '/images/illustrations/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		width: 1200, height: 800,
		alt: 'Illustration du guide d’achat : quel robot programmable pour un enfant de 8 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Visez un robot <strong>documenté</strong>, avec <strong>Scratch / mBlock</strong> et des capteurs pour varier les défis. Le <strong>mBot</strong> (89,99 € le 9 novembre 2026) est la référence 8–12 ans. <strong>Codey Rocky</strong> (149,99 € le même jour) se joue sans montage. Le <strong>Penguin Bot</strong> (39,99 €) reste un premier montage accompagné à petit budget. La souris Code &amp; Go (68,06 €) convient s'il n'est pas prêt pour le mBot.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les critères de choix',
	points: [
		{ icon: 'learn', title: 'Environnement logiciel', text: "Vérifiez la compatibilité Windows / macOS / tablette. mBlock et Scratch sont des références fréquentes en milieu scolaire ; les connaître à la maison réduit la friction." },
		{ icon: 'puzzle', title: 'Capteurs = projets', text: "Un suiveur de ligne, un télémètre ultrason ou des LED programmables transforment le robot en support de défis. Sans capteurs variés, l'ennui arrive plus vite." },
		{ icon: 'family', title: 'Communauté et ressources', text: "Un produit largement utilisé (tutoriels, fiches, forums) évite de tout inventer. Les articles mBlock et activités mBot de ce site donnent une idée du parcours possible." },
		{ icon: 'clock', title: 'Budget total', text: "Prévoyez parfois piles rechargeables, tapis de jeu ou extensions. Mieux vaut un robot un peu plus simple avec budget accessoires qu'un kit maximaliste laissé incomplet." },
	],
	productsTitle: 'Quatre robots pour 7–8 ans',
	productsIntro: "Les prix ci-dessous sont ceux déjà publiés, relevés sur Amazon.fr le 9 novembre 2026. Le prix du jour sur la fiche fait foi.",
	products: [
		{
			id: 'mbot', name: 'Makeblock mBot v1.1 (Bluetooth)', kicker: 'Makeblock · référence 8–12 ans',
			asin: 'B07XR98YYQ', image: '/images/products/mbot.webp',
			imageAlt: 'Robot mBot de Makeblock, châssis aluminium à monter',
			imageWidth: 600, imageHeight: 600,
			forWho: "L'enfant de 7–8 ans prêt pour un premier montage accompagné et des projets Scratch (suivi de ligne, obstacles, LED).",
			strengths: "Châssis aluminium, capteur ultrason, suivi de ligne, programmation par blocs Scratch (mBlock 5).",
			toKnow: "Prix relevé : 89,99 € sur Amazon.fr le 9 novembre 2026. L'installation logicielle reste souvent familiale.",
		},
		{
			id: 'codey-rocky', name: 'Codey Rocky', kicker: 'Makeblock · sans montage, 6–10 ans',
			asin: 'B07CGH8NZ7', ean: '6928819507647',
			image: '/images/products/codey-rocky.webp', imageAlt: 'Robot Codey Rocky de Makeblock, déjà assemblé, avec écran LED',
			imageWidth: 600, imageHeight: 600,
			forWho: "Quand on veut un robot prêt à jouer dès la sortie de boîte, programmé sur tablette ou PC.",
			strengths: "Écran LED personnalisable, gyroscope, capteurs, programmation mBlock.",
			toKnow: "Prix relevé : 149,99 € sur Amazon.fr le 9 novembre 2026.",
		},
		{
			id: 'elegoo-penguin', name: 'ELEGOO Penguin Bot V2.0', kicker: 'ELEGOO · petit budget bipède',
			asin: 'B07GVD6GQH', image: '/images/products/elegoo-penguin.webp',
			imageAlt: 'Robot bipède ELEGOO Penguin Bot',
			imageWidth: 600, imageHeight: 600,
			forWho: "Un premier montage accompagné en famille, à petit budget.",
			strengths: "Robot bipède ludique qui marche, danse et évite les obstacles.",
			toKnow: "Prix relevé : 39,99 € sur Amazon.fr le 9 novembre 2026.",
		},
		{
			id: 'code-and-go', name: 'Code & Go, la souris robot', kicker: 'Learning Resources · plus simple, sans écran',
			asin: 'B01A5YMCH4', ean: '0765023028317',
			image: '/images/products/code-and-go-souris.webp', imageAlt: 'Souris robot Code & Go de Learning Resources avec son labyrinthe modulable',
			imageWidth: 600, imageHeight: 600,
			forWho: "S'il n'est pas encore prêt pour le mBot : l'enfant pose des cartes au sol.",
			strengths: "Sans écran, kit avec cartes. Prix relevé : 68,06 € sur Amazon.fr le 9 novembre 2026.",
			toKnow: "Un enfant déjà à l'aise ira plus loin avec le mBot ou Codey Rocky.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Mon enfant a plutôt 6 ou 7 ans, ce guide est-il le bon ?',
			answerHtml: "Ce guide couvre 7 et 8 ans dans la continuité de la catégorie « À partir de 8 ans ». Pour 6 ans, lisez d'abord le <a href=\"/quel-robot-acheter-enfant-6-ans-guide-achat/\">guide robot enfant 6 ans</a>. Pour un enfant de 7 ans (CE1), le <a href=\"/quel-robot-acheter-enfant-7-ans-guide-achat/\">guide robot enfant 7 ans</a> aide à choisir entre robot sans écran et premier robot Scratch.",
		},
		{
			question: 'Quelles ressources pour démarrer le mBot ?',
			answerHtml: "Sur ce site, les articles sur <a href=\"/premier-pas-avec-mblock-5/\">mBlock</a>, le <a href=\"/mon-premier-programme-mbot/\">premier programme mBot</a> et les <a href=\"/activite-mbot-faire-clignoter-les-leds/\">activités mBot</a> donnent une idée du parcours possible.",
		},
		{
			question: 'Et ensuite, vers 10 ans ?',
			answerHtml: "Quand l'enfant maîtrise les blocs et veut du texte, des données ou de la caméra, regardez les robots de la génération <a href=\"https://www.amazon.fr/dp/B0919F9CKS?tag=manuso06-21\" rel=\"sponsored nofollow noopener\" target=\"_blank\">mBot2</a> et le guide <a href=\"/quel-robot-acheter-enfant-10-ans-guide-achat/\">Quel robot pour un enfant de 10 ans ?</a>, ainsi que le comparatif <a href=\"/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/\">mBot vs mBot2</a>.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{ title: 'Cadeau robot enfant 8 ans', href: '/cadeau-robot-enfant-8-ans/', text: 'Une sélection cadeau, dans le même âge.', image: '/images/blog-thumbnails/cadeau-robot-enfant-8-ans.webp' },
		{ title: 'Quel robot pour un enfant de 10 ans ?', href: '/quel-robot-acheter-enfant-10-ans-guide-achat/', text: 'Quand les blocs mènent vers Python et l’IoT.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp' },
		{ title: 'Quel robot pour un enfant de 12 ans ?', href: '/quel-robot-acheter-enfant-12-ans-guide-achat/', text: 'Collège : Python, kit ELEGOO et Raspberry Pi 5.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp' },
		{ title: 'mBot, premier robot éducatif', href: '/mbot-mon-premier-robot-educatif/', text: 'Le détail du robot le plus souvent vu en classe.', image: '/images/blog-thumbnails/mbot-mon-premier-robot-educatif.webp' },
	],
};
