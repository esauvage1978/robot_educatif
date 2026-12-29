import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroEs: GuideTemplate = {
	breadcrumb: [
		{ label: 'Inicio', href: '/es/' },
		{ label: 'Comparativas', href: '/es/mejor-robot-programable-para-ninos/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: ¿qué robot programable comprar en 2026?',
	lede:
		'El mBot2 de Makeblock es un robot para montar, con CyberPi y camino hacia Python; el BOLT+ de Sphero es una esfera resistente que se programa por bloques nada más sacarla de la caja. Edad, presupuesto y objetivos de aprendizaje no coinciden: esta guía te ayuda a elegir antes de las vacaciones o del nuevo curso.',
	authorRole: 'Escribe sobre robots educativos y programación infantil',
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
			'<strong>Elige el mBot2</strong> si quieres un <strong>kit para montar</strong>, <strong>sensores en el chasis</strong>, un camino claro <strong>Scratch → Python</strong> con la <strong>CyberPi</strong> y un precio en torno a <strong>175&nbsp;€</strong> en Amazon.es. <strong>Elige el Sphero BOLT+</strong> si prefieres una <strong>esfera lista para rodar</strong>, <strong>talleres cortos sin tornillos</strong>, <strong>resistencia al agua</strong> y juego de <strong>carreras y laberintos</strong> desde el primer momento — aceptando un precio de entrada más alto y menos ampliaciones mecánicas.',
		ctaLabel: 'Ver los dos modelos',
		ctaHref: '#modeles',
		ctaProductLabel: 'Ver el mBot2 en Amazon',
		ctaProductHref: '/go/az-es-05d92338de/',
	},
	pointsTitle: '4 puntos que conviene revisar',
	pointsIntro: 'Antes de comprar cualquiera de los dos robots, estas cuatro comprobaciones evitan el regalo equivocado.',
	points: [
		{
			icon: 'learn',
			title: 'Edad e independencia',
			text:
				'El mBot2 encaja mejor a partir de unos <strong>9–10 años</strong> (montaje, cables, proyectos más largos). El BOLT+ funciona desde los <strong>8 años</strong> con bloques visuales y conducción inmediata.',
		},
		{
			icon: 'puzzle',
			title: 'Montar o cero herramientas',
			text:
				'El mBot2 pide <strong>unos 20 minutos de montaje</strong>: útil para entender motores y sensores. Sphero está <strong>listo para emparejar</strong> en un taller de un día o como regalo sorpresa.',
		},
		{
			icon: 'screen',
			title: 'Ecosistema de software',
			text:
				'Ambos usan <strong>bloques</strong>, pero el mBot2 vive en <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero usa <strong>Sphero Edu</strong> alrededor de la esfera — ver <a href="/es/software-mblock-cual-elegir/">qué software mBlock elegir</a> para Makeblock.',
		},
		{
			icon: 'battery',
			title: 'Presupuesto y duración',
			text:
				'El mBot2 ofrece la <strong>mejor relación ampliación/precio</strong> para secundaria (mBuild, Python). El BOLT+ compra <strong>diversión inmediata</strong> con menos mejoras mecánicas.',
		},
	],
	productsTitle: 'Los dos robots, lado a lado',
	productsIntro: 'Precios de lista en Amazon.es comprobados en noviembre de 2026 para el mBot2 (unos 175 €); Sphero: familia BOLT en nuestra comparativa de producto.',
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
				'Placa CyberPi con pantalla, ultrasonidos y seguidor de línea, ecosistema mBuild, Scratch y luego Python en mBlock 5.',
			toKnow:
				'El primer montaje y el USB/Bluetooth piden un adulto; menos juguete instantáneo que una esfera que rueda.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · esfera programable resistente al agua',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero BOLT+ sobre un tapete de código de colores',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Familias y clases que quieren programar el movimiento de una esfera robusta sin montar un chasis.',
			strengths:
				'Matriz LED, sensores de movimiento, actividades Sphero Edu, forma rodante que motiva a los más pequeños.',
			toKnow:
				'Pocas ampliaciones mecánicas; precio de entrada alto para un solo cuerpo rodante y actividades posteriores sobre todo digitales.',
		},
	],
	faqTitle: 'FAQ — ¿mBot2 o Sphero BOLT+?',
	faq: [
		{
			question: '¿Cuál es mejor para aprender Python?',
			answerHtml:
				'El <strong>mBot2</strong> con mBlock 5: Python en la CyberPi con sensores reales. El BOLT+ se queda sobre todo en bloques y lecciones Sphero Edu.',
		},
		{
			question: '¿Hay que montar el robot?',
			answerHtml:
				'Sí con el <strong>mBot2</strong> (chasis de aluminio). No con el <strong>Sphero BOLT+</strong>: cargar y emparejar.',
		},
		{
			question: '¿Cuál para un aula de primaria?',
			answerHtml:
				'El <strong>BOLT+</strong> cuando el tiempo es corto. El <strong>mBot2</strong> para un proyecto de varias semanas con montaje y sensores.',
		},
		{
			question: '¿Los dos funcionan en tableta?',
			answerHtml:
				'Hay apps móviles para ambos; para el firmware del mBot2, la <strong>app de escritorio</strong> es la más fiable — ver <a href="/es/software-mblock-cual-elegir/">nuestra guía de software</a>.',
		},
	],
	readAlsoTitle: 'También te puede interesar',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/es/mbot-vs-mbot2/',
			text: 'Si aún eliges entre generaciones Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Mejor robot a los 10 años',
			href: '/es/robot-programable-10-anos/',
			text: 'Más ideas por edad en torno al mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: '¿Qué software mBlock?',
			href: '/es/software-mblock-cual-elegir/',
			text: 'App, navegador o Python para conectar el mBot2.',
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
