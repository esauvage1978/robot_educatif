import type { GuideTemplate } from '../../types';

export const homeyProVsMiniDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/de/' },
		{ label: 'Smart home', href: '/de/smart-home/' },
		{ label: 'Homey Pro vs mini' },
	],
	h1: 'Homey Pro 2026 vs Homey Pro mini: which Athom hub fits your home?',
	lede:
		'Homey Pro 2026 (B0G1ZJHG9Y) is Athom’s full multi-protocol hub; Homey Pro mini (B0G1ZKHX1W) packs Zigbee, Thread and Wi-Fi into a living-room-friendly box. This duel compares radios, price and use cases so you neither overspend nor underbuy.',
	authorRole: 'Tests smart home gear at home with family',
	illustration: {
		src: '/images/models/homey-pro-2026.webp',
		srcSmall: '/images/models/homey-mini.webp',
		width: 1200,
		height: 800,
		alt: 'Homey Pro 2026 and Homey Pro mini side by side.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"<strong>Choose Homey Pro 2026</strong> if you need <strong>Z-Wave</strong>, <strong>433 MHz / infrared</strong>, a <strong>large device count</strong> and <strong>heavy Flows</strong> in a big home. <strong>Choose Homey Pro mini</strong> if you mainly run <strong>Zigbee / Matter / Wi-Fi</strong>, want a <strong>compact box</strong> and a <strong>lower budget</strong> without rare radios.",
		ctaLabel: 'Compare models',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before picking big or small, validate these four criteria.',
	points: [
		{ icon: 'puzzle', title: 'Protocols at home', text: '<strong>Z-Wave</strong> sensors or <strong>433 MHz</strong> shutters? Only the <strong>full Pro</strong> covers Athom’s wide radio set.' },
		{ icon: 'clock', title: 'Estate size', text: 'Beyond a few dozen devices and complex scenes, Pro 2026 leaves more headroom.' },
		{ icon: 'shield', title: 'Ethernet', text: 'Big Pro often needs a separate <strong>Ethernet adapter</strong>; mini relies on <strong>Wi-Fi</strong> for flexible placement.' },
		{ icon: 'family', title: 'Ecosystem choice', text: 'Unsure between HA and Homey? Read <a href="/de/smart-home/home-assistant-vs-homey-pro/">Home Assistant vs Homey Pro</a> first.' },
	],
	productsTitle: 'Pro and mini product cards',
	productsIntro: 'Amazon France ASINs used on this site for both models.',
	products: [
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · full hub',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Mixed Z-Wave, Zigbee, IR and Matter homes that want one Athom app.',
			strengths: 'Flows, Advanced Flows, broad radios, local and cloud integrations.',
			toKnow: 'Higher price and size than mini; Ethernet adapter often extra.',
		},
		{
			id: 'homey-pro-mini',
			name: 'Homey Pro mini',
			kicker: 'Athom · compact',
			image: '/images/models/homey-mini.webp',
			imageAlt: 'Homey Pro mini',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Flats and smaller homes on Zigbee/Matter without legacy Z-Wave.',
			strengths: 'Discreet, cheaper entry, same basic Flows for lights and sensors.',
			toKnow: 'No built-in Z-Wave or 433 MHz — wrong pick if you already own those devices.',
		},
	],
	faqTitle: 'FAQ — Pro or mini?',
	faq: [
		{ question: 'Does mini replace Pro 2026?', answerHtml: 'Not if you use <strong>Z-Wave or 433 MHz IR</strong>; yes for a <strong>compact Zigbee/Matter</strong> setup.' },
		{ question: 'Same mobile app?', answerHtml: 'Yes — both use the <strong>Homey app</strong> and Flows.' },
		{ question: 'Upgrade from mini to Pro?', answerHtml: 'Possible, but expect <strong>re-pairing</strong> for some devices.' },
		{ question: 'Compare with Home Assistant?', answerHtml: 'See <a href="/de/smart-home/home-assistant-vs-homey-pro/">HA Green vs Homey Pro</a>.' },
	],
	readAlsoTitle: 'Read also',
	readAlso: [
		{ title: 'Homey Pro mini test', href: '/de/smart-home/homey-pro-mini-auspacken-einrichtung/', text: 'Our mini setup notes.', image: '/images/models/homey-mini.webp' },
		{ title: 'Homey Pro unboxing', href: '/de/smart-home/test-homey-pro-auspacken-einrichtung/', text: 'Big Pro setup diary.', image: '/images/models/homey-pro-2026.webp' },
		{ title: 'Home Assistant vs Homey', href: '/de/smart-home/home-assistant-vs-homey-pro/', text: 'Cross-ecosystem choice.', image: '/images/products/home-assistant-green.webp' },
		{ title: 'Getting started', href: '/de/smart-home/einstieg/', text: 'First sensors.', image: '/images/domotique/homey/homey-pro-boite.webp' },
	],
};