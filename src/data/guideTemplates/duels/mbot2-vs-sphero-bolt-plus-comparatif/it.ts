import type { GuideTemplate } from '../../types';

export const mbot2VsSpheroIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Confronti', href: '/it/miglior-robot-programmabile-per-bambini/' },
		{ label: 'mBot2 vs Sphero BOLT+' },
	],
	h1: 'mBot2 vs Sphero BOLT+: quale robot programmabile comprare nel 2026?',
	lede:
		'Il mBot2 di Makeblock è un robot da assemblare con CyberPi e un percorso verso Python; il BOLT+ di Sphero è una sfera robusta che si programma a blocchi appena tolta dalla scatola. Età, budget e obiettivi didattici cambiano: questa guida ti aiuta a scegliere prima delle vacanze o del nuovo anno scolastico.',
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
			'<strong>Scegli il mBot2</strong> se vuoi un <strong>kit da montare</strong>, <strong>sensori sul telaio</strong>, un percorso chiaro <strong>Scratch → Python</strong> con la <strong>CyberPi</strong> e un prezzo intorno ai <strong>170&nbsp;€</strong> su Amazon.it. <strong>Scegli lo Sphero BOLT+</strong> se preferisci una <strong>sfera pronta a rotolare</strong>, <strong>laboratori brevi senza viti</strong>, <strong>resistenza all’acqua</strong> e giochi di <strong>gara e labirinto</strong> subito — accettando un prezzo d’ingresso più alto e meno accessori meccanici.',
		ctaLabel: 'Vedi i due modelli',
		ctaHref: '#modeles',
		ctaProductLabel: 'Vedi il mBot2 su Amazon',
		ctaProductHref: '/go/az-it-069dc3af6b/',
	},
	pointsTitle: '4 punti da verificare',
	pointsIntro: 'Prima di acquistare uno dei due robot, questi quattro controlli evitano il regalo sbagliato.',
	points: [
		{
			icon: 'learn',
			title: 'Età e autonomia',
			text:
				'Il mBot2 conviene di più da circa <strong>9–10 anni</strong> (montaggio, cavi, progetti più lunghi). Il BOLT+ funziona dagli <strong>8 anni</strong> con blocchi visivi e guida immediata.',
		},
		{
			icon: 'puzzle',
			title: 'Montare o zero attrezzi',
			text:
				'Il mBot2 richiede <strong>circa 20 minuti di montaggio</strong>: utile per capire motori e sensori. Sphero è <strong>pronto da associare</strong> per un laboratorio di un giorno o un regalo a sorpresa.',
		},
		{
			icon: 'screen',
			title: 'Ecosistema software',
			text:
				'Entrambi usano i <strong>blocchi</strong>, ma il mBot2 vive in <strong>mBlock 5</strong> (firmware, Python, IoT). Sphero usa <strong>Sphero Edu</strong> intorno alla sfera — vedi <a href="/it/software-mblock-quale-scegliere/">quale software mBlock scegliere</a> per Makeblock.',
		},
		{
			icon: 'battery',
			title: 'Budget e durata',
			text:
				'Il mBot2 offre il <strong>miglior rapporto estensioni/prezzo</strong> per la scuola secondaria (mBuild, Python). Il BOLT+ compra <strong>divertimento immediato</strong> con meno upgrade meccanici.',
		},
	],
	productsTitle: 'I due robot affiancati',
	productsIntro: 'Prezzi di listino su Amazon.it verificati a novembre 2026 per il mBot2 (circa 170 €); Sphero: famiglia BOLT nella nostra panoramica prodotti.',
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
				'Bambini e ragazzi che vogliono montare un robot, collegare sensori e crescere verso Python e progetti IoT.',
			strengths:
				'Scheda CyberPi con display, ultrasuoni e seguilinee, ecosistema mBuild, Scratch e poi Python in mBlock 5.',
			toKnow:
				'Il primo montaggio e USB/Bluetooth richiedono un adulto; meno giocattolo immediato di una sfera che rotola.',
		},
		{
			id: 'sphero-bolt-plus',
			name: 'Sphero BOLT+',
			kicker: 'Sphero · sfera programmabile resistente all’acqua',
			asin: 'B07R7L98K1',
			image: '/images/blog/robots-educatif-plus-de-1000-euros-2026/sphero-bolt-plus-mat.jpg',
			imageAlt: 'Sphero BOLT+ su un tappeto a codice colore',
			imageWidth: 800,
			imageHeight: 600,
			forWho:
				'Famiglie e classi che vogliono programmare il movimento di una sfera robusta senza montare un telaio.',
			strengths:
				'Matrice LED, sensori di movimento, attività Sphero Edu, forma rotolante che motiva i più piccoli.',
			toKnow:
				'Poche estensioni meccaniche; prezzo d’ingresso alto per un solo corpo rotolante e attività successive soprattutto digitali.',
		},
	],
	faqTitle: 'FAQ — mBot2 o Sphero BOLT+?',
	faq: [
		{
			question: 'Quale è meglio per imparare Python?',
			answerHtml:
				'Il <strong>mBot2</strong> con mBlock 5: Python sulla CyberPi con sensori reali. Il BOLT+ resta soprattutto sui blocchi e sulle lezioni Sphero Edu.',
		},
		{
			question: 'Bisogna montare il robot?',
			answerHtml:
				'Sì per il <strong>mBot2</strong> (telaio in alluminio). No per lo <strong>Sphero BOLT+</strong>: ricaricare e associare.',
		},
		{
			question: 'Quale per una classe di primaria?',
			answerHtml:
				'Il <strong>BOLT+</strong> quando il tempo è poco. Il <strong>mBot2</strong> per un progetto di più settimane con montaggio e sensori.',
		},
		{
			question: 'Funzionano entrambi sul tablet?',
			answerHtml:
				'Esistono app mobili per entrambi; per il firmware del mBot2 l’<strong>app desktop</strong> è la più affidabile — vedi <a href="/it/software-mblock-quale-scegliere/">la nostra guida software</a>.',
		},
	],
	readAlsoTitle: 'Da leggere anche',
	readAlso: [
		{
			title: 'mBot vs mBot2',
			href: '/it/mbot-vs-mbot2/',
			text: 'Se stai ancora scegliendo tra le generazioni Makeblock.',
			image: '/images/blog-thumbnails/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants.webp',
		},
		{
			title: 'Miglior robot a 10 anni',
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
