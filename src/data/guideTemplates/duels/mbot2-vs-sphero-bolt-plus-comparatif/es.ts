import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroEs: GuideTemplate = {
	breadcrumb: [
		{ label: 'Inicio', href: '/es/' },
		{ label: 'Comparativas', href: '/es/mejor-robot-programable-para-ninos/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: ¿qué robot programable elegir en 2026?',
	lede:
		'Dos filosofías: el mBot2 de Makeblock, robot que se monta con placa CyberPi y Python, frente al Sphero BOLT+, esfera resistente al agua que se programa con bloques y sensores integrados. Presupuesto, edad y objetivos pedagógicos no son los mismos: este duelo te ayuda a decidir antes de Navidad o del nuevo curso.',
	authorRole: 'Redactor especializado en robots educativos y programación infantil',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Robot Makeblock mBot2 y esfera Sphero BOLT+ sobre un tapete de programación.',
	},
	answer: {
		title: 'La respuesta en 30 segundos',
		html:
			"<strong>Elige el mBot2</strong> si quieres un <strong>chasis que montar</strong>, <strong>sensores en el robot</strong>, el paso progresivo <strong>Scratch → Python</strong> con la <strong>CyberPi</strong> y un presupuesto en torno a <strong>168&nbsp;€</strong> en Amazon. <strong>Elige el Sphero BOLT+</strong> si priorizas una <strong>esfera lista para rodar</strong>, <strong>talleres lúdicos sin montaje</strong>, <strong>resistencia al agua</strong> y actividades de <strong>carrera y laberinto</strong> nada más sacarlo de la caja — asumiendo un precio de entrada más alto y menos extensiones mecánicas.",
		ctaLabel: 'Ver los dos modelos',
		ctaHref: '#modeles',
		ctaProductLabel: 'Ver el mBot2 en Amazon',
		ctaProductHref: '/go/az-es-05d92338de/',
	},
	pointsTitle: 'Los 4 puntos a comprobar',
	pointsIntro: 'Antes de comprar uno u otro, estos cuatro criterios evitan el robot equivocado en la estantería.',
	points: [
		{
			icon: 'learn',
			title: 'Edad y autonomía',
			text:
				'El mBot2 encaja mejor a partir de <strong>9–10 años</strong> (montaje, cables, proyectos más largos). El BOLT+ funciona desde <strong>8 años</strong> con bloques visuales y pilotaje inmediato en mesa o suelo.',
		},
		{
			icon: 'puzzle',
			title: 'Montaje o cero herramientas',
			text:
				'El mBot2 pide unos <strong>veinte minutos de montaje</strong>: interés pedagógico para entender motores y sensores. El Sphero va <strong>listo para usar</strong>: ideal para un taller corto o un regalo el mismo día.',
		},
		{
			icon: 'screen',
			title: 'Ecosistema de software',
			text:
				'Ambos usan <strong>bloques</strong>, pero el mBot2 se integra en <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero usa la <strong>app Sphero Edu</strong> centrada en la esfera — consulta también nuestra guía <a href="/es/software-mblock-cual-elegir/">qué software mBlock elegir</a>.',
		},
		{
			icon: 'battery',
			title: 'Presupuesto y vida útil',
			text:
				'El mBot2 sigue siendo la <strong>mejor relación extensiones / precio</strong> para un recorrido de ESO (mBuild, Python). El BOLT+ apuesta por la <strong>diversión inmediata</strong>; prevé pilas o carga y menos piezas mecánicas que personalizar.',
		},
	],
	productsTitle: 'Los dos robots comparados',
	productsIntro: 'Precios relevados en Amazon.es el 04/11/2026 para el mBot2; Sphero: familia BOLT en la ficha del sitio.',
	products: [
		{
			id: 'mbot2',
			name: 'Makeblock mBot2',
			kicker: 'Makeblock · CyberPi, Wi-Fi, Python',
			asin: 'B0919F9CKS',
			image: '/images/products/mbot2.webp',
			imageAlt: 'Robot educativo Makeblock mBot2',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Niños y adolescentes que quieren montar un robot, conectar sensores y avanzar hacia Python y proyectos IoT.',
			strengths:
				'Placa CyberPi con pantalla, ultrasonidos y seguidor de línea, ecosistema mBuild, programación Scratch y luego Python en mBlock 5.',
			toKnow:
				'El montaje y la primera conexión USB/Bluetooth requieren un adulto al principio; presupuesto más ajustado que el mBot v1 pero menos «juguete instantáneo» que una esfera.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · esfera programable resistente al agua',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Esfera Sphero BOLT+ sobre tapete de código de colores',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Familias y clases que quieren programar el movimiento de una esfera robusta, sin tornillos ni chasis, con retos de velocidad y sensores.',
			strengths:
				'Matriz LED, sensores de movimiento, actividades Sphero Edu, forma redonda que motiva a los más pequeños.',
			toKnow:
				'Pocas extensiones mecánicas; precio de entrada alto para un solo cuerpo de robot, y la continuidad pasa sobre todo por actividades digitales.',
		},
	],
	faqTitle: 'FAQ — ¿mBot2 o Sphero BOLT+?',
	faq: [
		{
			question: '¿Cuál es mejor para aprender Python?',
			answerHtml:
				'El <strong>mBot2</strong> con mBlock 5: modo Python en la CyberPi, sensores reales y proyectos del sitio Makeblock. El BOLT+ se queda sobre todo en bloques y actividades Sphero Edu.',
		},
		{
			question: '¿Hay que montar el robot uno mismo?',
			answerHtml:
				'Sí para el <strong>mBot2</strong> (chasis de aluminio, algunos tornillos). No para el <strong>Sphero BOLT+</strong>, cargado y listo para emparejar.',
		},
		{
			question: '¿Qué modelo para una clase de primaria?',
			answerHtml:
				'El <strong>BOLT+</strong> si te falta tiempo y quieres rodar al momento. El <strong>mBot2</strong> si tienes un proyecto de varias semanas con montaje y sensores.',
		},
		{
			question: '¿Los dos funcionan en tablet?',
			answerHtml:
				'Sphero Edu y mBlock ofrecen apps móviles; para el firmware del mBot2, la <strong>aplicación de escritorio</strong> sigue siendo la más fiable — ver <a href="/es/software-mblock-cual-elegir/">nuestro comparativo de software</a>.',
		},
	],
	readAlsoTitle: 'Sigue leyendo',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/es/mbot-vs-mbot2/',
			text: 'Si aún dudas entre generaciones Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot programable a los 10 años',
			href: '/es/robot-programable-10-anos/',
			text: 'Más ideas de edad en torno al mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: '¿Qué software mBlock?',
			href: '/es/software-mblock-cual-elegir/',
			text: 'App, web o Python para conectar el mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Guía de robots programables 2026',
			href: '/es/mejor-robot-programable-para-ninos/',
			text: 'Panorama por tramo de edad.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};