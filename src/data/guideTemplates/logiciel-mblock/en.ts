import type { GuideTemplate } from '../types';

/** English (US base; UK and CA built in index.ts). */
export const logicielMblockEn: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/en/' },
		{ label: 'Makeblock', href: '/en/makeblock-brand/' },
		{ label: 'Which mBlock software for mBot?' },
	],
	h1: 'mBlock 5, app or Python: which software for mBot?',
	lede:
		"Unsure whether to install the desktop app, use mBlock online in a browser or open the Python editor? This page compares all three according to your computer, admin rights and the Makeblock hardware you plug in (mBot, mBot2, CyberPi…).",
	authorRole: 'Writes about educational robotics and children’s digital skills',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Child and adult at a desk with mBlock 5 on screen and a Makeblock mBot robot nearby.',
	},
	answer: {
		title: 'The 30-second answer',
		html:
			"To <strong>connect a real robot</strong> (USB, firmware, reliable uploads), install the <strong>mBlock 5 desktop app</strong> on your main machine — see our <a href=\"/en/install-mblock-5-windows/\">Windows guide</a> and <a href=\"/en/download-mblock-5-free/\">download page</a>. On a <strong>locked PC or Chromebook</strong>, open <a href=\"https://ide.mblock.cc/\" rel=\"noopener noreferrer\" target=\"_blank\">ide.mblock.cc</a> (<a href=\"/en/mblock-online-no-install/\">mBlock online</a>). Save <strong>Python</strong> for learners who already understand blocks — often with an <strong>mBot2</strong> or <strong>CyberPi</strong>.",
		ctaLabel: 'See compatible robots',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 things to check',
	pointsIntro: 'Before you download a gigabyte or run a workshop, these four checks prevent most dead ends.',
	points: [
		{
			icon: 'screen',
			title: 'Screen practice or real robot?',
			text:
				"The desktop app and the browser share the same block logic, but they are not equivalent once a real mBot must move. With no hardware, the online IDE is enough; with a robot on the desk, plan on the installed app.",
		},
		{
			icon: 'puzzle',
			title: 'Administrator rights',
			text:
				"Windows installs often need permission (CH340 USB drivers, SmartScreen). If school IT locks the machine, keep the web IDE and let a teacher handle rare uploads over USB.",
		},
		{
			icon: 'battery',
			title: 'USB before Bluetooth',
			text:
				"Bluetooth in the browser is still hit-or-miss. For first sessions, USB avoids dropouts; try wireless only after scripts work — see <a href=\"/en/mblock-bluetooth-troubleshooting/\">Bluetooth troubleshooting</a>.",
		},
		{
			icon: 'learn',
			title: 'Python readiness',
			text:
				"Text mode is not a shortcut: it assumes loops, variables and sensors are already clear in blocks. With mBot2 or CyberPi, that step often comes around ages 10–12, not on day one.",
		},
	],
	productsTitle: 'Three Makeblock platforms for mBlock',
	productsIntro:
		"Cards below use ASINs already verified for each regional Amazon store on this site. Today's price shows with the date of the latest automatic fetch.",
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · blocks then Python, Wi-Fi',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Makeblock mBot2 educational robot with CyberPi board',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Kids from about 10 upwards who want block coding and first Python on the same rolling robot, at home or in secondary school.",
			strengths:
				"CyberPi board with screen, rich sensors, mBuild extensions, Scratch then Python in mBlock 5.",
			toKnow:
				"Higher budget than mBot v1; Python mode pays off only after blocks are understood, not at unboxing.",
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · reference for ages 8–12',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Makeblock mBot aluminium chassis kit',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"First robot to build and drive with blocks: families and upper primary classes starting mBlock without rushing into syntax.",
			strengths:
				"Short build, line follower and ultrasonic, huge set of mBlock tutorials on this site.",
			toKnow:
				"No onboard screen: feedback is mostly in the software. Check whether your kit is USB or Bluetooth.",
		},
		{
			id: 'cyberpi',
			name: 'Makeblock CyberPi',
			kicker: 'Makeblock · board-only IoT and Python',
			asin: 'B0BBZY9L59',
			image: '/images/products/cyberpi.webp',
			imageAlt: 'Makeblock CyberPi development board',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Sensor and IoT projects without an mBot chassis, or the same board family used inside mBot2.",
			strengths:
				"Built-in screen, Wi-Fi, buttons and sensors; same blocks and Python as mBot2.",
			toKnow:
				"Does not drive by itself: add a chassis or move to mBot2 if the goal is a roaming robot.",
		},
	],
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Do I have to pick only one mBlock version?',
			answerHtml:
				"No. Keep the <strong>desktop app</strong> on the robot PC, the <strong>web IDE</strong> on locked machines and <strong>Python</strong> for learners who can explain their blocks. See <a href=\"/en/mblock-vs-scratch/\">mBlock vs Scratch</a> when Scratch alone is enough.",
		},
		{
			question: 'Is mBlock online enough for a real mBot?',
			answerHtml:
				"For demos on screen, yes. For firmware, stable uploads and Bluetooth, the desktop app is safer — details in <a href=\"/en/mblock-online-no-install/\">mBlock online</a> and <a href=\"/en/mblock-bluetooth-troubleshooting/\">Bluetooth troubleshooting</a>.",
		},
		{
			question: 'What are “Live” and “upload”?',
			answerHtml:
				"In <strong>Live</strong> mode the robot often runs while still tethered. <strong>Upload</strong> stores the program on the board so it can run unplugged — handy once the script is validated.",
		},
		{
			question: 'Does mBlock 5 replace mBlock 3?',
			answerHtml:
				"Recent tutorials on this site use <strong>mBlock 5</strong> (Scratch 3-style UI). Old screenshots may differ; restart from <a href=\"/en/first-steps-mblock-5/\">first steps with mBlock 5</a> if needed.",
		},
		{
			question: 'Are Minecraft and mBlock the same?',
			answerHtml:
				"<strong>No.</strong> Minecraft is a 3D game. mBlock is Makeblock’s programming tool for robots and boards. Add <strong>Makeblock</strong> or <strong>mBot</strong> to your search if results mix them up.",
		},
		{
			question: 'mBot motor blocks missing — what now?',
			answerHtml:
				"Register the correct device in the Makeblock library. Follow <a href=\"/en/install-mbot-blocks/\">install mBot blocks</a> before blaming the software channel.",
		},
	],
	readAlsoTitle: 'Read next',
	readAlso: [
		{
			title: 'mBlock online without installing',
			href: '/en/mblock-online-no-install/',
			text: 'ide.mblock.cc on Chromebooks or locked PCs.',
			image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp',
		},
		{
			title: 'Install mBlock 5 on Windows',
			href: '/en/install-mblock-5-windows/',
			text: 'Download, CH340 driver and first USB link.',
			image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp',
		},
		{
			title: 'First steps in mBlock 5',
			href: '/en/first-steps-mblock-5/',
			text: 'Devices, connection and the green flag.',
			image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp',
		},
	],
};