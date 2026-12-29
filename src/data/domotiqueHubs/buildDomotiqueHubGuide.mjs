import { marketFromPathname } from '../../lib/amazonMarket.mjs';
import { SMART_HOME_TOOL_PATHS } from '../../lib/smartHomeToolPaths.mjs';
import { SECTION_INDEX_PATHS } from '../domotiqueSectionIndexes.mjs';
import { copyFor, ILLUSTRATION } from './copy.mjs';
import { domotiqueHubPath } from './paths.mjs';

const PUB = new Date('2026-10-24T00:00:00.000Z');
const UPDATED = new Date('2026-12-28T00:00:00.000Z');

const PRODUCT_IDS = ['home-assistant-green', 'sonoff-zbdongle-e', 'esp32-c6-devkitc', 'raspberry-pi-5-4gb'];

const HOME_LABELS = { fr: 'Accueil', en: 'Home', de: 'Startseite', it: 'Home', es: 'Inicio', nl: 'Home' };

/** @param {string} lang */
function toolPath(lang, key) {
	const row = SMART_HOME_TOOL_PATHS[key];
	if (!row) return '';
	return row[lang] || row.en || row.fr || '';
}

/** @param {Array<{href: string, label: string, desc?: string, image?: string}>} items */
function dedupeLinks(items) {
	/** @type {Array<{href: string, label: string, desc?: string, image?: string}>} */
	const out = [];
	const seen = new Set();
	for (const i of items) {
		if (!i?.href || seen.has(i.href)) continue;
		seen.add(i.href);
		out.push(i);
	}
	return out;
}

/** @param {string} lang */
function toolsFor(lang) {
	const pick = (key, labels) => {
		const href = toolPath(lang, key);
		return href ? { href, label: labels[lang] || labels.en, desc: labels.desc?.[lang] || labels.desc?.en } : null;
	};
	const items = [
		pick('troubleshooting', {
			fr: 'Codes erreur et dépannage',
			en: 'Error codes & troubleshooting',
			de: 'Fehlercodes & Störungen',
			it: 'Codici errore e risoluzione',
			es: 'Códigos de error y solución',
			nl: 'Foutcodes & troubleshooting',
			desc: {
				fr: 'Fiches pratiques pour diagnostiquer Zigbee2MQTT, ZHA, Shelly, Sonoff ou Homey, avec filtres par symptôme.',
				en: 'Step-by-step sheets for Zigbee2MQTT, ZHA, Shelly, Sonoff and Homey, filterable by symptom.',
				de: 'Schritt-für-Schritt-Hilfen zu Zigbee2MQTT, ZHA, Shelly, Sonoff und Homey — nach Symptom filtern.',
				it: 'Schede passo passo per Zigbee2MQTT, ZHA, Shelly, Sonoff e Homey, filtrabili per sintomo.',
				es: 'Fichas paso a paso para Zigbee2MQTT, ZHA, Shelly, Sonoff y Homey, con filtros por síntoma.',
				nl: 'Stap-voor-stap-hulp bij Zigbee2MQTT, ZHA, Shelly, Sonoff en Homey — filter op symptoom.',
			},
		}),
		pick('compatMatrix', {
			fr: 'Matrice compatibilité',
			en: 'Compatibility matrix',
			de: 'Kompatibilitätsmatrix',
			it: 'Matrice compatibilità',
			es: 'Matriz de compatibilidad',
			nl: 'Compatibiliteitsmatrix',
			desc: {
				fr: 'Voyez d’un coup d’œil ce qui marche nativement, avec un module complémentaire ou pas du tout sur votre box.',
				en: 'See at a glance what works out of the box, needs an add-on, or is not supported on your hub.',
				de: 'Auf einen Blick: native Unterstützung, Nur mit Zusatzmodul oder kein Support — je nach Zentrale.',
				it: 'In un colpo d’occhio: supporto nativo, solo con modulo aggiuntivo o non compatibile sulla centralina.',
				es: 'De un vistazo: compatible de serie, con módulo extra o sin soporte según tu central.',
				nl: 'In één oogopslag: native ondersteuning, alleen met module of geen support op jouw hub.',
			},
		}),
		pick('protocolHub', {
			fr: 'Hubs et protocoles',
			en: 'Protocols & hubs',
			de: 'Protokolle & Zentralen',
			it: 'Protocolli e hub',
			es: 'Protocolos y hubs',
			nl: 'Protocollen & hubs',
			desc: {
				fr: 'Zigbee, Thread, Matter, Wi‑Fi et budget réaliste.',
				en: 'Zigbee, Thread, Matter, Wi‑Fi and realistic budgets.',
				de: 'Zigbee, Thread, Matter, WLAN und Budget.',
				it: 'Zigbee, Thread, Matter, Wi‑Fi e budget.',
				es: 'Zigbee, Thread, Matter, Wi‑Fi y presupuesto.',
				nl: 'Zigbee, Thread, Matter, Wi‑Fi.',
			},
		}),
		pick('spareParts', {
			fr: 'Pièces et capteurs',
			en: 'Spare parts & sensors',
			de: 'Ersatzteile & Sensoren',
			it: 'Ricambi e sensori',
			es: 'Repuestos y sensores',
			nl: 'Onderdelen & sensoren',
			desc: {
				fr: 'Officiel vs compatible : alim Pi, dongles, sondes.',
				en: 'Official vs budget: Pi PSU, dongles, probes.',
				de: 'Original vs günstig: Netzteil, Sticks, Sonden.',
				it: 'Originale vs compatibile.',
				es: 'Oficial vs compatible.',
				nl: 'Origineel vs budget.',
			},
		}),
		pick('coverageSimulator', {
			fr: 'Simulateur couverture Zigbee',
			en: 'Zigbee coverage simulator',
			de: 'Zigbee-Reichweiten-Simulator',
			it: 'Simulatore copertura Zigbee',
			es: 'Simulador cobertura Zigbee',
			nl: 'Zigbee-dekking (EN tool)',
			desc: {
				fr: 'Estimez les relais selon la surface et les murs.',
				en: 'Estimate repeaters from floor plan and walls.',
				de: 'Repeater nach Fläche und Wänden schätzen.',
				it: 'Stima ripetitori da pianta e muri.',
				es: 'Estima repetidores según planta y muros.',
				nl: 'Schat repeaters (Engels).',
			},
		}),
		pick('esp32BomGenerator', {
			fr: 'Générateur BOM ESP32',
			en: 'ESP32 BOM generator',
			de: 'ESP32-Stückliste',
			it: 'Generatore BOM ESP32',
			es: 'Generador BOM ESP32',
			nl: 'ESP32 BOM (EN)',
			desc: {
				fr: 'Liste de courses pour un projet ESPHome.',
				en: 'Shopping list for an ESPHome build.',
				de: 'Einkaufsliste für ESPHome.',
				it: 'Lista componenti ESPHome.',
				es: 'Lista de compra ESPHome.',
				nl: 'Boodschappenlijst ESPHome.',
			},
		}),
	].filter(Boolean);

	if (lang === 'fr') {
		items.unshift(
			{
				href: '/domotique/configurateur-projet-domotique/',
				label: 'Catalogue de 100 projets',
				desc: 'Garage, volets, éclairage, chauffage : fiches avec schémas, budget et tutoriel.',
			},
			{
				href: '/domotique/diagnostic-par-symptome/',
				label: 'Diagnostic par symptôme',
				desc: 'Déconnexions, latence, appairage : arbre interactif par marque.',
			},
			{
				href: '/domotique/tableau-raspberry-hat/',
				label: 'Raspberry Pi et HAT',
				desc: 'Pi 3, 4, 5, Zero 2 W : GPIO, dongles, alimentation.',
			},
		);
	}

	return dedupeLinks(items);
}

/** @param {string} lang */
function rubricsFor(lang) {
	const rubPath = SECTION_INDEX_PATHS.rubrique[lang] || SECTION_INDEX_PATHS.rubrique.en;
	const espPath = SECTION_INDEX_PATHS['esp32-projects'][lang] || SECTION_INDEX_PATHS['esp32-projects'].en;
	const rubrics = {
		fr: [
			{
				href: '/domotique/rubrique/debuter/',
				label: 'Débuter',
				desc: 'Protocoles, budget et les premiers achats expliqués sans jargon.',
			},
			{
				href: '/domotique/rubrique/home-assistant/',
				label: 'Home Assistant',
				desc: 'Installation, Zigbee et automatisations pour faire tourner votre box chez vous.',
			},
			{ href: rubPath, label: 'Toutes les rubriques', desc: 'ESP32, guides d’achat et robots aspirateurs en un seul endroit.' },
			{ href: espPath, label: 'Projets ESP32', desc: 'Tutoriels ESPHome et branchement dans Home Assistant.' },
			{
				href: '/domotique/rubrique/robots-aspirateurs/',
				label: 'Robots aspirateurs',
				desc: 'Comparatifs par budget et compatibilité avec Home Assistant.',
			},
		],
		en: [
			{
				href: '/en/smart-home/getting-started/',
				label: 'Getting started',
				desc: 'Pick a protocol, plan a weekend install and avoid duplicate apps.',
			},
			{
				href: '/en/smart-home/home-assistant/',
				label: 'Home Assistant',
				desc: 'Hub setup, Zigbee coordinators and automations that stay on your LAN.',
			},
			{ href: rubPath, label: 'All topics', desc: 'Browse every smart-home topic we publish.' },
			{ href: espPath, label: 'ESP32 projects', desc: 'ESPHome builds wired into Home Assistant.' },
			{ href: '/en/smart-home/buying-guides/', label: 'Buying guides', desc: 'Dongles, smart plugs and hubs compared.' },
		],
		de: [
			{
				href: '/de/smart-home/einstieg/',
				label: 'Einstieg',
				desc: 'Protokolle wählen und einen realistischen Wochenend-Plan fahren.',
			},
			{
				href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/',
				label: 'Home Assistant installieren',
				desc: 'Schritt-für-Schritt auf dem Raspberry Pi 5 mit Zigbee.',
			},
			{ href: rubPath, label: 'Alle Themen', desc: 'Alle Smart-Home-Rubriken auf einen Blick.' },
			{ href: espPath, label: 'ESP32-Projekte', desc: 'ESPHome-Sensoren und Aktoren einbinden.' },
			{
				href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
				label: 'Zigbee-Stick',
				desc: 'Vergleich der USB-Koordinatoren für ZHA und Zigbee2MQTT.',
			},
		],
		it: [
			{
				href: '/it/domotica/come-iniziare/',
				label: 'Principianti',
				desc: 'Protocollo, budget e un piano concreto per la prima stanza.',
			},
			{
				href: '/it/domotica/installare-home-assistant-raspberry-pi-5/',
				label: 'Installare Home Assistant',
				desc: 'Guida sul Raspberry Pi 5 con coordinatore Zigbee.',
			},
			{ href: rubPath, label: 'Tutti i temi', desc: 'Tutte le rubriche domotica del sito.' },
			{ href: espPath, label: 'Progetti ESP32', desc: 'Progetti ESPHome collegati a Home Assistant.' },
			{
				href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
				label: 'Chiavetta Zigbee',
				desc: 'Confronto tra stick USB per ZHA e Zigbee2MQTT.',
			},
		],
		es: [
			{
				href: '/es/domotica/como-empezar/',
				label: 'Principiantes',
				desc: 'Protocolos, presupuesto y un plan de fin de semana realista.',
			},
			{
				href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/',
				label: 'Instalar Home Assistant',
				desc: 'Instalación en Raspberry Pi 5 y dongle Zigbee.',
			},
			{ href: rubPath, label: 'Todos los temas', desc: 'Todas las rúbricas de domótica del sitio.' },
			{ href: espPath, label: 'Proyectos ESP32', desc: 'Sensores ESPHome integrados en Home Assistant.' },
			{
				href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
				label: 'Dongle Zigbee',
				desc: 'Comparativa de coordinadores USB.',
			},
		],
		nl: [
			{ href: rubPath, label: 'Thema’s', desc: 'Alle smart-home-onderwerpen op de site.' },
			{ href: espPath, label: 'ESP32-projecten', desc: 'ESPHome-tutorials (Engels) met HA-koppeling.' },
			{
				href: '/nl/smart-home/topics/',
				label: 'Onderwerpen smart home',
				desc: 'Themagidsen en vergelijkingen voor Nederland en België.',
			},
		],
	};

	return dedupeLinks(rubrics[lang] || rubrics.en);
}

const PROTOCOL_COVER_NEUTRAL = '/images/blog-thumbnails/protocoles-domotique-zigbee-wifi-thread-matter.webp';

/** @deprecated Guides fournis par hubGuides.mjs dans DomotiqueHubPage. */
function staticGuideCardsFor(lang) {
	/** @type {Record<string, Array<{title: string, sections: Array<{href: string, label: string}>}>>} */
	const blocks = {
		fr: [
			{
				title: 'Orientation',
				sections: [
					{ href: '/domotique/debuter-domotique-par-ou-commencer/', label: 'Par où commencer' },
					{ href: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/', label: 'Zigbee, Matter, Wi‑Fi' },
					{ href: '/domotique/domotique-location-sans-travaux/', label: 'Domotique en location' },
					{ href: '/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/', label: 'HA, Jeedom ou Homey' },
				],
			},
			{
				title: 'Home Assistant & Zigbee',
				sections: [
					{ href: '/domotique/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Raspberry Pi 5' },
					{ href: '/domotique/home-assistant-raspberry-pi-5-installation/', label: 'Installer Home Assistant sur Pi 5' },
					{ href: '/domotique/meilleur-dongle-zigbee-home-assistant/', label: 'Meilleur dongle Zigbee' },
					{ href: '/domotique/home-assistant-zigbee2mqtt-ou-zha/', label: 'Zigbee2MQTT ou ZHA' },
					{ href: '/domotique/test-homey-pro-mini-deballage-installation/', label: 'Test Homey Pro mini' },
				],
			},
			{
				title: 'ESP32 & capteurs',
				sections: [
					{ href: '/domotique/quelle-carte-esp32-choisir-domotique/', label: 'Quelle carte ESP32' },
					{ href: '/domotique/esp32-esphome-capteur-temperature/', label: 'Capteur température ESPHome' },
					{ href: '/domotique/projets-esp32-domotique/', label: 'Idées de projets ESP32' },
					{ href: '/domotique/testeur-portee-zigbee-homey-pro-esp32-c6/', label: 'Testeur portée Zigbee (ESP32-C6)' },
				],
			},
			{
				title: 'Aspirateurs & sécurité',
				sections: [
					{ href: '/domotique/robot-aspirateur-compatible-home-assistant/', label: 'Aspirateurs et Home Assistant' },
					{ href: '/domotique/robot-aspirateur-moins-de-200-euros/', label: 'Aspirateurs à moins de 200 €' },
					{ href: '/domotique/camera-surveillance-exterieure-solaire-iegeek/', label: 'Caméra extérieure solaire' },
				],
			},
		],
		en: [
			{
				title: 'Getting your bearings',
				sections: [
					{ href: '/en/smart-home/getting-started/', label: 'Smart home for beginners' },
					{ href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/', label: 'Protocols compared' },
					{ href: '/en/smart-home/smart-home-renters-no-drilling/', label: 'Renters, no drilling' },
					{ href: '/en/smart-home/home-assistant-jeedom-homey-which-hub/', label: 'Pick your hub' },
				],
			},
			{
				title: 'Home Assistant & Zigbee',
				sections: [
					{ href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{ href: '/en/smart-home/install-home-assistant-raspberry-pi-5/', label: 'Install HA on Pi 5' },
					{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', label: 'Best Zigbee dongle' },
					{ href: '/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/', label: 'Zigbee2MQTT or ZHA' },
				],
			},
			{
				title: 'ESP32 & vacuums',
				sections: [
					{ href: '/en/smart-home/which-esp32-board-for-smart-home/', label: 'Which ESP32 board' },
					{ href: '/en/smart-home/esp32-smart-home-project-ideas/', label: 'ESP32 project ideas' },
					{ href: '/en/smart-home/zigbee-range-tester-homey-pro-esp32-c6/', label: 'Zigbee range tester (ESP32-C6)' },
					{ href: '/en/smart-home/robot-vacuum-under-200/', label: 'Vacuums under $200 / £200' },
				],
			},
		],
		de: [
			{
				title: 'Orientierung',
				sections: [
					{ href: '/de/smart-home/einstieg/', label: 'Smart Home für Einsteiger' },
					{ href: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/', label: 'Protokolle' },
					{ href: '/de/smart-home/smart-home-mietwohnung-ohne-bohren/', label: 'Mietwohnung ohne Bohren' },
					{ href: '/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/', label: 'Welche Zentrale' },
				],
			},
			{
				title: 'Home Assistant & Zigbee',
				sections: [
					{ href: '/de/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{ href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/', label: 'HA auf Pi 5' },
					{ href: '/de/smart-home/bester-zigbee-stick-home-assistant/', label: 'Zigbee-Stick' },
					{ href: '/de/smart-home/zigbee2mqtt-oder-zha-home-assistant/', label: 'Zigbee2MQTT oder ZHA' },
				],
			},
			{
				title: 'ESP32 & Saugroboter',
				sections: [
					{ href: '/de/smart-home/welche-esp32-platine-smart-home/', label: 'ESP32-Platine' },
					{ href: '/de/smart-home/esp32-smart-home-projektideen/', label: 'ESP32-Ideen' },
					{ href: '/de/smart-home/zigbee-reichweiten-tester-homey-pro-esp32-c6/', label: 'Zigbee-Reichweiten-Tester (ESP32-C6)' },
					{ href: '/de/smart-home/saugroboter-unter-200-euro/', label: 'Saugroboter unter 200 €' },
				],
			},
		],
		it: [
			{
				title: 'Orientarsi',
				sections: [
					{ href: '/it/domotica/come-iniziare/', label: 'Domotica per principianti' },
					{ href: '/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/', label: 'Protocolli' },
					{ href: '/it/domotica/domotica-in-affitto-senza-lavori/', label: 'In affitto senza lavori' },
					{ href: '/it/domotica/home-assistant-jeedom-homey-quale-sistema/', label: 'Quale centralina' },
				],
			},
			{
				title: 'Home Assistant e Zigbee',
				sections: [
					{ href: '/it/domotica/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{ href: '/it/domotica/installare-home-assistant-raspberry-pi-5/', label: 'Installare HA su Pi 5' },
					{ href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/', label: 'Chiavetta Zigbee' },
					{ href: '/it/domotica/zigbee2mqtt-o-zha-home-assistant/', label: 'Zigbee2MQTT o ZHA' },
				],
			},
			{
				title: 'ESP32 e aspirapolvere',
				sections: [
					{ href: '/it/domotica/quale-scheda-esp32-domotica/', label: 'Scheda ESP32' },
					{ href: '/it/domotica/progetti-esp32-domotica/', label: 'Progetti ESP32' },
					{ href: '/it/domotica/tester-portata-zigbee-homey-pro-esp32-c6/', label: 'Tester portata Zigbee (ESP32-C6)' },
					{ href: '/it/domotica/robot-aspirapolvere-sotto-200-euro/', label: 'Sotto 200 €' },
				],
			},
		],
		es: [
			{
				title: 'Por dónde empezar',
				sections: [
					{ href: '/es/domotica/como-empezar/', label: 'Domótica para principiantes' },
					{ href: '/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/', label: 'Protocolos' },
					{ href: '/es/domotica/domotica-alquiler-sin-obras/', label: 'Alquiler sin obras' },
					{ href: '/es/domotica/home-assistant-jeedom-homey-que-sistema/', label: 'Qué central' },
				],
			},
			{
				title: 'Home Assistant y Zigbee',
				sections: [
					{ href: '/es/domotica/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{ href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/', label: 'Instalar HA en Pi 5' },
					{ href: '/es/domotica/mejor-dongle-zigbee-home-assistant/', label: 'Dongle Zigbee' },
					{ href: '/es/domotica/zigbee2mqtt-o-zha-home-assistant/', label: 'Zigbee2MQTT o ZHA' },
				],
			},
			{
				title: 'ESP32 y aspiradores',
				sections: [
					{ href: '/es/domotica/que-placa-esp32-domotica/', label: 'Placa ESP32' },
					{ href: '/es/domotica/proyectos-esp32-domotica/', label: 'Proyectos ESP32' },
					{ href: '/es/domotica/probador-cobertura-zigbee-homey-pro-esp32-c6/', label: 'Probador cobertura Zigbee (ESP32-C6)' },
					{ href: '/es/domotica/robot-aspirador-menos-200-euros/', label: 'Menos de 200 €' },
				],
			},
		],
		nl: [
			{
				title: 'Verder lezen (EN)',
				sections: [
					{ href: '/en/smart-home/getting-started/', label: 'Getting started' },
					{ href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', label: 'Zigbee dongle' },
					{ href: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/', label: 'Zigbee-bereiktester (ESP32-C6)' },
				],
			},
		],
	};

	const chosen = blocks[lang] || blocks.en;
	/** @type {Array<{href: string, label: string, desc?: string}>} */
	const flat = [];
	for (const block of chosen) {
		for (const s of block.sections) {
			flat.push({ href: s.href, label: s.label, desc: s.desc });
		}
	}
	return dedupeLinks(flat);
}

function faqToGuide(faq) {
	return faq.map((f) => ({ question: f.q, answerHtml: `<p>${f.a}</p>` }));
}

function readAlsoFor(lang) {
	/** @type {Record<string, Array<{title: string, href: string, image: string, text: string}>>} */
	const map = {
		fr: [
			{
				title: 'Débuter en domotique',
				href: '/domotique/debuter-domotique-par-ou-commencer/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Premiers capteurs et protocoles.',
			},
			{
				title: 'Home Assistant sur Pi 5',
				href: '/domotique/home-assistant-raspberry-pi-5-installation/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Installation pas à pas.',
			},
			{
				title: 'Protocoles 2027',
				href: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Zigbee, Matter, Thread et Wi‑Fi : lequel choisir maintenant.',
			},
		],
		en: [
			{
				title: 'Smart home for beginners',
				href: '/en/smart-home/getting-started/',
				image: '/images/products/home-assistant-green.webp',
				text: 'A realistic weekend plan for your first room.',
			},
			{
				title: 'Install Home Assistant on Pi 5',
				href: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Short walkthrough with SD card and first add-ons.',
			},
			{
				title: 'Protocols in 2027',
				href: '/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Compare Zigbee, Matter, Thread and Wi‑Fi before you buy in bulk.',
			},
		],
		de: [
			{
				title: 'Smart Home für Einsteiger',
				href: '/de/smart-home/einstieg/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Konkreter Wochenendplan für das erste Zimmer.',
			},
			{
				title: 'Home Assistant auf dem Pi 5',
				href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Kurzanleitung mit SD-Karte und ersten Erweiterungen.',
			},
			{
				title: 'Protokolle 2027',
				href: '/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Zigbee, Matter, Thread und WLAN vor dem Einkauf vergleichen.',
			},
		],
		it: [
			{
				title: 'Domotica per principianti',
				href: '/it/domotica/come-iniziare/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Piano concreto per il primo weekend in una stanza.',
			},
			{
				title: 'Home Assistant su Raspberry Pi 5',
				href: '/it/domotica/installare-home-assistant-raspberry-pi-5/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Guida breve con scheda SD e primi componenti.',
			},
			{
				title: 'Protocolli nel 2027',
				href: '/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Confronta Zigbee, Matter, Thread e Wi‑Fi prima di acquistare.',
			},
		],
		es: [
			{
				title: 'Domótica para principiantes',
				href: '/es/domotica/como-empezar/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Plan realista de fin de semana para una habitación.',
			},
			{
				title: 'Instalar Home Assistant en Pi 5',
				href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Recorrido corto con tarjeta SD y primeros complementos.',
			},
			{
				title: 'Protocolos en 2027',
				href: '/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Compara Zigbee, Matter, Thread y Wi‑Fi antes de comprar.',
			},
		],
		nl: [
			{
				title: 'Startgids smart home (Engels)',
				href: '/en/smart-home/getting-started/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Uitgebreid stappenplan voor je eerste kamer — Engelse gids, type F-stekkers.',
			},
			{
				title: 'Home Assistant op Pi 5 (Engels)',
				href: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Korte installatiegids in het Engels.',
			},
			{
				title: 'Protocollen 2027 (Engels)',
				href: '/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/',
				image: PROTOCOL_COVER_NEUTRAL,
				text: 'Vergelijk Zigbee, Matter, Thread en Wi‑Fi voordat je in bulk koopt.',
			},
		],
	};
	return map[lang] || map.en;
}

/** Évite les doublons entre outils, rubriques et guides. */
export function mergeDomotiqueHubGuides(staticGuides, latestGuides, occupiedHrefs) {
	const seen = new Set(occupiedHrefs || []);
	/** @type {Array<{href: string, label: string, desc?: string, image?: string}>} */
	const out = [];
	for (const c of [...staticGuides, ...latestGuides]) {
		if (!c?.href || seen.has(c.href)) continue;
		seen.add(c.href);
		out.push(c);
	}
	return out;
}

/**
 * @param {string} lang
 */
export function buildDomotiqueHubPage(lang) {
	const copy = copyFor(lang);
	const articlePath = domotiqueHubPath(lang);
	const market = marketFromPathname(articlePath);
	const slug = articlePath.replace(/^\/|\/$/g, '').replace(/\//g, '-');
	const homeHref = lang === 'fr' ? '/' : lang === 'nl' ? '/nl/' : `/${lang}/`;
	const htmlLang =
		lang === 'fr' ? 'fr-FR' : lang === 'de' ? 'de-DE' : lang === 'it' ? 'it-IT' : lang === 'es' ? 'es-ES' : lang === 'nl' ? 'nl-NL' : 'en-GB';

	const guide = {
		breadcrumb: [
			{ label: HOME_LABELS[lang] || 'Home', href: homeHref },
			{ label: copy.hubLabel },
		],
		h1: copy.h1,
		lede: copy.lede,
		authorRole: copy.authorRole,
		illustration: {
			src: ILLUSTRATION.src,
			srcSmall: ILLUSTRATION.srcSmall,
			width: ILLUSTRATION.width,
			height: ILLUSTRATION.height,
			alt: ILLUSTRATION.alt[lang] || ILLUSTRATION.alt.en,
		},
		answer: {
			title: copy.answerTitle,
			html: copy.answerHtml,
			ctaLabel: copy.ctaTools,
			ctaHref: '#dom-hub-tools',
			ctaProductLabel: copy.ctaProducts,
			ctaProductHref: '#fiches-produits',
		},
		pointsTitle: copy.pointsTitle,
		pointsIntro: copy.pointsIntro,
		points: copy.points,
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: copy.faqTitle,
		faq: faqToGuide(copy.faq),
		readAlsoTitle: copy.readAlso,
		readAlso: readAlsoFor(lang),
		hidePartnerShopsInPriceBlocks: true,
	};

	const toolCards = toolsFor(lang);
	const rubricCards = rubricsFor(lang);
	const guideCards = [];

	const extras = {
		methodologyTitle: copy.methodTitle,
		methodologyHtml: copy.methodHtml,
		toolsTitle: copy.toolsTitle,
		toolCards,
		rubricsTitle: copy.rubricsTitle,
		rubricCards,
		guidesTitle: copy.guidesTitle,
		guideCards,
		productCardsTitle: copy.productsTitle,
		productCardIds: [...PRODUCT_IDS],
		conclusionTitle: copy.conclusionTitle,
		conclusionHtml: copy.conclusionHtml,
	};

	return {
		guide,
		extras,
		title: copy.metaTitle,
		description: copy.metaDesc,
		pubDate: PUB,
		updatedDate: UPDATED,
		articleSlug: slug,
		articlePath,
		lang,
		htmlLang,
		market,
		homeHref,
		minutes: 12,
	};
}