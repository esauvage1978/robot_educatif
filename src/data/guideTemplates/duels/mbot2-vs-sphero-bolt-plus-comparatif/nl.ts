import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Vergelijkingen', href: '/nl/beste-programmeerbare-robot-voor-kinderen/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: welke programmeerbare robot kiest u in 2026?',
	lede:
		'Twee benaderingen: de Makeblock mBot2, een zelf te bouwen robot met CyberPi-kaart en Python, tegenover de Sphero BOLT+, een waterdichte bol met blokken en ingebouwde sensoren. Budget, leeftijd en leerdoelen verschillen — deze vergelijking helpt u kiezen vóór de feestdagen of een nieuw schooljaar.',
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
			'<strong>Kies de mBot2</strong> als u een <strong>chassis wilt bouwen</strong>, <strong>sensoren op de robot</strong>, het geleidelijke pad <strong>Scratch → Python</strong> met de <strong>CyberPi</strong> en een budget rond <strong>168&nbsp;€</strong> op Amazon wilt. <strong>Kies de Sphero BOLT+</strong> als u een <strong>kant-en-klare rolbol</strong>, <strong>speelse workshops zonder montage</strong>, <strong>waterbestendigheid</strong> en <strong>race- en doolhofactiviteiten</strong> direct uit de doos verkiest — met vaak hogere instapprijs en minder mechanische uitbreidingen.',
		ctaLabel: 'Beide modellen bekijken',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot2 op Amazon bekijken',
		ctaProductHref: '/go/az-nl-0dd3b05ed2/',
	},
	pointsTitle: 'De 4 punten om te controleren',
	pointsIntro: 'Voordat u een van beide koopt, voorkomen deze vier criteria de verkeerde robot op de plank.',
	points: [
		{
			icon: 'learn',
			title: 'Leeftijd en zelfstandigheid',
			text:
				'De mBot2 past beter vanaf <strong>9–10 jaar</strong> (montage, kabels, langere projecten). De BOLT+ werkt vanaf <strong>8 jaar</strong> met visuele blokken en direct rijden op tafel of vloer.',
		},
		{
			icon: 'puzzle',
			title: 'Bouwen of zonder gereedschap',
			text:
				'De mBot2 vraagt <strong>ongeveer 20 minuten montage</strong> — leerzaam om motoren en sensoren te begrijpen. Sphero is <strong>direct klaar</strong>: ideaal voor een korte workshop of een cadeau op de dag zelf.',
		},
		{
			icon: 'screen',
			title: 'Software-ecosysteem',
			text:
				'Beide werken met <strong>blokken</strong>, maar de mBot2 zit in <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero gebruikt de <strong>Sphero Edu-app</strong> rond de bol — zie ook onze gids <a href="/nl/mblock-software-welke-kiezen/">welke mBlock-software kiezen</a>.',
		},
		{
			icon: 'battery',
			title: 'Budget en levensduur',
			text:
				'De mBot2 biedt de <strong>beste verhouding uitbreidingen / prijs</strong> voor de bovenbouw (mBuild, Python). De BOLT+ koopt <strong>direct plezier</strong>; reken op opladen of batterijen en minder mechanische aanpassingen.',
		},
	],
	productsTitle: 'De twee robots vergeleken',
	productsIntro:
		'Prijzen op Amazon.nl op 4-11-2026 voor de mBot2; Sphero: BOLT-familie volgens de productkaarten op deze site.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, Wi-Fi, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Educatieve robot Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Kinderen en scholieren die een robot willen bouwen, sensoren aansluiten en doorgroeien naar Python- en IoT-projecten.',
			strengths:
				'CyberPi-kaart met scherm, ultrasoon en lijnvolger, mBuild-ecosysteem, Scratch en daarna Python in mBlock 5.',
			toKnow:
				'Eerste montage en USB/Bluetooth vragen in het begin een volwassene; minder „direct speelgoed“ dan een rolbol.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · programmeerbare waterdichte bol',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero-BOLT+-bol op kleurcodemat',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Gezinnen en klassen die beweging in een robuuste bol willen programmeren, zonder schroeven of chassis.',
			strengths:
				'LED-matrix, bewegingssensoren, Sphero Edu-activiteiten, motiverende bolvorm voor jongere kinderen.',
			toKnow:
				'Weinig mechanische uitbreidingen; hoge instapprijs voor één lichaam, vervolg vooral via digitale activiteiten.',
		},
	],
	faqTitle: 'FAQ — mBot2 of Sphero BOLT+?',
	faq: [
		{
			question: 'Welke is beter om Python te leren?',
			answerHtml:
				'De <strong>mBot2</strong> met mBlock 5: Python-modus op de CyberPi, echte sensoren en Makeblock-projecten. De BOLT+ blijft vooral bij blokken en Sphero Edu-lessen.',
		},
		{
			question: 'Moet je de robot zelf bouwen?',
			answerHtml:
				'Ja voor de <strong>mBot2</strong> (aluminiumchassis, enkele schroeven). Nee voor de <strong>Sphero BOLT+</strong> — opladen, koppelen en gaan.',
		},
		{
			question: 'Welk model voor een basisschoolklas?',
			answerHtml:
				'De <strong>BOLT+</strong> als tijd krap is en u meteen wilt rijden. De <strong>mBot2</strong> bij een project over meerdere weken met montage en sensoren.',
		},
		{
			question: 'Werken beide op een tablet?',
			answerHtml:
				'Sphero Edu en mBlock hebben mobiele apps; voor mBot2-firmware is de <strong>desktop-app</strong> het betrouwbaarst — zie <a href="/nl/mblock-software-welke-kiezen/">onze softwaregids</a>.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Als u nog tussen de Makeblock-generaties twijfelt.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot voor 10-jarigen',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Meer ideeën rond de leeftijd van de mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Welke mBlock-software?',
			href: '/nl/mblock-software-welke-kiezen/',
			text: 'App, browser of Python om de mBot2 aan te sluiten.',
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