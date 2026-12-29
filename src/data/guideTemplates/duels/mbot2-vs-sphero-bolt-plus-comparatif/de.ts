import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Start', href: '/de/' },
		{ label: 'Vergleiche', href: '/de/vergleiche/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: Welchen programmierbaren Roboter wählen Sie 2026?',
	lede:
		'Zwei Philosophien: der Makeblock mBot2, ein zusammenbaubarer Roboter mit CyberPi-Karte und Python, gegen den Sphero BOLT+, eine wasserfeste Kugel mit Block-Programmierung und Bordsensoren. Budget, Alter und Lernziele unterscheiden sich — dieser Vergleich hilft vor Weihnachten oder zum Schulstart zu entscheiden.',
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
			'<strong>Wählen Sie den mBot2</strong>, wenn Sie ein <strong>Chassis zum Zusammenbauen</strong>, <strong>Sensoren am Roboter</strong>, den schrittweisen Weg <strong>Scratch → Python</strong> mit der <strong>CyberPi</strong> und ein Budget um <strong>168&nbsp;€</strong> bei Amazon wollen. <strong>Wählen Sie den Sphero BOLT+</strong>, wenn Sie eine <strong>sofort rollbereite Kugel</strong>, <strong>spielerische Workshops ohne Montage</strong>, <strong>Wasserfestigkeit</strong> und <strong>Rennen- und Labyrinth-Aktivitäten</strong> direkt aus der Box bevorzugen — bei oft höherem Einstiegspreis und weniger mechanischen Erweiterungen.',
		ctaLabel: 'Beide Modelle ansehen',
		ctaHref: '#modeles',
		ctaProductLabel: 'mBot2 bei Amazon ansehen',
		ctaProductHref: '/go/az-de-4ea6c3bb28/',
	},
	pointsTitle: 'Die 4 Punkte zum Prüfen',
	pointsIntro: 'Bevor Sie einen der beiden kaufen, verhindern diese vier Kriterien den falschen Roboter im Regal.',
	points: [
		{
			icon: 'learn',
			title: 'Alter und Selbstständigkeit',
			text:
				'Der mBot2 passt ab etwa <strong>9–10 Jahren</strong> (Montage, Kabel, längere Projekte). Der BOLT+ eignet sich ab <strong>8 Jahren</strong> mit visuellen Blöcken und sofortigem Fahren auf Tisch oder Boden.',
		},
		{
			icon: 'puzzle',
			title: 'Montage oder ohne Werkzeug',
			text:
				'Der mBot2 braucht <strong>etwa 20 Minuten Montage</strong> — pädagogisch sinnvoll, um Motoren und Sensoren zu verstehen. Sphero ist <strong>sofort einsatzbereit</strong>: ideal für einen kurzen Workshop oder ein Geschenk am selben Tag.',
		},
		{
			icon: 'screen',
			title: 'Software-Ökosystem',
			text:
				'Beide nutzen <strong>Blöcke</strong>, aber der mBot2 läuft in <strong>mBlock 5</strong> (Firmware, Python, IoT). Sphero nutzt die <strong>Sphero-Edu-App</strong> um die Kugel — siehe auch unseren Guide <a href="/de/mblock-software-welche-waehlen/">welche mBlock-Software wählen</a>.',
		},
		{
			icon: 'battery',
			title: 'Budget und Nutzungsdauer',
			text:
				'Der mBot2 bietet das <strong>beste Verhältnis Erweiterungen / Preis</strong> für die Sekundarstufe (mBuild, Python). Der BOLT+ setzt auf <strong>sofortigen Spaß</strong>; rechnen Sie mit Laden oder Batterien und weniger mechanischen Anpassungen.',
		},
	],
	productsTitle: 'Die beiden Roboter im Vergleich',
	productsIntro:
		'Preise bei Amazon.de vom 4.11.2026 für den mBot2; Sphero: BOLT-Familie laut Produktfiches auf dieser Website.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, Wi-Fi, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Lernroboter Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Kinder und Schüler, die einen Roboter zusammenbauen, Sensoren anschließen und zu Python- und IoT-Projekten aufsteigen wollen.',
			strengths:
				'CyberPi-Karte mit Display, Ultraschall und Linienfolger, mBuild-Ökosystem, Programmierung mit Scratch dann Python in mBlock 5.',
			toKnow:
				'Montage und erste USB-/Bluetooth-Verbindung brauchen zu Beginn einen Erwachsenen; knapperes Budget als der mBot v1, aber weniger „Sofort-Spielzeug“ als eine Kugel.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · programmierbare wasserfeste Kugel',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero-BOLT+-Kugel auf Farbcode-Matte',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Familien und Klassen, die Bewegung in einer robusten Kugel programmieren wollen, ohne Schrauben oder Chassis.',
			strengths:
				'LED-Matrix, Bewegungssensoren, Sphero-Edu-Aktivitäten, motivierende Rollform für jüngere Kinder.',
			toKnow:
				'Wenige mechanische Erweiterungen; hoher Einstiegspreis für einen Körper, Fortsetzung vor allem über digitale Aktivitäten.',
		},
	],
	faqTitle: 'FAQ — mBot2 oder Sphero BOLT+?',
	faq: [
		{
			question: 'Welcher eignet sich besser zum Python-Lernen?',
			answerHtml:
				'Der <strong>mBot2</strong> mit mBlock 5: Python-Modus auf der CyberPi, echte Sensoren und Projekte von Makeblock. Der BOLT+ bleibt vor allem bei Blöcken und Sphero-Edu-Lektionen.',
		},
		{
			question: 'Muss man den Roboter selbst bauen?',
			answerHtml:
				'Ja beim <strong>mBot2</strong> (Aluminium-Chassis, einige Schrauben). Nein beim <strong>Sphero BOLT+</strong> — laden, koppeln und los.',
		},
		{
			question: 'Welches Modell für eine Grundschulklasse?',
			answerHtml:
				'Der <strong>BOLT+</strong>, wenn wenig Zeit ist und sofort gerollt werden soll. Der <strong>mBot2</strong> bei einem mehrtägigen Projekt mit Montage und Sensoren.',
		},
		{
			question: 'Funktionieren beide auf dem Tablet?',
			answerHtml:
				'Sphero Edu und mBlock haben Mobile-Apps; für mBot2-Firmware ist die <strong>Desktop-App</strong> am zuverlässigsten — siehe <a href="/de/mblock-software-welche-waehlen/">unseren Software-Vergleich</a>.',
		},
	],
	readAlsoTitle: 'Weiterlesen',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/de/mbot-vs-mbot2/',
			text: 'Wenn Sie noch zwischen den Makeblock-Generationen schwanken.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Lernroboter ab 10 Jahren',
			href: '/de/lernroboter-10-jahre/',
			text: 'Weitere Ideen rund um das Alter des mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Welche mBlock-Software?',
			href: '/de/mblock-software-welche-waehlen/',
			text: 'App, Browser oder Python zum Anschließen des mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Guide programmierbare Roboter 2026',
			href: '/de/bester-programmierbarer-roboter-fuer-kinder/',
			text: 'Überblick nach Altersstufe.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};