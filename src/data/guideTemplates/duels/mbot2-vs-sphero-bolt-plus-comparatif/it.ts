import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Confronti', href: '/it/miglior-robot-programmabile-per-bambini/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: quale robot programmabile scegliere nel 2026?',
	lede:
		'Due filosofie: il mBot2 Makeblock, robot da assemblare con scheda CyberPi e Python, contro lo Sphero BOLT+, sfera resistente all’acqua guidata da blocchi e sensori integrati. Budget, età e obiettivi didattici non coincidono: questo duello ti aiuta a scegliere prima di Natale o del nuovo anno scolastico.',
	authorRole: 'Scrive di robot educativi e programmazione per bambini',
	illustration: {
		src: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
		srcSmall: '/images/products/mbot2.webp',
		width: 1200,
		height: 800,
		alt: 'Robot Makeblock mBot2 e sfera Sphero BOLT+ su un tappeto di programmazione.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			"<strong>Scegli il mBot2</strong> se vuoi un <strong>telaio da montare</strong>, <strong>sensori sul robot</strong>, il passaggio progressivo <strong>Scratch → Python</strong> con <strong>CyberPi</strong> e un budget intorno a <strong>168&nbsp;€</strong> su Amazon. <strong>Scegli lo Sphero BOLT+</strong> se privilegi una <strong>sfera pronta a rotolare</strong>, <strong>laboratori ludici senza montaggio</strong>, <strong>resistenza all’acqua</strong> e attività di <strong>corsa e labirinto</strong> appena aperta la scatola — accettando un prezzo d’ingresso più alto e meno estensioni meccaniche.",
		ctaLabel: 'Vedi i due modelli',
		ctaHref: '#modeles',
		ctaProductLabel: 'Vedi mBot2 su Amazon',
		ctaProductHref: '/go/az-it-069dc3af6b/',
	},
	pointsTitle: 'I 4 punti da verificare',
	pointsIntro: 'Prima di acquistare l’uno o l’altro, questi quattro criteri evitano il robot sbagliato sullo scaffale.',
	points: [
		{
			icon: 'learn',
			title: 'Età e autonomia',
			text:
				'Il mBot2 conviene meglio da <strong>9–10 anni</strong> (montaggio, cavi, progetti più lunghi). Il BOLT+ si presta da <strong>8 anni</strong> con blocchi visivi e pilotaggio immediato su tavolo o pavimento.',
		},
		{
			icon: 'puzzle',
			title: 'Montaggio o zero attrezzi',
			text:
				'Il mBot2 richiede una <strong>ventina di minuti di montaggio</strong>: interesse pedagogico per capire motori e sensori. Lo Sphero è <strong>pronto all’uso</strong>: ideale per un laboratorio breve o un regalo all’ultimo momento.',
		},
		{
			icon: 'screen',
			title: 'Ecosistema software',
			text:
				'Entrambi usano i <strong>blocchi</strong>, ma il mBot2 si integra in <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero usa l’<strong>app Sphero Edu</strong> incentrata sulla sfera — vedi anche la nostra guida <a href="/it/software-mblock-quale-scegliere/">quale software mBlock scegliere</a>.',
		},
		{
			icon: 'battery',
			title: 'Budget e durata nel tempo',
			text:
				'Il mBot2 resta il <strong>miglior rapporto estensioni / prezzo</strong> per un percorso alle medie (mBuild, Python). Il BOLT+ punta sul <strong>piacere immediato</strong>; prevedi pile o ricarica e meno pezzi meccanici da personalizzare.',
		},
	],
	productsTitle: 'I due robot a confronto',
	productsIntro: 'Prezzi rilevati su Amazon.it il 04/11/2026 per mBot2; Sphero: famiglia BOLT sulla scheda del sito.',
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
				'Bambini e ragazzi che vogliono montare un robot, collegare sensori e salire verso Python e progetti IoT.',
			strengths:
				'Scheda CyberPi con display, ultrasuoni e seguilinee, ecosistema mBuild, Scratch e poi Python in mBlock 5.',
			toKnow:
				'Montaggio e primo collegamento USB/Bluetooth richiedono un adulto all’inizio; budget più stretto del mBot v1 ma meno «gioco istantaneo» di una sfera.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · sfera programmabile impermeabile',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sfera Sphero BOLT+ su tappeto a codice colore',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Famiglie e classi che vogliono programmare il movimento di una sfera robusta, senza viti né telaio, con sfide di velocità e sensori.',
			strengths:
				'Matrice LED, sensori di movimento, attività Sphero Edu, forma rotolante motivante per i più piccoli.',
			toKnow:
				'Poche estensioni meccaniche; prezzo d’ingresso alto per un solo corpo robot, e il seguito passa soprattutto da attività digitali.',
		},
	],
	faqTitle: 'FAQ — mBot2 o Sphero BOLT+?',
	faq: [
		{
			question: 'Quale è migliore per imparare Python?',
			answerHtml:
				'Il <strong>mBot2</strong> con mBlock 5: modalità Python sulla CyberPi, sensori reali e progetti dal sito Makeblock. Il BOLT+ resta soprattutto su blocchi e attività Sphero Edu.',
		},
		{
			question: 'Bisogna montare il robot da soli?',
			answerHtml:
				'Sì per il <strong>mBot2</strong> (telaio in alluminio, qualche vite). No per lo <strong>Sphero BOLT+</strong>, consegnato carico e pronto per l’accoppiamento.',
		},
		{
			question: 'Quale modello per una classe elementare?',
			answerHtml:
				'Il <strong>BOLT+</strong> se manca tempo e vuoi rotolare subito. Il <strong>mBot2</strong> se hai un progetto su più settimane con montaggio e sensori.',
		},
		{
			question: 'Entrambi funzionano su tablet?',
			answerHtml:
				'Sphero Edu e mBlock hanno app mobili; per il firmware mBot2, l’<strong>applicazione desktop</strong> resta la più affidabile — vedi <a href="/it/software-mblock-quale-scegliere/">il nostro confronto software</a>.',
		},
	],
	readAlsoTitle: 'Da leggere anche',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/it/mbot-vs-mbot2/',
			text: 'Se esiti ancora tra le generazioni Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Robot programmabile a 10 anni',
			href: '/it/robot-programmabile-10-anni/',
			text: 'Altre idee per età intorno al mBot2.',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		},
		{
			title: 'Quale software mBlock?',
			href: '/it/software-mblock-quale-scegliere/',
			text: 'App, browser o Python per collegare il mBot2.',
			image: '/images/blog-thumbnails/logiciel-mblock-makeblock-mbot-quel-choisir.webp',
		},
		{
			title: 'Guida robot programmabili 2026',
			href: '/it/miglior-robot-programmabile-per-bambini/',
			text: 'Panoramica per fascia d’età.',
			image: '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp',
		},
	],
};