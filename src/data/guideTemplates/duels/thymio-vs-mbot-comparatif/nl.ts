import type { GuideTemplate } from '../../types';

export const thymioVsMbotNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Vergelijkingen', href: '/nl/beste-programmeerbare-robot-voor-kinderen/' },
		{ label: 'Thymio vs mBot' },
	],
	h1: 'Thymio II/III vs Makeblock mBot: welke robot voor school en thuis?',
	lede:
		'Thymio (officiële shop, 237 € incl. btw) en de klassieke Makeblock mBot (~90 € op Amazon) vertegenwoordigen twee culturen: een Zwitserse robot rijk aan sensoren met VPL en MicroPython tegen een modulair aluminiumkit met mBlock. Deze vergelijking helpt leerkrachten en ouders leeftijd en software niet te verwarren.',
	authorRole: 'Schrijft over leerrobots en programmeren voor kinderen',
	illustration: {
		src: '/images/products/mbot.webp',
		srcSmall: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Klassieke Makeblock-mBot-leerrobot met aluminiumchassis.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'<strong>Kies Thymio</strong> (III of tweedehands II) voor <strong>basisschool / onderbouw</strong>, <strong>veel ingebouwde sensoren</strong>, <strong>VPL</strong> en <strong>MicroPython</strong> zonder Amazon, met een budget rond <strong>237&nbsp;€</strong> bij Mobsya. <strong>Kies de klassieke mBot</strong> voor een <strong>Makeblock-bouwkit</strong>, <strong>mBlock</strong>, een instapprijs rond <strong>90&nbsp;€</strong> en veel tutorials op onze site.',
		ctaLabel: 'Modellen bekijken',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot op Amazon bekijken',
		ctaProductHref: '/go/az-nl-b3a60197ff/',
	},
	pointsTitle: 'De 4 punten om te controleren',
	pointsIntro: 'Controleer deze vier punten voordat u bij Mobsya of Amazon bestelt.',
	points: [
		{
			icon: 'learn',
			title: 'Leeftijdsgroep',
			text: 'Thymio richt zich op de <strong>basisschool</strong> en het begin van de middelbare school; de mBot past vanaf <strong>8–10 jaar</strong> met montage en mBlock-blokken.',
		},
		{
			icon: 'puzzle',
			title: 'Waar kopen',
			text: 'Thymio: <strong>shop thymio.org</strong> (geen Amazon-productkaart op deze site). mBot: <strong>Amazon</strong> en Makeblock-verkopers — /go/-link op de productkaart.',
		},
		{
			icon: 'screen',
			title: 'Software',
			text: 'Thymio Suite (VPL, blokken, Aseba). mBot: <strong>mBlock 5</strong> — zie <a href="/nl/mblock-software-welke-kiezen/">welke software kiezen</a>.',
		},
		{
			icon: 'family',
			title: 'Didactiek',
			text: 'Thymio blinkt uit in <strong>gedrag en sensoren</strong>. De mBot in de <strong>modulaire mobiele robot</strong> en de voorbereiding op mBot2/CyberPi.',
		},
	],
	productsTitle: 'Thymio en mBot naast elkaar',
	productsIntro: 'mBot-prijs op Amazon.nl op 4-11-2026; Thymio 237 € incl. btw (artikel Thymio 3, okt. 2026).',
	products: [
		{
			id: 'thymio',
			name: 'Thymio III',
			kicker: 'Mobsya · sensoren, VPL, MicroPython',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
			imageAlt: 'Illustratie Thymio-robot',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Basisschoolklassen en gezinnen die een zeer sensorrijke robot willen zonder via Amazon te kopen.',
			strengths:
				'Nabijheid, bodem, licht, microfoon, tactiele VPL, Thymio-suites en MicroPython voor de onderbouw.',
			toKnow:
				'Hogere instapprijs dan de mBot; niet op Amazon in onze catalogus — levertijd in de officiële shop.',
			shop: { label: 'thymio.org', url: 'https://www.thymio.org/', price: '237,00 € incl. btw', date: '28/10/2026' },
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · eerste robot om te bouwen',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Klassieke Makeblock mBot',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Gezinnen en scholen die beginnen met montage en mBlock op een beperkt budget.',
			strengths:
				'Aluminiumchassis, ultrasoon, lijnvolger, veel mBlock-tutorials op robot-educatif.info.',
			toKnow:
				'Geen ingebouwd scherm — feedback op de pc; minder ingebouwde sensoren dan een Thymio.',
		},
	],
	faqTitle: 'FAQ — Thymio of mBot?',
	faq: [
		{
			question: 'Staat Thymio op Amazon?',
			answerHtml:
				'Niet in onze selectie: we verwijzen naar de <strong>officiële shop</strong> thymio.org voor 237 € incl. btw.',
		},
		{
			question: 'Is de mBot verouderd ten opzichte van de mBot2?',
			answerHtml:
				'Niet voor een <strong>eerste budget</strong>: zie <a href="/nl/beste-programmeerbare-robot-voor-kinderen/">onze robotgids</a> als u Python en CyberPi nastreeft.',
		},
		{
			question: 'Welke robot voor een basisschoolklas?',
			answerHtml:
				'<strong>Thymio</strong> als het budget meevalt en de leerkracht de suite kent. <strong>mBot</strong> voor een goedkoper traject met montage en mBlock.',
		},
		{
			question: 'Kun je in Python programmeren?',
			answerHtml:
				'Thymio: <strong>MicroPython</strong>. Klassieke mBot: vooral blokken; Python met de <strong>mBot2</strong>.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'Thymio 3 vs mBot2',
			href: '/nl/thymio-vs-mbot/',
			text: 'Als u twijfelt met de recente Makeblock-generatie.',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Opwaarderen binnen Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot voor 8-jarigen',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Typische leeftijd voor een eerste mBot.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		},
		{
			title: 'mBlock-software',
			href: '/nl/mblock-software-welke-kiezen/',
			text: 'De mBot op de pc aansluiten.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
	],
};