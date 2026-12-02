import type { GuideTemplate } from '../types';

export const logicielMblockDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Startseite', href: '/de/' },
		{ label: 'Makeblock', href: '/de/marke-makeblock/' },
		{ label: 'Welche mBlock-Software für mBot?' },
	],
	h1: 'mBlock 5, App oder Python: welche Software für den mBot?',
	lede:
		'Sie schwanken zwischen Desktop-App, mBlock im Browser und dem Python-Editor? Diese Seite vergleicht alle drei Varianten nach Computer, Administratorrechten und angeschlossenem Makeblock-Roboter (mBot, mBot2, CyberPi …).',
	authorRole: 'Schreibt über Lernroboter und digitale Bildung für Kinder',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Kind und Erwachsener am Schreibtisch mit mBlock 5 auf dem Bildschirm und einem Makeblock-mBot.',
	},
	answer: {
		title: 'Die Antwort in 30 Sekunden',
		html:
			'Für einen <strong>echten Roboter</strong> (USB, Firmware, zuverlässiges Hochladen) installieren Sie die <strong>mBlock-5-Desktop-App</strong> — siehe <a href="/de/mblock-5-installieren-windows/">Windows-Anleitung</a> und <a href="/de/mblock-5-kostenlos-herunterladen/">Download</a>. Auf einem <strong>gesperrten PC oder Chromebook</strong>: <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank">ide.mblock.cc</a> (<a href="/de/mblock-online-ohne-installation/">mBlock online</a>). <strong>Python</strong> erst, wenn Blöcke sitzen — oft mit <strong>mBot2</strong> oder <strong>CyberPi</strong>.',
		ctaLabel: 'Kompatible Roboter ansehen',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Vier Punkte zum Prüfen',
	pointsIntro: 'Bevor Sie ein Gigabyte laden oder einen Workshop starten, sparen diese vier Checks die meisten Sackgassen.',
	points: [
		{
			icon: 'screen',
			title: 'Nur Bildschirm oder echter Roboter?',
			text:
				'App und Browser teilen dieselbe Blocklogik, sind aber nicht gleichwertig, sobald sich ein mBot bewegen soll. Ohne Hardware reicht die Web-IDE; mit Roboter auf dem Tisch braucht es die installierte App.',
		},
		{
			icon: 'puzzle',
			title: 'Administratorrechte',
			text:
				'Unter Windows sind oft Treiber (CH340) und SmartScreen nötig. Blockiert die Schule Installationen, bleiben Sie bei der Web-Version und übernehmen Sie seltene Uploads per USB.',
		},
		{
			icon: 'battery',
			title: 'USB vor Bluetooth',
			text:
				'Bluetooth im Browser ist weiterhin wählerisch. In den ersten Stunden sichert USB die Verbindung; drahtlos erst testen, wenn Skripte laufen — siehe <a href="/de/mblock-bluetooth-probleme/">Bluetooth-Probleme</a>.',
		},
		{
			icon: 'learn',
			title: 'Python-Niveau',
			text:
				'Der Textmodus setzt Schleifen, Variablen und Sensoren in Blöcken voraus. Mit mBot2 oder CyberPi kommt der Schritt oft mit 10–12 Jahren, nicht am ersten Tag.',
		},
	],
	productsTitle: 'Drei Makeblock-Plattformen für mBlock',
	productsIntro:
		'Die Karten nutzen ASINs, die auf den regionalen Amazon-Shops dieser Website bereits geprüft sind. Tagespreis mit Datum des letzten automatischen Abrufs.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · Blöcke, dann Python, Wi-Fi',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Makeblock mBot2 Lernroboter mit CyberPi',
			imageWidth: 600,
			imageHeight: 600,
			forWho: 'Kinder ab etwa 10 Jahren, die Blöcke und erste Python-Syntax auf demselben Roboter lernen.',
			strengths: 'CyberPi mit Display, viele Sensoren, mBuild-Erweiterungen, Scratch und Python in mBlock 5.',
			toKnow: 'Teurer als mBot v1; Python lohnt sich erst, wenn Blöcke verstanden sind.',
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · Referenz 8–12 Jahre',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Makeblock mBot Aluminium-Chassis',
			imageWidth: 600,
			imageHeight: 600,
			forWho: 'Erster Roboter zum Bauen und Programmieren mit Blöcken, ohne sofort Syntax.',
			strengths: 'Schneller Aufbau, Linienfolger und Ultraschall, viele mBlock-Tutorials auf dieser Website.',
			toKnow: 'Kein Display am Roboter; Rückmeldung vor allem in der Software. USB- oder Bluetooth-Variante prüfen.',
		},
		{
			id: 'cyberpi',
			name: 'Makeblock CyberPi',
			kicker: 'Makeblock · Platine für IoT und Python',
			asin: 'B0BBZY9L59',
			image: '/images/products/cyberpi.webp',
			imageAlt: 'Makeblock CyberPi Entwicklungskarte',
			imageWidth: 600,
			imageHeight: 600,
			forWho: 'Sensor- und IoT-Projekte ohne mBot-Fahrwerk oder dieselbe Familie wie im mBot2.',
			strengths: 'Display, Wi-Fi, Tasten und Sensoren; dieselben Blöcke und Python wie mBot2.',
			toKnow: 'Fährt nicht allein — für einen rollenden Roboter eher mBot2.',
		},
	],
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Muss ich nur eine mBlock-Version wählen?',
			answerHtml:
				'Nein. <strong>Desktop-App</strong> am Roboter-PC, <strong>Web</strong> an gesperrten Rechnern, <strong>Python</strong> wenn Blöcke erklärt werden können. Siehe <a href="/de/mblock-vs-scratch/">mBlock vs Scratch</a>.',
		},
		{
			question: 'Reicht mBlock online für einen echten mBot?',
			answerHtml:
				'Für Bildschirm-Demos ja. Für Firmware, stabiles Hochladen und Bluetooth eher die App — <a href="/de/mblock-online-ohne-installation/">mBlock online</a> und <a href="/de/mblock-bluetooth-probleme/">Bluetooth-Probleme</a>.',
		},
		{
			question: 'Was bedeuten „Live“ und „Hochladen“?',
			answerHtml:
				'Im <strong>Live</strong>-Modus läuft das Programm oft nur verbunden. Beim <strong>Hochladen</strong> landet es auf der Platine und läuft ohne Kabel weiter.',
		},
		{
			question: 'Ersetzt mBlock 5 mBlock 3?',
			answerHtml:
				'Aktuelle Tutorials hier nutzen <strong>mBlock 5</strong> (Scratch-3-Oberfläche). Bei Zweifeln: <a href="/de/erste-schritte-mblock-5/">Erste Schritte mBlock 5</a>.',
		},
		{
			question: 'Sind Minecraft und mBlock dasselbe?',
			answerHtml:
				'<strong>Nein.</strong> Minecraft ist ein Spiel. mBlock ist Makeblocks Programmierumgebung. Suchbegriffe mit <strong>Makeblock</strong> oder <strong>mBot</strong> präzisieren.',
		},
		{
			question: 'Motor-Blöcke fehlen — was tun?',
			answerHtml:
				'Gerät in der Makeblock-Bibliothek wählen. Anleitung <a href="/de/mbot-bloecke-installieren/">mBot-Blöcke installieren</a>.',
		},
	],
	readAlsoTitle: 'Weiterlesen',
	readAlso: [
		{ title: 'mBlock online ohne Installation', href: '/de/mblock-online-ohne-installation/', text: 'ide.mblock.cc auf Chromebooks.', image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp' },
		{ title: 'mBlock 5 unter Windows installieren', href: '/de/mblock-5-installieren-windows/', text: 'Download, CH340-Treiber, USB.', image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp' },
		{ title: 'Erste Schritte mBlock 5', href: '/de/erste-schritte-mblock-5/', text: 'Gerät, Verbindung, grüne Flagge.', image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp' },
	],
};