import type { GuideTemplate } from '../types';

export const logicielMblockIt: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/it/' },
		{ label: 'Makeblock', href: '/it/marchio-makeblock/' },
		{ label: 'Quale software mBlock per mBot?' },
	],
	h1: 'mBlock 5, app o Python: quale software per mBot?',
	lede:
		'Dubbi tra app desktop, mBlock nel browser o editor Python? Confrontiamo le tre strade in base al computer, ai diritti amministratore e al robot Makeblock collegato (mBot, mBot2, CyberPi…).',
	authorRole: 'Scrive di robotica educativa e competenze digitali per bambini',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Bambino e adulto al tavolo con mBlock 5 sullo schermo e un robot mBot Makeblock.',
	},
	answer: {
		title: 'La risposta in 30 secondi',
		html:
			'Per un <strong>robot reale</strong> (USB, firmware, caricamento affidabile) installate l’<strong>app mBlock 5</strong> — <a href="/it/installare-mblock-5-windows/">guida Windows</a> e <a href="/it/scaricare-mblock-5-gratis/">download</a>. Su <strong>PC bloccato o Chromebook</strong>: <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank">ide.mblock.cc</a> (<a href="/it/mblock-online-senza-installazione/">mBlock online</a>). Il <strong>Python</strong> quando i blocchi sono chiari — spesso con <strong>mBot2</strong> o <strong>CyberPi</strong>.',
		ctaLabel: 'Robot compatibili',
		ctaHref: '#modeles',
	},
	pointsTitle: '4 punti da verificare',
	pointsIntro: 'Prima di scaricare un gigabyte o tenere un laboratorio, questi controlli evitano la maggior parte degli stalli.',
	points: [
		{ icon: 'screen', title: 'Solo schermo o robot vero?', text: 'App e browser condividono i blocchi, ma non sono equivalenti con un mBot che deve muoversi. Senza hardware basta l’IDE web; con robot serve l’app installata.' },
		{ icon: 'puzzle', title: 'Diritti amministratore', text: 'Su Windows servono spesso driver CH340 e SmartScreen. Se la scuola blocca tutto, restate sul web e fate pochi caricamenti USB da insegnante.' },
		{ icon: 'battery', title: 'USB prima del Bluetooth', text: 'Il Bluetooth nel browser resta instabile. All’inizio l’USB è più sicuro; il wireless dopo — <a href="/it/mblock-bluetooth-problemi/">problemi Bluetooth</a>.' },
		{ icon: 'learn', title: 'Livello Python', text: 'Il testo richiede cicli, variabili e sensori già capiti a blocchi. Con mBot2/CyberPi spesso si arriva verso 10–12 anni.' },
	],
	productsTitle: 'Tre piattaforme Makeblock per mBlock',
	productsIntro: 'ASIN già verificati per Amazon.it su questo sito. Prezzo del giorno con data dell’ultimo rilevamento automatico.',
	products: [
		{ id: 'mbot2', name: 'Makeblock mBot2', kicker: 'Makeblock · blocchi poi Python, Wi-Fi', asin: 'B0919F9CKS', image: '/images/products/mbot2.webp', imageAlt: 'Robot mBot2 Makeblock con CyberPi', imageWidth: 600, imageHeight: 600, forWho: 'Bambini da ~10 anni che passano da blocchi a prime righe Python sullo stesso robot.', strengths: 'CyberPi con schermo, sensori, estensioni mBuild, Scratch e Python in mBlock 5.', toKnow: 'Budget più alto del mBot v1; Python ha senso dopo i blocchi.' },
		{ id: 'mbot', name: 'Makeblock mBot (v1.1)', kicker: 'Makeblock · riferimento 8–12 anni', asin: 'B07XR98YYQ', image: '/images/products/mbot.webp', imageAlt: 'Robot mBot Makeblock', imageWidth: 600, imageHeight: 600, forWho: 'Primo robot da montare e programmare a blocchi.', strengths: 'Montaggio breve, linea e ultrasuoni, molti tutorial mBlock qui.', toKnow: 'Niente schermo sul robot; USB o Bluetooth a seconda del kit.' },
		{ id: 'cyberpi', name: 'Makeblock CyberPi', kicker: 'Makeblock · scheda IoT e Python', asin: 'B0BBZY9L59', image: '/images/products/cyberpi.webp', imageAlt: 'Scheda CyberPi Makeblock', imageWidth: 600, imageHeight: 600, forWho: 'Progetti sensori/IoT senza telaio mBot o stessa famiglia del mBot2.', strengths: 'Schermo, Wi-Fi, pulsanti e sensori; stessi blocchi/Python del mBot2.', toKnow: 'Non si muove da sola: serve un robot se volete un veicolo.' },
	],
	faqTitle: 'FAQ',
	faq: [
		{ question: 'Devo scegliere una sola versione di mBlock?', answerHtml: 'No: <strong>app</strong> sul PC del robot, <strong>web</strong> su posti bloccati, <strong>Python</strong> quando i blocchi si spiegano da soli. Vedi <a href="/it/mblock-vs-scratch/">mBlock vs Scratch</a>.' },
		{ question: 'mBlock online basta per un mBot reale?', answerHtml: 'Per demo sullo schermo sì. Per firmware e caricamenti stabili meglio l’app — <a href="/it/mblock-online-senza-installazione/">mBlock online</a> e <a href="/it/mblock-bluetooth-problemi/">Bluetooth</a>.' },
		{ question: 'Cos’è “Live” e “caricare”?', answerHtml: 'In <strong>Live</strong> il programma gira collegato. <strong>Caricare</strong> lo salva sulla scheda per usarlo senza cavo.' },
		{ question: 'mBlock 5 sostituisce mBlock 3?', answerHtml: 'I tutorial recenti usano <strong>mBlock 5</strong> (interfaccia Scratch 3). Riparte da <a href="/it/primi-passi-mblock-5/">primi passi mBlock 5</a> se serve.' },
		{ question: 'Minecraft e mBlock sono la stessa cosa?', answerHtml: '<strong>No.</strong> Minecraft è un gioco. mBlock è il software Makeblock. Aggiungete <strong>Makeblock</strong> o <strong>mBot</strong> alla ricerca.' },
		{ question: 'Mancano i blocchi motore?', answerHtml: 'Registrate il modello nella libreria Makeblock: <a href="/it/installare-blocchi-mbot/">installare blocchi mBot</a>.' },
	],
	readAlsoTitle: 'Da leggere',
	readAlso: [
		{ title: 'mBlock online senza installazione', href: '/it/mblock-online-senza-installazione/', text: 'ide.mblock.cc su Chromebook.', image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp' },
		{ title: 'Installare mBlock 5 su Windows', href: '/it/installare-mblock-5-windows/', text: 'Download, driver CH340, USB.', image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp' },
		{ title: 'Primi passi mBlock 5', href: '/it/primi-passi-mblock-5/', text: 'Dispositivo, connessione, bandiera verde.', image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp' },
	],
};