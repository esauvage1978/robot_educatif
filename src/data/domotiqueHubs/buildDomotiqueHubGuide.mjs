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
		const label = labels[lang];
		const desc = labels.desc?.[lang];
		if (!href || !label || !desc) return null;
		return { href, label, desc };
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
				fr: 'Consultez des fiches pas à pas pour diagnostiquer Zigbee2MQTT, ZHA, Shelly, Sonoff ou Homey et filtrez les solutions par symptôme.',
				en: 'Browse step-by-step sheets to troubleshoot Zigbee2MQTT, ZHA, Shelly, Sonoff or Homey and filter fixes by symptom.',
				de: 'Nutzen Sie Schritt-für-Schritt-Hilfen, um Zigbee2MQTT, ZHA, Shelly, Sonoff oder Homey zu reparieren, und filtern Sie nach Symptom.',
				it: 'Consultate schede passo passo per risolvere problemi su Zigbee2MQTT, ZHA, Shelly, Sonoff o Homey e filtrate per sintomo.',
				es: 'Consulte fichas paso a paso para diagnosticar Zigbee2MQTT, ZHA, Shelly, Sonoff o Homey y filtre las soluciones por síntoma.',
				nl: 'Bekijk stap-voor-stap-fiches om Zigbee2MQTT, ZHA, Shelly, Sonoff of Homey te troubleshooten en filter op symptoom.',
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
				fr: 'Vérifiez si un appareil fonctionne nativement, avec un module complémentaire ou pas du tout sur votre box domotique.',
				en: 'Check whether a device works out of the box, needs an add-on, or is unsupported on your smart-home hub.',
				de: 'Prüfen Sie, ob ein Gerät auf Ihrer Zentrale nativ läuft, ein Zusatzmodul braucht oder nicht unterstützt wird.',
				it: 'Verificate se un dispositivo è supportato in modo nativo, richiede un modulo aggiuntivo o non è compatibile con la vostra centralina.',
				es: 'Compruebe si un dispositivo funciona de serie, necesita un módulo extra o no es compatible con su central domótica.',
				nl: 'Controleer of een apparaat native werkt, een module nodig heeft of niet wordt ondersteund op uw hub.',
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
				fr: 'Comparez Zigbee, Thread, Matter, Wi‑Fi et les budgets réalistes avant d’acheter vos premiers équipements.',
				en: 'Compare Zigbee, Thread, Matter, Wi‑Fi and realistic budgets before you buy your first gear.',
				de: 'Vergleichen Sie Zigbee, Thread, Matter, WLAN und realistische Budgets, bevor Sie die erste Hardware kaufen.',
				it: 'Confrontate Zigbee, Thread, Matter, Wi‑Fi e budget realistici prima di acquistare i primi dispositivi.',
				es: 'Compare Zigbee, Thread, Matter, Wi‑Fi y presupuestos realistas antes de comprar el primer material.',
				nl: 'Vergelijk Zigbee, Thread, Matter, Wi‑Fi en realistische budgetten voordat u de eerste hardware koopt.',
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
				fr: 'Comparez les alimentations officielles et compatibles pour Raspberry Pi, les dongles USB et les sondes domotiques.',
				en: 'Compare official and budget power supplies for Raspberry Pi, USB dongles and smart-home probes.',
				de: 'Vergleichen Sie offizielle und günstige Netzteile für den Raspberry Pi, USB-Sticks und Sensoren.',
				it: 'Confrontate alimentatori ufficiali e compatibili per Raspberry Pi, dongle USB e sonde domotiche.',
				es: 'Compare fuentes oficiales y compatibles para Raspberry Pi, dongles USB y sondas domóticas.',
				nl: 'Vergelijk officiële en budgetvoedingen voor Raspberry Pi, USB-dongles en smart-home-sensoren.',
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
				fr: 'Estimez le nombre de relais Zigbee nécessaires selon la surface de votre logement et l’épaisseur des murs.',
				en: 'Estimate how many Zigbee repeaters you need from your floor area and wall types.',
				de: 'Schätzen Sie die nötige Anzahl an Zigbee-Repeatern anhand der Wohnfläche und der Wände.',
				it: 'Stimate quanti ripetitori Zigbee servono in base alla superficie dell’abitazione e ai muri.',
				es: 'Estime cuántos repetidores Zigbee necesita según la superficie de la vivienda y los muros.',
				nl: 'Schat hoeveel Zigbee-repeaters u nodig hebt op basis van de woonoppervlakte en de muren.',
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
				fr: 'Générez une liste d’achats complète pour monter un capteur ou un actionneur ESPHome.',
				en: 'Generate a full shopping list to build an ESPHome sensor or actuator.',
				de: 'Erstellen Sie eine vollständige Einkaufsliste für einen ESPHome-Sensor oder -Aktor.',
				it: 'Generate una lista della spesa completa per costruire un sensore o attuatore ESPHome.',
				es: 'Genere una lista de la compra completa para montar un sensor o actuador ESPHome.',
				nl: 'Genereer een volledige boodschappenlijst om een ESPHome-sensor of -actuator te bouwen.',
			},
		}),
	].filter(Boolean);

	if (lang === 'fr') {
		items.unshift(
			{
				href: '/domotique/configurateur-projet-domotique/',
				label: 'Catalogue de 100 projets',
				desc: 'Parcourez des fiches de projets avec schémas, budget indicatif et tutoriel pas à pas pour garage, volets, éclairage ou chauffage.',
			},
			{
				href: '/domotique/diagnostic-par-symptome/',
				label: 'Diagnostic par symptôme',
				desc: 'Identifiez la cause d’une déconnexion, d’une latence ou d’un échec d’appairage grâce à un arbre de questions par marque.',
			},
			{
				href: '/domotique/tableau-raspberry-hat/',
				label: 'Raspberry Pi et HAT',
				desc: 'Comparez les Raspberry Pi 3, 4, 5 et Zero 2 W pour la domotique, avec GPIO, dongles USB et alimentation adaptée.',
			},
		);
	}

	return dedupeLinks(items);
}

/** @param {string} lang */
function rubricsFor(lang) {
	const rubPath = SECTION_INDEX_PATHS.rubrique[lang];
	const espPath = SECTION_INDEX_PATHS['esp32-projects'][lang];
	const rubrics = {
		fr: [
			{
				href: '/domotique/rubrique/debuter/',
				label: 'Débuter',
				desc: 'Découvrez comment choisir un protocole, fixer un budget et acheter vos premiers équipements sans jargon technique.',
			},
			{
				href: '/domotique/rubrique/home-assistant/',
				label: 'Home Assistant',
				desc: 'Suivez nos guides pour installer Home Assistant, ajouter Zigbee et créer des automatisations qui restent chez vous.',
			},
			{ href: rubPath, label: 'Toutes les rubriques', desc: 'Parcourez ESP32, guides d’achat et robots aspirateurs depuis un seul index.' },
			{ href: espPath, label: 'Projets ESP32', desc: 'Réalisez des tutoriels ESPHome et reliez-les à Home Assistant.' },
			{
				href: '/domotique/rubrique/robots-aspirateurs/',
				label: 'Robots aspirateurs',
				desc: 'Comparez les aspirateurs par budget et vérifiez leur compatibilité avec Home Assistant.',
			},
		],
		en: [
			{
				href: '/en/smart-home/getting-started/',
				label: 'Getting started',
				desc: 'Learn how to pick a protocol, plan a weekend install and avoid juggling duplicate apps.',
			},
			{
				href: '/en/smart-home/home-assistant/',
				label: 'Home Assistant',
				desc: 'Follow our guides to set up Home Assistant, add Zigbee coordinators and build automations on your LAN.',
			},
			{ href: rubPath, label: 'All topics', desc: 'Browse every smart-home topic we publish from a single index.' },
			{ href: espPath, label: 'ESP32 projects', desc: 'Build ESPHome devices and wire them into Home Assistant.' },
			{ href: '/en/smart-home/buying-guides/', label: 'Buying guides', desc: 'Compare dongles, smart plugs and hubs before you order.' },
		],
		de: [
			{
				href: '/de/smart-home/einstieg/',
				label: 'Einstieg',
				desc: 'Wählen Sie ein Funkprotokoll und planen Sie einen realistischen Smart-Home-Einstieg fürs Wochenende.',
			},
			{
				href: '/de/smart-home/home-assistant-raspberry-pi-5-installation/',
				label: 'Home Assistant installieren',
				desc: 'Installieren Sie Home Assistant Schritt für Schritt auf dem Raspberry Pi 5 und schließen Sie Zigbee an.',
			},
			{ href: rubPath, label: 'Alle Themen', desc: 'Stöbern Sie in allen Smart-Home-Themen des Portals über einen Index.' },
			{ href: espPath, label: 'ESP32-Projekte', desc: 'Bauen Sie ESPHome-Geräte und binden Sie sie in Home Assistant ein.' },
			{
				href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
				label: 'Zigbee-Stick',
				desc: 'Vergleichen Sie USB-Zigbee-Koordinatoren für ZHA und Zigbee2MQTT, bevor Sie bestellen.',
			},
		],
		it: [
			{
				href: '/it/domotica/come-iniziare/',
				label: 'Principianti',
				desc: 'Scoprite come scegliere un protocollo, definire un budget e pianificare il primo weekend in una stanza.',
			},
			{
				href: '/it/domotica/installare-home-assistant-raspberry-pi-5/',
				label: 'Installare Home Assistant',
				desc: 'Installate Home Assistant sul Raspberry Pi 5 e collegate un coordinatore Zigbee seguendo la guida passo passo.',
			},
			{ href: rubPath, label: 'Tutti i temi', desc: 'Sfogliate tutte le rubriche domotica del sito da un unico indice.' },
			{ href: espPath, label: 'Progetti ESP32', desc: 'Realizzate progetti ESPHome e collegateli a Home Assistant.' },
			{
				href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
				label: 'Chiavetta Zigbee',
				desc: 'Confrontate gli stick USB Zigbee per ZHA e Zigbee2MQTT prima di ordinare.',
			},
		],
		es: [
			{
				href: '/es/domotica/como-empezar/',
				label: 'Principiantes',
				desc: 'Aprenda a elegir un protocolo, fijar un presupuesto y planificar un fin de semana realista en una habitación.',
			},
			{
				href: '/es/domotica/instalar-home-assistant-raspberry-pi-5/',
				label: 'Instalar Home Assistant',
				desc: 'Instale Home Assistant en el Raspberry Pi 5 y conecte un dongle Zigbee con la guía paso a paso.',
			},
			{ href: rubPath, label: 'Todos los temas', desc: 'Explore todas las rúbricas de domótica del sitio desde un solo índice.' },
			{ href: espPath, label: 'Proyectos ESP32', desc: 'Construya sensores ESPHome e intégrelo en Home Assistant.' },
			{
				href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
				label: 'Dongle Zigbee',
				desc: 'Compare coordinadores USB Zigbee para ZHA y Zigbee2MQTT antes de comprar.',
			},
		],
		nl: [
			{ href: rubPath, label: 'Thema’s', desc: 'Blader door alle smart-home-onderwerpen op de site via één overzichtspagina.' },
			{ href: espPath, label: 'ESP32-projecten', desc: 'Volg ESP32-projecten en koppel ze aan Home Assistant.' },
			{
				href: '/nl/smart-home/topics/',
				label: 'Onderwerpen smart home',
				desc: 'Vind themagidsen en vergelijkingen die passen bij Nederland en België.',
			},
		],
	};

	const list = rubrics[lang];
	if (!list?.length) return [];
	return dedupeLinks(list.filter((r) => r?.href));
}

const READ_ALSO_PROTOCOL_COVER = '/images/domotique/zigbee-tester-homey/05-signal-excellent-gros-plan.webp';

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
				image: READ_ALSO_PROTOCOL_COVER,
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
				image: READ_ALSO_PROTOCOL_COVER,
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
				image: READ_ALSO_PROTOCOL_COVER,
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
				image: READ_ALSO_PROTOCOL_COVER,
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
				image: READ_ALSO_PROTOCOL_COVER,
				text: 'Compara Zigbee, Matter, Thread y Wi‑Fi antes de comprar.',
			},
		],
		nl: [
			{
				title: 'Zigbee-bereik testen met Homey Pro',
				href: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
				image: READ_ALSO_PROTOCOL_COVER,
				text: 'Meet het Zigbee-signaal in huis met de ESP32-C6 en Homey Pro Mini.',
			},
			{
				title: 'Heatzy Pilote op stuurdraad aansluiten',
				href: '/nl/smart-home/heatzy-pilote-installeren-stuurdraad-radiator/',
				image: '/images/domotique/heatzy-pilote/heatzy-pilote-og.webp',
				text: 'Sluit een slimme thermostaatknop aan op de bestaande radiator zonder de verwarming te vervangen.',
			},
			{
				title: 'Heatzy Pilote versus Pilote Pro',
				href: '/nl/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
				image: '/images/domotique/heatzy-pilote-pro/heatzy-pilote-pro-hero-1200.webp',
				text: 'Vergelijk beide modellen voordat u een slimme radiatorregeling bestelt.',
			},
		],
	};
	return map[lang] || [];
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