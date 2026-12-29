import type { GuideTemplate } from '../../types';

export const homeyProVsMiniNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Smart home', href: '/nl/smart-home/' },
		{ label: 'Homey Pro vs mini' },
	],
	h1: 'Homey Pro 2026 en Homey Pro mini: welke Athom-hub past bij uw woning?',
	lede:
		'De Homey Pro 2026 blijft Athoms referentie voor meerdere protocollen; de Homey Pro mini bundelt Zigbee, Thread en wifi in een discrete box voor de woonkamer. Deze vergelijking zet radio’s, prijs en gebruikssituaties naast elkaar, zodat u niet te veel — of te weinig — hub koopt.',
	authorRole: 'Test smart-home-apparatuur thuis, met het gezin',
	illustration: {
		src: '/images/models/homey-pro-2026.webp',
		srcSmall: '/images/models/homey-mini.webp',
		width: 1200,
		height: 800,
		alt: 'Homey Pro 2026 en Homey Pro mini naast elkaar.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'<strong>Kies de Homey Pro 2026</strong> als u <strong>Z-Wave</strong>, <strong>433 MHz en infrarood</strong>, <strong>meer apparaten</strong> en <strong>zware Flows</strong> in een groot huis nodig hebt. <strong>Kies de Homey Pro mini</strong> als uw installatie vooral <strong>Zigbee, Matter en wifi</strong> is, u een <strong>discrete box</strong> wilt en een <strong>lager budget</strong> zonder zeldzame radio’s.',
		ctaLabel: 'Modellen vergelijken',
		ctaHref: '#modeles',
		ctaProductLabel: 'Homey Pro mini bekijken',
		ctaProductHref: '/go/az-nl-dac533d058/',
	},
	pointsTitle: 'De 4 punten om te controleren',
	pointsIntro: 'Voordat u de grote of kleine box kiest, controleer deze vier criteria.',
	points: [
		{
			icon: 'puzzle',
			title: 'Protocollen in huis',
			text: '<strong>Z-Wave</strong>-sensoren of <strong>RTS 433 MHz</strong>-zonwering? Alleen de <strong>grote Pro</strong> dekt het volledige Athom-radioaanbod.',
		},
		{
			icon: 'clock',
			title: 'Omvang van het park',
			text: 'Voorbij enkele tientallen apparaten en zware scènes houdt de Pro 2026 meer marge over.',
		},
		{
			icon: 'shield',
			title: 'Ethernet',
			text: 'De grote Pro vereist vaak een <strong>optionele Ethernet-adapter</strong>; de mini heeft ingebouwde <strong>wifi</strong> voor een flexibele plek.',
		},
		{
			icon: 'family',
			title: 'Uitbreidbaarheid',
			text: 'Twijfelt u tussen Home Assistant en Homey? Lees eerst <a href="/nl/home-assistant-vs-homey-pro/">Home Assistant vs Homey Pro</a>.',
		},
	],
	productsTitle: 'Homey Pro en mini in het kort',
	productsIntro:
		'Prijzen op Amazon.nl volgens onze productkaarten (Homey Pro 2026 en mini).',
	products: [
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · volledige hub',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Woningen met Z-Wave, Zigbee, infrarood en Matter die één Athom-app willen.',
			strengths:
				'Flows, Advanced Flows, brede radiodekking, lokale en cloudintegraties.',
			toKnow:
				'Hogere prijs en groter formaat dan de mini; Ethernet-adapter vaak apart nodig.',
		},
		{
			id: 'homey-pro-mini',
			name: 'Homey Pro mini',
			kicker: 'Athom · compact formaat',
			asin: 'B0G1ZKHX1W',
			image: '/images/models/homey-mini.webp',
			imageAlt: 'Homey Pro mini',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Appartementen en kleinere woningen vooral Zigbee en Matter, zonder historisch Z-Wave-park.',
			strengths:
				'Discreet, goedkoper instap, dezelfde basis-Flows voor lampen en sensoren.',
			toKnow:
				'Geen ingebouwde Z-Wave of 433 MHz — verkeerde keuze als u die modules al hebt.',
		},
	],
	faqTitle: 'Veelgestelde vragen — Pro of mini?',
	faq: [
		{
			question: 'Vervangt de mini de Pro 2026?',
			answerHtml:
				'Nee bij <strong>Z-Wave of infrarood op 433 MHz</strong>; ja voor een <strong>compact Zigbee- en Matter-park</strong>.',
		},
		{
			question: 'Dezelfde mobiele app?',
			answerHtml:
				'Ja — beide werken met de <strong>Homey-app</strong> en Flows.',
		},
		{
			question: 'Van mini naar Pro overstappen?',
			answerHtml:
				'Mogelijk, maar reken op <strong>opnieuw koppelen</strong> van een deel van de apparaten per protocol.',
		},
		{
			question: 'Vergelijking met Home Assistant?',
			answerHtml:
				'Zie <a href="/nl/home-assistant-vs-homey-pro/">Home Assistant Green vs Homey Pro</a> voor de keuze tussen ecosystemen.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'Homey Pro mini uitpakken',
			href: '/en/smart-home/homey-pro-mini-unboxing-setup/',
			text: 'Onze notities bij het compacte model.',
			image: '/images/models/homey-mini.webp',
		},
		{
			title: 'Homey Pro uitpakken',
			href: '/en/smart-home/homey-pro-unboxing-setup/',
			text: 'Installatie van de grote Pro.',
			image: '/images/models/homey-pro-2026.webp',
		},
		{
			title: 'Home Assistant vs Homey',
			href: '/nl/home-assistant-vs-homey-pro/',
			text: 'Keuze tussen de twee ecosystemen.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Smart home starten',
			href: '/nl/smart-home/',
			text: 'Eerste sensoren en protocollen.',
			image: '/images/domotique/homey/homey-pro-boite.webp',
		},
	],
};