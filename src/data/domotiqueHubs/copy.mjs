/**
 * Textes des hubs domotique / smart home (RXM).
 */

export const ILLUSTRATION = {
	src: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
	srcSmall: '/images/blog-thumbnails/domotique-hub.png',
	width: 1200,
	height: 630,
	alt: {
		fr: 'Home Assistant sur Raspberry Pi 5 avec capteurs Zigbee',
		en: 'Home Assistant on a Raspberry Pi 5 with Zigbee sensors',
		de: 'Home Assistant auf einem Raspberry Pi 5 mit Zigbee-Sensoren',
		it: 'Home Assistant su Raspberry Pi 5 con sensori Zigbee',
		es: 'Home Assistant en Raspberry Pi 5 con sensores Zigbee',
		nl: 'Home Assistant op een Raspberry Pi 5 met Zigbee-sensoren',
	},
};

const SHARED = {
	fr: {
		hubLabel: 'Domotique',
		answerTitle: 'La réponse en 30 secondes',
		pointsTitle: 'Quatre repères avant d’équiper la maison',
		pointsIntro:
			'Avant d’empiler les capteurs, ces quatre questions évitent la plupart des achats inutiles ou incompatibles.',
		faqTitle: 'Questions fréquentes',
		readAlso: 'Guides utiles pour la suite',
		authorRole: 'Rédacteur domotique et robots éducatifs',
		methodTitle: 'Comment nous travaillons',
		toolsTitle: 'Outils interactifs du site',
		rubricsTitle: 'Parcourir par rubrique',
		guidesTitle: 'Guides et tutoriels publiés',
		productsTitle: 'Matériel de départ pour une première installation',
		conclusionTitle: 'Notre conclusion',
		ctaTools: 'Voir les outils',
		ctaProducts: 'Voir le matériel recommandé',
	},
	en: {
		hubLabel: 'Smart home',
		answerTitle: 'The 30-second answer',
		pointsTitle: 'Four checks before you buy',
		pointsIntro: 'These four questions prevent most incompatible gear and wasted subscriptions.',
		faqTitle: 'FAQ',
		readAlso: 'Useful next reads',
		authorRole: 'Smart home and educational robotics writer',
		methodTitle: 'How we work',
		toolsTitle: 'Interactive tools on the site',
		rubricsTitle: 'Browse by topic',
		guidesTitle: 'Published guides and tutorials',
		productsTitle: 'Starter kit for your first setup',
		conclusionTitle: 'Our conclusion',
		ctaTools: 'See the tools',
		ctaProducts: 'See recommended gear',
	},
	de: {
		hubLabel: 'Smart Home',
		answerTitle: 'Die Antwort in 30 Sekunden',
		pointsTitle: 'Vier Punkte vor dem Einkauf',
		pointsIntro: 'Diese vier Fragen verhindern die meisten Fehlkäufe und Protokoll-Mischungen.',
		faqTitle: 'Häufige Fragen',
		readAlso: 'Passende Ratgeber',
		authorRole: 'Redaktion Smart Home und Bildungsrobotik',
		methodTitle: 'So arbeiten wir',
		toolsTitle: 'Interaktive Tools',
		rubricsTitle: 'Nach Thema stöbern',
		guidesTitle: 'Veröffentlichte Ratgeber',
		productsTitle: 'Einstiegs-Hardware für die erste Installation',
		conclusionTitle: 'Unser Fazit',
		ctaTools: 'Zu den Tools',
		ctaProducts: 'Empfohlenes Material',
	},
	it: {
		hubLabel: 'Domotica',
		answerTitle: 'La risposta in 30 secondi',
		pointsTitle: 'Quattro punti prima di acquistare',
		pointsIntro: 'Queste quattro domande evitano acquisti incompatibili e abbonamenti inutili.',
		faqTitle: 'Domande frequenti',
		readAlso: 'Guide correlate',
		authorRole: 'Redazione domotica e robot educativi',
		methodTitle: 'Come lavoriamo',
		toolsTitle: 'Strumenti interattivi',
		rubricsTitle: 'Sfoglia per argomento',
		guidesTitle: 'Guide e tutorial pubblicati',
		productsTitle: 'Hardware di partenza per la prima installazione',
		conclusionTitle: 'Conclusione',
		ctaTools: 'Vedi gli strumenti',
		ctaProducts: 'Vedi il materiale consigliato',
	},
	es: {
		hubLabel: 'Domótica',
		answerTitle: 'La respuesta en 30 segundos',
		pointsTitle: 'Cuatro comprobaciones antes de comprar',
		pointsIntro: 'Estas cuatro preguntas evitan la mayoría de equipos incompatibles y suscripciones innecesarias.',
		faqTitle: 'Preguntas frecuentes',
		readAlso: 'Guías relacionadas',
		authorRole: 'Redacción domótica y robots educativos',
		methodTitle: 'Cómo trabajamos',
		toolsTitle: 'Herramientas interactivas',
		rubricsTitle: 'Explorar por tema',
		guidesTitle: 'Guías y tutoriales publicados',
		productsTitle: 'Material de inicio para la primera instalación',
		conclusionTitle: 'Conclusión',
		ctaTools: 'Ver herramientas',
		ctaProducts: 'Ver material recomendado',
	},
	nl: {
		hubLabel: 'Smart home',
		answerTitle: 'Het antwoord in 30 seconden',
		pointsTitle: 'Vier checks vóór je koopt',
		pointsIntro: 'Met deze vier vragen voorkom je de meeste verkeerde aankopen en protocol-mix.',
		faqTitle: 'Veelgestelde vragen',
		readAlso: 'Verder lezen',
		authorRole: 'Redactie smart home en educatieve robots',
		methodTitle: 'Hoe we werken',
		toolsTitle: 'Interactieve tools',
		rubricsTitle: 'Bladeren per onderwerp',
		guidesTitle: 'Gepubliceerde gidsen',
		productsTitle: 'Starthardware voor je eerste installatie',
		conclusionTitle: 'Onze conclusie',
		ctaTools: 'Bekijk de tools',
		ctaProducts: 'Aanbevolen materiaal',
	},
};

/** @type {Record<string, object>} */
export const COPY_BY_LANG = {
	fr: {
		...SHARED.fr,
		metaTitle: 'Domotique : guides maison connectée pour familles et makers',
		metaDesc:
			'Home Assistant, Zigbee, ESP32, robots aspirateurs : par où commencer, quelle box choisir, outils de dépannage et tutoriels testés en France (230 V, prise type E).',
		h1: 'Domotique : la maison connectée, version familles et makers',
		lede:
			'Home Assistant en local, capteurs Zigbee, projets ESP32 et aspirateurs connectés : des guides indépendants pour comprendre, bricoler et acheter sans mauvaises surprises.',
		answerHtml:
			'Commencez par <strong>une pièce</strong>, installez <strong>une centrale locale</strong> (Home Assistant Green ou Raspberry Pi 5) et choisissez <strong>un protocole radio</strong> — souvent Zigbee — avant d’équiper tout le logement. Vous trouverez ici nos outils interactifs et l’ensemble de nos guides domotique.',
		methodHtml:
			'Nous essayons le matériel à la maison avant d’en parler. Certains liens d’achat sont affiliés : si vous achetez par leur intermédiaire, nous touchons une petite commission, sans surcoût pour vous. Confiez toute intervention sur le tableau électrique à un électricien.',
		points: [
			{
				icon: 'age',
				title: 'Un objectif concret',
				text: 'Automatiser une lampe, une porte de garage ou la température d’une chambre vaut mieux qu’un « écosystème » vague. Un projet réussi donne envie de continuer.',
			},
			{
				icon: 'learn',
				title: 'Local avant le cloud',
				text: 'Home Assistant ou Homey gardent les scénarios chez vous. Les applis constructeur suffisent pour une prise Wi‑Fi isolée, mais se multiplient vite.',
			},
			{
				icon: 'shield',
				title: 'Protocole cohérent',
				text: 'Zigbee pour capteurs sur pile, Matter pour le neuf compatible, Wi‑Fi pour débuter sans clé USB. Notre <a href="/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/">guide protocoles 2027</a> détaille les compromis.',
			},
			{
				icon: 'family',
				title: 'Sécurité et enfants',
				text: 'Pas de données personnelles envoyées à l’étranger si tout tourne en local. Les veilleuses, horaires de lever et alertes température sont utiles en famille.',
			},
		],
		faq: [
			{
				q: "C'est quoi la domotique ?",
				a: 'Ce sont les technologies qui automatisent l’éclairage, le chauffage, les volets, les prises ou la sécurité. Vous pilotez depuis le téléphone ou avec des scénarios (« tout éteindre à 23 h »).',
			},
			{
				q: 'Zigbee, Matter ou Wi‑Fi ?',
				a: 'Zigbee : capteurs économes, il faut une clé ou une box. Matter : standard récent, encore inégal selon les marques. Wi‑Fi : le plus simple pour une ou deux prises connectées.',
			},
			{
				q: 'Faut-il une box domotique ?',
				a: 'Non pour une prise Tapo seule. Oui dès que vous mélangez Zigbee, automatisations avancées ou plusieurs pièces. Home Assistant Green ou Raspberry Pi 5 sont nos références.',
			},
			{
				q: 'Où commencer concrètement ?',
				a: 'Lisez <a href="/domotique/debuter-domotique-par-ou-commencer/">par où commencer</a>, choisissez Green ou Pi 5, ajoutez un dongle Zigbee, puis un scénario réel (lumière, porte ou température).',
			},
		],
		conclusionHtml:
			'Lisez le guide <a href="/domotique/debuter-domotique-par-ou-commencer/">débuter en domotique</a>, installez <strong>Home Assistant</strong>, branchez un <a href="/domotique/meilleur-dongle-zigbee-home-assistant/">dongle Zigbee</a>, puis automatisez un seul usage avant d’acheter d’autres capteurs.',
	},
	en: {
		...SHARED.en,
		metaTitle: 'Smart home guides for UK and US homes',
		metaDesc:
			'Independent guides: Home Assistant, Zigbee, ESP32, robot vacuums. UK/US plugs, local automations, troubleshooting tools.',
		h1: 'Smart home guides for families and makers',
		lede:
			'Home Assistant on your LAN, Zigbee sensors, ESP32 builds and robot vacuums — practical guides with UK and US plug notes where it matters.',
		answerHtml:
			'Pick <strong>one room</strong>, set up <strong>one local hub</strong> (Home Assistant Green or Raspberry Pi 5) and <strong>one radio stack</strong> (often Zigbee) before filling the house with gadgets. Here you will find our interactive tools and every smart-home guide we publish.',
		methodHtml:
			'We try hardware at home before we write about it. Some purchase links are affiliate links: if you buy through them, we earn a small commission at no extra cost to you. Leave any work on your electrical panel to a licensed electrician.',
		points: [
			{
				icon: 'age',
				title: 'One real project',
				text: 'A working light, garage door or temperature alert beats a vague “smart home”. Success in one room keeps motivation high.',
			},
			{
				icon: 'learn',
				title: 'Local first',
				text: 'Home Assistant or Homey run automations at home. Brand apps are fine for a single Wi‑Fi plug but multiply quickly.',
			},
			{
				icon: 'shield',
				title: 'Stick to one protocol',
				text: 'Zigbee for battery sensors, Matter for newer gear, Wi‑Fi to start without a USB stick. See our <a href="/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/">2027 protocol guide</a>.',
			},
			{
				icon: 'family',
				title: 'Family-friendly',
				text: 'Local control avoids shipping personal data abroad. Bedtime lights and nursery temperature alerts are popular first wins.',
			},
		],
		faq: [
			{
				q: 'Where should a beginner start?',
				a: 'Read <a href="/en/smart-home/getting-started/">getting started</a>, choose Green or Pi 5, add a Zigbee dongle, then automate one real scenario.',
			},
			{
				q: 'Do I need Home Assistant?',
				a: 'Not for one Wi‑Fi bulb. Yes when mixing brands, Zigbee sensors or advanced automations without several subscriptions.',
			},
			{
				q: 'Which Zigbee dongle first?',
				a: 'A well-supported CC2652 or Home Assistant Connect ZBT-2 — see our <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">dongle comparison</a>.',
			},
			{
				q: 'Do plug type and mains voltage matter?',
				a: 'Yes. Wall outlets, 120 V vs 230 V and regional SKUs change what you can buy. We note US and UK specifics in the guides that need them.',
			},
		],
		conclusionHtml:
			'Start with <a href="/en/smart-home/getting-started/">getting started</a>, install <strong>Home Assistant</strong>, add a <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">Zigbee dongle</a>, then automate one room before expanding.',
	},
	de: {
		...SHARED.de,
		metaTitle: 'Smart-Home-Ratgeber für Deutschland, Österreich und die Schweiz',
		metaDesc:
			'Unabhängige Ratgeber: Home Assistant, Zigbee, ESP32, Saugroboter. Schuko, 230 V, lokale Automationen.',
		h1: 'Smart Home für Familien und Bastler',
		lede:
			'Home Assistant im LAN, Zigbee-Sensoren, ESP32-Projekte und Saugroboter — praxisnah für D-A-CH mit Hinweisen zu Steckern und Spannung.',
		answerHtml:
			'<strong>Ein Raum</strong>, <strong>eine lokale Zentrale</strong> (Home Assistant Green oder Raspberry Pi 5) und <strong>ein Funkprotokoll</strong> (oft Zigbee) reichen zum Start. Hier finden Sie Tools und alle Ratgeber.',
		methodHtml:
			'Wir testen Geräte zuhause, bevor wir darüber schreiben. Einige Kauf-Links sind Affiliate-Links: Wenn Sie darüber kaufen, erhalten wir eine kleine Provision ohne Mehrkosten für Sie. Arbeiten am Sicherungskasten überlässt man einem Elektriker.',
		points: [
			{
				icon: 'age',
				title: 'Ein klares Ziel',
				text: 'Licht, Garagentor oder Temperaturwarnung schlagen ein diffuses „Smart Home“.',
			},
			{
				icon: 'learn',
				title: 'Lokal vor Cloud',
				text: 'Home Assistant oder Homey automatisieren zu Hause. Hersteller-Apps für einzelne Wi‑Fi-Steckdosen reichen kurz.',
			},
			{
				icon: 'shield',
				title: 'Protokoll wählen',
				text: 'Zigbee für Batterie-Sensoren, Matter für Neugeräte, Wi‑Fi ohne USB-Stick. Siehe <a href="/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/">Protokoll-Ratgeber 2027</a>.',
			},
			{
				icon: 'family',
				title: 'Familie & Datenschutz',
				text: 'Lokale Steuerung hält Daten zu Hause. Nachtlicht und Kinderzimmer-Temperatur sind beliebte erste Projekte.',
			},
		],
		faq: [
			{
				q: 'Womit anfangen?',
				a: '<a href="/de/smart-home/einstieg/">Einstiegsratgeber</a> lesen, Green oder Pi 5 wählen, Zigbee-Stick hinzufügen, ein Szenario automatisieren.',
			},
			{
				q: 'Brauche ich Home Assistant?',
				a: 'Nicht für eine einzelne WLAN-Lampe. Ja bei Zigbee, Markenmix oder vielen Automationen.',
			},
			{
				q: 'Welcher Zigbee-Stick?',
				a: 'CC2652 oder Connect ZBT-2 — <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">Vergleich</a>.',
			},
			{
				q: 'US-Tipps in Deutschland?',
				a: 'Konzepte ja; Stecker, Spannung und Shops unterscheiden sich.',
			},
		],
		conclusionHtml:
			'<a href="/de/smart-home/einstieg/">Einstieg</a> lesen, <strong>Home Assistant</strong> installieren, <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">Zigbee-Stick</a> einstecken, ein Zimmer automatisieren.',
	},
	it: {
		...SHARED.it,
		metaTitle: 'Domotica: guide per la casa in Italia',
		metaDesc:
			'Guide indipendenti: Home Assistant, Zigbee, ESP32, robot aspirapolvere. Schuko, 230 V, automazioni locali.',
		h1: 'Domotica per famiglie e maker',
		lede:
			'Home Assistant in locale, sensori Zigbee, progetti ESP32 e robot: guide pratiche per l’Italia con spine e tensione di rete.',
		answerHtml:
			'<strong>Una stanza</strong>, <strong>una centralina locale</strong> (Home Assistant Green o Raspberry Pi 5) e <strong>un protocollo radio</strong> (spesso Zigbee) bastano all’inizio. Qui trovate strumenti e tutte le guide.',
		methodHtml:
			'Proviamo il materiale a casa prima di parlarne. Alcuni link d’acquisto sono affiliati: se acquistate tramite di essi, riceviamo una piccola commissione senza costi aggiuntivi per voi. Affidate ogni intervento sul quadro elettrico a un elettricista qualificato.',
		points: [
			{
				icon: 'age',
				title: 'Un obiettivo chiaro',
				text: 'Una luce, il garage o la temperatura camera valgono più di un «ecosistema» generico.',
			},
			{
				icon: 'learn',
				title: 'Locale prima del cloud',
				text: 'Home Assistant o Homey tengono le automazioni in casa. Le app di marca bastano per una presa Wi‑Fi.',
			},
			{
				icon: 'shield',
				title: 'Protocollo coerente',
				text: 'Zigbee per sensori a batteria, Matter per il nuovo, Wi‑Fi per iniziare senza dongle. Vedi <a href="/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/">guida protocolli 2027</a>.',
			},
			{
				icon: 'family',
				title: 'Famiglia e privacy',
				text: 'Controllo locale senza inviare dati all’estero. Luci notturne e monitoraggio temperatura sono ottimi primi passi.',
			},
		],
		faq: [
			{
				q: 'Da dove inizio?',
				a: '<a href="/it/domotica/come-iniziare/">Guida principianti</a>, Green o Pi 5, dongle Zigbee, un’automazione reale.',
			},
			{
				q: 'Serve Home Assistant?',
				a: 'No per una lampada Wi‑Fi singola. Sì con Zigbee, più marche o automazioni avanzate.',
			},
			{
				q: 'Quale dongle Zigbee?',
				a: 'CC2652 o Connect ZBT-2 — <a href="/it/domotica/miglior-chiavetta-zigbee-home-assistant/">confronto</a>.',
			},
			{
				q: 'Guide USA in Italia?',
				a: 'I concetti sì; spine e negozi differiscono.',
			},
		],
		conclusionHtml:
			'Partite da <a href="/it/domotica/come-iniziare/">come iniziare</a>, installate <strong>Home Assistant</strong>, aggiungete un <a href="/it/domotica/miglior-chiavetta-zigbee-home-assistant/">dongle Zigbee</a>, automatizzate una stanza.',
	},
	es: {
		...SHARED.es,
		metaTitle: 'Domótica: guías para el hogar en España',
		metaDesc:
			'Guías independientes: Home Assistant, Zigbee, ESP32, robots aspiradores. Schuko, 230 V, automatizaciones locales.',
		h1: 'Domótica para familias y makers',
		lede:
			'Home Assistant local, sensores Zigbee, proyectos ESP32 y robots: guías para España con enchufe y tensión.',
		answerHtml:
			'<strong>Una habitación</strong>, <strong>una central local</strong> (Home Assistant Green o Raspberry Pi 5) y <strong>un protocolo</strong> (a menudo Zigbee) bastan al principio. Aquí están las herramientas y todas las guías.',
		methodHtml:
			'Probamos el material en casa antes de hablar de él. Algunos enlaces de compra son de afiliación: si compráis a través de ellos, recibimos una pequeña comisión sin coste extra para vosotros. Confiad cualquier intervención en el cuadro eléctrico a un electricista cualificado.',
		points: [
			{
				icon: 'age',
				title: 'Un objetivo concreto',
				text: 'Una luz, el garaje o la temperatura del dormitorio valen más que un «hogar inteligente» vago.',
			},
			{
				icon: 'learn',
				title: 'Local antes que nube',
				text: 'Home Assistant o Homey automatizan en casa. Las apps de marca bastan para un enchufe Wi‑Fi.',
			},
			{
				icon: 'shield',
				title: 'Protocolo coherente',
				text: 'Zigbee para sensores a pilas, Matter para lo nuevo, Wi‑Fi para empezar sin dongle. Ver <a href="/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/">guía protocolos 2027</a>.',
			},
			{
				icon: 'family',
				title: 'Familia y privacidad',
				text: 'Control local sin mandar datos al extranjero. Luces nocturnas y temperatura infantil son buenos primeros pasos.',
			},
		],
		faq: [
			{
				q: '¿Por dónde empiezo?',
				a: '<a href="/es/domotica/como-empezar/">Guía para principiantes</a>, Green o Pi 5, dongle Zigbee, una automatización real.',
			},
			{
				q: '¿Necesito Home Assistant?',
				a: 'No para una bombilla Wi‑Fi sola. Sí con Zigbee, varias marcas o automatizaciones avanzadas.',
			},
			{
				q: '¿Qué dongle Zigbee?',
				a: 'CC2652 o Connect ZBT-2 — <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">comparativa</a>.',
			},
			{
				q: '¿Guías de EE. UU. en España?',
				a: 'Conceptos sí; enchufes y tiendas difieren.',
			},
		],
		conclusionHtml:
			'Empiece en <a href="/es/domotica/como-empezar/">cómo empezar</a>, instale <strong>Home Assistant</strong>, añada un <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">dongle Zigbee</a> y automatice una habitación.',
	},
	nl: {
		...SHARED.nl,
		metaTitle: 'Smart home: gidsen voor Nederland en België',
		metaDesc:
			'Onafhankelijke gidsen: Home Assistant, Zigbee, ESP32. Lokale automatisering en troubleshooting.',
		h1: 'Smart home voor gezinnen en makers',
		lede:
			'Home Assistant lokaal, Zigbee-sensoren en ESP32-projecten — praktische gidsen voor Nederland en België.',
		answerHtml:
			'Begin met <strong>één kamer</strong>, <strong>één lokale hub</strong> (Home Assistant Green of Raspberry Pi 5) en <strong>één protocol</strong> (vaak Zigbee). Deze hub bundelt tools en gidsen.',
		methodHtml:
			'We testen het materiaal thuis voordat we erover schrijven. Sommige kooplinks zijn affiliate-links: als u daarmee koopt, ontvangen wij een kleine commissie zonder meerkosten voor u. Laat elke klus aan de meterkast over aan een erkend elektricien.',
		points: [
			{
				icon: 'age',
				title: 'Eén concreet doel',
				text: 'Licht, garage of temperatuur-alarm is beter dan een vaag «smart home».',
			},
			{
				icon: 'learn',
				title: 'Lokaal eerst',
				text: 'Home Assistant of Homey draaien automatiseringen thuis. Merk-apps volstaan voor één Wi‑Fi-stekker.',
			},
			{
				icon: 'shield',
				title: 'Kies een protocol',
				text: 'Zigbee voor batterijsensoren, Matter voor nieuw materiaal, Wi‑Fi zonder USB-stick. Zie de EN-protocolgids via de smart-home-sectie.',
			},
			{
				icon: 'family',
				title: 'Gezin en privacy',
				text: 'Lokale aansturing houdt data thuis. Nachtlampjes en kamertemperatuur zijn goede eerste projecten.',
			},
		],
		faq: [
			{
				q: 'Waar begin ik?',
				a: 'Lees de getting-started gids (EN) of onze Nederlandse ESP32/error-hubs; kies Green of Pi 5 en één Zigbee-stick.',
			},
			{
				q: 'Heb ik Home Assistant nodig?',
				a: 'Niet voor één Wi‑Fi-lamp. Wel bij Zigbee, meerdere merken of serieuze automatisering.',
			},
			{
				q: 'Welke Zigbee-dongle?',
				a: 'CC2652 of Connect ZBT-2 — zie <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">dongle-vergelijking (EN)</a>.',
			},
			{
				q: 'Engelse gidsen in NL?',
				a: 'Concepten gelden; stekkers en winkels verschillen — controleer type F en 230 V.',
			},
		],
		conclusionHtml:
			'Installeer <strong>Home Assistant</strong>, voeg een Zigbee-dongle toe en automatiseer één kamer voordat u uitbreidt.',
	},
};

/** @param {string} lang */
export function copyFor(lang) {
	return COPY_BY_LANG[lang] || COPY_BY_LANG.en;
}