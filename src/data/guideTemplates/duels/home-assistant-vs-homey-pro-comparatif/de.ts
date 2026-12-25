import type { GuideTemplate } from '../../types';

export const haVsHomeyProDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/de/' },
		{ label: 'Smart home', href: '/de/smart-home/' },
		{ label: 'Home Assistant vs Homey Pro' },
	],
	h1: 'Home Assistant Green vs Homey Pro (2026): which smart home hub should you pick?',
	lede:
		'Home Assistant on the Green appliance (ASIN B0CXVKSG19) focuses on local control and open source; Athom’s Homey Pro 2026 streamlines Zigbee, Matter and visual Flows in one app. This duel compares budget, learning curve and integrations for 2026.',
	authorRole: 'Tests smart home gear at home with family',
	illustration: {
		src: '/images/products/home-assistant-green.webp',
		srcSmall: '/images/models/homey-pro-2026.webp',
		width: 1200,
		height: 800,
		alt: 'Home Assistant Green and Homey Pro 2026 hubs.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"<strong>Choose Home Assistant Green</strong> if you will <strong>tune things yourself</strong> (integrations, UI or YAML, USB Zigbee) for a <strong>local-first home</strong> and a <strong>huge community</strong>. <strong>Choose Homey Pro 2026</strong> if you want <strong>fast device pairing</strong>, <strong>Flows and Advanced Flows</strong> and <strong>built-in radios</strong> (Z-Wave, Zigbee, Matter, IR…) without learning Linux admin.",
		ctaLabel: 'See both hubs',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before buying either hub, these four questions frame the project.',
	points: [
		{ icon: 'learn', title: 'Time budget', text: 'Home Assistant rewards <strong>hours of tuning</strong>; Homey targets a <strong>weekend setup</strong>.' },
		{ icon: 'shield', title: 'Data and cloud', text: 'HA can stay <strong>fully local</strong>; Homey uses <strong>Athom cloud</strong> for remote app access.' },
		{ icon: 'puzzle', title: 'Protocols', text: 'Green runs software + often a USB Zigbee stick; Homey Pro embeds <strong>radios</strong> including Z-Wave and Matter per Athom specs.' },
		{ icon: 'family', title: 'Who uses the app', text: 'Homey is more <strong>family-friendly</strong>; HA often needs a <strong>house admin</strong> to maintain integrations.' },
	],
	productsTitle: 'Both hubs compared',
	productsIntro: 'Amazon France ASINs used on this site for Green and Homey Pro 2026.',
	products: [
		{
			id: 'home-assistant-green',
			name: 'Home Assistant Green',
			kicker: 'Nabu Casa · HA OS appliance',
			image: '/images/products/home-assistant-green.webp',
			imageAlt: 'Home Assistant Green box',
			imageWidth: 600,
			imageHeight: 400,
			forWho: 'Technical households who want HA OS hardware without building a Pi.',
			strengths: 'Home Assistant ecosystem, local automations, no licence fee for core software.',
			toKnow: 'USB dongles for Zigbee/Z-Wave on top; steeper learning curve than an all-in-one app.',
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · Flows, multi-protocol',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026 hub',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Anyone who wants sensors, shutters and heating in one visual app.',
			strengths: 'Zigbee, Z-Wave, Matter, Thread, Wi-Fi, IR — Flows and Advanced Flows, polished mobile apps.',
			toKnow: 'Higher hub budget than Green alone; some cloud integrations depend on Athom.',
		},
	],
	faqTitle: 'FAQ — Home Assistant or Homey Pro?',
	faq: [
		{ question: 'Can you move from Homey to HA later?', answerHtml: 'Yes, often device by device; expect <strong>re-pairing time</strong> for Zigbee/Z-Wave.' },
		{ question: 'Is Green enough without a Raspberry Pi?', answerHtml: 'Yes: it is an <strong>HA OS appliance</strong>. See <a href="/de/smart-home/home-assistant-green-vs-raspberry-pi-5/">Green vs Pi 5</a>.' },
		{ question: 'Does Homey Pro need a subscription?', answerHtml: '<strong>Core Flows</strong> work without a subscription; cloud extras may evolve per Athom.' },
		{ question: 'What about Homey Pro mini?', answerHtml: 'Smaller and fewer radios — see <a href="/de/smart-home/homey-pro-vs-homey-pro-mini/">Homey Pro vs mini</a> if budget is tight.' },
	],
	readAlsoTitle: 'Read also',
	readAlso: [
		{ title: 'HA, Jeedom or Homey', href: '/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/', text: 'Hub landscape.', image: '/images/domotique/homey/homey-pro-boite.webp' },
		{ title: 'Getting started', href: '/de/smart-home/einstieg/', text: 'First sensors and protocols.', image: '/images/products/home-assistant-green.webp' },
		{ title: 'Homey Pro unboxing', href: '/de/smart-home/test-homey-pro-auspacken-einrichtung/', text: 'Our setup diary.', image: '/images/models/homey-pro-2026.webp' },
		{ title: 'Green vs Pi 5', href: '/de/smart-home/home-assistant-green-vs-raspberry-pi-5/', text: 'Hardware to run HA.', image: '/images/products/home-assistant-green.webp' },
	],
};