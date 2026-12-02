import type { GuideTemplate } from '../types';

export const logicielMblockEs: GuideTemplate = {
	breadcrumb: [
		{ label: 'Inicio', href: '/es/' },
		{ label: 'Makeblock', href: '/es/marca-makeblock/' },
		{ label: '¿Qué software mBlock para mBot?' },
	],
	h1: 'mBlock 5, app o Python: ¿qué software para el mBot?',
	lede:
		'¿Dudas entre la app de escritorio, mBlock en el navegador o el editor Python? Comparamos las tres vías según el ordenador, los permisos de administrador y el robot Makeblock conectado (mBot, mBot2, CyberPi…).',
	authorRole: 'Escribe sobre robótica educativa y competencias digitales infantiles',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Niño y adulto con mBlock 5 en pantalla y un robot mBot Makeblock en la mesa.',
	},
	answer: {
		title: 'La respuesta en 30 segundos',
		html:
			'Para un <strong>robot real</strong> (USB, firmware, carga fiable) instala la <strong>app mBlock 5</strong> — <a href="/es/instalar-mblock-5-windows/">guía Windows</a> y <a href="/es/descargar-mblock-5-gratis/">descarga</a>. En <strong>PC bloqueado o Chromebook</strong>: <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank">ide.mblock.cc</a> (<a href="/es/mblock-online-sin-instalar/">mBlock en línea</a>). El <strong>Python</strong> cuando los bloques ya se entienden — a menudo con <strong>mBot2</strong> o <strong>CyberPi</strong>.',
		ctaLabel: 'Robots compatibles',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Los 4 puntos a comprobar',
	pointsIntro: 'Antes de descargar un gigabyte o montar un taller, estos cuatro filtros evitan la mayoría de atascos.',
	points: [
		{ icon: 'screen', title: '¿Pantalla o robot de verdad?', text: 'App y navegador comparten bloques, pero no equivalen cuando un mBot debe moverse. Sin hardware basta la IDE web; con robot, instala la app.' },
		{ icon: 'puzzle', title: 'Permisos de administrador', text: 'En Windows suelen hacer falta drivers CH340 y SmartScreen. Si el centro bloquea instalaciones, quédate en la web y carga por USB solo cuando haga falta.' },
		{ icon: 'battery', title: 'USB antes que Bluetooth', text: 'El Bluetooth en el navegador sigue siendo caprichoso. Al principio el cable ahorra frustraciones — <a href="/es/mblock-bluetooth-solucion/">solución Bluetooth</a>.' },
		{ icon: 'learn', title: 'Nivel Python', text: 'El modo texto exige bucles, variables y sensores claros en bloques. Con mBot2/CyberPi suele llegar hacia los 10–12 años.' },
	],
	productsTitle: 'Tres plataformas Makeblock para mBlock',
	productsIntro: 'ASIN ya verificados para Amazon.es en este sitio. Precio del día con fecha del último relevamiento automático.',
	products: [
		{ id: 'mbot2', name: 'Makeblock mBot2', kicker: 'Makeblock · bloques y Python, Wi-Fi', asin: 'B0919F9CKS', image: '/images/products/mbot2.webp', imageAlt: 'Robot mBot2 Makeblock con CyberPi', imageWidth: 600, imageHeight: 600, forWho: 'Niños de unos 10 años que encadenan bloques y primeras líneas Python en el mismo robot.', strengths: 'CyberPi con pantalla, sensores, extensiones mBuild, Scratch y Python en mBlock 5.', toKnow: 'Presupuesto mayor que mBot v1; Python tiene sentido tras dominar bloques.' },
		{ id: 'mbot', name: 'Makeblock mBot (v1.1)', kicker: 'Makeblock · referencia 8–12 años', asin: 'B07XR98YYQ', image: '/images/products/mbot.webp', imageAlt: 'Robot Makeblock mBot', imageWidth: 600, imageHeight: 600, forWho: 'Primer robot para montar y programar con bloques.', strengths: 'Montaje corto, línea y ultrasonidos, muchos tutoriales mBlock aquí.', toKnow: 'Sin pantalla en el robot; USB o Bluetooth según el kit.' },
		{ id: 'cyberpi', name: 'Makeblock CyberPi', kicker: 'Makeblock · placa IoT y Python', asin: 'B0BBZY9L59', image: '/images/products/cyberpi.webp', imageAlt: 'Placa CyberPi Makeblock', imageWidth: 600, imageHeight: 600, forWho: 'Proyectos de sensores e IoT sin chasis mBot o misma familia que el mBot2.', strengths: 'Pantalla, Wi-Fi, botones y sensores; mismos bloques y Python que mBot2.', toKnow: 'No rueda sola: elige mBot2 si quieres un vehículo.' },
	],
	faqTitle: 'FAQ',
	faq: [
		{ question: '¿Debo quedarme con una sola versión de mBlock?', answerHtml: 'No: <strong>app</strong> en el PC del robot, <strong>web</strong> en equipos bloqueados, <strong>Python</strong> cuando se explican los bloques. Ver <a href="/es/mblock-vs-scratch/">mBlock vs Scratch</a>.' },
		{ question: '¿Basta mBlock en línea para un mBot real?', answerHtml: 'Para demo en pantalla, sí. Para firmware y cargas estables, mejor la app — <a href="/es/mblock-online-sin-instalar/">mBlock en línea</a> y <a href="/es/mblock-bluetooth-solucion/">Bluetooth</a>.' },
		{ question: '¿Qué es «Live» y «cargar»?', answerHtml: 'En <strong>Live</strong> el programa suele ejecutarse conectado. <strong>Cargar</strong> lo guarda en la placa para ejecutarlo sin cable.' },
		{ question: '¿mBlock 5 sustituye a mBlock 3?', answerHtml: 'Los tutoriales recientes usan <strong>mBlock 5</strong> (interfaz tipo Scratch 3). Retoma <a href="/es/primeros-pasos-mblock-5/">primeros pasos mBlock 5</a> si hace falta.' },
		{ question: '¿Minecraft y mBlock son lo mismo?', answerHtml: '<strong>No.</strong> Minecraft es un juego. mBlock es el software Makeblock. Añade <strong>Makeblock</strong> o <strong>mBot</strong> a la búsqueda.' },
		{ question: 'Faltan bloques de motor', answerHtml: 'Declara el modelo en la biblioteca Makeblock: <a href="/es/instalar-bloques-mbot/">instalar bloques mBot</a>.' },
	],
	readAlsoTitle: 'Sigue leyendo',
	readAlso: [
		{ title: 'mBlock en línea sin instalar', href: '/es/mblock-online-sin-instalar/', text: 'ide.mblock.cc en Chromebook.', image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp' },
		{ title: 'Instalar mBlock 5 en Windows', href: '/es/instalar-mblock-5-windows/', text: 'Descarga, driver CH340, USB.', image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp' },
		{ title: 'Primeros pasos en mBlock 5', href: '/es/primeros-pasos-mblock-5/', text: 'Dispositivo, conexión, bandera verde.', image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp' },
	],
};