import type { GuideTemplate } from '../types';

/** Prueba real del Heatzy Pilote Pro, español. Homey Pro (2026): ASIN B0G1ZJHG9Y verificado en amazon.es vía Creators API (30/11/2026). */
export const heatzyPiloteProEs: GuideTemplate = {
	breadcrumb: [
		{ label: 'Inicio', href: '/es/' },
		{ label: 'Domótica', href: '/es/domotica/' },
		{ label: 'Prueba Heatzy Pilote Pro' },
	],
	h1: 'Prueba del Heatzy Pilote Pro: 3 radiadores con hilo piloto conectados y gestionados con Homey Pro',
	lede:
		'He instalado tres termostatos Heatzy Pilote Pro en mis radiadores eléctricos Blyss y los he añadido a mi Homey Pro. Instalación, emparejamiento, app y un Advanced Flow creado por la IA de Homey: esto es lo que pasó de verdad en casa, incluido un hilo piloto que nunca se había conectado.',
	authorRole: 'Prueba domótica en casa, en familia',
	illustration: {
		src: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
		srcSmall: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-720.webp',
		width: 1200,
		height: 904,
		alt: 'Termostato Heatzy Pilote Pro blanco fijado a la pared sobre un radiador eléctrico Blyss, pantalla encendida.',
	},
	answer: {
		title: 'La respuesta en 30 segundos',
		html:
			'El <strong>Heatzy Pilote Pro</strong> se instaló <strong>de forma sencilla y rápida</strong> en mis tres radiadores con hilo piloto, sin conocimientos especiales: cortar la corriente, conectar tres cables y emparejar por wifi. Añade una sonda de temperatura, una pantalla y detección de presencia, y aparece en <strong>Homey Pro</strong> con la temperatura de consigna y la medida. El único requisito real: un radiador con hilo piloto (<em>fil pilote</em>) <strong>realmente conectado</strong>. Es un estándar francés: compruebe antes su radiador.',
		ctaLabel: 'Ver el material probado',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Los 4 puntos que conviene comprobar',
	pointsIntro: 'Antes de pedirlo, estas cuatro comprobaciones evitan las sorpresas que encontré o esquivé.',
	points: [
		{
			icon: 'puzzle',
			title: 'Un hilo piloto… realmente conectado',
			text:
				'El módulo controla el radiador a través del hilo piloto (el cable negro). En uno de mis radiadores ese cable acababa en una pequeña regleta sin llegar a la alimentación: no servía para nada. Descuelgue el radiador y mire antes de comprar.',
		},
		{
			icon: 'clock',
			title: 'El wifi listo antes de emparejar',
			text:
				'El emparejamiento empieza con una pulsación de 5 segundos en el botón situado más a la izquierda, y la ventana dura 60 segundos. Tenga a mano la contraseña del wifi. Heatzy exige una red wifi de 2,4 GHz.',
		},
		{
			icon: 'shield',
			title: 'Cortar la corriente y apretar bien',
			text:
				'Se trabaja con 230 V: diferencial bajado y luego fase, neutro e hilo piloto. Sustituí la regleta negra por tres conectores Wago. Si tiene dudas, llame a un electricista.',
		},
		{
			icon: 'learn',
			title: 'Su centralita domótica',
			text:
				'En Homey Pro, los módulos pasan por la app comunitaria Heatzy, que usa la API en la nube de Heatzy: necesita Internet y, según su desarrollador, no funciona con Homey Bridge.',
		},
	],
	productsTitle: 'El material de esta prueba',
	productsIntro:
		'El termostato probado y la centralita que lo gestiona en mi casa. El Heatzy Pilote Pro no se vende en Amazon en el momento de la prueba: el enlace lleva a la tienda oficial de Heatzy (Francia), sin afiliación.',
	products: [
		{
			id: 'heatzy-pilote-pro',
			name: 'Heatzy Pilote Pro',
			kicker: 'Heatzy · termostato wifi para radiadores con hilo piloto',
			image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-produit.webp',
			imageAlt: 'Heatzy Pilote Pro conectado junto a un radiador Blyss, pantalla encendida, con dos destornilladores en el suelo',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Viviendas con radiadores eléctricos con hilo piloto (habituales en Francia), para ajustar la temperatura habitación por habitación desde la app Heatzy o una centralita domótica.',
			strengths:
				'Sonda de temperatura, pantalla táctil, detección de presencia, programación, modos Boost y vacaciones (ficha de Heatzy). Instalación sencilla, app gratuita sin suscripción, mini guía impresa en la parte trasera del módulo.',
			toKnow:
				'Solo funciona con hilo piloto (si no, Heatzy propone el Pilote Relais). Solo wifi de 2,4 GHz. Heatzy cedió tres módulos para esta prueba.',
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
			kicker: 'Athom · centralita domótica multiprotocolo',
			asin: 'B0G1ZJHG9Y',
			image: '/images/models/homey-pro-2026.webp',
			imageAlt: 'Centralita domótica Homey Pro (2026) de Athom',
			imageWidth: 800,
			imageHeight: 600,
			forWho: 'Quien quiera reunir calefacción, luces, enchufes y sensores en una sola app, con Flows y Advanced Flows.',
			strengths:
				'Z-Wave Plus, Zigbee, Matter, Thread, wifi, BLE, 433 MHz e infrarrojos. Es la que gestiona mis tres Heatzy y ejecuta el Advanced Flow de día y de noche.',
			toKnow: 'Una inversión mayor que un termostato. Para Heatzy, la integración pasa por una app comunitaria y la nube de Heatzy.',
		},
	],
	faqTitle: 'Preguntas frecuentes',
	faq: [
		{
			question: '¿Funciona el Heatzy Pilote Pro sin hilo piloto?',
			answerHtml:
				'No. Envía sus órdenes por el hilo piloto del radiador. Si su radiador no lo tiene, Heatzy remite a su convertidor Heatzy Pilote Relais. Y si el cable existe, compruebe que está realmente conectado: en uno de mis radiadores no lo estaba.',
		},
		{
			question: '¿Hace falta un electricista?',
			answerHtml:
				'En mi caso, la instalación fue sencilla y rápida, sin conocimientos especiales: diferencial bajado, radiador descolgado, regleta sustituida por tres Wago y luego fase, neutro e hilo piloto conectados. Si no se siente cómodo con 230 V, recurra a un electricista.',
		},
		{
			question: '¿Hay suscripción?',
			answerHtml: 'No. Según Heatzy, la app es gratuita y no requiere suscripción. No he pagado nada más por gestionar los tres módulos.',
		},
		{
			question: '¿Se puede controlar el Heatzy Pilote Pro con Homey?',
			answerHtml:
				'Sí, con un Homey Pro y la app comunitaria Heatzy de la App Store de Homey. Mis tres módulos se detectaron y añadieron, con consigna y temperatura. También pedí a la IA de Homey un Advanced Flow, como en mi artículo sobre un <a href="/es/domotica/agente-ia-homey-clave-api-advanced-flow/">agente de IA con clave API de Homey</a>.',
		},
		{
			question: '¿Cuánto consume?',
			answerHtml:
				'Aún no tengo perspectiva suficiente: durante la prueba, Homey mostraba 0 W porque el radiador no calentaba (la habitación ya estaba por encima de la consigna). Actualizaré este artículo con mediciones tras unas semanas de calefacción.',
		},
	],
	readAlsoTitle: 'Lee también',
	readAlso: [
		{
			title: 'Un agente de IA crea mis Advanced Flows de Homey',
			href: '/es/domotica/agente-ia-homey-clave-api-advanced-flow/',
			text: 'Una clave API de Homey confiada a un agente de IA, y lo que compruebo tras cada flow.',
			image: '/images/blog-thumbnails/agent-ia-homey-cle-api-advanced-flow.webp',
		},
		{
			title: 'Prueba del Homey Pro: unboxing e instalación',
			href: '/es/domotica/test-homey-pro-unboxing-instalacion/',
			text: 'La centralita que gestiona mis radiadores, de la caja a los primeros dispositivos.',
			image: '/images/blog-thumbnails/test-homey-pro-deballage-installation.webp',
		},
		{
			title: 'Sección de domótica',
			href: '/es/domotica/',
			text: 'Todas nuestras pruebas y guías de domótica: centralitas, sensores, automatizaciones.',
			image: '/images/blog-thumbnails/premieres-automatisations-domotique.webp',
		},
	],
};
