import { domotiquePath, frDomotiquePath } from './domotiqueI18n.mjs';
import { SMART_HOME_TOOL_PATHS } from './smartHomeToolPaths.mjs';

const L = (fr, en, de, it, es, nl = '') => ({ fr, en, de, it, es, nl });
const MAX_LINKS = 5;
const SEE_ALL = L('Tout voir →', 'See all →', 'Alle anzeigen →', 'Vedi tutto →', 'Ver todo →', 'Alles bekijken →');
const HUB = {
	fr: '/domotique/',
	en: '/en/smart-home/',
	de: '/de/smart-home/',
	it: '/it/domotica/',
	es: '/es/domotica/',
	nl: '/en/smart-home/',
};
const RUBRIQUE = {
	debuter: {
		fr: '/domotique/rubrique/debuter/',
		en: '/en/smart-home/getting-started-guides/',
		de: '/de/smart-home/einstieg/',
		it: '/it/domotica/come-iniziare/',
		es: '/es/domotica/como-empezar/',
		nl: '/en/smart-home/getting-started-guides/',
	},
	'home-assistant': {
		fr: '/domotique/rubrique/home-assistant/',
		en: '/en/smart-home/home-assistant/',
		de: '/de/smart-home/',
		it: '/it/domotica/',
		es: '/es/domotica/',
		nl: '/en/smart-home/home-assistant/',
	},
	esp32: {
		fr: '/domotique/rubrique/esp32/',
		en: '/en/smart-home/esp32-projects/',
		de: '/de/smart-home/esp32-smart-home-projektideen/',
		it: '/it/domotica/progetti-esp32-domotica/',
		es: '/es/domotica/proyectos-esp32-domotica/',
		nl: '/en/smart-home/esp32-projects/',
	},
	'guides-achat': {
		fr: '/domotique/rubrique/guides-achat/',
		en: '/en/smart-home/buying-guides/',
		de: '/de/smart-home/',
		it: '/it/domotica/',
		es: '/es/domotica/',
		nl: '/en/smart-home/buying-guides/',
	},
};

function article(slug, labels) {
	return { slug, labels };
}

function onlyFr(href, labels) {
	return { href: { fr: href }, labels };
}

function paths(href, labels) {
	return { href, labels };
}

const GROUPS = [
	{
		title: L('Débuter', 'Getting started', 'Einstieg', 'Iniziare', 'Empezar', 'Start'),
		seeAll: RUBRIQUE.debuter,
		links: [
			article('debuter-domotique-par-ou-commencer', L('Par où commencer', 'Where to start', 'Wo anfangen', 'Da dove iniziare', 'Por dónde empezar', 'Waar te beginnen')),
			onlyFr('/domotique/quelle-box-domotique-choisir-debutant/', L('Quelle box choisir', '', '', '', '')),
			onlyFr('/domotique/premiers-appareils-domotique-acheter/', L('Premiers appareils', '', '', '', '')),
			article('protocoles-domotique-zigbee-wifi-thread-matter', L('Zigbee, Wi-Fi, Matter', 'Zigbee, Wi-Fi, Matter', 'Zigbee, WLAN, Matter', 'Zigbee, Wi-Fi, Matter', 'Zigbee, Wi-Fi, Matter', 'Zigbee, Wi-Fi, Matter')),
			article('home-assistant-jeedom-homey-quel-systeme-choisir', L('Quel système choisir', 'Which hub', 'Welche Zentrale', 'Quale sistema', 'Qué sistema', 'Welke hub kiezen')),
			article('domotique-location-sans-travaux', L('En location, sans travaux', 'Renting, no drilling', 'Mietwohnung, ohne Bohren', 'In affitto, senza lavori', 'De alquiler, sin obras', 'Huren, zonder boren')),
			article('maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa', L('Comparatif 2027', '2027 comparison', 'Vergleich 2027', 'Confronto 2027', 'Comparativa 2027', 'Vergelijking 2027')),
		],
	},
	{
		title: L('Home Assistant', 'Home Assistant', 'Home Assistant', 'Home Assistant', 'Home Assistant', 'Home Assistant'),
		seeAll: RUBRIQUE['home-assistant'],
		links: [
			article('home-assistant-raspberry-pi-5-installation', L('Installer sur Pi 5', 'Install on Pi 5', 'Auf dem Pi 5 installieren', 'Installare sul Pi 5', 'Instalar en la Pi 5', 'Installeren op Pi 5')),
			article(
				'raspberry-pi-5-nvme-serveur-domotique-home-assistant-zigbee2mqtt',
				L(
					'Pi 5 + NVMe + Docker HA',
					'Pi 5 + NVMe + Docker HA',
					'Pi 5 + NVMe + Docker HA',
					'Pi 5 + NVMe + Docker HA',
					'Pi 5 + NVMe + Docker HA',
					'Pi 5 + NVMe + Docker HA',
				),
			),
			article('home-assistant-green-vs-raspberry-pi-5', L('Green ou Pi 5', 'Green or Pi 5', 'Green oder Pi 5', 'Green o Pi 5', 'Green o Pi 5', 'Green of Pi 5')),
			article('home-assistant-zigbee2mqtt-ou-zha', L('Zigbee2MQTT ou ZHA', 'Zigbee2MQTT or ZHA', 'Zigbee2MQTT oder ZHA', 'Zigbee2MQTT o ZHA', 'Zigbee2MQTT o ZHA', 'Zigbee2MQTT of ZHA')),
			article('home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries', L('Version 2026.10', 'Release 2026.10', 'Version 2026.10', 'Versione 2026.10', 'Versión 2026.10', 'Versie 2026.10')),
			article('secours-electrique-home-assistant-onduleur-station', L('Secours électrique', 'Backup power', 'Notstrom', 'Alimentazione di riserva', 'Respaldo eléctrico', 'Noodstroom')),
		],
	},
	{
		title: L('ESP32', 'ESP32', 'ESP32', 'ESP32', 'ESP32', 'ESP32'),
		seeAll: RUBRIQUE.esp32,
		links: [
			article('quelle-carte-esp32-choisir-domotique', L('Quelle carte choisir', 'Which board', 'Welche Platine', 'Quale scheda', 'Qué placa', 'Welke board')),
			onlyFr('/domotique/bases-cablage-esp32-gpio/', L('Câblage GPIO', '', '', '', '')),
			onlyFr('/domotique/installer-esphome-home-assistant/', L('Installer ESPHome', '', '', '', '')),
			article('esp32-esphome-capteur-temperature', L('Capteur de température', 'Temperature sensor', 'Temperatursensor', 'Sensore di temperatura', 'Sensor de temperatura', 'Temperatuursensor')),
			article('projets-esp32-domotique', L('Idées de projets', 'Project ideas', 'Projektideen', 'Idee di progetti', 'Ideas de proyectos', 'Projectideeën')),
			article('ouvrir-porte-garage-smartphone-esp32-esphome', L('Porte de garage', 'Garage door', 'Garagentor', 'Porta del garage', 'Puerta del garaje', 'Garagedeur')),
			article('testeur-portee-zigbee-homey-pro-esp32-c6', L('Testeur Zigbee Homey', 'Zigbee range tester', 'Zigbee-Reichweiten-Tester', 'Tester portata Zigbee', 'Probador Zigbee Homey', 'Zigbee-bereiktester')),
			article('unboxing-kit-electrohobby-esp32', L('Unboxing ElectroHobby', 'ElectroHobby unboxing', 'ElectroHobby ausgepackt', 'Unboxing ElectroHobby', 'Unboxing ElectroHobby', 'ElectroHobby unboxing')),
		],
	},
	{
		title: L('Acheter', 'Buying', 'Kaufen', 'Acquistare', 'Comprar', 'Kopen'),
		seeAll: RUBRIQUE['guides-achat'],
		links: [
			article('meilleur-dongle-zigbee-home-assistant', L('Clé Zigbee', 'Zigbee dongle', 'Zigbee-Stick', 'Chiavetta Zigbee', 'Dongle Zigbee', 'Zigbee-dongle')),
			article('prise-connectee-zigbee-home-assistant', L('Prise connectée', 'Smart plug', 'Smarte Steckdose', 'Presa smart', 'Enchufe inteligente', 'Slimme stekker')),
			article('capteur-temperature-zigbee', L('Capteur Zigbee', 'Zigbee sensor', 'Zigbee-Sensor', 'Sensore Zigbee', 'Sensor Zigbee', 'Zigbee-sensor')),
			article('camera-surveillance-exterieure-solaire-iegeek', L('Caméra solaire', 'Solar camera', 'Solarkamera', 'Telecamera solare', 'Cámara solar', 'Zonnecamera')),
			article('robot-aspirateur-moins-de-200-euros', L('Aspirateur – 200 €', 'Vacuum under 200', 'Saugroboter unter 200 €', 'Aspirapolvere sotto 200 €', 'Aspirador por menos de 200 €', 'Stofzuiger onder 200 €')),
		],
	},
	{
		title: L('Outils', 'Tools', 'Werkzeuge', 'Strumenti', 'Herramientas', 'Hulpmiddelen'),
		seeAll: HUB,
		links: [
			onlyFr('/domotique/configurateur-projet-domotique/', L('Configurateur de projet', '', '', '', '')),
			onlyFr('/domotique/diagnostic-par-symptome/', L('Diagnostic par symptôme', '', '', '', '')),
			paths(SMART_HOME_TOOL_PATHS.troubleshooting, L('Codes erreurs', 'Error codes', 'Fehlercodes', 'Codici errore', 'Códigos de error', 'Foutcodes')),
			paths(SMART_HOME_TOOL_PATHS.compatMatrix, L('Compatibilité', 'Compatibility matrix', 'Kompatibilitätsmatrix', 'Matrice di compatibilità', 'Matriz de compatibilidad', 'Compatibiliteitsmatrix')),
			paths(SMART_HOME_TOOL_PATHS.spareParts, L('Pièces et capteurs', 'Spare parts and sensors', 'Ersatzteile und Sensoren', 'Ricambi e sensori', 'Repuestos y sensores', 'Reserveonderdelen')),
		],
	},
];

function langOf(pathname) {
	const p = pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p === '/de' || p.startsWith('/de/')) return 'de';
	if (p === '/it' || p.startsWith('/it/')) return 'it';
	if (p === '/es' || p.startsWith('/es/')) return 'es';
	if (p === '/nl' || p.startsWith('/nl/')) return 'nl';
	if (
		p === '/en' ||
		p.startsWith('/en/') ||
		p === '/uk' ||
		p.startsWith('/uk/') ||
		p === '/ca' ||
		p.startsWith('/ca/') ||
		p === '/us' ||
		p.startsWith('/en/')
	) {
		return 'en';
	}
	return 'fr';
}

function hrefOf(item, lang) {
	const loc = lang;
	if (item.slug) {
		return loc === 'fr' ? frDomotiquePath(item.slug) : domotiquePath(loc, item.slug);
	}
	return item.href?.[loc] || null;
}

export function navDomotiqueForPath(pathname) {
	const lang = langOf(pathname);
	const trigger = { fr: 'Domotique', en: 'Smart home', de: 'Smart Home', it: 'Domotica', es: 'Domótica', nl: 'Slim huis' }[lang];
	const groups = GROUPS.map((group) => {
		const links = group.links
			.map((item) => {
				const href = hrefOf(item, lang);
				const label = item.labels[lang];
				if (!href || !label) return null;
				return { href, label, hint: '' };
			})
			.filter(Boolean)
			.slice(0, MAX_LINKS);
		const seeHref = group.seeAll?.[lang] || group.seeAll?.en;
		const seeLabel = SEE_ALL[lang] || SEE_ALL.en;
		if (seeHref && seeLabel) {
			links.push({ href: seeHref, label: seeLabel, hint: '', seeAll: true });
		}
		return { title: group.title[lang], links };
	}).filter((group) => group.links.length > 0);
	return { trigger, cols: groups.length, groups };
}
