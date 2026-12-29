import type { GuideTemplate } from '../../types';

export const haVsHomeyProDe: GuideTemplate = {
	breadcrumb: [
		{ label: 'Start', href: '/de/' },
		{ label: 'Smart Home', href: '/de/smart-home/' },
		{ label: 'Home Assistant vs Homey Pro' },
	],
	h1: 'Home Assistant Green vs Homey Pro (2026): welche Smart-Home-Zentrale wählen?',
	lede:
		'Home Assistant auf dem Green-Appliance setzt auf lokale Kontrolle und Open Source; die Homey Pro 2026 von Athom vereinfacht Zigbee, Matter und Flows in einer App. Dieser Vergleich ordnet Budget, Lernkurve und Integrationen ein — für Ihre Hub-Wahl 2026.',
	authorRole: 'Testet Smart-Home-Technik zu Hause mit der Familie',
	illustration: {
		src: '/images/products/home-assistant-green.webp',
		srcSmall: '/images/models/homey-pro-2026.webp',
		width: 1200,
		height: 800,
		alt: 'Home Assistant Green und Homey Pro 2026, zwei Smart-Home-Boxen.',
	},
	answer: {
		title: 'Die Antwort in 30 Sekunden',
		html:
			'<strong>Wählen Sie Home Assistant Green</strong>, wenn Sie bereit sind, <strong>selbst zu konfigurieren</strong> (Integrationen, YAML oder UI, USB-Zigbee) für ein <strong>lokales Zuhause</strong> ohne Abo und eine <strong>große Community</strong>. <strong>Wählen Sie die Homey Pro 2026</strong>, wenn Sie <strong>Geräte in wenigen Klicks</strong> hinzufügen, <strong>Flows und Advanced Flows</strong> visuell nutzen und <strong>integrierte Multiprotokoll-Funk</strong> (Z-Wave, Zigbee, Matter, IR …) ohne Linux-Kenntnisse wollen.',
		ctaLabel: 'Beide Hubs ansehen',
		ctaHref: '#modeles',
		ctaProductLabel: 'Home Assistant Green ansehen',
		ctaProductHref: '/go/az-de-3341464c7e/',
	},
	pointsTitle: 'Die 4 Punkte zum Prüfen',
	pointsIntro: 'Bevor Sie in einen der beiden Hubs investieren, rahmen diese vier Fragen das Projekt ein.',
	points: [
		{
			icon: 'learn',
			title: 'Verfügbare Zeit',
			text: 'Home Assistant belohnt <strong>Stunden Feinarbeit</strong>; Homey zielt auf einen <strong>Einstieg am Wochenende</strong>.',
		},
		{
			icon: 'shield',
			title: 'Daten und Cloud',
			text: 'HA kann <strong>100 % lokal</strong> bleiben; Homey nutzt die <strong>Athom-Cloud</strong> für den Fernzugriff in der App (siehe Homey-Richtlinien).',
		},
		{
			icon: 'puzzle',
			title: 'Protokolle',
			text: 'Green = Software-Hub plus oft USB-Zigbee-Stick; Homey Pro integriert <strong>Funk</strong> und unterstützt Z-Wave, Thread, Matter laut Athom-Datenblatt.',
		},
		{
			icon: 'family',
			title: 'Wer die App nutzt',
			text: 'Homey ist <strong>familienfreundlicher</strong>; HA braucht oft einen <strong>Haus-Admin</strong> für Integrationen.',
		},
	],
	productsTitle: 'Die beiden Zentralen im Vergleich',
	productsIntro:
		'Orientierungspreise Amazon.de: Home Assistant Green und Homey Pro 2026 (Produktfiches auf dieser Website).',
	products: [
		{
			id: 'home-assistant-green',
			name: 'Home Assistant Green',
			kicker: 'Nabu Casa · HA-OS-Appliance',
			asin: 'B0CXVKSG19',
			image: '/images/products/home-assistant-green.webp',
			imageAlt: 'Home Assistant Green Box',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Makers und technische Haushalte, die HA OS ohne Raspberry-Pi-Zusammenbau wollen.',
			strengths:
				'Home-Assistant-Ökosystem, lokale Automatisierungen, keine Lizenzgebühr für die Kernsoftware.',
			toKnow:
				'Zigbee/Z-Wave per USB zusätzlich; steilere Lernkurve als eine All-in-one-App.',
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · Flows, Multiprotokoll',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026 Box',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Wer Sensoren, Rollläden und Heizung ohne YAML-Editor zentralisieren will.',
			strengths:
				'Zigbee, Z-Wave, Matter, Thread, Wi-Fi, IR — Flows und Advanced Flows, ausgereifte Mobile-Apps.',
			toKnow:
				'Höheres Hub-Budget als Green allein; einige Cloud-Integrationen hängen vom Athom-Modell ab.',
		},
	],
	faqTitle: 'FAQ — Home Assistant oder Homey Pro?',
	faq: [
		{
			question: 'Kann man später von Homey zu HA wechseln?',
			answerHtml:
				'Ja, oft Gerät für Gerät; rechnen Sie mit <strong>Neu-Pairing-Zeit</strong> bei Zigbee/Z-Wave.',
		},
		{
			question: 'Reicht Green ohne Raspberry Pi?',
			answerHtml:
				'Ja: es ist eine <strong>HA-OS-Appliance</strong>. Siehe auch <a href="/de/smart-home/home-assistant-green-vs-raspberry-pi-5/">Green vs Pi 5</a>.',
		},
		{
			question: 'Braucht Homey Pro ein Abo?',
			answerHtml:
				'Die <strong>Basis-Flows</strong> laufen ohne Abo; erweiterte Cloud-Funktionen können sich bei Athom ändern.',
		},
		{
			question: 'Und die Homey Pro mini?',
			answerHtml:
				'Kompakter und weniger Funkarten; siehe unseren Vergleich <a href="/de/smart-home/homey-pro-vs-homey-pro-mini/">Homey Pro vs mini</a>, wenn das Budget knapp ist.',
		},
	],
	readAlsoTitle: 'Weiterlesen',
	readAlso: [
		{
			title: 'HA, Jeedom oder Homey',
			href: '/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/',
			text: 'Überblick über die Hubs.',
			image: '/images/domotique/homey/homey-pro-boite.webp',
		},
		{
			title: 'Smart Home starten',
			href: '/de/smart-home/einstieg/',
			text: 'Erste Sensoren und Protokolle.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Test Homey Pro',
			href: '/de/smart-home/homey-pro-auspacken-einrichtung/',
			text: 'Auspacken und Einrichtung bei uns.',
			image: '/images/models/homey-pro-2026.webp',
		},
		{
			title: 'Green vs Raspberry Pi 5',
			href: '/de/smart-home/home-assistant-green-vs-raspberry-pi-5/',
			text: 'Hardware für Home Assistant.',
			image: '/images/products/home-assistant-green.webp',
		},
	],
};