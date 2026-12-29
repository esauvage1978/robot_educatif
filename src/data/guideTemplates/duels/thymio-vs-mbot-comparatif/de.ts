import type { GuideTemplate } from '../../types';

export const thymioVsMbotDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Start', href: '/de/' },
		{ label: 'Vergleiche', href: '/de/vergleiche/' },
		{ label: 'Thymio vs mBot' },
	],
	h1: 'Thymio II/III vs Makeblock mBot: welcher Roboter für Schule und Zuhause?',
	lede:
		'Thymio (offizieller Shop, 237 € inkl. MwSt.) und der klassische Makeblock mBot (~90 € bei Amazon) stehen für zwei Kulturen: ein sensorreicher Schweizer Roboter mit VPL und MicroPython gegen ein modulares Aluminium-Kit mit mBlock. Dieser Vergleich hilft Lehrkräften und Eltern, Alter und Software nicht zu verwechseln.',
	authorRole: 'Schreibt über Lernroboter und Programmieren für Kinder',
	illustration: {
		src: '/images/products/mbot.webp',
		srcSmall: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Klassischer Makeblock-mBot-Lernroboter mit Aluminium-Chassis.',
	},
	answer: {
		title: 'Die Antwort in 30 Sekunden',
		html:
			'<strong>Wählen Sie Thymio</strong> (III oder gebrauchter II), wenn Sie <strong>Grundschule / Unterstufe</strong>, <strong>viele fertige Sensoren</strong>, <strong>VPL</strong> und <strong>MicroPython</strong> ohne Amazon anstreben, mit Budget um <strong>237&nbsp;€</strong> bei Mobsya. <strong>Wählen Sie den klassischen mBot</strong> für einen <strong>Makeblock-Aufbau</strong>, <strong>mBlock</strong>, einen Einstiegspreis nahe <strong>90&nbsp;€</strong> und viele Tutorials auf unserer Website.',
		ctaLabel: 'Modelle ansehen',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot bei Amazon ansehen',
		ctaProductHref: '/go/az-de-022942ee9b/',
	},
	pointsTitle: 'Die 4 Punkte zum Prüfen',
	pointsIntro: 'Bevor Sie bei Mobsya oder Amazon bestellen, prüfen Sie diese vier Punkte.',
	points: [
		{
			icon: 'learn',
			title: 'Altersstufe',
			text: 'Thymio richtet sich an die <strong>Grundschule</strong> und den Beginn der Sekundarstufe; der mBot passt ab <strong>8–10 Jahren</strong> mit Montage und mBlock-Blöcken.',
		},
		{
			icon: 'puzzle',
			title: 'Wo kaufen',
			text: 'Thymio: <strong>Shop thymio.org</strong> (keine Amazon-Produktfiche auf dieser Website). mBot: <strong>Amazon</strong> und Makeblock-Händler — /go/-Link auf der Produktfiche.',
		},
		{
			icon: 'screen',
			title: 'Software',
			text: 'Thymio Suite (VPL, Blöcke, Aseba). mBot: <strong>mBlock 5</strong> — siehe <a href="/de/mblock-software-welche-waehlen/">welche Software wählen</a>.',
		},
		{
			icon: 'family',
			title: 'Didaktik',
			text: 'Thymio glänzt bei <strong>Verhalten und Sensoren</strong>. Der mBot beim <strong>modularen Mobilroboter</strong> und der Vorbereitung auf mBot2/CyberPi.',
		},
	],
	productsTitle: 'Thymio und mBot nebeneinander',
	productsIntro: 'mBot-Preis bei Amazon.de vom 4.11.2026; Thymio 237 € inkl. MwSt. (Artikel Thymio 3, Okt. 2026).',
	products: [
		{
			id: 'thymio',
			name: 'Thymio III',
			kicker: 'Mobsya · Sensoren, VPL, MicroPython',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
			imageAlt: 'Illustration Thymio-Roboter',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Grundschulklassen und Familien, die einen sehr sensorreichen Roboter ohne Amazon-Kauf wollen.',
			strengths:
				'Nähe, Boden, Licht, Mikrofon, taktiles VPL, Thymio-Suiten und MicroPython für die Unterstufe.',
			toKnow:
				'Höherer Einstiegspreis als der mBot; nicht bei Amazon in unserem Katalog — Lieferzeit im offiziellen Shop.',
			shop: { label: 'thymio.org', url: 'https://www.thymio.org/', price: '237,00 € inkl. MwSt.', date: '28/10/2026' },
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · erster Roboter zum Zusammenbauen',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Klassischer Makeblock mBot',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Familien und Sekundarschulen, die mit Montage und mBlock auf begrenztem Budget starten.',
			strengths:
				'Aluminium-Chassis, Ultraschall, Linienfolger, viele mBlock-Tutorials auf robot-educatif.info.',
			toKnow:
				'Kein eingebautes Display — Rückmeldung am PC; weniger native Sensoren als beim Thymio.',
		},
	],
	faqTitle: 'FAQ — Thymio oder mBot?',
	faq: [
		{
			question: 'Gibt es Thymio bei Amazon?',
			answerHtml:
				'Nicht in unserer Auswahl: wir verweisen auf den <strong>offiziellen Shop</strong> thymio.org zu 237 € inkl. MwSt.',
		},
		{
			question: 'Ist der mBot gegenüber dem mBot2 veraltet?',
			answerHtml:
				'Nein für ein <strong>erstes Budget</strong>: siehe <a href="/de/mbot-vs-mbot2/">mBot vs mBot2</a>, wenn Sie Python und CyberPi anstreben.',
		},
		{
			question: 'Welcher Roboter für eine Klasse in der Grundschule?',
			answerHtml:
				'<strong>Thymio</strong>, wenn das Budget mitgeht und die Lehrkraft die Suite kennt. <strong>mBot</strong> für einen günstigeren Weg mit Montage und mBlock.',
		},
		{
			question: 'Kann man in Python programmieren?',
			answerHtml:
				'Thymio: <strong>MicroPython</strong>. Klassischer mBot: vor allem Blöcke; Python mit dem <strong>mBot2</strong>.',
		},
	],
	readAlsoTitle: 'Weiterlesen',
	readAlso: [
		{
			title: 'Thymio 3 vs mBot2',
			href: '/de/thymio-3-test-preis-vs-mbot2/',
			text: 'Wenn Sie mit der neueren Makeblock-Generation vergleichen.',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/de/mbot-vs-mbot2/',
			text: 'Aufstieg innerhalb Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Roboter ab 8 Jahren',
			href: '/de/lernroboter-8-jahre/',
			text: 'Typisches Alter für den ersten mBot.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		},
		{
			title: 'mBlock-Software',
			href: '/de/mblock-software-welche-waehlen/',
			text: 'Den mBot am PC anschließen.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
	],
};