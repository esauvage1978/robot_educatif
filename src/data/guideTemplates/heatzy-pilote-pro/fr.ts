import type { GuideTemplate } from '../types';

/**
 * Test terrain du Heatzy Pilote Pro (gabarit « guide d'achat », modèle de l'article 5 ans).
 * Faits : installation du 30/11/2026 chez Emmanuel Sauvage (3 modules offerts par Heatzy, radiateurs Blyss).
 * Prix Heatzy : heatzy.com, relevé le 30/11/2026. Homey Pro (2026) : ASIN B0G1ZJHG9Y vérifié via l'API Creators le 30/11/2026.
 */
export const heatzyPiloteProFr: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Domotique', href: '/domotique/' },
		{ label: 'Test Heatzy Pilote Pro' },
	],
	h1: 'Test du Heatzy Pilote Pro : 3 radiateurs à fil pilote connectés et pilotés par Homey Pro',
	lede:
		"J'ai installé trois thermostats Heatzy Pilote Pro sur mes radiateurs Blyss, puis je les ai ajoutés à ma Homey Pro. Installation, appairage, appli, Advanced Flow créé par l'IA de Homey : voici ce qui s'est vraiment passé à la maison, y compris un fil pilote qui n'avait jamais été raccordé.",
	authorRole: 'Teste la domotique à la maison, en famille',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'Thermostat Heatzy Pilote Pro blanc fixé au mur au-dessus d’un radiateur électrique Blyss, écran allumé.',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			"Le <strong>Heatzy Pilote Pro</strong> s'est installé <strong>simplement et rapidement</strong> sur mes trois radiateurs à fil pilote, sans compétence particulière : couper le courant, raccorder trois fils, appairer en Wi-Fi. Il apporte une sonde de température, un écran et la détection de présence, et il remonte dans <strong>Homey Pro</strong> avec sa consigne et la température mesurée. Seul vrai prérequis : un radiateur équipé d'un fil pilote, <strong>réellement raccordé</strong>.",
		ctaLabel: 'Voir le matériel testé',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les 4 points à vérifier',
	pointsIntro: 'Avant de commander, ces quatre vérifications évitent les mauvaises surprises que j’ai croisées ou évitées.',
	points: [
		{
			icon: 'puzzle',
			title: 'Un fil pilote… vraiment raccordé',
			text:
				"Le module commande le radiateur par son fil pilote (le fil noir). Chez moi, sur un radiateur, ce fil finissait dans un petit bornier sans rejoindre l'arrivée électrique : il ne servait à rien. Décrochez le radiateur et regardez avant d'acheter.",
		},
		{
			icon: 'clock',
			title: 'Le Wi-Fi prêt avant l’appairage',
			text:
				"L'appairage se lance par un appui de 5 secondes sur le bouton le plus à gauche, et la fenêtre dure 60 secondes. Ayez le mot de passe Wi-Fi sous la main. Heatzy demande un réseau Wi-Fi 2,4 GHz.",
		},
		{
			icon: 'shield',
			title: 'Couper le courant et bien serrer',
			text:
				"On travaille sur le 230 V : disjoncteur coupé, puis raccordement phase, neutre et fil pilote. J'ai remplacé le domino noir par trois bornes Wago. En cas de doute, faites appel à un électricien.",
		},
		{
			icon: 'learn',
			title: 'Votre box domotique',
			text:
				"Dans Homey Pro, les modules passent par l'app communautaire Heatzy, qui utilise l'API cloud de Heatzy : il faut Internet, et elle ne fonctionne pas avec Homey Bridge selon son développeur.",
		},
	],
	productsTitle: 'Le matériel de ce test',
	productsIntro:
		"Le thermostat testé et la box domotique qui le pilote chez moi. Le Heatzy Pilote Pro n'est pas vendu sur Amazon au moment du test : le lien mène à la boutique officielle Heatzy, sans affiliation.",
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · thermostat connecté Wi-Fi pour radiateur à fil pilote',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro branché à côté d’un radiateur Blyss, écran allumé, avec deux tournevis au sol',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Les logements équipés de radiateurs électriques à fil pilote, pour régler la température pièce par pièce depuis l'appli Heatzy ou une box domotique.",
			strengths:
				"Sonde de température, écran tactile, détection de présence, programmation, mode Boost et mode vacances (fiche Heatzy). Installation simple, appli gratuite sans abonnement, mini-notice imprimée au dos du module.",
			toKnow:
				"Ne fonctionne qu'avec un fil pilote (sinon, Heatzy propose le Pilote Relais). Wi-Fi 2,4 GHz uniquement. Trois modules offerts par Heatzy pour ce test.",
			shop: {
				label: 'heatzy.com',
				url: 'https://heatzy.com/products/heatzy-pilote-pro',
				price: '79,00 €',
				date: '30/11/2026',
			},
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · box domotique multiprotocole',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Box domotique Homey Pro (2026) d’Athom',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				"Ceux qui veulent regrouper chauffage, éclairage, prises et capteurs dans une seule appli, avec des Flows et des Advanced Flows.",
			strengths:
				"Z-Wave Plus, Zigbee, Matter, Thread, Wi-Fi, BLE, 433 MHz et infrarouge. C'est elle qui pilote mes trois Heatzy et qui exécute l'Advanced Flow jour et nuit.",
			toKnow:
				"Un investissement plus lourd qu'un thermostat. Pour Heatzy, l'intégration passe par une app communautaire et le cloud Heatzy.",
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'Le Heatzy Pilote Pro marche-t-il sans fil pilote ?',
			answerHtml:
				"Non. Il envoie ses ordres par le fil pilote du radiateur. Si votre radiateur n'en a pas, Heatzy oriente vers son convertisseur Heatzy Pilote Relais. Et si le fil existe, vérifiez qu'il est bien raccordé : chez moi, il ne l'était pas sur un radiateur.",
		},
		{
			question: 'Faut-il être électricien pour l’installer ?',
			answerHtml:
				"Chez moi, l'installation a été simple et rapide, sans compétence particulière : courant coupé au disjoncteur, radiateur décroché, domino remplacé par trois Wago, puis phase, neutre et fil pilote raccordés. Si vous n'êtes pas à l'aise avec le 230 V, confiez-la à un électricien.",
		},
		{
			question: 'Y a-t-il un abonnement ?',
			answerHtml:
				"Non. D'après Heatzy, l'application est gratuite et ne demande aucun abonnement. Je n'ai rien payé en plus pour piloter les trois modules.",
		},
		{
			question: 'Peut-on piloter le Heatzy Pilote Pro avec Homey ?',
			answerHtml:
				"Oui, avec une Homey Pro et l'app communautaire Heatzy de l'App Store Homey. Mes trois modules ont été détectés et ajoutés, avec consigne et température. Pour aller plus loin, j'ai fait créer un Advanced Flow par l'IA de Homey, comme dans mon article <a href=\"/domotique/agent-ia-homey-cle-api-advanced-flow/\">agent IA et clé API Homey</a>.",
		},
		{
			question: 'Combien consomme le module ?',
			answerHtml:
				"Je n'ai pas encore de recul : au moment du test, Homey affichait 0 W car le radiateur ne chauffait pas (il faisait déjà plus chaud que la consigne). Je mettrai cet article à jour avec des mesures après quelques semaines de chauffe.",
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Un agent IA crée mes Advanced Flows Homey',
			href: '/domotique/agent-ia-homey-cle-api-advanced-flow/',
			text: 'La clé API Homey confiée à un agent IA, et ce que je vérifie après chaque flow.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Test Homey Pro : déballage et installation',
			href: '/domotique/test-homey-pro-deballage-installation/',
			text: 'La box qui pilote mes radiateurs, de la boîte aux premiers appareils.',
			image: '/images/blog-thumbnails/test-homey-pro-deballage-installation.webp',
		},
		{
			title: 'Piloter un chauffage électrique par fil pilote',
			href: '/domotique/piloter-chauffage-electrique-fil-pilote-zigbee-shelly-home-assistant/',
			text: 'Les autres façons de piloter un radiateur par fil pilote : Zigbee, Shelly, Home Assistant.',
			image: '/images/blog-thumbnails/piloter-chauffage-electrique-fil-pilote-zigbee-shelly-home-assistant.webp',
		},
	],
};
