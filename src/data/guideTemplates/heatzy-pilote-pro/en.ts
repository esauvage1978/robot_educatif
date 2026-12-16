import type { GuideTemplate } from '../types';

/** Heatzy Pilote Pro field test, English (US base; UK and CA variants built in index.ts). */
export const heatzyPiloteProEn: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/en/' },
		{ label: 'Smart home', href: '/en/smart-home/' },
		{ label: 'Heatzy Pilote Pro review' },
	],
	h1: 'Heatzy Pilote Pro review: 3 pilot-wire radiators connected and run by Homey Pro',
	lede:
		"I fitted three Heatzy Pilote Pro thermostats to my Blyss electric radiators, then added them to my Homey Pro. Installation, pairing, the app and an Advanced Flow built by Homey's AI: here is what really happened at home, including a pilot wire that had never been connected.",
	authorRole: 'Tests smart-home gear at home, with the family',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'White Heatzy Pilote Pro thermostat mounted on the wall above a Blyss electric radiator, screen on.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"The <strong>Heatzy Pilote Pro</strong> went onto my three pilot-wire radiators <strong>quickly and easily</strong>, with no special skills: power off, connect three wires, pair over Wi-Fi. It adds a temperature sensor, a screen and presence detection, and it shows up in <strong>Homey Pro</strong> with its setpoint and measured temperature. The one real requirement: a radiator with a pilot wire that is <strong>actually connected</strong>. Pilot wire (<em>fil pilote</em>) is a French standard, so check your radiator first.",
		ctaLabel: 'See the gear tested',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before you order, these four checks avoid the surprises I ran into or sidestepped.',
	points: [
		{
			icon: 'puzzle',
			title: 'A pilot wire… that is really connected',
			text:
				"The module controls the radiator through its pilot wire (the black wire). On one of my radiators, that wire ended in a small terminal block and never reached the power supply: it did nothing. Take the radiator off the wall and look before you buy.",
		},
		{
			icon: 'clock',
			title: 'Wi-Fi ready before pairing',
			text:
				"Pairing starts with a 5-second press on the left-most button, and the window lasts 60 seconds. Have your Wi-Fi password at hand. Heatzy requires a 2.4 GHz Wi-Fi network.",
		},
		{
			icon: 'shield',
			title: 'Power off and tight connections',
			text:
				"This is mains wiring: switch off the breaker, then connect live, neutral and pilot wire. I replaced the black screw terminal block with three Wago connectors. If in doubt, call an electrician.",
		},
		{
			icon: 'learn',
			title: 'Your smart-home hub',
			text:
				"In Homey Pro, the modules go through the community Heatzy app, which uses Heatzy's cloud API: it needs Internet, and according to its developer it does not work with Homey Bridge.",
		},
	],
	productsTitle: 'The gear in this test',
	productsIntro:
		"The thermostat I tested and the hub that runs it at home. The Heatzy Pilote Pro is not sold on Amazon at the time of testing: the link goes to Heatzy's official shop (France), with no affiliation.",
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · Wi-Fi thermostat for pilot-wire radiators',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro plugged in next to a Blyss radiator, screen on, with two screwdrivers on the floor',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Homes with pilot-wire electric radiators (common in France), to set the temperature room by room from the Heatzy app or a smart-home hub.",
			strengths:
				"Temperature sensor, touch screen, presence detection, scheduling, Boost and holiday modes (Heatzy product page). Simple install, free app with no subscription, mini guide printed on the back of the module.",
			toKnow:
				"Only works with a pilot wire (otherwise Heatzy offers the Pilote Relais). 2.4 GHz Wi-Fi only. Three modules were given by Heatzy for this test.",
			shop: {
				label: 'heatzy.com',
				url: 'https://heatzy.com/products/heatzy-pilote-pro',
				price: 'EUR 79.00',
				date: '30 November 2026',
			},
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · multi-protocol smart-home hub',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Athom Homey Pro (2026) smart-home hub',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				"People who want heating, lights, plugs and sensors in one app, with Flows and Advanced Flows.",
			strengths:
				"Z-Wave Plus, Zigbee, Matter, Thread, Wi-Fi, BLE, 433 MHz and infrared. It runs my three Heatzy modules and the day/night Advanced Flow.",
			toKnow:
				"A bigger investment than a thermostat. For Heatzy, the integration relies on a community app and Heatzy's cloud.",
			shop: {
				label: 'homey.app',
				url: 'https://homey.app/en-us/homey-pro/',
			},
		},
	],
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Does the Heatzy Pilote Pro work without a pilot wire?',
			answerHtml:
				"No. It sends its orders through the radiator's pilot wire. If your radiator has none, Heatzy points to its Heatzy Pilote Relais converter. And if the wire exists, check that it is really connected: on one of my radiators, it was not.",
		},
		{
			question: 'Do you need an electrician to fit it?',
			answerHtml:
				"For me, the install was quick and easy, with no special skills: breaker off, radiator unhooked, terminal block replaced with three Wago connectors, then live, neutral and pilot wire connected. If you are not comfortable with mains wiring, hire an electrician.",
		},
		{
			question: 'Is there a subscription?',
			answerHtml:
				"No. According to Heatzy, the app is free and needs no subscription. I paid nothing extra to run the three modules.",
		},
		{
			question: 'Can Homey control the Heatzy Pilote Pro?',
			answerHtml:
				"Yes, with a Homey Pro and the community Heatzy app from the Homey App Store. My three modules were detected and added, with setpoint and temperature. I also had Homey's AI build an Advanced Flow, as in my article on an <a href=\"/en/smart-home/ai-agent-homey-api-key-advanced-flow/\">AI agent and a Homey API key</a>.",
		},
		{
			question: 'How much energy does it use?',
			answerHtml:
				"I do not have enough hindsight yet: during the test, Homey showed 0 W because the radiator was not heating (the room was already warmer than the setpoint). I will update this article with measurements after a few weeks of heating.",
		},
	],
	readAlsoTitle: 'Read also',
	readAlso: [
		{
			title: 'An AI agent builds my Homey Advanced Flows',
			href: '/en/smart-home/ai-agent-homey-api-key-advanced-flow/',
			text: 'A Homey API key handed to an AI agent, and what I check after each flow.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Homey Pro review: unboxing and setup',
			href: '/en/smart-home/homey-pro-unboxing-setup/',
			text: 'The hub that runs my radiators, from the box to the first devices.',
			image: '/images/blog-thumbnails/test-homey-pro-deballage-installation.webp',
		},
		{
			title: 'Smart home section',
			href: '/en/smart-home/',
			text: 'All our smart-home tests and guides: hubs, sensors, automations.',
			image: '/images/blog-thumbnails/premieres-automatisations-domotique.webp',
		},
	],
};
