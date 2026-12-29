import type { GuideTemplate } from '../../types';

export const haVsHomeyProNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Smart home', href: '/nl/smart-home/' },
		{ label: 'Home Assistant vs Homey Pro' },
	],
	h1: 'Home Assistant Green en Homey Pro (2026): welke slimme woning-hub kiest u?',
	lede:
		'Home Assistant op de Green-box draait op lokale controle en open broncode; de Homey Pro 2026 van Athom vereenvoudigt Zigbee, Matter en Flows in één app. Deze vergelijking zet budget, leercurve en integraties naast elkaar voor uw hubkeuze in 2026.',
	authorRole: 'Test smart-home-apparatuur thuis, met het gezin',
	illustration: {
		src: '/images/products/home-assistant-green.webp',
		srcSmall: '/images/models/homey-pro-2026.webp',
		width: 1200,
		height: 800,
		alt: 'Home Assistant Green en Homey Pro 2026, twee smart-home-boxen.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'<strong>Kies Home Assistant Green</strong> als u bereid bent <strong>zelf te configureren</strong> (integraties, UI of YAML, Zigbee via USB) voor een <strong>lokaal huis</strong> zonder abonnement en een <strong>grote community</strong>. <strong>Kies de Homey Pro 2026</strong> als u <strong>apparaten in enkele tikken</strong> wilt toevoegen, <strong>Flows en Advanced Flows</strong> visueel gebruikt en <strong>ingebedde multiprotocol-radio</strong> (Z-Wave, Zigbee, Matter, infrarood …) wilt zonder Linux te beheren.',
		ctaLabel: 'Beide hubs bekijken',
		ctaHref: '#modeles',
		ctaProductLabel: 'Home Assistant Green bekijken',
		ctaProductHref: '/go/az-nl-d651e3b404/',
	},
	pointsTitle: 'De 4 punten om te controleren',
	pointsIntro: 'Voordat u in een van beide hubs investeert, kaderen deze vier vragen het project.',
	points: [
		{
			icon: 'learn',
			title: 'Beschikbare tijd',
			text: 'Home Assistant beloont <strong>uren finetunen</strong>; Homey mikt op een <strong>start in het weekend</strong>.',
		},
		{
			icon: 'shield',
			title: 'Gegevens en cloud',
			text: 'Home Assistant kan <strong>volledig lokaal</strong> blijven; Homey gebruikt de <strong>Athom-cloud</strong> voor de app op afstand (zie Homey-beleid).',
		},
		{
			icon: 'puzzle',
			title: 'Protocollen',
			text: 'Green = softwarehub, vaak met USB-Zigbee-stick; Homey Pro integreert <strong>radio</strong> en ondersteunt Z-Wave, Thread en Matter volgens Athom-specificaties.',
		},
		{
			icon: 'family',
			title: 'Wie de app gebruikt',
			text: 'Homey is <strong>toegankelijker voor het hele gezin</strong>; Home Assistant vraagt vaak een <strong>technisch aanspreekpunt thuis</strong> voor integraties.',
		},
	],
	productsTitle: 'De twee centrales vergeleken',
	productsIntro:
		'Richtprijzen op Amazon.nl: Home Assistant Green en Homey Pro 2026 (productkaarten op deze site).',
	products: [
		{
			id: 'home-assistant-green',
			name: 'Home Assistant Green',
			kicker: 'Nabu Casa · HA OS-appliance',
			asin: 'B0CXVKSG19',
			image: '/images/products/home-assistant-green.webp',
			imageAlt: 'Home Assistant Green-box',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Doe-het-zelvers en technisch ingestelde gezinnen die HA OS kant-en-klaar willen zonder een Pi te bouwen.',
			strengths:
				'Home Assistant-ecosysteem, lokale automatiseringen, geen licentie voor de kernsoftware.',
			toKnow:
				'Zigbee en Z-Wave vaak via extra USB-stick; steilere leercurve dan één alles-in-één-app.',
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · Flows, multiprotocol',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026-hub',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Wie sensoren, zonwering en verwarming wil bundelen zonder YAML-editor.',
			strengths:
				'Zigbee, Z-Wave, Matter, Thread, wifi, infrarood — Flows en Advanced Flows, verzorgde mobiele apps.',
			toKnow:
				'Hoger hubbudget dan alleen Green; sommige cloudintegraties hangen af van Athom.',
		},
	],
	faqTitle: 'Veelgestelde vragen — Home Assistant of Homey Pro?',
	faq: [
		{
			question: 'Kun je later van Homey naar Home Assistant overstappen?',
			answerHtml:
				'Ja, vaak apparaat voor apparaat; reken op <strong>tijd voor opnieuw koppelen</strong> bij Zigbee en Z-Wave.',
		},
		{
			question: 'Volstaat Green zonder Raspberry Pi?',
			answerHtml:
				'Ja: het is een <strong>kant-en-klare HA OS-appliance</strong>. Zie ook <a href="/nl/gmktec-m6-ultra-home-assistant-server/">Green vs alternatieve hardware</a>.',
		},
		{
			question: 'Heeft Homey Pro een abonnement nodig?',
			answerHtml:
				'<strong>Basis-Flows</strong> werken zonder abonnement; geavanceerde cloudfuncties kunnen bij Athom evolueren.',
		},
		{
			question: 'En de Homey Pro mini?',
			answerHtml:
				'Compacter en minder radio’s; zie onze vergelijking <a href="/nl/homey-pro-vs-homey-pro-mini/">Homey Pro vs mini</a> als het budget krap is.',
		},
	],
	readAlsoTitle: 'Lees ook',
	readAlso: [
		{
			title: 'Protocollen en hubs',
			href: '/nl/smart-home/protocollen-hubs-matrix-installatiekosten/',
			text: 'Matrix en installatiekosten.',
			image: '/images/domotique/homey/homey-pro-boite.webp',
		},
		{
			title: 'Smart home starten',
			href: '/nl/smart-home/',
			text: 'Eerste sensoren en protocollen.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Homey Pro vs mini',
			href: '/nl/homey-pro-vs-homey-pro-mini/',
			text: 'Athoms grote en kleine hub.',
			image: '/images/models/homey-pro-2026.webp',
		},
		{
			title: 'GMKtec als HA-server',
			href: '/nl/gmktec-m6-ultra-home-assistant-server/',
			text: 'Alternatieve hardware voor Home Assistant.',
			image: '/images/products/home-assistant-green.webp',
		},
	],
};