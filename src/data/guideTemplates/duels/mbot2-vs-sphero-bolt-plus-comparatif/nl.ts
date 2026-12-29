import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Comparisons', href: '/nl/beste-programmeerbare-robot-voor-kinderen/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: which programmable robot should you buy in 2026?',
	lede:
		"Makeblock’s mBot2 is a buildable robot with CyberPi and a path to Python; Sphero’s BOLT+ is a tough rolling sphere with block coding out of the box. Age, budget and teaching goals differ — this duel guide helps you choose before the holidays or a new term.",
	authorRole: 'Writes about educational robots and children’s coding',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Makeblock mBot2 robot and Sphero BOLT+ sphere on a coding mat.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"<strong>Pick the mBot2</strong> if you want a <strong>kit to build</strong>, <strong>sensors on the chassis</strong>, a clear <strong>Scratch → Python</strong> path with <strong>CyberPi</strong> and a price around <strong>168 EUR</strong> on Amazon. <strong>Pick the Sphero BOLT+</strong> if you prefer a <strong>ready-to-roll sphere</strong>, <strong>short workshops without screws</strong>, <strong>water resistance</strong> and <strong>race-and-maze</strong> fun straight from the box — accepting a higher entry price and fewer mechanical add-ons.",
		ctaLabel: 'See both models',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before you buy either robot, these four checks prevent the wrong gift on the shelf.',
	points: [
		{
			icon: 'learn',
			title: 'Age and independence',
			text:
				'mBot2 fits best from about <strong>9–10</strong> (assembly, cables, longer projects). BOLT+ works from <strong>8</strong> with visual blocks and instant driving.',
		},
		{
			icon: 'puzzle',
			title: 'Build or zero tools',
			text:
				'mBot2 needs <strong>~20 minutes of assembly</strong> — good for understanding motors and sensors. Sphero is <strong>ready to pair</strong> for a one-day workshop or surprise gift.',
		},
		{
			icon: 'screen',
			title: 'Software ecosystem',
			text:
				'Both use <strong>blocks</strong>, but mBot2 lives in <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero uses <strong>Sphero Edu</strong> around the sphere — see <a href="/nl/mblock-software-welke-kiezen/">which mBlock software to choose</a> for Makeblock.',
		},
		{
			icon: 'battery',
			title: 'Budget and longevity',
			text:
				'mBot2 offers the <strong>best extension/value ratio</strong> for secondary school (mBuild, Python). BOLT+ buys <strong>instant fun</strong> with fewer mechanical upgrades.',
		},
	],
	productsTitle: 'The two robots side by side',
	productsIntro: 'Amazon list prices checked for France in November 2026 for mBot2; Sphero BOLT family on site ASIN.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, Wi-Fi, Python',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Makeblock mBot2 educational robot',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Kids and teens who want to build a robot, wire sensors and grow into Python and IoT projects.',
			strengths:
				'CyberPi board with display, ultrasonic and line follower, mBuild ecosystem, Scratch then Python in mBlock 5.',
			toKnow:
				'First assembly and USB/Bluetooth need an adult; less “instant toy” than a rolling sphere.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · programmable waterproof sphere',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero BOLT+ on a colour coding mat',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Families and classes who want to code motion in a rugged sphere without a chassis build.',
			strengths:
				'LED matrix, motion sensors, Sphero Edu activities, motivating rolling form for younger kids.',
			toKnow:
				'Few mechanical add-ons; high entry price for a single rolling body and mostly digital follow-on activities.',
		},
	],
	faqTitle: 'FAQ — mBot2 or Sphero BOLT+?',
	faq: [
		{
			question: 'Which is better for learning Python?',
			answerHtml:
				'<strong>mBot2</strong> with mBlock 5: Python on CyberPi with real sensors. BOLT+ stays mainly on blocks and Sphero Edu lessons.',
		},
		{
			question: 'Do I have to build the robot?',
			answerHtml:
				'Yes for <strong>mBot2</strong> (aluminium chassis). No for <strong>Sphero BOLT+</strong> — charge and pair.',
		},
		{
			question: 'Which for a primary classroom?',
			answerHtml:
				'<strong>BOLT+</strong> when time is short. <strong>mBot2</strong> for a multi-week project with assembly and sensors.',
		},
		{
			question: 'Do both work on tablets?',
			answerHtml:
				'Mobile apps exist for both; for mBot2 firmware, the <strong>desktop app</strong> is most reliable — see <a href="/nl/mblock-software-welke-kiezen/">our software guide</a>.',
		},
	],
	readAlsoTitle: 'Read also',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/en/mbot-vs-mbot2/',
			text: 'If you are still choosing between Makeblock generations.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Best robot for a 10-year-old',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'More age-matched ideas around mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Which mBlock software?',
			href: '/nl/mblock-software-welke-kiezen/',
			text: 'App, browser or Python to connect mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Programmable robot guide 2026',
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			text: 'Overview by age band.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};