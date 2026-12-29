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

/** @param {Array<{href: string, label: string, desc?: string}>} items */
function linkListHtml(items) {
	const lis = items
		.filter((i) => i.href)
		.map((i) => {
			const d = i.desc ? `<p class="dom-hub-link-desc">${i.desc}</p>` : '';
			return `<li><a href="${i.href}">${i.label}</a>${d}</li>`;
		})
		.join('');
	return `<ul class="dom-hub-links">${lis}</ul>`;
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
				fr: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey — fiches filtrables.',
				en: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey — filterable sheets.',
				de: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey.',
				it: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey.',
				es: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey.',
				nl: 'Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey.',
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
				fr: 'Protocole × box × module : statuts natif, plugin ou non supporté.',
				en: 'Protocol × hub × device: native, plugin or unsupported.',
				de: 'Protokoll × Zentrale × Gerät.',
				it: 'Protocollo × centralina × modulo.',
				es: 'Protocolo × central × módulo.',
				nl: 'Protocol × hub × apparaat.',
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

	return linkListHtml(items);
}

/** @param {string} lang */
function rubricsFor(lang) {
	const rubPath = SECTION_INDEX_PATHS.rubrique[lang] || SECTION_INDEX_PATHS.rubrique.en;
	const espPath = SECTION_INDEX_PATHS['esp32-projects'][lang] || SECTION_INDEX_PATHS['esp32-projects'].en;
	const errPath = SECTION_INDEX_PATHS['code-error'][lang] || SECTION_INDEX_PATHS['code-error'].en;

	const rubrics = {
		fr: [
			{ href: '/domotique/rubrique/debuter/', label: 'Débuter', desc: 'Protocoles, budget, premiers achats.' },
			{ href: '/domotique/rubrique/home-assistant/', label: 'Home Assistant', desc: 'Installation, Zigbee, automatisations.' },
			{ href: rubPath, label: 'Toutes les rubriques', desc: 'ESP32, guides d’achat, aspirateurs.' },
			{ href: espPath, label: 'Projets ESP32', desc: 'ESPHome et intégration HA.' },
			{ href: '/domotique/rubrique/robots-aspirateurs/', label: 'Robots aspirateurs', desc: 'Par budget et intégration HA.' },
			{ href: errPath, label: 'Index codes erreur', desc: 'Accès rapide aux fiches symptôme.' },
		],
		en: [
			{ href: '/en/smart-home/getting-started/', label: 'Getting started', desc: 'Protocols and a weekend plan.' },
			{ href: '/en/smart-home/home-assistant/', label: 'Home Assistant', desc: 'Hub install and Zigbee.' },
			{ href: rubPath, label: 'All topics', desc: 'Five editorial sections.' },
			{ href: espPath, label: 'ESP32 projects', desc: 'ESPHome builds.' },
			{ href: '/en/smart-home/buying-guides/', label: 'Buying guides', desc: 'Dongles, plugs, hubs.' },
			{ href: errPath, label: 'Error index', desc: 'Quick access to fault sheets.' },
		],
		de: [
			{ href: '/de/smart-home/einstieg/', label: 'Einstieg', desc: 'Protokolle und Plan.' },
			{
				href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/',
				label: 'Home Assistant installieren',
				desc: 'Pi 5 und Zigbee.',
			},
			{ href: rubPath, label: 'Alle Themen', desc: 'Fünf Rubriken.' },
			{ href: espPath, label: 'ESP32-Projekte', desc: 'ESPHome.' },
			{ href: '/de/smart-home/bester-zigbee-stick-home-assistant/', label: 'Zigbee-Stick', desc: 'Vergleich der Sticks.' },
			{ href: errPath, label: 'Fehler-Index', desc: 'Symptom-Fiches.' },
		],
		it: [
			{ href: '/it/domotica/come-iniziare/', label: 'Principianti', desc: 'Protocolli e piano.' },
			{
				href: '/it/domotica/installare-home-assistant-raspberry-pi-5/',
				label: 'Installare Home Assistant',
				desc: 'Su Raspberry Pi 5.',
			},
			{ href: rubPath, label: 'Tutti i temi', desc: 'Cinque sezioni.' },
			{ href: espPath, label: 'Progetti ESP32', desc: 'ESPHome.' },
			{ href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/', label: 'Chiavetta Zigbee', desc: 'Confronto.' },
			{ href: errPath, label: 'Indice errori', desc: 'Fiche rapide.' },
		],
		es: [
			{ href: '/es/domotica/como-empezar/', label: 'Principiantes', desc: 'Protocolos y plan.' },
			{
				href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/',
				label: 'Instalar Home Assistant',
				desc: 'En Raspberry Pi 5.',
			},
			{ href: rubPath, label: 'Todos los temas', desc: 'Cinco secciones.' },
			{ href: espPath, label: 'Proyectos ESP32', desc: 'ESPHome.' },
			{ href: '/es/domotica/mejor-dongle-zigbee-home-assistant/', label: 'Dongle Zigbee', desc: 'Comparativa.' },
			{ href: errPath, label: 'Índice de errores', desc: 'Fichas rápidas.' },
		],
		nl: [
			{ href: rubPath, label: 'Thema’s', desc: 'Vijf secties smart home.' },
			{ href: espPath, label: 'ESP32-projecten', desc: 'ESPHome-tutorials.' },
			{ href: errPath, label: 'Foutcodes', desc: 'Snel naar storingsfiches.' },
			{ href: '/en/smart-home/getting-started/', label: 'Getting started (EN)', desc: 'Uitgebreide startgids in het Engels.' },
		],
	};

	return linkListHtml(rubrics[lang] || rubrics.en);
}

/** @param {string} lang */
function defaultGuidesFor(lang) {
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
					{
						href: '/domotique/raspberry-pi-5-nvme-serveur-domotique-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe : Docker HA & Zigbee2MQTT',
					},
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
					{
						href: '/en/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe: Docker HA & Zigbee2MQTT',
					},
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
					{
						href: '/de/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe: Docker HA & Zigbee2MQTT',
					},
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
					{
						href: '/it/domotica/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe: Docker HA & Zigbee2MQTT',
					},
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
					{
						href: '/es/domotica/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe: Docker HA & Zigbee2MQTT',
					},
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
				title: 'Verder lezen',
				sections: [
					{ href: '/en/smart-home/getting-started/', label: 'Getting started' },
					{ href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
					{
						href: '/nl/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
						label: 'Pi 5 + NVMe: Docker HA & Zigbee2MQTT',
					},
					{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', label: 'Zigbee dongle' },
					{ href: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/', label: 'Zigbee-bereiktester (ESP32-C6)' },
				],
			},
		],
	};

	const chosen = blocks[lang] || blocks.en;
	return chosen
		.map(
			(b) =>
				`<h3 class="dom-hub-h3">${b.title}</h3>${linkListHtml(b.sections.map((s) => ({ href: s.href, label: s.label })))}`,
		)
		.join('');
}

function faqToGuide(faq) {
	return faq.map((f) => ({ question: f.q, answerHtml: `<p>${f.a}</p>` }));
}

function readAlsoFor(lang) {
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
				image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
				text: 'Zigbee, Matter, Thread, Wi‑Fi.',
			},
		],
		en: [
			{
				title: 'Getting started',
				href: '/en/smart-home/getting-started/',
				image: '/images/products/home-assistant-green.webp',
				text: 'Weekend plan for beginners.',
			},
			{
				title: 'Install HA on Pi 5',
				href: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				text: 'Condensed walkthrough.',
			},
			{
				title: 'Protocols 2027',
				href: '/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/',
				image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
				text: 'Pick your radio.',
			},
		],
	};
	if (map[lang]) return map[lang];
	if (lang === 'de') {
		return map.en.map((c) => ({
			...c,
			href: c.href
				.replace('/en/smart-home/getting-started/', '/de/smart-home/einstieg/')
				.replace('/en/smart-home/install-home-assistant-raspberry-pi-5/', '/de/smart-home/home-assistant-raspberry-pi-5-installation/')
				.replace('/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/', '/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/'),
			title: c.title.replace('Getting started', 'Einstieg').replace('Install HA on Pi 5', 'HA auf Pi 5').replace('Protocols 2027', 'Protokolle 2027'),
		}));
	}
	if (lang === 'it') {
		return map.en.map((c) => ({
			...c,
			href: c.href
				.replace('/en/smart-home/getting-started/', '/it/domotica/come-iniziare/')
				.replace('/en/smart-home/install-home-assistant-raspberry-pi-5/', '/it/domotica/installare-home-assistant-raspberry-pi-5/')
				.replace('/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/', '/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/'),
		}));
	}
	if (lang === 'es') {
		return map.en.map((c) => ({
			...c,
			href: c.href
				.replace('/en/smart-home/getting-started/', '/es/domotica/como-empezar/')
				.replace('/en/smart-home/install-home-assistant-raspberry-pi-5/', '/es/domotica/instalar-home-assistant-raspberry-pi-5/')
				.replace('/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/', '/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/'),
		}));
	}
	return map.en;
}

/**
 * @param {string} lang
 * @param {{ latestGuidesAppend?: string }} [opts]
 */
export function buildDomotiqueHubPage(lang, opts = {}) {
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

	let guidesHtml = defaultGuidesFor(lang);
	if (opts.latestGuidesAppend) {
		guidesHtml += opts.latestGuidesAppend;
	}

	const extras = {
		methodologyTitle: copy.methodTitle,
		methodologyHtml: copy.methodHtml,
		toolsTitle: copy.toolsTitle,
		toolsHtml: toolsFor(lang),
		rubricsTitle: copy.rubricsTitle,
		rubricsHtml: rubricsFor(lang),
		guidesTitle: copy.guidesTitle,
		guidesHtml,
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