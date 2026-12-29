import type { GuideTemplate } from '../../types';

export const thymioVsMbotIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Confronti', href: '/it/miglior-robot-programmabile-per-bambini/' },
		{ label: 'Thymio vs mBot' },
	],
	h1: 'Thymio II/III e Makeblock mBot: quale robot per scuola e casa?',
	lede:
		'Thymio (negozio ufficiale, 237 € IVA inclusa) e il mBot classico Makeblock (circa 90 € su Amazon) riassumono due filosofie: un robot svizzero ricchissimo di sensori con VPL e MicroPython, oppure un kit in alluminio da montare con mBlock. Questo confronto aiuta insegnanti e genitori a scegliere senza confondere età, software e budget.',
	authorRole: 'Scrive di robot educativi e programmazione per bambini',
	illustration: {
		src: '/images/products/mbot.webp',
		srcSmall: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Makeblock mBot classico, robot educativo con telaio in alluminio.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			"<strong>Scegli Thymio</strong> (III o II di seconda mano) se punti alla <strong>scuola primaria e alla prima media</strong>, a <strong>tanti sensori già pronti</strong>, al <strong>VPL</strong> e a <strong>MicroPython</strong> senza passare da Amazon, con un budget intorno a <strong>237&nbsp;€</strong> da Mobsya. <strong>Scegli il mBot classico</strong> se vuoi un <strong>montaggio Makeblock</strong>, <strong>mBlock</strong>, un prezzo d’ingresso vicino ai <strong>90&nbsp;€</strong> e molti tutorial sul nostro sito.",
		ctaLabel: 'Vedi i modelli',
		ctaHref: '#modeles',
		ctaProductLabel: 'Vedi il mBot su Amazon',
		ctaProductHref: '/go/az-it-0ad7cc089e/',
	},
	pointsTitle: 'I 4 punti da verificare',
	pointsIntro: 'Prima di ordinare da Mobsya o su Amazon, controlla questi quattro punti.',
	points: [
		{
			icon: 'learn',
			title: 'Fascia d’età',
			text: 'Thymio è pensato per la <strong>primaria</strong> e l’inizio della secondaria di primo grado; il mBot conviene da <strong>8–10 anni</strong> con montaggio e blocchi mBlock.',
		},
		{
			icon: 'puzzle',
			title: 'Dove acquistare',
			text: 'Thymio: <strong>negozio ufficiale thymio.org</strong> (non lo proponiamo su Amazon). mBot: <strong>Amazon</strong> e rivenditori Makeblock — link nella nostra scheda prodotto.',
		},
		{
			icon: 'screen',
			title: 'Software',
			text: 'Thymio Suite (VPL, blocchi, Aseba). mBot: <strong>mBlock 5</strong> — vedi <a href="/it/software-mblock-quale-scegliere/">quale software scegliere</a>.',
		},
		{
			icon: 'family',
			title: 'Pedagogia',
			text: 'Thymio eccelle in <strong>comportamenti e sensori</strong>. Il mBot nel <strong>robot mobile modulare</strong> e come passo verso mBot2 e CyberPi.',
		},
	],
	productsTitle: 'Thymio e mBot a confronto',
	productsIntro:
		'Prezzo del mBot su Amazon.it al 04/11/2026; Thymio 237 € IVA inclusa (articolo Thymio 3, ottobre 2026).',
	products: [
		{
			id: 'thymio',
			name: 'Thymio III',
			kicker: 'Mobsya · sensori, VPL, MicroPython',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
			imageAlt: 'Illustrazione robot Thymio',
			imageWidth: 600,
			imageHeight: 400,
			forWho:
				'Classi elementari e famiglie che cercano un robot molto ricco di sensori senza acquistarlo su Amazon.',
			strengths:
				'Prossimità, suolo, luce, microfono, VPL tattile, suite Thymio e MicroPython per la terza media.',
			toKnow:
				'Prezzo d’ingresso più alto del mBot; solo dal negozio ufficiale — tempi di consegna da verificare.',
			shop: {
				label: 'thymio.org',
				url: 'https://www.thymio.org/',
				price: '237,00 € IVA incl.',
				date: '28/10/2026',
			},
		},
		{
			id: 'mbot',
			name: 'Makeblock mBot (v1.1)',
			kicker: 'Makeblock · primo robot da montare',
			asin: 'B07XR98YYQ',
			image: '/images/products/mbot.webp',
			imageAlt: 'Makeblock mBot classico',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Famiglie e scuole che iniziano con un robot da assemblare e mBlock, a budget contenuto.',
			strengths:
				'Telaio in alluminio, ultrasuoni, seguilinee, molti tutorial mBlock su robot-educatif.info.',
			toKnow:
				'Nessun display sul robot: il riscontro passa dal PC; meno sensori integrati di un Thymio.',
		},
	],
	faqTitle: 'Domande frequenti — Thymio o mBot?',
	faq: [
		{
			question: 'Thymio si trova su Amazon?',
			answerHtml:
				'Non nella nostra selezione: indichiamo il <strong>negozio ufficiale</strong> thymio.org a 237 € IVA inclusa.',
		},
		{
			question: 'Il mBot è superato rispetto al mBot2?',
			answerHtml:
				'No come <strong>primo acquisto economico</strong>: leggi <a href="/it/mbot-vs-mbot2/">mBot vs mBot2</a> se punti a Python e CyberPi.',
		},
		{
			question: 'Quale robot per una classe di quinta elementare?',
			answerHtml:
				'<strong>Thymio</strong> se il budget lo consente e l’insegnante conosce la suite. <strong>mBot</strong> per un percorso montaggio e mBlock meno costoso.',
		},
		{
			question: 'Si può programmare in Python?',
			answerHtml:
				'Thymio: <strong>MicroPython</strong>. mBot classico: soprattutto blocchi; Python arriva con <strong>mBot2</strong>.',
		},
	],
	readAlsoTitle: 'Da leggere anche',
	readAlso: [
		{
			title: 'Thymio 3 vs mBot2',
			href: '/it/thymio-3-recensione-prezzo-vs-mbot2/',
			text: 'Se esiti con la generazione Makeblock più recente.',
			image: '/images/blog-thumbnails/thymio-3-nouveautes-prix-avis-comparatif-mbot2.webp',
		},
		{
			title: 'mBot vs mBot2',
			href: '/it/mbot-vs-mbot2/',
			text: 'Salire di gamma nell’ecosistema Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot a 8 anni',
			href: '/it/robot-programmabile-8-anni/',
			text: 'Età tipica del primo mBot.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		},
		{
			title: 'Software mBlock',
			href: '/it/software-mblock-quale-scegliere/',
			text: 'Collegare il mBot al computer.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
	],
};