export const QUIZ_SHELL_EN = {
	answerTitle: 'The answer in 30 seconds',
	answerHtml:
		'Answer three questions about <strong>age, screen preference and budget</strong>. You will get a robot to start with and links to our detailed buying guides.',
	answerCta: 'Start the quiz',
	guidesTitle: 'In-depth guides for each age group',
	readAlsoTitle: 'Further reading',
	readAlso: [
		{
			href: '/en/best-robot-for-a-5-year-old/',
			title: 'Which robot should you buy for a 5-year-old?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/en/educational-robot-finder/',
			title: 'The interactive robot finder',
			image: '/images/products/codey-rocky.webp',
		},
		{
			href: '/en/best-programmable-robot-for-kids/',
			title: 'The best programmable robots of 2026',
			image: '/images/products/mbot2.webp',
		},
	],
};

export const QUIZ_PAGE_EN = {
	title: 'Which educational robot fits this age?',
	description:
		'Answer three questions on age, screen use and budget to find a robot to start with, plus links to our buying guides and partner stores.',
	intro:
		'Pick an age, say whether you want coding **without a screen** (buttons and cards) or **with a tablet or computer** (Scratch, mBlock, Python), and set a rough budget. The quiz suggests one robot, a couple of alternatives, and links to our [2026 buying guides](/en/best-programmable-robot-for-kids/).',
};

export const QUIZ_QUESTIONS_EN = {
	age: {
		label: 'Child’s age',
		icon: '🎂',
		options: [
			{ id: '4-6', label: '4 to 6', icon: '🧒' },
			{ id: '7-9', label: '7 to 9', icon: '📘' },
			{ id: '10-13', label: '10 to 13', icon: '🎒' },
			{ id: '14+', label: '14 and up', icon: '🚀' },
		],
	},
	screen: {
		label: 'Screen or no screen?',
		icon: '📱',
		options: [
			{ id: 'no-screen', label: 'No screen (physical coding)', icon: '🎯' },
			{ id: 'tablet', label: 'Tablet or computer (Scratch, mBlock…)', icon: '💻' },
			{ id: 'either', label: 'Either is fine', icon: '✨' },
		],
	},
	budget: {
		label: 'Rough budget',
		icon: '💷',
		options: [
			{ id: 'lt100', label: 'Under about $110', icon: '🪙' },
			{ id: '100-200', label: 'About $110 to $220', icon: '💳' },
			{ id: '200-500', label: 'About $220 to $550', icon: '🎁' },
			{ id: '500+', label: 'Over about $550', icon: '🏆' },
		],
	},
};

/** Same ids as French quiz; hrefs point to English guides when available. */
export const QUIZ_RESULTS_EN = {
	'tale-bot': {
		productId: 'tale-bot-pro',
		name: 'Tale-Bot Pro (Matatalab)',
		ages: '4–8',
		langs: 'Buttons / story cards',
		href: '/en/matatalab-tale-bot-educational-robot/',
		summary: 'A strong fit for preschool and the first year of school: stories and cards, no screen required.',
	},
	'code-and-go': {
		productId: 'code-and-go-souris',
		name: 'Code & Go (robot mouse)',
		ages: 'From age 4',
		langs: 'Direction buttons',
		href: '/en/best-robot-for-a-4-year-old/',
		summary: 'A first step in logic and movement, with no software.',
	},
	botley: {
		productId: 'botley-2',
		name: 'Botley 2.0',
		ages: '5–9',
		langs: 'Remote / cards',
		href: '/robot-educatif-sans-ecran-guide/',
		summary: 'Screen-free coding robot, with obstacles and a line to follow.',
	},
	'codey-rocky': {
		productId: 'codey-rocky',
		name: 'Makeblock Codey Rocky',
		ages: '6–12',
		langs: 'Scratch / Python',
		href: '/en/codey-rocky-makeblock/',
		summary: 'Playful, with built-in sensors, and a gentle bridge into Scratch.',
	},
	'elegoo-penguin': {
		productId: 'elegoo-penguin',
		name: 'ELEGOO Penguin Bot',
		ages: '8–14',
		langs: 'Arduino C (step by step)',
		href: '/en/elegoo-brand/',
		summary: 'Lower price, fun build — a good step before a robot-car kit.',
	},
	mbot2: {
		productId: 'mbot2',
		name: 'Makeblock mBot2',
		ages: '10–14',
		langs: 'Scratch / Python',
		href: '/en/mbot2-makeblock-what-it-teaches/',
		summary: 'CyberPi, Wi-Fi and mBuild sensors: a solid step into middle school and Python.',
	},
	cyberpi: {
		productId: 'cyberpi',
		name: 'Makeblock CyberPi',
		ages: '10+',
		langs: 'Scratch / Python',
		href: '/en/makeblock-cyberpi-overview/',
		summary: 'A flexible board if the child already has a chassis or a fixed project.',
	},
	'elegoo-car': {
		productId: 'elegoo-robot-car',
		name: 'ELEGOO robot-car kit',
		ages: '13+',
		langs: 'Arduino C',
		href: '/en/arduino-robot-kit-for-kids/',
		summary: 'A longer build, C on Arduino, and a good fit for high school.',
	},
	rpi5: {
		productId: 'raspberry-pi-5-4gb',
		name: 'Raspberry Pi 5 (4 GB)',
		ages: '12+',
		langs: 'Python / Linux',
		href: '/en/raspberry-pi-or-robot-kit-for-teens/',
		summary: 'For a teen who can work alone: smart home, light AI, small server projects.',
	},
};