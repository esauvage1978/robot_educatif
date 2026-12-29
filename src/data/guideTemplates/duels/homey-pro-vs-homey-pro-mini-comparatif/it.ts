import type { GuideTemplate } from '../../types';

export const homeyProVsMiniIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Domotica', href: '/it/domotica/' },
		{ label: 'Homey Pro vs mini' },
	],
	h1: 'Homey Pro 2026 e Homey Pro mini: quale centralina Athom per casa tua?',
	lede:
		'La Homey Pro 2026 resta il riferimento Athom per più protocolli; la Homey Pro mini concentra Zigbee, Thread e Wi-Fi in un formato discreto da salotto. Questo confronto mette a confronto radio, prezzo e casi d’uso, così non compri un hub troppo grande — o troppo limitato.',
	authorRole: 'Prova la domotica a casa, in famiglia',
	illustration: {
		src: '/images/models/homey-pro-2026.webp',
		srcSmall: '/images/models/homey-mini.webp',
		width: 1200,
		height: 800,
		alt: 'Homey Pro 2026 e Homey Pro mini affiancate.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			"<strong>Scegli Homey Pro 2026</strong> se ti servono <strong>Z-Wave</strong>, <strong>433 MHz e infrarossi</strong>, <strong>molti dispositivi</strong> e <strong>Flows complessi</strong> in una casa grande. <strong>Scegli Homey Pro mini</strong> se l’impianto resta soprattutto su <strong>Zigbee, Matter e Wi-Fi</strong>, vuoi una <strong>scatola discreta</strong> e un <strong>budget più basso</strong> senza radio meno comuni.",
		ctaLabel: 'Confronta i modelli',
		ctaHref: '#modeles',
		ctaProductLabel: 'Vedi Homey Pro mini',
		ctaProductHref: '/go/az-it-66f15db8e8/',
	},
	pointsTitle: 'I 4 punti da verificare',
	pointsIntro: 'Prima di scegliere la box grande o quella piccola, controlla questi quattro criteri.',
	points: [
		{
			icon: 'puzzle',
			title: 'Protocolli già in casa',
			text: 'Sensori <strong>Z-Wave</strong> o tapparelle <strong>RTS a 433 MHz</strong>? Solo la <strong>Pro grande</strong> copre tutto l’elenco radio Athom.',
		},
		{
			icon: 'clock',
			title: 'Dimensione del parco',
			text: 'Oltre qualche decina di dispositivi e automazioni pesanti, la Pro 2026 offre più margine.',
		},
		{
			icon: 'shield',
			title: 'Ethernet',
			text: 'La Pro grande richiede spesso un <strong>adattatore Ethernet opzionale</strong>; la mini integra il <strong>Wi-Fi</strong> per un posizionamento flessibile.',
		},
		{
			icon: 'family',
			title: 'Evoluzione',
			text: 'Se esiti tra Home Assistant e Homey, leggi prima <a href="/it/domotica/home-assistant-vs-homey-pro/">Home Assistant vs Homey Pro</a>.',
		},
	],
	productsTitle: 'Homey Pro e mini in sintesi',
	productsIntro:
		'Prezzi Amazon.it nelle nostre schede prodotto (Homey Pro 2026 e mini).',
	products: [
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · hub completo',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Homey Pro 2026',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Case già miste Z-Wave, Zigbee, infrarossi e Matter che vogliono un’unica app Athom.',
			strengths:
				'Flows, Advanced Flows, ampia copertura radio, integrazioni in locale e nel cloud.',
			toKnow:
				'Prezzo e ingombro superiori alla mini; adattatore Ethernet spesso da acquistare a parte.',
		},
		{
			id: 'homey-pro-mini',
			name: 'Homey Pro mini',
			kicker: 'Athom · formato compatto',
			asin: 'B0G1ZKHX1W',
			image: '/images/models/homey-mini.webp',
			imageAlt: 'Homey Pro mini',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Appartamenti e case piccole soprattutto Zigbee e Matter, senza parco Z-Wave storico.',
			strengths:
				'Discreta, più accessibile, stessi Flows di base per luci e sensori.',
			toKnow:
				'Senza Z-Wave né 433 MHz integrati: scelta sbagliata se hai già quei moduli.',
		},
	],
	faqTitle: 'Domande frequenti — Pro o mini?',
	faq: [
		{
			question: 'La mini sostituisce la Pro 2026?',
			answerHtml:
				'No se usi <strong>Z-Wave o infrarossi a 433 MHz</strong>; sì per un <strong>parco compatto Zigbee e Matter</strong>.',
		},
		{
			question: 'Stessa app sul telefono?',
			answerHtml:
				'Sì, entrambe si gestiscono con l’<strong>app Homey</strong> e i Flows.',
		},
		{
			question: 'Si può passare dalla mini alla Pro?',
			answerHtml:
				'Sì, ma serve <strong>riassociare</strong> parte dei dispositivi, protocollo per protocollo.',
		},
		{
			question: 'Confronto con Home Assistant?',
			answerHtml:
				'Vedi <a href="/it/domotica/home-assistant-vs-homey-pro/">Home Assistant Green vs Homey Pro</a> per la scelta tra ecosistemi.',
		},
	],
	readAlsoTitle: 'Da leggere anche',
	readAlso: [
		{
			title: 'Prova Homey Pro mini',
			href: '/it/domotica/test-homey-pro-mini-unboxing-installazione/',
			text: 'La nostra presa in mano del modello compatto.',
			image: '/images/models/homey-mini.webp',
		},
		{
			title: 'Prova Homey Pro',
			href: '/it/domotica/test-homey-pro-unboxing-installazione/',
			text: 'Unboxing della Pro grande.',
			image: '/images/models/homey-pro-2026.webp',
		},
		{
			title: 'Home Assistant vs Homey',
			href: '/it/domotica/home-assistant-vs-homey-pro/',
			text: 'Scegliere tra i due ecosistemi.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Iniziare con la domotica',
			href: '/it/domotica/come-iniziare/',
			text: 'Primi sensori e protocolli.',
			image: '/images/domotique/homey/homey-pro-boite.webp',
		},
	],
};