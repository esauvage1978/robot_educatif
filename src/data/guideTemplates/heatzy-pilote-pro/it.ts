import type { GuideTemplate } from '../types';

/** Prova sul campo del Heatzy Pilote Pro, italiano. Homey Pro (2026): ASIN B0G1ZJHG9Y verificato su amazon.it via Creators API (30/11/2026). */
export const heatzyPiloteProIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Domotica', href: '/it/domotica/' },
		{ label: 'Prova Heatzy Pilote Pro' },
	],
	h1: 'Prova del Heatzy Pilote Pro: 3 radiatori a filo pilota connessi e gestiti da Homey Pro',
	lede:
		"Ho installato tre termostati Heatzy Pilote Pro sui miei radiatori elettrici Blyss, poi li ho aggiunti al mio Homey Pro. Installazione, abbinamento, app e un Advanced Flow creato dall'IA di Homey: ecco cosa è successo davvero a casa, compreso un filo pilota mai collegato.",
	authorRole: 'Prova la domotica a casa, in famiglia',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'Termostato Heatzy Pilote Pro bianco fissato al muro sopra un radiatore elettrico Blyss, schermo acceso.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			"Il <strong>Heatzy Pilote Pro</strong> si è installato <strong>in modo semplice e rapido</strong> sui miei tre radiatori a filo pilota, senza competenze particolari: corrente staccata, tre fili da collegare, abbinamento Wi-Fi. Aggiunge una sonda di temperatura, uno schermo e il rilevamento di presenza, e compare in <strong>Homey Pro</strong> con temperatura impostata e misurata. L'unico vero requisito: un radiatore con filo pilota (<em>fil pilote</em>) <strong>davvero collegato</strong>. È uno standard francese: controllate prima il vostro radiatore.",
		ctaLabel: 'Vedi i prodotti provati',
		ctaHref: '#modeles',
	},
	pointsTitle: 'I 4 punti da verificare',
	pointsIntro: 'Prima di ordinare, queste quattro verifiche evitano le sorprese che ho incontrato o evitato.',
	points: [
		{
			icon: 'puzzle',
			title: 'Un filo pilota… davvero collegato',
			text:
				"Il modulo comanda il radiatore tramite il filo pilota (il filo nero). Su uno dei miei radiatori quel filo finiva in un piccolo morsetto senza raggiungere l'alimentazione: non serviva a nulla. Staccate il radiatore e controllate prima di comprare.",
		},
		{
			icon: 'clock',
			title: 'Wi-Fi pronto prima dell’abbinamento',
			text:
				"L'abbinamento parte con una pressione di 5 secondi sul pulsante più a sinistra, e la finestra dura 60 secondi. Tenete a portata di mano la password Wi-Fi. Heatzy richiede una rete Wi-Fi a 2,4 GHz.",
		},
		{
			icon: 'shield',
			title: 'Corrente staccata e collegamenti saldi',
			text:
				"Si lavora sui 230 V: interruttore abbassato, poi fase, neutro e filo pilota. Ho sostituito il mammut nero con tre morsetti Wago. Nel dubbio, chiamate un elettricista.",
		},
		{
			icon: 'learn',
			title: 'La vostra centralina domotica',
			text:
				"In Homey Pro i moduli passano dall'app comunitaria Heatzy, che usa l'API cloud di Heatzy: serve Internet e, secondo il suo sviluppatore, non funziona con Homey Bridge.",
		},
	],
	productsTitle: 'I prodotti di questa prova',
	productsIntro:
		"Il termostato provato e la centralina che lo gestisce a casa mia. Il Heatzy Pilote Pro non è venduto su Amazon al momento della prova: il link porta al negozio ufficiale Heatzy (Francia), senza affiliazione.",
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · termostato Wi-Fi per radiatori a filo pilota',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro collegato accanto a un radiatore Blyss, schermo acceso, con due cacciaviti a terra',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				"Le case con radiatori elettrici a filo pilota (diffusi in Francia), per regolare la temperatura stanza per stanza dall'app Heatzy o da una centralina domotica.",
			strengths:
				"Sonda di temperatura, schermo touch, rilevamento di presenza, programmazione, modalità Boost e vacanza (scheda Heatzy). Installazione semplice, app gratuita senza abbonamento, mini istruzioni stampate sul retro del modulo.",
			toKnow:
				"Funziona solo con un filo pilota (altrimenti Heatzy propone il Pilote Relais). Solo Wi-Fi a 2,4 GHz. Tre moduli forniti da Heatzy per questa prova.",
			shop: {
				label: 'heatzy.com',
				url: 'https://heatzy.com/products/heatzy-pilote-pro',
				price: '79,00 €',
				date: '30/11/2026',
			},
		},
		{
			id: 'homey-pro-2026',
			name: 'Homey Pro (2026)',
			kicker: 'Athom · centralina domotica multiprotocollo',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Centralina domotica Homey Pro (2026) di Athom',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Chi vuole riunire riscaldamento, luci, prese e sensori in una sola app, con Flow e Advanced Flow.',
			strengths:
				"Z-Wave Plus, Zigbee, Matter, Thread, Wi-Fi, BLE, 433 MHz e infrarossi. È lei che gestisce i miei tre Heatzy ed esegue l'Advanced Flow giorno e notte.",
			toKnow: "Un investimento più importante di un termostato. Per Heatzy, l'integrazione passa da un'app comunitaria e dal cloud Heatzy.",
		},
	],
	faqTitle: 'Domande frequenti',
	faq: [
		{
			question: 'Il Heatzy Pilote Pro funziona senza filo pilota?',
			answerHtml:
				"No. Invia i suoi comandi tramite il filo pilota del radiatore. Se il vostro radiatore non ce l'ha, Heatzy indica il suo convertitore Heatzy Pilote Relais. E se il filo c'è, verificate che sia davvero collegato: su uno dei miei radiatori non lo era.",
		},
		{
			question: 'Serve un elettricista?',
			answerHtml:
				"Da me l'installazione è stata semplice e rapida, senza competenze particolari: interruttore abbassato, radiatore staccato, mammut sostituito da tre Wago, poi fase, neutro e filo pilota collegati. Se non vi sentite a vostro agio con i 230 V, affidatevi a un elettricista.",
		},
		{
			question: 'C’è un abbonamento?',
			answerHtml: "No. Secondo Heatzy l'app è gratuita e senza abbonamento. Non ho pagato nulla in più per gestire i tre moduli.",
		},
		{
			question: 'Si può gestire il Heatzy Pilote Pro con Homey?',
			answerHtml:
				"Sì, con un Homey Pro e l'app comunitaria Heatzy dell'App Store Homey. I miei tre moduli sono stati rilevati e aggiunti, con temperatura impostata e misurata. Ho anche fatto creare un Advanced Flow all'IA di Homey, come nel mio articolo su un <a href=\"/it/domotica/agente-ia-homey-chiave-api-advanced-flow/\">agente IA con chiave API Homey</a>.",
		},
		{
			question: 'Quanto consuma?',
			answerHtml:
				"Non ho ancora abbastanza esperienza: durante la prova Homey mostrava 0 W perché il radiatore non scaldava (la stanza era già più calda della temperatura impostata). Aggiornerò questo articolo con le misure dopo qualche settimana di riscaldamento.",
		},
	],
	readAlsoTitle: 'Leggi anche',
	readAlso: [
		{
			title: 'Un agente IA crea i miei Advanced Flow Homey',
			href: '/it/domotica/agente-ia-homey-chiave-api-advanced-flow/',
			text: 'Una chiave API Homey affidata a un agente IA, e cosa controllo dopo ogni flow.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Prova Homey Pro: unboxing e installazione',
			href: '/it/domotica/test-homey-pro-unboxing-installazione/',
			text: 'La centralina che gestisce i miei radiatori, dalla scatola ai primi dispositivi.',
			image: '/images/blog-thumbnails/test-homey-pro-deballage-installation.webp',
		},
		{
			title: 'Sezione domotica',
			href: '/it/domotica/',
			text: 'Tutte le nostre prove e guide di domotica: centraline, sensori, automazioni.',
			image: '/images/blog-thumbnails/premieres-automatisations-domotique.webp',
		},
	],
};
