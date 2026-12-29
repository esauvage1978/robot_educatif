import type { GuideTemplate } from '../../types';

export const thymioVsMbotEn: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/en/' },
		{ label: 'Comparisons', href: '/en/comparisons/' },
		{ label: 'Thymio vs mBot' },
	],
	h1: 'Thymio II/III vs Makeblock mBot: which educational robot for school and home?',
	lede:
		'Thymio (official shop, 237 EUR) and the classic Makeblock mBot (~90 EUR on Amazon) reflect two cultures: a sensor-rich Swiss robot with VPL and MicroPython versus an aluminium kit with mBlock. This duel helps teachers and parents match age, software and budget.',
	authorRole: 'Writes about educational robots and children’s coding',
	illustration: {
		src: '/images/products/mbot.webp',
		srcSmall: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Classic Makeblock mBot educational robot.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"<strong>Choose Thymio</strong> (III or used II) for <strong>primary / lower secondary</strong>, <strong>dense onboard sensors</strong>, <strong>VPL</strong> and <strong>MicroPython</strong> without Amazon, at about <strong>237 EUR</strong> from Mobsya. <strong>Choose the classic mBot</strong> for a <strong>Makeblock build</strong>, <strong>mBlock</strong>, an entry price near <strong>90 EUR</strong> and a large tutorial ecosystem on this site.",
		ctaLabel: 'See both models',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before ordering from Mobsya or Amazon, check these four points.',
	points: [
		{ icon: 'learn', title: 'Age band', text: 'Thymio targets <strong>primary</strong> and early secondary; mBot fits from <strong>8–10</strong> with assembly and mBlock.' },
		{ icon: 'puzzle', title: 'Where to buy', text: 'Thymio: the official <strong>thymio.org shop</strong> (Mobsya). mBot: <strong>Amazon</strong>, through our affiliate link.' },
		{ icon: 'screen', title: 'Software', text: 'Thymio Suite (VPL, blocks, Aseba). mBot: <strong>mBlock 5</strong> — <a href="/en/mblock-software-which-to-choose/">which software to choose</a>.' },
		{ icon: 'family', title: 'Teaching style', text: 'Thymio shines on <strong>sensors and behaviours</strong>. mBot on <strong>modular mobile robots</strong> and a path toward mBot2/CyberPi.' },
	],
	productsTitle: 'Thymio and mBot side by side',
	productsIntro: 'mBot Amazon price checked 04 Nov 2026; Thymio 237 EUR (Thymio 3 article, Oct 2026).',
	products: [
		{
			id: 'thymio',
			name: 'Thymio III',
			kicker: 'Mobsya · sensors, VPL, MicroPython',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
			imageAlt: 'Thymio robot illustration',
			imageWidth: 600,
			imageHeight: 400,
			forWho: 'Primary classes and families who want rich sensors without buying on Amazon.',
			strengths: 'Proximity, ground, light, mic, tactile VPL, Thymio suites and MicroPython.',
			toKnow: 'Higher entry price than the mBot. Sold through the official shop, so check its delivery times.',
			shop: { label: 'thymio.org', url: 'https://www.thymio.org/', price: '237 EUR', date: '28/10/2026' },
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · first buildable robot',
			image: '/images/products/mbot.webp',
			imageAlt: 'Classic Makeblock mBot',
			imageWidth: 600,
			imageHeight: 600,
			forWho: 'Families and schools starting with assembly and mBlock on a tight budget.',
			strengths: 'Aluminium chassis, ultrasonic, line follower, many mBlock tutorials on robot-educatif.info.',
			toKnow: 'No onboard display — feedback on the PC; fewer native sensors than Thymio.',
		},
	],
	faqTitle: 'FAQ — Thymio or mBot?',
	faq: [
		{ question: 'Is Thymio on Amazon?', answerHtml: 'We don’t offer it through Amazon here. Instead, we link to the <strong>official shop</strong> at thymio.org, where it costs 237 EUR.' },
		{ question: 'Is mBot outdated vs mBot2?', answerHtml: 'Not for a <strong>first budget</strong>: see <a href="/en/mbot-vs-mbot2/">mBot vs mBot2</a> for Python and CyberPi.' },
		{ question: 'Which for a Year 5 class?', answerHtml: '<strong>Thymio</strong> if budget allows and staff know the suite. <strong>mBot</strong> for cheaper build + mBlock path.' },
		{ question: 'Can you code in Python?', answerHtml: 'Thymio: <strong>MicroPython</strong>. Classic mBot: mainly blocks; Python with <strong>mBot2</strong>.' },
	],
	readAlsoTitle: 'Read also',
	readAlso: [
		{ title: 'Thymio 3 vs mBot2', href: '/en/thymio-3-review-price-vs-mbot2/', text: 'If you are comparing newer Makeblock hardware.', image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp' },
		{ title: 'mBot vs mBot2', href: '/en/mbot-vs-mbot2/', text: 'Stepping up within Makeblock.', image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp' },
		{ title: 'Robot for an 8-year-old', href: '/en/best-robot-for-an-8-year-old/', text: 'Typical age for a first mBot.', image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp' },
		{ title: 'mBlock software', href: '/en/mblock-software-which-to-choose/', text: 'Connect mBot to the PC.', image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp' },
	],
};