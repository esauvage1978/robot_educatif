import type { GuideTemplate } from '../types';

/** Praktijktest Heatzy Pilote Pro, Nederlands. Homey Pro (2026): ASIN B0G1ZJHG9Y op amazon.nl gecontroleerd via de Creators API (30/11/2026). */
export const heatzyPiloteProNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Heatzy Pilote Pro getest' },
	],
	h1: 'Heatzy Pilote Pro getest: 3 radiatoren met stuurdraad verbonden en aangestuurd door Homey Pro',
	lede:
		'Ik heb drie Heatzy Pilote Pro-thermostaten op mijn elektrische Blyss-radiatoren aangesloten en ze daarna aan mijn Homey Pro toegevoegd. Installatie, koppelen, de app en een Advanced Flow gemaakt door de AI van Homey: dit is wat er thuis echt gebeurde, inclusief een stuurdraad die nooit was aangesloten.',
	authorRole: 'Test domotica thuis, met het gezin',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'Witte Heatzy Pilote Pro-thermostaat aan de muur boven een elektrische Blyss-radiator, scherm aan.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'De <strong>Heatzy Pilote Pro</strong> was <strong>eenvoudig en snel</strong> geïnstalleerd op mijn drie radiatoren met stuurdraad, zonder bijzondere kennis: stroom eraf, drie draden aansluiten, koppelen via wifi. Hij voegt een temperatuursensor, een scherm en aanwezigheidsdetectie toe en verschijnt in <strong>Homey Pro</strong> met de ingestelde en gemeten temperatuur. De enige echte voorwaarde: een radiator met een stuurdraad (<em>fil pilote</em>) die <strong>echt is aangesloten</strong>. Dat is een Franse standaard: controleer eerst uw radiator.',
		ctaLabel: 'Bekijk de geteste apparaten',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 punten om te controleren',
	pointsIntro: 'Controleer vóór uw bestelling deze vier punten, dan voorkomt u de verrassingen die ik tegenkwam of ontweek.',
	points: [
		{
			icon: 'puzzle',
			title: 'Een stuurdraad… die echt is aangesloten',
			text:
				'De module stuurt de radiator aan via de stuurdraad (de zwarte draad). Bij een van mijn radiatoren eindigde die draad in een klein klemmetje zonder de voeding te bereiken: hij deed niets. Haal de radiator van de muur en kijk vóór u koopt.',
		},
		{
			icon: 'clock',
			title: 'Wifi klaar vóór het koppelen',
			text:
				'Koppelen start met 5 seconden drukken op de knop helemaal links, en het venster duurt 60 seconden. Houd uw wifiwachtwoord bij de hand. Heatzy vraagt een 2,4 GHz-wifinetwerk.',
		},
		{
			icon: 'shield',
			title: 'Stroom eraf en stevig aansluiten',
			text:
				'Het gaat om 230 V: groep uit, dan fase, nul en stuurdraad aansluiten. Ik heb het zwarte kroonsteentje vervangen door drie Wago-klemmen. Twijfelt u, schakel dan een elektricien in.',
		},
		{
			icon: 'learn',
			title: 'Uw domoticacentrale',
			text:
				'In Homey Pro lopen de modules via de community-app Heatzy, die de cloud-API van Heatzy gebruikt: er is internet nodig en volgens de ontwikkelaar werkt hij niet met Homey Bridge.',
		},
	],
	productsTitle: 'De apparaten in deze test',
	productsIntro:
		'De geteste thermostaat en de centrale die hem bij mij aanstuurt. De Heatzy Pilote Pro is op het moment van de test niet te koop bij Amazon: de link gaat naar de officiële Heatzy-winkel (Frankrijk), zonder affiliatie.',
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · wifithermostaat voor radiatoren met stuurdraad',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro aangesloten naast een Blyss-radiator, scherm aan, met twee schroevendraaiers op de grond',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Woningen met elektrische radiatoren met stuurdraad (gebruikelijk in Frankrijk), om de temperatuur per kamer te regelen via de Heatzy-app of een domoticacentrale.',
			strengths:
				'Temperatuursensor, aanraakscherm, aanwezigheidsdetectie, schema’s, Boost- en vakantiemodus (productpagina Heatzy). Eenvoudige installatie, gratis app zonder abonnement, korte handleiding op de achterkant van de module.',
			toKnow:
				'Werkt alleen met een stuurdraad (anders biedt Heatzy de Pilote Relais aan). Alleen 2,4 GHz-wifi. Heatzy stelde drie modules ter beschikking voor deze test.',
			shop: {
				label: 'heatzy.com',
				url: 'https://heatzy.com/products/heatzy-pilote-pro',
				price: '€ 79,00',
				date: '30-11-2026',
			},
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · domoticacentrale met meerdere protocollen',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Domoticacentrale Homey Pro (2026) van Athom',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Wie verwarming, verlichting, stekkers en sensoren in één app wil, met Flows en Advanced Flows.',
			strengths:
				'Z-Wave Plus, Zigbee, Matter, Thread, wifi, BLE, 433 MHz en infrarood. Hij stuurt mijn drie Heatzy aan en voert de dag-en-nacht-Advanced Flow uit.',
			toKnow: 'Een grotere investering dan een thermostaat. Voor Heatzy loopt de koppeling via een community-app en de Heatzy-cloud.',
		},
	],
	faqTitle: 'Veelgestelde vragen',
	faq: [
		{
			question: 'Werkt de Heatzy Pilote Pro zonder stuurdraad?',
			answerHtml:
				'Nee. Hij stuurt zijn opdrachten via de stuurdraad van de radiator. Heeft uw radiator er geen, dan verwijst Heatzy naar zijn omvormer Heatzy Pilote Relais. En als de draad er is, controleer dan of hij echt is aangesloten: bij een van mijn radiatoren was dat niet zo.',
		},
		{
			question: 'Is een elektricien nodig?',
			answerHtml:
				'Bij mij was de installatie eenvoudig en snel, zonder bijzondere kennis: groep uit, radiator van de muur, kroonsteentje vervangen door drie Wago-klemmen, dan fase, nul en stuurdraad aangesloten. Voelt u zich niet zeker bij 230 V, laat het dan een elektricien doen.',
		},
		{
			question: 'Is er een abonnement?',
			answerHtml: 'Nee. Volgens Heatzy is de app gratis en zonder abonnement. Ik heb niets extra betaald om de drie modules te bedienen.',
		},
		{
			question: 'Kan Homey de Heatzy Pilote Pro aansturen?',
			answerHtml:
				'Ja, met een Homey Pro en de community-app Heatzy uit de Homey App Store. Mijn drie modules werden gevonden en toegevoegd, met ingestelde en gemeten temperatuur. Ik liet de AI van Homey ook een Advanced Flow maken, zoals in mijn artikel over een <a href="/nl/ai-agent-homey-api-sleutel-advanced-flow/">AI-agent met een Homey-API-sleutel</a>.',
		},
		{
			question: 'Hoeveel verbruikt hij?',
			answerHtml:
				'Daarvoor heb ik nog te weinig ervaring: tijdens de test toonde Homey 0 W, omdat de radiator niet verwarmde (de kamer was al warmer dan ingesteld). Ik werk dit artikel bij met metingen na een paar weken stoken.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'Een AI-agent maakt mijn Homey Advanced Flows',
			href: '/nl/ai-agent-homey-api-sleutel-advanced-flow/',
			text: 'Een Homey-API-sleutel voor een AI-agent, en wat ik na elke flow controleer.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Garagedeur met NodOn-relais en Homey Pro',
			href: '/nl/garage-deur-nodon-homey/',
			text: 'Mijn garagedeur verbonden met een NodOn-relais en aangestuurd door Homey.',
			image: '/images/blog-thumbnails/porte-garage-connectee-nodon-homey.webp',
		},
		{
			title: 'Robot Éducatif in het Nederlands',
			href: '/nl/',
			text: 'Al onze Nederlandse gidsen en tests op één plek.',
			image: '/images/blog-thumbnails/premieres-automatisations-domotique.webp',
		},
	],
};
