import type { GuideTemplate } from '../../types';

export const haVsHomeyProIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Domotica', href: '/it/domotica/' },
		{ label: 'Home Assistant vs Homey Pro' },
	],
	h1: 'Home Assistant Green e Homey Pro (2026): quale centralina domotica scegliere?',
	lede:
		'Home Assistant sul box Green punta sul controllo locale e sul software aperto; la Homey Pro 2026 di Athom semplifica Zigbee, Matter e i Flows in un’unica app. Questo confronto mette a confronto budget, curva di apprendimento e integrazioni per scegliere l’hub nel 2026.',
	authorRole: 'Prova la domotica a casa, in famiglia',
	illustration: {
		src: '/images/products/home-assistant-green.webp',
		srcSmall: '/images/models/homey-pro-2026.webp',
		width: 1200,
		height: 800,
		alt: 'Home Assistant Green e Homey Pro 2026, due centraline domotiche.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			"<strong>Scegli Home Assistant Green</strong> se accetti di <strong>configurarlo da solo</strong> (integrazioni, interfaccia o YAML, Zigbee via USB) per una <strong>casa gestita in locale</strong> senza abbonamento e con una <strong>community vastissima</strong>. <strong>Scegli Homey Pro 2026</strong> se vuoi <strong>aggiungere dispositivi in pochi tocchi</strong>, <strong>Flows e Advanced Flows</strong> visivi e <strong>radio multiprotocollo integrate</strong> (Z-Wave, Zigbee, Matter, infrarossi…) senza dover amministrare un server Linux.",
		ctaLabel: 'Vedi i due hub',
		ctaHref: '#modeles',
		ctaProductLabel: 'Vedi Home Assistant Green',
		ctaProductHref: '/go/az-it-d2a49e66a6/',
	},
	pointsTitle: 'I 4 punti da verificare',
	pointsIntro: 'Prima di investire su uno o sull’altro hub, queste quattro domande inquadrano il progetto.',
	points: [
		{
			icon: 'learn',
			title: 'Tempo a disposizione',
			text: 'Home Assistant premia le <strong>ore di messa a punto</strong>; Homey punta a un <strong>avvio nel fine settimana</strong>.',
		},
		{
			icon: 'shield',
			title: 'Dati e cloud',
			text: 'Home Assistant può restare <strong>interamente in locale</strong>; Homey usa il <strong>cloud Athom</strong> per l’app da remoto (vedi policy Homey).',
		},
		{
			icon: 'puzzle',
			title: 'Protocolli',
			text: 'Green = hub software, spesso con chiavetta Zigbee USB; Homey Pro integra le <strong>radio</strong> e supporta Z-Wave, Thread e Matter secondo le specifiche Athom.',
		},
		{
			icon: 'family',
			title: 'Chi usa l’app',
			text: 'Homey è più <strong>immediata per tutta la famiglia</strong>; Home Assistant richiede spesso un <strong>referente tecnico in casa</strong> per le integrazioni.',
		},
	],
	productsTitle: 'Le due centraline a confronto',
	productsIntro:
		'Riferimenti di prezzo su Amazon.it: Home Assistant Green e Homey Pro 2026 (schede verificate su questo sito).',
	products: [
		{
			id: 'home-assistant-green',
			name: 'Home Assistant Green',
			kicker: 'Nabu Casa · appliance HA OS',
			asin: 'B0CXVKSG19',
			image: '/images/products/home-assistant-green.webp',
			imageAlt: 'Box Home Assistant Green',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Hobbisti e famiglie con dimestichezza tecnica che vogliono HA OS pronto da collegare senza assemblare un Raspberry Pi.',
			strengths:
				'Ecosistema Home Assistant, automazioni locali, nessun costo di licenza per il nucleo software.',
			toKnow:
				'Zigbee e Z-Wave spesso via USB in aggiunta; curva di apprendimento più ripida di un’app unica tutto in uno.',
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · Flows, multiprotocollo',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Box Homey Pro 2026',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Chi vuole centralizzare sensori, tapparelle e riscaldamento senza editor YAML.',
			strengths:
				'Zigbee, Z-Wave, Matter, Thread, Wi-Fi, infrarossi — Flows e Advanced Flows, app mobili curate.',
			toKnow:
				'Budget hub più alto del solo Green; alcune integrazioni cloud dipendono dal modello Athom.',
		},
	],
	faqTitle: 'Domande frequenti — Home Assistant o Homey Pro?',
	faq: [
		{
			question: 'Si può migrare da Homey a Home Assistant più avanti?',
			answerHtml:
				'Sì, spesso dispositivo per dispositivo; prevedi <strong>tempo per riassociare</strong> Zigbee e Z-Wave.',
		},
		{
			question: 'Il Green basta senza Raspberry Pi?',
			answerHtml:
				'Sì: è un <strong>appliance con HA OS</strong>. Vedi anche <a href="/it/domotica/home-assistant-green-vs-raspberry-pi-5/">Green vs Pi 5</a>.',
		},
		{
			question: 'Homey Pro richiede un abbonamento?',
			answerHtml:
				'I <strong>Flows di base</strong> funzionano senza abbonamento; le funzioni cloud avanzate possono evolvere secondo Athom.',
		},
		{
			question: 'E la Homey Pro mini?',
			answerHtml:
				'Più compatta e con meno radio; vedi il nostro confronto <a href="/it/domotica/homey-pro-vs-homey-pro-mini/">Homey Pro vs mini</a> se il budget è stretto.',
		},
	],
	readAlsoTitle: 'Da leggere anche',
	readAlso: [
		{
			title: 'Home Assistant, Jeedom o Homey',
			href: '/it/domotica/home-assistant-jeedom-homey-quale-sistema/',
			text: 'Panorama delle centraline.',
			image: '/images/domotique/homey/homey-pro-boite.webp',
		},
		{
			title: 'Iniziare con la domotica',
			href: '/it/domotica/come-iniziare/',
			text: 'Primi sensori e protocolli.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Prova Homey Pro',
			href: '/it/domotica/test-homey-pro-unboxing-installazione/',
			text: 'Unboxing e installazione a casa nostra.',
			image: '/images/models/homey-pro-2026.webp',
		},
		{
			title: 'Green vs Raspberry Pi 5',
			href: '/it/domotica/home-assistant-green-vs-raspberry-pi-5/',
			text: 'Hardware per far girare Home Assistant.',
			image: '/images/products/home-assistant-green.webp',
		},
	],
};