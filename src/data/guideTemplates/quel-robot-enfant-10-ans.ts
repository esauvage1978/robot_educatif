import type { GuideTemplate } from './types';

/** Gabarit du guide 10 ans. Fiches reprises des ProductBox existants ; le lien /go/ vers la fiche Amazon est conservé dans le MDX. */
export const guideRobotEnfant10Ans: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: "Guides d'achat", href: '/categorie/guide/' },
		{ label: 'Quel robot choisir pour un enfant de 10 ans ?' },
	],
	h1: 'Quel robot choisir pour un enfant de 10 ans ?',
	lede:
		"À 10 ans, on cherche un achat qui dure deux à trois ans : un robot à construire ou un robot jouet programmable assez ouvert pour aller vers Python, l'IoT et des projets un peu plus longs.",
	authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
	illustration: {
		src: '/images/illustrations/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		srcSmall: '/images/illustrations/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		width: 1200, height: 800,
		alt: 'Illustration du guide d’achat : quel robot programmable pour un enfant de 10 ans',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Notre choix n°1 à 10 ans est le <strong>mBot2</strong> : carte CyberPi, Scratch puis Python, Wi-Fi et IoT. Le kit <strong>ELEGOO</strong> convient pour un montage Arduino avec un adulte. <strong>Codey Rocky</strong> reste plus ludique pour un enfant qui débute encore les blocs.",
		ctaLabel: 'Découvrir les modèles',
		ctaHref: '#modeles',
		ctaProductLabel: "Voir le mBot2",
		ctaProductHref: '/go/az-fr-1aa86e758c/',
	},
	pointsTitle: 'Ce qui compte pour un achat qui dure',
	points: [
		{ icon: 'learn', title: 'Scratch, puis un vrai langage', text: "À 10 ans, les blocs restent utiles, mais le robot doit pouvoir ouvrir la porte de Python ou d'Arduino pour durer jusqu'au collège." },
		{ icon: 'puzzle', title: 'Construire ou rouler tout de suite', text: "Un robot roulant programmable convient à la plupart des enfants. Un kit à construire (Arduino) attire ceux qui aiment la mécanique, avec un adulte." },
		{ icon: 'clock', title: 'Deux à trois ans d’usage', text: "Visez un modèle évolutif (extensions, capteurs, IoT) plutôt qu'un jouet fermé que l'enfant aura fait le tour en quelques semaines." },
		{ icon: 'family', title: 'Un adulte pour les premiers projets', text: "L'installation, les pilotes et les premiers sketches Arduino restent souvent un travail à deux." },
	],
	productsTitle: 'Trois robots pour durer jusqu’au collège',
	productsIntro: "Les fiches reprennent la sélection déjà publiée sur cette page. Le prix du jour s'affiche lorsqu'un relevé de moins de 24 h est disponible.",
	products: [
		{
			id: 'mbot2', name: 'Makeblock mBot2', kicker: 'Makeblock · meilleur choix 10 ans',
			asin: 'B0919F9CKS', image: '/images/products/mbot2.webp',
			imageAlt: 'Robot mBot2 de Makeblock avec sa carte CyberPi',
			imageWidth: 600, imageHeight: 600,
			forWho: "Les 10–14 ans qui veulent une transition Scratch puis Python, avec Wi-Fi et projets IoT.",
			strengths: "Carte CyberPi avec écran couleur, compatible Python et Scratch, Wi-Fi et IoT intégrés, très évolutif avec les extensions mBuild.",
			toKnow: "C'est notre choix n°1 à cet âge. Comparez aussi le stock et le prix sur la fiche Amazon déjà liée dans l'article.",
		},
		{
			id: 'elegoo-robot-car', name: 'ELEGOO Kit Voiture Robot V4.0', kicker: 'ELEGOO · montage Arduino',
			asin: 'B078Y9RYM2', image: '/images/products/elegoo-robot-car.webp',
			imageAlt: 'Kit voiture robot ELEGOO V4.0 avec carte UNO',
			imageWidth: 600, imageHeight: 600,
			forWho: "Un enfant de 10–14 ans accompagné d'un adulte, attiré par le câblage et l'Arduino C.",
			strengths: "Kit complet avec carte UNO, tutoriels détaillés, caméra et télécommande, excellent rapport qualité-prix.",
			toKnow: "Prévoir du temps pour le montage et les premiers sketches, à deux.",
		},
		{
			id: 'codey-rocky', name: 'Codey Rocky', kicker: 'Makeblock · plus ludique',
			asin: 'B07CGH8NZ7', ean: '6928819507647',
			image: '/images/products/codey-rocky.webp', imageAlt: 'Robot Codey Rocky de Makeblock, déjà assemblé, avec écran LED',
			imageWidth: 600, imageHeight: 600,
			forWho: "Un enfant de 6–12 ans qui débute encore, ou qui veut un robot déjà assemblé, plus ludique.",
			strengths: "Design amusant et robuste, IA et reconnaissance vocale, programmation sans écran possible, parfait pour débutants.",
			toKnow: "Moins évolutif que le mBot2 si l'objectif est Python et l'IoT sur deux ou trois ans.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Pourquoi le mBot2 plutôt que le mBot à 10 ans ?',
			answerHtml: "Le mBot2 ouvre Scratch puis Python, avec écran, Wi-Fi et IoT. C'est le modèle que nous retenons pour un achat qui dure jusqu'au collège. Le comparatif <a href=\"/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/\">mBot vs mBot2</a> détaille les écarts.",
		},
		{
			question: "Le kit Arduino est-il raisonnable à 10 ans ?",
			answerHtml: "Oui avec un adulte : le kit ELEGOO est complet (carte UNO, tutoriels, caméra, télécommande). Sans accompagnement, un robot plus intégré comme le mBot2 évite de noyer le projet sous le câblage.",
		},
		{
			question: 'Comment enchaîner vers le collège ?',
			answerHtml: "Gardez le même écosystème si l'enfant accroche (extensions mBuild, puis texte). Le guide <a href=\"/quel-robot-acheter-enfant-12-ans-guide-achat/\">robot 12 ans</a> présente la suite, jusqu'au Raspberry Pi pour les projets Linux.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{ title: 'Quel robot pour un enfant de 8 ans ?', href: '/quel-robot-acheter-enfant-8-ans-guide-achat/', text: 'mBot, Codey Rocky et premier Scratch, juste avant 10 ans.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp' },
		{ title: 'Quel robot pour un enfant de 11 ans ?', href: '/quel-robot-acheter-enfant-11-ans-guide-achat/', text: 'CM2 et entrée en 6e : mBot2, ELEGOO ou Codey Rocky.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-11-ans-guide-achat.webp' },
		{ title: 'Quel robot pour un enfant de 12 ans ?', href: '/quel-robot-acheter-enfant-12-ans-guide-achat/', text: 'Python, Arduino et premiers projets Linux.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp' },
		{ title: 'Cadeau robot enfant 10 ans', href: '/cadeau-robot-enfant-10-ans/', text: 'Une sélection cadeau dans le même âge.', image: '/images/blog-thumbnails/cadeau-robot-enfant-10-ans.webp' },
	],
};
