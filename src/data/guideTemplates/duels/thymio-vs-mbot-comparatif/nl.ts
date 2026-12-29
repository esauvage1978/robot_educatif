import type { GuideTemplate } from '../../types';

export const thymioVsMbotNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Vergelijkingen', href: '/nl/beste-programmeerbare-robot-voor-kinderen/' },
		{ label: 'Thymio vs mBot' },
	],
	h1: 'Thymio II/III en Makeblock mBot: welke robot voor school en thuis?',
	lede:
		'Thymio (officiële winkel, 237 € incl. btw) en de klassieke Makeblock mBot (ongeveer 90 € bij Amazon) staan voor twee werelden: een Zwitserse robot met veel sensoren, VPL en MicroPython tegenover een modulaire aluminiumbouwdoos met mBlock. Deze vergelijking helpt leerkrachten en ouders kiezen zonder leeftijd, software en budget door elkaar te halen.',
	authorRole: 'Schrijft over leerrobots en programmeren voor kinderen',
	illustration: {
		src: '/images/products/mbot.webp',
		srcSmall: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Klassieke Makeblock mBot-leerrobot met aluminiumchassis.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'<strong>Kies Thymio</strong> (III of tweedehands II) voor <strong>basisschool en onderbouw van het voortgezet onderwijs</strong>, <strong>veel ingebouwde sensoren</strong>, <strong>VPL</strong> en <strong>MicroPython</strong> zonder Amazon, met een budget rond <strong>237&nbsp;€</strong> bij Mobsya. <strong>Kies de klassieke mBot</strong> voor een <strong>Makeblock-bouwkit</strong>, <strong>mBlock</strong>, een instapprijs rond <strong>90&nbsp;€</strong> en veel tutorials op onze site.',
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
			text: 'Thymio: <strong>officiële winkel thymio.org</strong> (niet via Amazon in onze gids). mBot: <strong>Amazon</strong> en Makeblock-dealers — link op onze productkaart.',
		},
		{
			icon: 'screen',
			title: 'Software',
			text: 'Thymio Suite (VPL, blokken, Aseba). mBot: <strong>mBlock 5</strong> — zie <a href="/nl/mblock-software-welke-kiezen/">welke software kiezen</a>.',
		},
		{
			icon: 'family',
			title: 'Didactiek',
			text: 'Thymio blinkt uit in <strong>gedrag en sensoren</strong>. De mBot als <strong>modulaire mobiele robot</strong> en opstap naar mBot2 en CyberPi.',
		},
	],
	productsTitle: 'Thymio en mBot naast elkaar',
	productsIntro:
		'mBot-prijs op Amazon.nl op 4-11-2026; Thymio 237 € incl. btw (artikel Thymio 3, okt. 2026).',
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
				'Nabijheid, bodem, licht, microfoon, tactiele VPL, Thymio-software en MicroPython voor de onderbouw.',
			toKnow:
				'Hogere instapprijs dan de mBot; alleen via de officiële winkel — levertijd vooraf checken.',
			shop: {
				label: 'thymio.org',
				url: 'https://www.thymio.org/',
				price: '237,00 € incl. btw',
				date: '28/10/2026',
			},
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
				'Geen scherm op de robot — feedback via de pc; minder ingebouwde sensoren dan een Thymio.',
		},
	],
	faqTitle: 'Veelgestelde vragen — Thymio of mBot?',
	faq: [
		{
			question: 'Staat Thymio op Amazon?',
			answerHtml:
				'Niet in onze selectie: we verwijzen naar de <strong>officiële winkel</strong> thymio.org voor 237 € incl. btw.',
		},
		{
			question: 'Is de mBot verouderd ten opzichte van de mBot2?',
			answerHtml:
				'Niet als <strong>eerste budgetrobot</strong>: zie <a href="/en/mbot-vs-mbot2/">mBot vs mBot2</a> als u Python en CyberPi nastreeft.',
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
			href: '/en/thymio-3-review-price-vs-mbot2/',
			text: 'Als u twijfelt over de recente Makeblock-lijn.',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/en/mbot-vs-mbot2/',
			text: 'Opwaarderen binnen Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot voor 8-jarigen',
			href: '/en/best-robot-for-an-8-year-old/',
			text: 'Typische leeftijd voor een eerste mBot.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		},
		{
			title: 'mBlock-software',
			href: '/nl/mblock-software-welke-kiezen/',
			text: 'De mBot op de computer aansluiten.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
	],
};