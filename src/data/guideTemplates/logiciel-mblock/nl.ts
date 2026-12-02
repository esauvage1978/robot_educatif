import type { GuideTemplate } from '../types';

export const logicielMblockNl: GuideTemplate = {
	breadcrumb: [
		{ label: 'Home', href: '/nl/' },
		{ label: 'Welke mBlock-software voor mBot?' },
	],
	h1: 'mBlock 5, app of Python: welke software voor de mBot?',
	lede:
		'Twijfel je tussen de desktop-app, mBlock in de browser of de Python-editor? Deze pagina vergelijkt alle drie opties op basis van je computer, beheerdersrechten en de Makeblock-hardware die je aansluit (mBot, mBot2, CyberPi…).',
	authorRole: 'Schrijft over educatieve robotica en digitale vaardigheden voor kinderen',
	illustration: {
		src: '/images/illustrations/logiciel-mblock-illustration-1200.webp',
		srcSmall: '/images/illustrations/logiciel-mblock-illustration-720.webp',
		width: 1200,
		height: 904,
		alt: 'Kind en volwassene met mBlock 5 op het scherm en een Makeblock mBot op tafel.',
	},
	answer: {
		title: 'Het antwoord in 30 seconden',
		html:
			'Voor een <strong>echte robot</strong> (USB, firmware, betrouwbaar uploaden) installeer je de <strong>mBlock 5-desktopapp</strong> — zie <a href="/en/install-mblock-5-windows/">Windows-installatie (EN)</a> en <a href="/en/download-mblock-5-free/">download (EN)</a>. Op een <strong>vergrendelde pc of Chromebook</strong>: <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank">ide.mblock.cc</a> (<a href="/en/mblock-online-no-install/">mBlock online (EN)</a>). <strong>Python</strong> pas als blokken al duidelijk zijn — vaak met <strong>mBot2</strong> of <strong>CyberPi</strong>.',
		ctaLabel: 'Compatibele robots',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Vier punten om te checken',
	pointsIntro: 'Voordat je een gigabyte downloadt of een workshop starten, voorkomen deze checks de meeste mislukkingen.',
	points: [
		{ icon: 'screen', title: 'Alleen scherm of echte robot?', text: 'App en browser delen blokken, maar zijn niet gelijkwaardig zodra een mBot moet rijden. Zonder hardware volstaat de web-IDE; met robot heb je de app nodig.' },
		{ icon: 'puzzle', title: 'Beheerdersrechten', text: 'Windows-installaties vragen vaak CH340-drivers en SmartScreen. Blokkeert school-IT alles, blijf op de webversie en laat zeldzame uploads via USB door een docent doen.' },
		{ icon: 'battery', title: 'USB vóór Bluetooth', text: 'Bluetooth in de browser blijft wispelturig. Begin met USB; draadloos pas als scripts stabiel zijn — <a href="/en/mblock-bluetooth-troubleshooting/">Bluetooth-hulp (EN)</a>.' },
		{ icon: 'learn', title: 'Python-niveau', text: 'Tekstmodus veronderstelt lussen, variabelen en sensoren in blokken. Met mBot2/CyberPi komt die stap vaak rond 10–12 jaar.' },
	],
	productsTitle: 'Drie Makeblock-platforms voor mBlock',
	productsIntro: 'ASINs die al voor Amazon.nl op deze site zijn gecontroleerd. Dagprijs met datum van de laatste automatische ophaalronde.',
	products: [
		{ id: 'mbot2', name: 'Makeblock mBot2', kicker: 'Makeblock · blokken dan Python, Wi-Fi', asin: 'B0919F9CKS', image: '/images/products/mbot2.webp', imageAlt: 'Makeblock mBot2 met CyberPi', imageWidth: 600, imageHeight: 600, forWho: 'Kinderen vanaf circa 10 jaar die blokken en eerste Python op dezelfde robot willen.', strengths: 'CyberPi met scherm, sensoren, mBuild-uitbreidingen, Scratch en Python in mBlock 5.', toKnow: 'Duurder dan mBot v1; Python loont pas na blokken.' },
		{ id: 'mbot', name: 'Makeblock mBot (v1.1)', kicker: 'Makeblock · referentie 8–12 jaar', asin: 'B07XR98YYQ', image: '/images/products/mbot.webp', imageAlt: 'Makeblock mBot', imageWidth: 600, imageHeight: 600, forWho: 'Eerste robot om te bouwen en te programmeren met blokken.', strengths: 'Korte bouw, lijn- en ultrasone sensor, veel mBlock-tutorials op deze site.', toKnow: 'Geen scherm op de robot; USB of Bluetooth afhankelijk van de kit.' },
		{ id: 'cyberpi', name: 'Makeblock CyberPi', kicker: 'Makeblock · IoT-kaart en Python', asin: 'B0BBZY9L59', image: '/images/products/cyberpi.webp', imageAlt: 'Makeblock CyberPi-ontwikkelbord', imageWidth: 600, imageHeight: 600, forWho: 'Sensor- en IoT-projecten zonder mBot-chassis of dezelfde familie als in mBot2.', strengths: 'Scherm, Wi-Fi, knoppen en sensoren; dezelfde blokken en Python als mBot2.', toKnow: 'Rijdt niet zelfstandig: kies mBot2 voor een rijdende robot.' },
	],
	faqTitle: 'FAQ',
	faq: [
		{ question: 'Moet ik één mBlock-versie kiezen?', answerHtml: 'Nee: <strong>desktopapp</strong> op de robot-pc, <strong>web</strong> op vergrendelde machines, <strong>Python</strong> als blokken uitgelegd worden. Zie <a href="/en/mblock-vs-scratch/">mBlock vs Scratch (EN)</a>.' },
		{ question: 'Is mBlock online genoeg voor een echte mBot?', answerHtml: 'Voor demos op het scherm wel. Voor firmware en stabiele uploads eerder de app — <a href="/en/mblock-online-no-install/">mBlock online (EN)</a>.' },
		{ question: 'Wat zijn “Live” en “uploaden”?', answerHtml: 'In <strong>Live</strong> draait het programma vaak gekoppeld. <strong>Uploaden</strong> slaat het op de kaart op voor gebruik zonder kabel.' },
		{ question: 'Vervangt mBlock 5 mBlock 3?', answerHtml: 'Recente tutorials gebruiken <strong>mBlock 5</strong> (Scratch-3-interface). Herstart bij <a href="/en/first-steps-mblock-5/">eerste stappen (EN)</a> als je twijfelt.' },
		{ question: 'Zijn Minecraft en mBlock hetzelfde?', answerHtml: '<strong>Nee.</strong> Minecraft is een spel. mBlock is Makeblocks programmeeromgeving. Voeg <strong>Makeblock</strong> of <strong>mBot</strong> toe aan je zoekopdracht.' },
		{ question: 'Motorblokken ontbreken', answerHtml: 'Kies het juiste apparaat in de Makeblock-bibliotheek — <a href="/en/install-mbot-blocks/">install mBot blocks (EN)</a>.' },
	],
	readAlsoTitle: 'Lees verder',
	readAlso: [
		{ title: 'mBlock online zonder installatie', href: '/en/mblock-online-no-install/', text: 'ide.mblock.cc op Chromebooks (EN).', image: '/images/blog-thumbnails/mblock-en-ligne-programmer-sans-installer.webp' },
		{ title: 'mBlock 5 installeren', href: '/en/install-mblock-5-windows/', text: 'Windows, CH340, USB (EN).', image: '/images/blog-thumbnails/installer-mblock-5-sous-windows-10.webp' },
		{ title: 'Eerste stappen mBlock 5', href: '/en/first-steps-mblock-5/', text: 'Apparaat en verbinding (EN).', image: '/images/blog-thumbnails/premier-pas-avec-mblock-5.webp' },
	],
};