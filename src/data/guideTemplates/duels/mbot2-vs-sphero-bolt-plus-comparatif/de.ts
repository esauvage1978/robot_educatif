import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Start', href: '/de/' },
		{ label: 'Vergleiche', href: '/de/vergleiche/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: Welchen programmierbaren Roboter kaufen Sie 2026?',
	lede:
		'Der mBot2 von Makeblock ist ein Bausatz mit CyberPi und einem Weg zu Python; der BOLT+ von Sphero ist eine robuste Rollkugel mit Blockprogrammierung direkt aus der Packung. Alter, Budget und Lernziele unterscheiden sich — dieser Vergleich hilft vor den Ferien oder dem Schulstart.',
	authorRole: 'Schreibt über Lernroboter und Programmieren für Kinder',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Makeblock-mBot2-Roboter und Sphero-BOLT+-Kugel auf einer Programmiermatte.',
	},
	answer: {
		title: 'Die Antwort in 30 Sekunden',
		html:
			'<strong>Nehmen Sie den mBot2</strong>, wenn Sie einen <strong>Bausatz</strong>, <strong>Sensoren am Chassis</strong>, einen klaren Weg <strong>Scratch → Python</strong> mit der <strong>CyberPi</strong> und einen Preis um <strong>168&nbsp;€</strong> bei Amazon wollen. <strong>Nehmen Sie den Sphero BOLT+</strong>, wenn Sie eine <strong>sofort fahrbereite Kugel</strong>, <strong>kurze Workshops ohne Schrauben</strong>, <strong>Wasserschutz</strong> und <strong>Rennen und Labyrinth</strong> direkt aus der Packung bevorzugen — bei höherem Einstiegspreis und weniger mechanischen Erweiterungen.',
		ctaLabel: 'Beide Modelle ansehen',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot2 bei Amazon ansehen',
		ctaProductHref: '/go/az-de-4ea6c3bb28/',
	},
	pointsTitle: '4 Punkte vor dem Kauf',
	pointsIntro: 'Bevor Sie einen der beiden Roboter kaufen, verhindern diese vier Prüfungen das falsche Geschenk im Regal.',
	points: [
		{
			icon: 'learn',
			title: 'Alter und Selbstständigkeit',
			text:
				'Der mBot2 passt am besten ab etwa <strong>9–10 Jahren</strong> (Montage, Kabel, längere Projekte). Der BOLT+ funktioniert ab <strong>8 Jahren</strong> mit visuellen Blöcken und sofortigem Fahren.',
		},
		{
			icon: 'puzzle',
			title: 'Bauen oder ohne Werkzeug',
			text:
				'Der mBot2 braucht <strong>etwa 20 Minuten Montage</strong> — gut, um Motoren und Sensoren zu verstehen. Sphero ist <strong>sofort koppelbar</strong> für einen eintägigen Workshop oder ein Überraschungsgeschenk.',
		},
		{
			icon: 'screen',
			title: 'Software-Ökosystem',
			text:
				'Beide nutzen <strong>Blöcke</strong>, aber der mBot2 lebt in <strong>mBlock 5</strong> (Firmware, Python, IoT). Sphero nutzt <strong>Sphero Edu</strong> rund um die Kugel — siehe <a href="/de/mblock-software-welche-waehlen/">welche mBlock-Software wählen</a> für Makeblock.',
		},
		{
			icon: 'battery',
			title: 'Budget und Nutzungsdauer',
			text:
				'Der mBot2 bietet das <strong>beste Verhältnis aus Erweiterung und Preis</strong> für die Sekundarstufe (mBuild, Python). Der BOLT+ kauft <strong>sofortigen Spaß</strong> mit weniger mechanischen Upgrades.',
		},
	],
	productsTitle: 'Die beiden Roboter nebeneinander',
	productsIntro: 'Listenpreise bei Amazon.de, geprüft im November 2026 für den mBot2; Sphero: BOLT-Familie in unserer Produktübersicht.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, WLAN, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Lernroboter Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Kinder und Jugendliche, die einen Roboter bauen, Sensoren verdrahten und zu Python- und IoT-Projekten weitergehen wollen.',
			strengths:
				'CyberPi-Platine mit Display, Ultraschall und Linienfolger, mBuild-Ökosystem, Scratch und danach Python in mBlock 5.',
			toKnow:
				'Erste Montage und USB/Bluetooth brauchen eine erwachsene Person; weniger Sofort-Spielzeug als eine Rollkugel.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · programmierbare, wassergeschützte Kugel',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero BOLT+ auf einer Farbcode-Matte',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Familien und Klassen, die Bewegung in einer robusten Kugel programmieren wollen, ohne Chassis zu bauen.',
			strengths:
				'LED-Matrix, Bewegungssensoren, Sphero-Edu-Aktivitäten, motivierende Rollform für jüngere Kinder.',
			toKnow:
				'Wenige mechanische Erweiterungen; hoher Einstiegspreis für einen einzelnen Rollkörper und vor allem digitale Folgeaktivitäten.',
		},
	],
	faqTitle: 'FAQ — mBot2 oder Sphero BOLT+?',
	faq: [
		{
			question: 'Was eignet sich besser zum Python-Lernen?',
			answerHtml:
				'Der <strong>mBot2</strong> mit mBlock 5: Python auf der CyberPi mit echten Sensoren. Der BOLT+ bleibt vor allem bei Blöcken und Sphero-Edu-Lektionen.',
		},
		{
			question: 'Muss ich den Roboter selbst bauen?',
			answerHtml:
				'Ja beim <strong>mBot2</strong> (Aluminium-Chassis). Nein beim <strong>Sphero BOLT+</strong> — laden und koppeln.',
		},
		{
			question: 'Welches Modell für eine Grundschulklasse?',
			answerHtml:
				'Der <strong>BOLT+</strong>, wenn die Zeit knapp ist. Der <strong>mBot2</strong> für ein mehrwöchiges Projekt mit Montage und Sensoren.',
		},
		{
			question: 'Funktionieren beide auf dem Tablet?',
			answerHtml:
				'Für beide gibt es Mobile-Apps; für die mBot2-Firmware ist die <strong>Desktop-App</strong> am zuverlässigsten — siehe <a href="/de/mblock-software-welche-waehlen/">unseren Software-Guide</a>.',
		},
	],
	readAlsoTitle: 'Weiterlesen',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/de/mbot-vs-mbot2/',
			text: 'Wenn Sie noch zwischen den Makeblock-Generationen wählen.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Bester Roboter für 10-Jährige',
			href: '/de/lernroboter-10-jahre/',
			text: 'Weitere altersgerechte Ideen rund um den mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Welche mBlock-Software?',
			href: '/de/mblock-software-welche-waehlen/',
			text: 'App, Browser oder Python zum Verbinden des mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Guide programmierbare Roboter 2026',
			href: '/de/bester-programmierbarer-roboter-fuer-kinder/',
			text: 'Überblick nach Altersgruppe.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};
