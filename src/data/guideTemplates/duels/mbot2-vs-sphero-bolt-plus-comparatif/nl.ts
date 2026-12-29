import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Vergelijkingen', href: '/nl/beste-programmeerbare-robot-voor-kinderen/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: welke programmeerbare robot koopt u in 2026?',
	lede:
		'De mBot2 van Makeblock is een bouwrobot met CyberPi en een pad naar Python; de BOLT+ van Sphero is een stevige rolbol met blokprogrammering uit de doos. Leeftijd, budget en leerdoelen verschillen — deze gids helpt u kiezen vóór de vakantie of een nieuw schooljaar.',
	authorRole: 'Schrijft over leerrobots en programmeren voor kinderen',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Makeblock-mBot2-robot en Sphero-BOLT+-bol op een programmeermat.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'<strong>Kies de mBot2</strong> als u een <strong>bouwkit</strong> wilt, <strong>sensoren op het chassis</strong>, een duidelijk pad <strong>Scratch → Python</strong> met de <strong>CyberPi</strong> en een prijs op Amazon.nl in november 2026. <strong>Kies de Sphero BOLT+</strong> als u een <strong>direct rollende bol</strong>, <strong>korte workshops zonder schroeven</strong>, <strong>waterbestendigheid</strong> en <strong>race- en doolhofspel</strong> uit de doos verkiest — met een hogere instapprijs en minder mechanische uitbreidingen.',
		ctaLabel: 'Beide modellen bekijken',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot2 op Amazon bekijken',
		ctaProductHref: '/go/az-nl-0dd3b05ed2/',
	},
	pointsTitle: '4 punten om te controleren',
	pointsIntro: 'Voordat u een van beide robots koopt, voorkomen deze vier checks het verkeerde cadeau op de plank.',
	points: [
		{
			icon: 'learn',
			title: 'Leeftijd en zelfstandigheid',
			text:
				'De mBot2 past het best vanaf ongeveer <strong>9–10 jaar</strong> (montage, kabels, langere projecten). De BOLT+ werkt vanaf <strong>8 jaar</strong> met visuele blokken en direct rijden.',
		},
		{
			icon: 'puzzle',
			title: 'Bouwen of zonder gereedschap',
			text:
				'De mBot2 vraagt <strong>ongeveer 20 minuten montage</strong> — goed om motoren en sensoren te begrijpen. Sphero is <strong>klaar om te koppelen</strong> voor een workshop van één dag of een verrassingscadeau.',
		},
		{
			icon: 'screen',
			title: 'Software-ecosysteem',
			text:
				'Beide gebruiken <strong>blokken</strong>, maar de mBot2 leeft in <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero gebruikt <strong>Sphero Edu</strong> rond de bol — zie <a href="/nl/mblock-software-welke-kiezen/">welke mBlock-software kiezen</a> voor Makeblock.',
		},
		{
			icon: 'battery',
			title: 'Budget en levensduur',
			text:
				'De mBot2 biedt de <strong>beste verhouding uitbreiding/prijs</strong> voor het voortgezet onderwijs (mBuild, Python). De BOLT+ koopt <strong>direct plezier</strong> met minder mechanische upgrades.',
		},
	],
	productsTitle: 'De twee robots naast elkaar',
	productsIntro: 'Catalogusprijzen op Amazon.nl, gecontroleerd in november 2026 voor de mBot2; Sphero: BOLT-familie in ons productoverzicht.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, wifi, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Educatieve robot Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Kinderen en tieners die een robot willen bouwen, sensoren aansluiten en doorgroeien naar Python- en IoT-projecten.',
			strengths:
				'CyberPi-bord met scherm, ultrasoon en lijnvolger, mBuild-ecosysteem, Scratch en daarna Python in mBlock 5.',
			toKnow:
				'Eerste montage en USB/Bluetooth vragen een volwassene; minder direct speelgoed dan een rolbol.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · programmeerbare waterbestendige bol',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero BOLT+ op een kleurcodemat',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Gezinnen en klassen die beweging in een stevige bol willen programmeren zonder een chassis te bouwen.',
			strengths:
				'LED-matrix, bewegingssensoren, Sphero Edu-activiteiten, motiverende bolvorm voor jongere kinderen.',
			toKnow:
				'Weinig mechanische uitbreidingen; hoge instapprijs voor één rollend lichaam en vooral digitale vervolgactiviteiten.',
		},
	],
	faqTitle: 'FAQ — mBot2 of Sphero BOLT+?',
	faq: [
		{
			question: 'Welke is beter om Python te leren?',
			answerHtml:
				'De <strong>mBot2</strong> met mBlock 5: Python op de CyberPi met echte sensoren. De BOLT+ blijft vooral bij blokken en Sphero Edu-lessen.',
		},
		{
			question: 'Moet ik de robot zelf bouwen?',
			answerHtml:
				'Ja bij de <strong>mBot2</strong> (aluminiumchassis). Nee bij de <strong>Sphero BOLT+</strong> — opladen en koppelen.',
		},
		{
			question: 'Welke voor een basisschoolklas?',
			answerHtml:
				'De <strong>BOLT+</strong> als de tijd krap is. De <strong>mBot2</strong> voor een project van meerdere weken met montage en sensoren.',
		},
		{
			question: 'Werken beide op een tablet?',
			answerHtml:
				'Voor beide bestaan mobiele apps; voor mBot2-firmware is de <strong>desktop-app</strong> het betrouwbaarst — zie <a href="/nl/mblock-software-welke-kiezen/">onze softwaregids</a>.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/en/mbot-vs-mbot2/',
			text: 'Als u nog kiest tussen Makeblock-generaties.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Beste robot voor een 10-jarige',
			href: '/nl/educatieve-robots-8-12-jaar/',
			text: 'Meer leeftijdsgerichte ideeën rond de mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Welke mBlock-software?',
			href: '/nl/mblock-software-welke-kiezen/',
			text: 'App, browser of Python om de mBot2 te verbinden.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Gids programmeerbare robot 2026',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Overzicht per leeftijdsgroep.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};
