import type { GuideTemplate } from '../types';

/** Heatzy Pilote Pro im Praxistest, Deutsch. Homey Pro (2026): ASIN B0G1ZJHG9Y auf amazon.de per Creators API geprüft (30.11.2026). */
export const heatzyPiloteProDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Startseite', href: '/de/' },
		{ label: 'Smart Home', href: '/de/smart-home/' },
		{ label: 'Heatzy Pilote Pro im Test' },
	],
	h1: 'Heatzy Pilote Pro im Test: 3 Heizkörper mit Steuerdraht vernetzt und per Homey Pro gesteuert',
	lede:
		'Ich habe drei Heatzy-Pilote-Pro-Thermostate an meine Blyss-Elektroheizkörper angeschlossen und in meine Homey Pro eingebunden. Montage, Kopplung, App und ein Advanced Flow von Homeys KI: So lief es wirklich bei uns zu Hause, inklusive eines Steuerdrahts, der nie angeschlossen war.',
	authorRole: 'Testet Smart-Home-Geräte zu Hause, mit der Familie',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'Weißes Heatzy-Pilote-Pro-Thermostat an der Wand über einem Blyss-Elektroheizkörper, Display eingeschaltet.',
	},
	answer: {
		title: 'Die Antwort in 30 Sekunden',
		html:
			'Der <strong>Heatzy Pilote Pro</strong> war an meinen drei Heizkörpern mit Steuerdraht <strong>einfach und schnell</strong> montiert, ohne besondere Kenntnisse: Strom aus, drei Adern anschließen, per WLAN koppeln. Er bringt einen Temperaturfühler, ein Display und eine Anwesenheitserkennung mit und erscheint in der <strong>Homey Pro</strong> mit Solltemperatur und gemessener Temperatur. Einzige echte Voraussetzung: ein Heizkörper mit <strong>tatsächlich angeschlossenem</strong> Steuerdraht (<em>fil pilote</em>). Das ist ein französischer Standard, prüfen Sie Ihren Heizkörper vorher.',
		ctaLabel: 'Getestete Geräte ansehen',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 Punkte, die Sie prüfen sollten',
	pointsIntro: 'Vor der Bestellung ersparen diese vier Prüfungen die Überraschungen, die ich erlebt oder vermieden habe.',
	points: [
		{
			icon: 'puzzle',
			title: 'Ein Steuerdraht, der wirklich angeschlossen ist',
			text:
				'Das Modul steuert den Heizkörper über seinen Steuerdraht (die schwarze Ader). Bei einem meiner Heizkörper endete diese Ader in einer kleinen Klemme, ohne die Stromzufuhr zu erreichen: Sie war wirkungslos. Nehmen Sie den Heizkörper ab und schauen Sie nach, bevor Sie kaufen.',
		},
		{
			icon: 'clock',
			title: 'WLAN bereit vor dem Koppeln',
			text:
				'Die Kopplung startet mit 5 Sekunden Druck auf die Taste ganz links, das Zeitfenster dauert 60 Sekunden. Halten Sie das WLAN-Passwort bereit. Heatzy verlangt ein 2,4-GHz-WLAN.',
		},
		{
			icon: 'shield',
			title: 'Strom aus und fest verbinden',
			text:
				'Es geht um 230 V: Sicherung aus, dann Phase, Neutralleiter und Steuerdraht anschließen. Ich habe die schwarze Lüsterklemme durch drei Wago-Klemmen ersetzt. Im Zweifel einen Elektriker beauftragen.',
		},
		{
			icon: 'learn',
			title: 'Ihre Smart-Home-Zentrale',
			text:
				'In der Homey Pro laufen die Module über die Community-App Heatzy, die die Cloud-API von Heatzy nutzt: Sie braucht Internet und funktioniert laut ihrem Entwickler nicht mit der Homey Bridge.',
		},
	],
	productsTitle: 'Die Geräte in diesem Test',
	productsIntro:
		'Das getestete Thermostat und die Zentrale, die es bei mir steuert. Der Heatzy Pilote Pro ist zum Testzeitpunkt nicht bei Amazon erhältlich: Der Link führt zum offiziellen Heatzy-Shop (Frankreich), ohne Affiliate-Vergütung.',
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · WLAN-Thermostat für Heizkörper mit Steuerdraht',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro neben einem Blyss-Heizkörper angeschlossen, Display an, zwei Schraubendreher am Boden',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Wohnungen mit Elektroheizkörpern mit Steuerdraht (in Frankreich verbreitet), um die Temperatur Raum für Raum per Heatzy-App oder Smart-Home-Zentrale einzustellen.',
			strengths:
				'Temperaturfühler, Touch-Display, Anwesenheitserkennung, Zeitpläne, Boost- und Urlaubsmodus (Heatzy-Produktseite). Einfache Montage, kostenlose App ohne Abo, Kurzanleitung auf der Rückseite des Moduls.',
			toKnow:
				'Funktioniert nur mit Steuerdraht (sonst bietet Heatzy das Pilote Relais an). Nur 2,4-GHz-WLAN. Drei Module wurden von Heatzy für diesen Test zur Verfügung gestellt.',
			shop: {
				label: 'heatzy.com',
				url: 'https://heatzy.com/products/heatzy-pilote-pro',
				price: '79,00 €',
				date: '30.11.2026',
			},
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · Multiprotokoll-Smart-Home-Zentrale',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Smart-Home-Zentrale Homey Pro (2026) von Athom',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Wer Heizung, Licht, Steckdosen und Sensoren in einer App bündeln will, mit Flows und Advanced Flows.',
			strengths:
				'Z-Wave Plus, Zigbee, Matter, Thread, WLAN, BLE, 433 MHz und Infrarot. Sie steuert meine drei Heatzy und führt den Tag-Nacht-Advanced-Flow aus.',
			toKnow: 'Eine größere Investition als ein Thermostat. Für Heatzy läuft die Anbindung über eine Community-App und die Heatzy-Cloud.',
		},
	],
	faqTitle: 'Häufige Fragen',
	faq: [
		{
			question: 'Funktioniert der Heatzy Pilote Pro ohne Steuerdraht?',
			answerHtml:
				'Nein. Er sendet seine Befehle über den Steuerdraht des Heizkörpers. Hat Ihr Heizkörper keinen, verweist Heatzy auf den Wandler Heatzy Pilote Relais. Und wenn die Ader vorhanden ist, prüfen Sie, ob sie wirklich angeschlossen ist: Bei einem meiner Heizkörper war sie es nicht.',
		},
		{
			question: 'Braucht man einen Elektriker?',
			answerHtml:
				'Bei mir war die Montage einfach und schnell, ohne besondere Kenntnisse: Sicherung aus, Heizkörper abgenommen, Lüsterklemme durch drei Wago-Klemmen ersetzt, dann Phase, Neutralleiter und Steuerdraht angeschlossen. Wenn Sie mit 230 V nicht vertraut sind, beauftragen Sie einen Elektriker.',
		},
		{
			question: 'Gibt es ein Abo?',
			answerHtml: 'Nein. Laut Heatzy ist die App kostenlos und ohne Abo. Ich habe für die drei Module nichts zusätzlich bezahlt.',
		},
		{
			question: 'Lässt sich der Heatzy Pilote Pro mit Homey steuern?',
			answerHtml:
				'Ja, mit einer Homey Pro und der Community-App Heatzy aus dem Homey App Store. Meine drei Module wurden erkannt und hinzugefügt, mit Solltemperatur und Temperatur. Außerdem hat Homeys KI einen Advanced Flow erstellt, wie in meinem Artikel über einen <a href="/de/smart-home/ki-agent-homey-api-schluessel-advanced-flow/">KI-Agenten mit Homey-API-Schlüssel</a>.',
		},
		{
			question: 'Wie viel Strom verbraucht er?',
			answerHtml:
				'Dafür fehlt mir noch die Erfahrung: Beim Test zeigte Homey 0 W, weil der Heizkörper nicht heizte (der Raum war schon wärmer als die Solltemperatur). Ich aktualisiere diesen Artikel nach einigen Wochen Heizbetrieb mit Messwerten.',
		},
	],
	readAlsoTitle: 'Auch interessant',
	readAlso: [
		{
			title: 'Ein KI-Agent erstellt meine Homey Advanced Flows',
			href: '/de/smart-home/ki-agent-homey-api-schluessel-advanced-flow/',
			text: 'Ein Homey-API-Schlüssel für einen KI-Agenten, und was ich nach jedem Flow prüfe.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Homey Pro im Test: Auspacken und Einrichtung',
			href: '/de/smart-home/homey-pro-auspacken-einrichtung/',
			text: 'Die Zentrale, die meine Heizkörper steuert, vom Karton bis zu den ersten Geräten.',
			image: '/images/blog-thumbnails/test-homey-pro-deballage-installation.webp',
		},
		{
			title: 'Smart-Home-Rubrik',
			href: '/de/smart-home/',
			text: 'Alle unsere Smart-Home-Tests und Ratgeber: Zentralen, Sensoren, Automationen.',
			image: '/images/blog-thumbnails/premieres-automatisations-domotique.webp',
		},
	],
};
