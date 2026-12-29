import { TROUBLE_ENTRIES } from './smartHomeTroubleshooting.mjs';
import { FORUM_ERROR_ENTRIES } from './forumErrorEntries.mjs';
import { ESSENTIAL_ERROR_ENTRIES } from './essentialErrorEntries.mjs';
import {
	buildCauseParagraphsForLang,
	buildPreventionParagraphsForLang,
	buildDefaultFaqForLang,
	buildStepsIntroForLang,
	ERROR_EDITORIAL_LANGS,
} from './errorPageEditorialLocales.mjs';

/** @typedef {{ slug: string, category_slug: string, brand_slug: string, product_slug: string|null, applicable_products?: string[], error_code: string, difficulty: number, time: string, cost: string, tools: Record<string,string>, ecosystem: string[], title: Record<string,string>, symptoms: Record<string,string>, fix: Record<string,string>, caution?: Record<string,string>, savNote?: Record<string,string> }} CatalogErrorEntry */

/** @typedef {'fr'|'en'|'de'|'it'|'es'} Lang */

export const DEVICE_CATEGORIES = [
	{
		slug: 'micromodules-relais',
		sort_order: 10,
		name_fr: 'Micromodules & Relais encastrables',
		name_en: 'In-wall modules & relays',
		name_de: 'Unterputzmodule & Relais',
		name_it: 'Micromoduli & relè a incasso',
		name_es: 'Micromódulos y relés empotrados',
		name_nl: 'Inbouwmodules & relais',
	},
	{
		slug: 'coordinateurs-cles',
		sort_order: 20,
		name_fr: 'Coordinateurs & Clés Zigbee/Thread',
		name_en: 'Zigbee/Thread coordinators & sticks',
		name_de: 'Zigbee/Thread-Coordinators & Sticks',
		name_it: 'Coordinatori e chiavette Zigbee/Thread',
		name_es: 'Coordinadores y dongles Zigbee/Thread',
		name_nl: 'Zigbee/Thread-coördinatoren & -sticks',
	},
	{
		slug: 'box-passerelles',
		sort_order: 30,
		name_fr: 'Box & Passerelles Domotiques',
		name_en: 'Smart home hubs & gateways',
		name_de: 'Smart-Home-Boxen & Gateways',
		name_it: 'Box e gateway domotici',
		name_es: 'Centrales y pasarelas domóticas',
		name_nl: 'Domoticahubs & gateways',
	},
	{
		slug: 'capteurs-detecteurs',
		sort_order: 40,
		name_fr: 'Capteurs & Détecteurs',
		name_en: 'Sensors & detectors',
		name_de: 'Sensoren & Detektoren',
		name_it: 'Sensori e rilevatori',
		name_es: 'Sensores y detectores',
		name_nl: 'Sensoren & detectoren',
	},
	{
		slug: 'tetes-thermostatiques',
		sort_order: 50,
		name_fr: 'Têtes thermostatiques & Chauffage',
		name_en: 'Thermostatic heads & heating',
		name_de: 'Thermostatköpfe & Heizung',
		name_it: 'Teste termostatiche e riscaldamento',
		name_es: 'Cabezales termostáticos y calefacción',
		name_nl: 'Thermostaatknoppen & verwarming',
	},
	{
		slug: 'robots-educatifs',
		sort_order: 60,
		name_fr: 'Robots éducatifs & Cartes mBot/Arduino',
		name_en: 'Educational robots & mBot/Arduino boards',
		name_de: 'Lernroboter & mBot/Arduino-Karten',
		name_it: 'Robot educativi e schede mBot/Arduino',
		name_es: 'Robots educativos y placas mBot/Arduino',
		name_nl: 'Leerrobots & mBot/Arduino-boards',
	},
];

export const BRANDS = [
	{
		slug: 'shelly',
		name: 'Shelly',
		is_affiliate_partner: 1,
		priority_rank: 1,
		official_site_url: 'https://www.shelly.com',
		support_url: 'https://support.shelly.cloud',
		support_email: null,
		support_phone: null,
		affiliate_default_url: 'https://www.shelly.com',
	},
	{
		slug: 'makeblock',
		name: 'Makeblock',
		is_affiliate_partner: 1,
		priority_rank: 2,
		official_site_url: 'https://www.makeblock.com',
		support_url: 'https://support.makeblock.com',
		support_email: 'support@makeblock.com',
		support_phone: '+86 755 2639 2228',
		affiliate_default_url: 'https://www.makeblock.com',
	},
	{
		slug: 'sonoff',
		name: 'Sonoff (ITEAD)',
		is_affiliate_partner: 1,
		priority_rank: 3,
		official_site_url: 'https://sonoff.tech',
		support_url: 'https://itead.cc/contact/',
		support_email: 'support@itead.cc',
		support_phone: null,
		affiliate_default_url: 'https://sonoff.tech',
	},
	{
		slug: 'aqara',
		name: 'Aqara',
		is_affiliate_partner: 1,
		priority_rank: 4,
		official_site_url: 'https://www.aqara.com',
		support_url: 'https://www.aqara.com/fr/support/',
		support_email: 'support@aqara.com',
		support_phone: null,
		affiliate_default_url: 'https://www.aqara.com',
	},
	{
		slug: 'homey',
		name: 'Homey (Athom)',
		is_affiliate_partner: 1,
		priority_rank: 5,
		official_site_url: 'https://homey.app',
		support_url: 'https://support.homey.app',
		support_email: null,
		support_phone: null,
		affiliate_default_url: 'https://homey.app',
	},
	{
		slug: 'home-assistant',
		name: 'Home Assistant / Nabu Casa',
		is_affiliate_partner: 1,
		priority_rank: 8,
		official_site_url: 'https://www.home-assistant.io',
		support_url: 'https://www.home-assistant.io/docs/',
		support_email: null,
		support_phone: null,
		affiliate_default_url: 'https://www.nabucasa.com',
	},
	{
		slug: 'esphome',
		name: 'ESPHome',
		is_affiliate_partner: 0,
		priority_rank: 25,
		official_site_url: 'https://esphome.io',
		support_url: 'https://esphome.io/guides/getting_started.html',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'tuya',
		name: 'Tuya / Smart Life',
		is_affiliate_partner: 0,
		priority_rank: 35,
		official_site_url: 'https://www.tuya.com',
		support_url: 'https://developer.tuya.com',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'heatzy',
		name: 'Heatzy',
		is_affiliate_partner: 0,
		priority_rank: 42,
		official_site_url: 'https://heatzy.com',
		support_url: 'https://heatzy.com',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'roborock',
		name: 'Roborock / Dreame',
		is_affiliate_partner: 0,
		priority_rank: 45,
		official_site_url: 'https://www.roborock.com',
		support_url: 'https://support.roborock.com',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'arduino',
		name: 'Arduino',
		is_affiliate_partner: 0,
		priority_rank: 15,
		official_site_url: 'https://www.arduino.cc',
		support_url: 'https://support.arduino.cc',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'tapo',
		name: 'Tapo (TP-Link)',
		is_affiliate_partner: 0,
		priority_rank: 40,
		official_site_url: 'https://www.tapo.com',
		support_url: 'https://www.tapo.com/fr/support/',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'switchbot',
		name: 'SwitchBot',
		is_affiliate_partner: 0,
		priority_rank: 41,
		official_site_url: 'https://www.switch-bot.com',
		support_url: 'https://support.switch-bot.com',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
	{
		slug: 'philips-hue',
		name: 'Philips Hue',
		is_affiliate_partner: 0,
		priority_rank: 42,
		official_site_url: 'https://www.philips-hue.com',
		support_url: 'https://www.philips-hue.com/fr-fr/support',
		support_email: null,
		support_phone: null,
		affiliate_default_url: null,
	},
];

export const PRODUCT_IMAGE_CREDIT =
	'Wikimedia Commons / Open Source (CC-BY-SA / GPL-3.0 / Photo atelier)';

/** @type {{ slug: string, brand_slug: string, category_slug: string, name: string, protocol: string, official_doc_url?: string, image_url: string, image_credit: string }[]} */
const RAW_PRODUCTS = [
	{ slug: 'shelly-1-mini-gen3', brand_slug: 'shelly', category_slug: 'micromodules-relais', name: 'Shelly 1 Mini Gen3', protocol: 'Wi-Fi' },
	{ slug: 'shelly-plus-2pm', brand_slug: 'shelly', category_slug: 'micromodules-relais', name: 'Shelly Plus 2PM', protocol: 'Wi-Fi' },
	{ slug: 'shelly-pro-3em', brand_slug: 'shelly', category_slug: 'micromodules-relais', name: 'Shelly Pro 3EM', protocol: 'Wi-Fi' },
	{ slug: 'shelly-plus-1pm', brand_slug: 'shelly', category_slug: 'micromodules-relais', name: 'Shelly Plus 1PM', protocol: 'Wi-Fi' },
	{ slug: 'shelly-dimmer-2', brand_slug: 'shelly', category_slug: 'micromodules-relais', name: 'Shelly Dimmer 2', protocol: 'Wi-Fi' },
	{ slug: 'sonoff-zbdongle-p', brand_slug: 'sonoff', category_slug: 'coordinateurs-cles', name: 'Sonoff ZBDongle-P', protocol: 'Zigbee' },
	{ slug: 'sonoff-zbdongle-e', brand_slug: 'sonoff', category_slug: 'coordinateurs-cles', name: 'Sonoff ZBDongle-E', protocol: 'Zigbee' },
	{ slug: 'sonoff-zbmini-l2', brand_slug: 'sonoff', category_slug: 'micromodules-relais', name: 'Sonoff ZBMini-L2', protocol: 'Zigbee' },
	{ slug: 'sonoff-zigbee-bridge-pro', brand_slug: 'sonoff', category_slug: 'box-passerelles', name: 'Sonoff Zigbee Bridge Pro', protocol: 'Zigbee' },
	{ slug: 'aqara-door-window-p2', brand_slug: 'aqara', category_slug: 'capteurs-detecteurs', name: 'Aqara Door & Window Sensor P2', protocol: 'Zigbee' },
	{ slug: 'aqara-motion-p2', brand_slug: 'aqara', category_slug: 'capteurs-detecteurs', name: 'Aqara Motion Sensor P2', protocol: 'Zigbee' },
	{ slug: 'aqara-hub-m3', brand_slug: 'aqara', category_slug: 'box-passerelles', name: 'Aqara Hub M3', protocol: 'Matter' },
	{ slug: 'homey-pro-2023', brand_slug: 'homey', category_slug: 'box-passerelles', name: 'Homey Pro (2023)', protocol: 'Zigbee' },
	{ slug: 'homey-pro-2026', brand_slug: 'homey', category_slug: 'box-passerelles', name: 'Homey Pro (2026)', protocol: 'Zigbee' },
	{ slug: 'homey-mini', brand_slug: 'homey', category_slug: 'box-passerelles', name: 'Homey Mini', protocol: 'Wi-Fi' },
	{ slug: 'home-assistant-green', brand_slug: 'home-assistant', category_slug: 'box-passerelles', name: 'Home Assistant Green', protocol: 'Wi-Fi' },
	{ slug: 'home-assistant-yellow', brand_slug: 'home-assistant', category_slug: 'box-passerelles', name: 'Home Assistant Yellow', protocol: 'Zigbee' },
	{ slug: 'makeblock-mbot2', brand_slug: 'makeblock', category_slug: 'robots-educatifs', name: 'Makeblock mBot2', protocol: 'Bluetooth/USB' },
	{ slug: 'makeblock-mbot-mcore', brand_slug: 'makeblock', category_slug: 'robots-educatifs', name: 'Makeblock mBot (mCore)', protocol: 'Bluetooth/USB' },
	{ slug: 'makeblock-cyberpi', brand_slug: 'makeblock', category_slug: 'robots-educatifs', name: 'Makeblock CyberPi', protocol: 'Wi-Fi' },
	{ slug: 'arduino-uno-r3', brand_slug: 'arduino', category_slug: 'robots-educatifs', name: 'Arduino Uno R3', protocol: 'USB' },
	{ slug: 'arduino-uno-r4', brand_slug: 'arduino', category_slug: 'robots-educatifs', name: 'Arduino Uno R4', protocol: 'USB' },
	{ slug: 'tapo-p110', brand_slug: 'tapo', category_slug: 'micromodules-relais', name: 'Tapo P110', protocol: 'Wi-Fi' },
	{ slug: 'tapo-c220', brand_slug: 'tapo', category_slug: 'capteurs-detecteurs', name: 'Tapo C220', protocol: 'Wi-Fi' },
	{ slug: 'switchbot-hub-2', brand_slug: 'switchbot', category_slug: 'box-passerelles', name: 'SwitchBot Hub 2', protocol: 'Matter' },
	{ slug: 'switchbot-curtain-3', brand_slug: 'switchbot', category_slug: 'capteurs-detecteurs', name: 'SwitchBot Curtain 3', protocol: 'Bluetooth/USB' },
	{ slug: 'philips-hue-bridge', brand_slug: 'philips-hue', category_slug: 'box-passerelles', name: 'Philips Hue Bridge', protocol: 'Zigbee' },
	{ slug: 'philips-hue-motion', brand_slug: 'philips-hue', category_slug: 'capteurs-detecteurs', name: 'Philips Hue Motion Sensor', protocol: 'Zigbee' },
	{ slug: 'aqara-thermostat-t1', brand_slug: 'aqara', category_slug: 'tetes-thermostatiques', name: 'Aqara Radiator Thermostat T1', protocol: 'Zigbee' },
];

export const PRODUCTS = RAW_PRODUCTS.map((p) => ({
	...p,
	image_url: `/images/models/${p.slug}.webp`,
	image_credit: PRODUCT_IMAGE_CREDIT,
}));

/** Liaison des fiches domotique existantes vers catégorie / marque / produit */
export const TROUBLE_ENTRY_BINDINGS = {
	'z2m-205': {
		category_slug: 'coordinateurs-cles',
		brand_slug: 'sonoff',
		product_slug: 'sonoff-zbdongle-e',
		applicable_products: ['sonoff-zbdongle-p'],
		error_code: 'Z2M Error 205',
	},
	'z2m-no-route': {
		category_slug: 'capteurs-detecteurs',
		brand_slug: 'aqara',
		product_slug: 'aqara-door-window-p2',
		applicable_products: [
			'aqara-motion-p2',
			'sonoff-zbdongle-e',
			'sonoff-zbdongle-p',
			'sonoff-zbmini-l2',
			'sonoff-zigbee-bridge-pro',
			'philips-hue-motion',
		],
		error_code: 'No network route',
	},
	'z2m-interview-failed': {
		category_slug: 'capteurs-detecteurs',
		brand_slug: 'aqara',
		product_slug: 'aqara-motion-p2',
		applicable_products: ['aqara-door-window-p2', 'aqara-hub-m3'],
		error_code: 'Interview failed',
	},
	'zha-probe-failed': {
		category_slug: 'box-passerelles',
		brand_slug: 'home-assistant',
		product_slug: 'home-assistant-green',
		applicable_products: ['home-assistant-yellow'],
		error_code: 'Failed to probe',
	},
	'shelly-offline': {
		category_slug: 'micromodules-relais',
		brand_slug: 'shelly',
		product_slug: 'shelly-plus-2pm',
		applicable_products: [
			'shelly-1-mini-gen3',
			'shelly-plus-1pm',
			'shelly-pro-3em',
			'shelly-dimmer-2',
		],
		error_code: 'Device offline',
	},
	'shelly-wifi-24': {
		category_slug: 'micromodules-relais',
		brand_slug: 'shelly',
		product_slug: 'shelly-1-mini-gen3',
		applicable_products: ['shelly-plus-1pm', 'shelly-plus-2pm', 'shelly-pro-3em', 'shelly-dimmer-2'],
		error_code: 'Wi-Fi 2.4GHz Offline',
	},
	'sonoff-dongle-ezsp-ember': {
		category_slug: 'coordinateurs-cles',
		brand_slug: 'sonoff',
		product_slug: 'sonoff-zbdongle-p',
		applicable_products: ['sonoff-zbdongle-e'],
		error_code: 'EZSP / Ember driver mismatch',
	},
	'homey-zigbee-full': {
		category_slug: 'box-passerelles',
		brand_slug: 'homey',
		product_slug: 'homey-pro-2023',
		applicable_products: ['homey-pro-2026', 'homey-mini'],
		error_code: 'Zigbee network full',
	},
	'homey-matter-failed': {
		category_slug: 'box-passerelles',
		brand_slug: 'homey',
		product_slug: 'homey-pro-2026',
		applicable_products: ['homey-pro-2023', 'homey-mini'],
		error_code: 'Matter Pairing Failed',
	},
};

/** Traductions FR → EN pour champs outils / coût / libellés filtre (hub codes erreurs). */
const TOOLS_FR_EN = {
	'Navigateur web': 'Web browser',
	'Carte réseau Z2M': 'Z2M network map',
	'Home Assistant': 'Home Assistant',
	'Câble USB': 'USB cable',
	'Gestionnaire de périphériques': 'Device Manager',
	Aucun: 'None',
	Tournevis: 'Screwdriver',
	Terminal: 'Terminal shell',
	'Appli Tapo': 'Tapo app',
	Routeur: 'Router',
	'Routeur / DNS': 'Router / DNS',
	'Routeur Wi-Fi': 'Wi-Fi router',
	Thermomètre: 'Thermometer',
	'Appli SwitchBot': 'SwitchBot app',
	'App Homey': 'Homey app',
	'Chargeur USB-C 5 V 2 A': 'USB-C 5 V 2 A charger',
	'PC + USB Recovery Tool': 'PC + USB recovery tool',
	'Box / IPv6': 'Router / IPv6',
	'Appli Shelly': 'Shelly app',
	'Pince ampèremétrique': 'Clamp meter',
	'Ampoule test': 'Test bulb',
	'Bypass Sonoff': 'Sonoff bypass module',
	eWeLink: 'eWeLink app',
	'PC + Z2M': 'PC + Zigbee2MQTT',
	'Hub Thread': 'Thread border router',
	Zigbee2MQTT: 'Zigbee2MQTT',
	'Aqara Home': 'Aqara Home app',
	'Cavalier UART / PoE': 'UART jumper / PoE',
	'Home Assistant OS': 'Home Assistant OS',
	'Zigbee dongle': 'Zigbee USB dongle',
	'App Hue': 'Hue app',
	'Rail / tringle': 'Curtain rail',
	'Appli Shelly / navigateur': 'Shelly app / web browser',
	'Box internet': 'Home router',
	'PC + câble USB': 'PC + USB cable',
};

const TOOLS_FR_NL = {
	'Navigateur web': 'Webbrowser',
	'Carte réseau Z2M': 'Netwerkoverzicht van Zigbee2MQTT',
	'Home Assistant': 'Home Assistant',
	'Appli Shelly / navigateur': 'Shelly-app / webbrowser',
	'Box internet': 'Internetrouter',
	'PC + câble USB': 'Pc + USB-kabel',
	'App Homey': 'Homey-app',
	'Câble USB': 'USB-kabel',
	'Gestionnaire de périphériques': 'Apparaatbeheer',
	Aucun: 'Geen',
	Tournevis: 'Schroevendraaier',
	Terminal: 'Terminal',
	'Appli Tapo': 'Tapo-app',
	Routeur: 'Router',
	Thermomètre: 'Thermometer',
	'Appli SwitchBot': 'SwitchBot-app',
	'Chargeur USB-C 5 V 2 A': 'USB-C-oplader 5 V 2 A',
	'PC + USB Recovery Tool': 'Pc + USB Recovery Tool',
	'Appli Shelly': 'Shelly-app',
	'Aqara Home': 'Aqara Home-app',
	'App Hue': 'Hue-app',
};

const COST_FR_EN = {
	'0 €': 'No extra parts cost',
	'0–8 €': 'about $0–10',
	'0–12 €': 'about $0–15',
	'0–15 €': 'about $0–20',
	'0–25 €': 'about $0–30',
	'0–40 €': 'about $0–45',
	'0–25 € (prise routeur)': 'about $0–30 (mains-powered Zigbee plug)',
	'0–5 €': 'about $0–8',
};

const COST_FR_EURO = {
	'0 €': 'Keine Zusatzkosten',
	'0–8 €': 'ca. 0–10 €',
	'0–12 €': 'ca. 0–15 €',
	'0–15 €': 'ca. 0–20 €',
	'0–25 €': 'ca. 0–30 €',
	'0–40 €': 'ca. 0–45 €',
	'0–25 € (prise routeur)': 'ca. 0–30 € (Zigbee-Steckdose als Router)',
	'0–5 €': 'ca. 0–8 €',
};

const COST_FR_EURO_IT = {
	'0 €': 'Nessun costo extra',
	'0–8 €': 'circa 0–10 €',
	'0–12 €': 'circa 0–15 €',
	'0–15 €': 'circa 0–20 €',
	'0–25 €': 'circa 0–30 €',
	'0–40 €': 'circa 0–45 €',
	'0–25 € (prise routeur)': 'circa 0–30 € (presa Zigbee)',
	'0–5 €': 'circa 0–8 €',
};

const COST_FR_EURO_NL = {
	'0 €': 'Geen extra kosten',
	'0–8 €': 'ca. 0–8 €',
	'0–12 €': 'ca. 0–12 €',
	'0–15 €': 'ca. 0–15 €',
	'0–25 €': 'ca. 0–25 €',
	'0–40 €': 'ca. 0–40 €',
	'0–25 € (prise routeur)': 'ca. 0–25 € (stekker als router)',
	'0–5 €': 'ca. 0–5 €',
};

const COST_FR_EURO_ES = {
	'0 €': 'Sin coste extra',
	'0–8 €': 'unos 0–10 €',
	'0–12 €': 'unos 0–15 €',
	'0–15 €': 'unos 0–20 €',
	'0–25 €': 'unos 0–30 €',
	'0–40 €': 'unos 0–45 €',
	'0–25 € (prise routeur)': 'unos 0–30 € (enchufe Zigbee)',
	'0–5 €': 'unos 0–8 €',
};

const ERROR_CODE_FR_EN = {
	'Port COM invisible': 'COM port missing',
	'Moteur à l’envers': 'Motor wired backwards',
	'Moteur à l\'envers': 'Motor wired backwards',
	'Anneau rouge respirant': 'Pulsing red ring',
	'Puissance négative': 'Negative power reading',
	'LED rouge fixe / bootloop': 'Solid red LED / boot loop',
	'LED clignote sans neutre': 'Blinking LED without neutral',
	'LED jaune fixe': 'Solid yellow LED',
	'LED rouge passage': 'Red LED when passing',
	'Erreur 1002': 'Error 1002',
	'Ultrason 0 / 400 cm': 'Ultrasonic stuck at 0 or 400 cm',
};

const ERROR_CODE_FR_NL = {
	'LED rouge fixe / bootloop': 'Continu brandende rode LED / herstartlus',
	'Port COM invisible': 'COM-poort niet zichtbaar',
	'Wi-Fi 2.4GHz Offline': 'Wi-Fi 2,4 GHz niet verbonden',
};

const ERROR_CODE_FR_DE = {
	'LED rouge fixe / bootloop': 'Dauerhaft rote LED / Bootloop',
};

const ERROR_CODE_FR_IT = {
	'LED rouge fixe / bootloop': 'LED rosso fisso / riavvio continuo',
};

const ERROR_CODE_FR_ES = {
	'LED rouge fixe / bootloop': 'LED rojo fijo / reinicio en bucle',
};

export function pickLocalized(value, lang) {
	if (value == null) return '';
	if (typeof value === 'object') {
		const v =
			value[lang] ??
			(lang === 'uk' || lang === 'ca' ? value.en : undefined) ??
			value.nl ??
			value.en ??
			value.fr;
		return v ?? '';
	}
	if (lang === 'fr') return String(value);
	if (lang === 'uk' || lang === 'ca') {
		return ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? COST_FR_EN[value] ?? String(value);
	}
	if (lang === 'nl') {
		return (
			ERROR_CODE_FR_EN[value] ??
			TOOLS_FR_NL[value] ??
			TOOLS_FR_EN[value] ??
			COST_FR_EURO_NL[value] ??
			COST_FR_EN[value] ??
			String(value)
		);
	}
	if (lang === 'en') {
		return ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? COST_FR_EN[value] ?? String(value);
	}
	if (lang === 'de') {
		return ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? COST_FR_EURO[value] ?? value.en ?? String(value);
	}
	if (lang === 'it') {
		return ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? COST_FR_EURO_IT[value] ?? value.en ?? String(value);
	}
	if (lang === 'es') {
		return ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? COST_FR_EURO_ES[value] ?? value.en ?? String(value);
	}
	return value.en ?? ERROR_CODE_FR_EN[value] ?? TOOLS_FR_EN[value] ?? String(value);
}

const toolI18n = (fr) => {
	const en = TOOLS_FR_EN[fr] ?? fr;
	const nl = TOOLS_FR_NL[fr] ?? en;
	return { fr, en, de: en, it: en, es: en, nl };
};

const costI18n = (fr) => ({
	fr,
	en: COST_FR_EN[fr] ?? fr,
	de: COST_FR_EURO[fr] ?? COST_FR_EN[fr] ?? fr,
	it: COST_FR_EURO_IT[fr] ?? COST_FR_EN[fr] ?? fr,
	es: COST_FR_EURO_ES[fr] ?? COST_FR_EN[fr] ?? fr,
	nl: COST_FR_EURO_NL[fr] ?? COST_FR_EURO[fr] ?? COST_FR_EN[fr] ?? fr,
});

export function errorCodeForLang(code, lang) {
	if (lang === 'fr') return code;
	if (lang === 'nl' && ERROR_CODE_FR_NL[code]) return ERROR_CODE_FR_NL[code];
	if (lang === 'de' && ERROR_CODE_FR_DE[code]) return ERROR_CODE_FR_DE[code];
	if (lang === 'it' && ERROR_CODE_FR_IT[code]) return ERROR_CODE_FR_IT[code];
	if (lang === 'es' && ERROR_CODE_FR_ES[code]) return ERROR_CODE_FR_ES[code];
	return ERROR_CODE_FR_EN[code] ?? code;
}

/** Fiches robotique éducative (mBlock / Arduino) */
export const MBLOCK_ERROR_ENTRIES = [
	{
		slug: 'mbot-stk500-getsync',
		category_slug: 'robots-educatifs',
		brand_slug: 'makeblock',
		product_slug: 'makeblock-mbot-mcore',
		applicable_products: ['makeblock-mbot2', 'arduino-uno-r3'],
		error_code: 'stk500_getsync()',
		difficulty: 2,
		time: '10–20 min',
		cost: '0 €',
		tools: toolI18n('Câble USB'),
		ecosystem: ['makeblock', 'arduino'],
		title: {
			fr: 'mBlock / Arduino — stk500_getsync(): not in sync',
			en: 'mBlock / Arduino — stk500_getsync(): not in sync',
			de: 'mBlock / Arduino — stk500_getsync(): not in sync',
			it: 'mBlock / Arduino — stk500_getsync(): not in sync',
			es: 'mBlock / Arduino — stk500_getsync(): not in sync',
			nl: 'mBlock / Arduino — stk500_getsync(): not in sync',
		},
		symptoms: {
			fr: 'À la fin du téléversement : avrdude stk500_getsync() ou « programmer not responding ».',
			en: 'Upload ends with avrdude stk500_getsync() or « programmer not responding ».',
			de: 'Upload endet mit stk500_getsync() oder « programmer not responding ».',
			it: 'Upload con stk500_getsync() o « programmer not responding ».',
			es: 'Carga termina con stk500_getsync() o « programmer not responding ».',
			nl: 'Aan het einde van het uploaden verschijnt avrdude stk500_getsync() of ‘programmer not responding’.',
		},
		fix: {
			fr: 'Branchez en USB direct, choisissez le bon port COM dans mBlock, fermez le moniteur série, redémarrez le mBot. Testez un autre câble données (pas charge seule).',
			en: 'Use direct USB, pick the correct COM port in mBlock, close serial monitor, reboot mBot. Try a data USB cable.',
			de: 'Direktes USB, richtigen COM-Port wählen, Serial Monitor schließen, mBot neu starten, Datenkabel testen.',
			it: 'USB diretto, porta COM corretta, chiudere monitor seriale, riavviare mBot, cavo dati.',
			es: 'USB directo, puerto COM correcto, cerrar monitor serie, reiniciar mBot, cable de datos.',
			nl: 'Sluit de robot rechtstreeks via USB aan, kies in mBlock de juiste COM-poort, sluit de seriële monitor en herstart de mBot. Probeer een andere datakabel (geen kabel die alleen oplaadt).',
		},
		caution: {
			fr: "Carte mCore endommagée sous garantie : SAV Makeblock — n'ouvrez pas le châssis.",
			en: 'Damaged mCore under warranty: Makeblock support — do not open the chassis.',
			de: 'Defekte mCore in Garantie: Makeblock-Support — Gehäuse nicht öffnen.',
			it: 'mCore danneggiata in garanzia: supporto Makeblock — non aprite il telaio.',
			es: 'mCore dañada en garantía: soporte Makeblock — no abra el chasis.',
			nl: 'Is het mCore-board beschadigd en valt het onder de garantie, neem dan contact op met de klantenservice van Makeblock en open het chassis niet.',
		},
	},
	{
		slug: 'mbot-com-port-missing',
		category_slug: 'robots-educatifs',
		brand_slug: 'makeblock',
		product_slug: 'makeblock-mbot2',
		applicable_products: ['makeblock-mbot-mcore', 'makeblock-cyberpi', 'arduino-uno-r3', 'arduino-uno-r4'],
		error_code: 'Port COM invisible',
		difficulty: 3,
		time: '15–30 min',
		cost: '0–12 €',
		tools: toolI18n('Gestionnaire de périphériques'),
		ecosystem: ['makeblock'],
		title: {
			fr: 'mBlock — port COM invisible (Windows / macOS)',
			en: 'mBlock — COM port missing (Windows / macOS)',
			de: 'mBlock — COM-Port fehlt',
			it: 'mBlock — porta COM assente',
			es: 'mBlock — puerto COM no visible',
			nl: 'mBlock — COM-poort niet zichtbaar (Windows / macOS)',
		},
		symptoms: {
			fr: 'Aucun port série dans mBlock quand le robot est branché.',
			en: 'No serial port listed in mBlock when the robot is plugged in.',
			de: 'Kein serieller Port in mBlock sichtbar.',
			it: 'Nessuna porta seriale in mBlock.',
			es: 'Sin puerto serie en mBlock.',
			nl: 'In mBlock verschijnt geen seriële poort terwijl de robot is aangesloten.',
		},
		fix: {
			fr: 'Installez le pilote CH340/CP2102, port USB arrière PC, autorisez USB sur macOS pour mBlock Web.',
			en: 'Install CH340/CP2102 driver, rear USB port, grant USB on macOS for mBlock Web.',
			de: 'CH340/CP2102-Treiber installieren, USB hinten am PC.',
			it: 'Driver CH340/CP2102, porta USB posteriore.',
			es: 'Driver CH340/CP2102, puerto USB trasero.',
			nl: 'Installeer het stuurprogramma voor CH340/CP2102, gebruik een USB-poort aan de achterkant van de pc en geef op macOS USB-toegang voor mBlock Web.',
		},
	},
	{
		slug: 'mbot-motor-reverse',
		category_slug: 'robots-educatifs',
		brand_slug: 'makeblock',
		product_slug: 'makeblock-mbot-mcore',
		error_code: 'Moteur à l’envers',
		difficulty: 1,
		time: '5 min',
		cost: '0 €',
		tools: toolI18n('Aucun'),
		ecosystem: ['makeblock'],
		title: {
			fr: 'mBot — moteur qui tourne à l’envers',
			en: 'mBot — motor runs backward',
			de: 'mBot — Motor dreht rückwärts',
			it: 'mBot — motore al contrario',
			es: 'mBot — motor al revés',
			nl: 'mBot — motor draait de verkeerde kant op',
		},
		symptoms: {
			fr: 'Le robot recule quand le programme demande d’avancer, ou tourne dans le mauvais sens en classe.',
			en: 'Robot moves backward when code says forward.',
			de: 'Roboter fährt rückwärts bei Vorwärts-Befehl.',
			it: 'Il robot va indietro invece che avanti.',
			es: 'El robot retrocede al pedir avance.',
			nl: 'De robot rijdt achteruit als het programma vooruit vraagt, of draait in de klas de verkeerde kant op.',
		},
		fix: {
			fr: 'Dans mBlock, inversez le signe de la vitesse moteur (bloc « moteur M1/M2 » en négatif) ou permutez les connecteurs RJ25 sur la carte mCore. Vérifiez aussi que le bloc « avancer » cible bien M1 et M2 avec la même polarité.',
			en: 'Negate motor speed or swap M1/M2 connectors.',
			de: 'Geschwindigkeit negieren oder M1/M2 tauschen.',
			it: 'Velocità negativa o invertire M1/M2.',
			es: 'Velocidad negativa o intercambiar M1/M2.',
			nl: 'Keer in mBlock het teken van de motorsnelheid om (negatieve waarde in het blok ‘motor M1/M2’) of verwissel de RJ25-stekkers op het mCore-board. Controleer ook of het blok ‘vooruit’ M1 en M2 met dezelfde polariteit aanstuurt.',
		},
	},
	{
		slug: 'mbot-ultrasonic-stuck',
		category_slug: 'robots-educatifs',
		brand_slug: 'makeblock',
		product_slug: 'makeblock-mbot2',
		error_code: 'Ultrason 0 / 400 cm',
		difficulty: 2,
		time: '10 min',
		cost: '0 €',
		tools: toolI18n('Tournevis'),
		ecosystem: ['makeblock'],
		title: {
			fr: 'mBot — capteur ultrason bloqué à 0 ou 400 cm',
			en: 'mBot — ultrasonic stuck at 0 or 400 cm',
			de: 'mBot — Ultraschall bleibt bei 0 oder 400 cm',
			it: 'mBot — ultrasuoni fissi a 0 o 400 cm',
			es: 'mBot — ultrasonido fijo en 0 o 400 cm',
			nl: 'mBot — ultrasone sensor blijft hangen op 0 of 400 cm',
		},
		symptoms: {
			fr: 'La variable distance ne change plus.',
			en: 'Distance variable never changes.',
			de: 'Distanzwert ändert sich nicht.',
			it: 'La distanza non cambia.',
			es: 'La distancia no cambia.',
			nl: 'De afstandsvariabele verandert niet meer.',
		},
		fix: {
			fr: 'Vérifiez le câble RJ25, éloignez du mur (<2 cm), mettez à jour le firmware mBot.',
			en: 'Check RJ25 cable, move away from wall, update mBot firmware.',
			de: 'RJ25 prüfen, Abstand zur Wand, Firmware aktualisieren.',
			it: 'Cavo RJ25, distanza dal muro, firmware.',
			es: 'Cable RJ25, distancia a la pared, firmware.',
			nl: 'Controleer de RJ25-kabel, zet de robot verder van de muur (<2 cm) en werk de firmware van de mBot bij.',
		},
		caution: {
			fr: 'Moteur ou mCore défectueux : SAV Makeblock uniquement.',
			en: 'Failed motor or mCore: official Makeblock warranty only.',
			de: 'Defekter Motor/mCore: nur Makeblock-SAV.',
			it: 'Motore o mCore guasti: solo SAV Makeblock.',
			es: 'Motor o mCore defectuosos: solo SAV Makeblock.',
			nl: 'Is de motor of het mCore-board defect, wend u dan uitsluitend tot de klantenservice van Makeblock.',
		},
	},
	{
		slug: 'arduino-permission-denied-linux',
		category_slug: 'robots-educatifs',
		brand_slug: 'arduino',
		product_slug: 'arduino-uno-r4',
		error_code: 'Permission denied (port)',
		difficulty: 3,
		time: '15 min',
		cost: '0 €',
		tools: toolI18n('Terminal'),
		ecosystem: ['arduino'],
		title: {
			fr: 'Arduino / mBlock — permission denied sur le port série (Linux)',
			en: 'Arduino / mBlock — permission denied on serial port (Linux)',
			de: 'Arduino — permission denied (Linux)',
			it: 'Arduino — permission denied (Linux)',
			es: 'Arduino — permission denied (Linux)',
			nl: 'Arduino / mBlock — permission denied op de seriële poort (Linux)',
		},
		symptoms: {
			fr: 'Téléversement refusé : accès au port /dev/ttyUSB0 refusé.',
			en: 'Upload fails: cannot open /dev/ttyUSB0.',
			de: 'Upload scheitert: kein Zugriff auf /dev/ttyUSB0.',
			it: 'Upload fallito: accesso negato a /dev/ttyUSB0.',
			es: 'Carga fallida: acceso denegado a /dev/ttyUSB0.',
			nl: 'Uploaden wordt geweigerd: geen toegang tot de poort /dev/ttyUSB0.',
		},
		fix: {
			fr: 'Ajoutez l’utilisateur au groupe dialout (`sudo usermod -aG dialout $USER`), déconnectez-vous complètement de la session Linux, reconnectez le câble USB, choisissez le bon port série dans Arduino IDE ou mBlock. Ne lancez jamais l’IDE en root.',
			en: 'Add user to dialout group (`sudo usermod -aG dialout $USER`), fully log out of Linux session, reconnect USB, pick correct serial port in Arduino IDE or mBlock. Never run the IDE as root.',
			de: 'Benutzer zu dialout hinzufügen, Session neu anmelden, USB-Port wählen, nicht als root starten.',
			it: 'Aggiungere utente a dialout, nuovo login, porta seriale corretta, non avviare come root.',
			es: 'Añadir usuario a dialout, cerrar sesión, puerto serie correcto, no ejecutar como root.',
			nl: 'Voeg de gebruiker toe aan de groep dialout (`sudo usermod -aG dialout $USER`), meld u volledig af bij Linux, sluit de USB-kabel opnieuw aan en kies de juiste seriële poort in de Arduino IDE of mBlock. Start de IDE nooit als root.',
		},
	},
];

/** Fiches supplémentaires produits */
export const EXTRA_DOMOTIC_ERRORS = [
	{
		slug: 'tapo-p110-offline',
		category_slug: 'micromodules-relais',
		brand_slug: 'tapo',
		product_slug: 'tapo-p110',
		applicable_products: ['tapo-c220'],
		error_code: 'Device unreachable',
		difficulty: 2,
		time: '10 min',
		cost: '0 €',
		tools: toolI18n('Appli Tapo'),
		ecosystem: ['wifi'],
		title: {
			fr: 'Tapo P110 — prise injoignable dans Home Assistant',
			en: 'Tapo P110 — plug unreachable in Home Assistant',
			de: 'Tapo P110 — Steckdose nicht erreichbar',
			it: 'Tapo P110 — presa non raggiungibile',
			es: 'Tapo P110 — enchufe inalcanzable',
			nl: 'Tapo P110 — stekker onbereikbaar in Home Assistant',
		},
		symptoms: {
			fr: 'Entité « unavailable » dans Home Assistant alors que la prise répond au ping ou à l’app Tapo. Les automatisations ne basculent plus l’état.',
			en: 'Entity unavailable despite ping.',
			de: 'Entität unavailable trotz Ping.',
			it: 'Entità unavailable.',
			es: 'Entidad unavailable.',
			nl: 'De entiteit staat in Home Assistant op ‘unavailable’, terwijl de stekker wel reageert op een ping of in de Tapo-app. Automatiseringen schakelen de stekker niet meer.',
		},
		fix: {
			fr: 'Étape 1 : ouvrez l’app Tapo sur le téléphone — la prise doit être en ligne. Étape 2 : notez l’IP locale (routeur ou app) et réservez-la en DHCP statique. Étape 3 : dans Home Assistant, Paramètres → Appareils → intégration Tapo → Recharger. Étape 4 : sur le routeur Wi-Fi, désactivez l’isolement AP / « client isolation » pour le VLAN IoT. Étape 5 : si le compte cloud Tapo a changé de mot de passe, reconnectez l’intégration avec le nouveau compte.',
			en: 'Refresh Tapo cloud account, static IP, reload Tapo integration, disable AP isolation.',
			de: 'Tapo-Konto, feste IP, Integration neu laden.',
			it: 'Account Tapo, IP fissa, integrazione ricaricata.',
			es: 'Cuenta Tapo, IP fija, recargar integración.',
			nl: 'Stap 1: open de Tapo-app op uw telefoon; de stekker moet online zijn. Stap 2: noteer het lokale IP-adres (via de router of de app) en leg het vast met een DHCP-reservering. Stap 3: ga in Home Assistant naar Instellingen → Apparaten → Tapo-integratie → Opnieuw laden. Stap 4: schakel op de Wi-Fi-router AP-isolatie of ‘client isolation’ uit voor het IoT-VLAN. Stap 5: is het wachtwoord van het Tapo-cloudaccount gewijzigd, koppel de integratie dan opnieuw met het nieuwe account.',
		},
	},
	{
		slug: 'hue-bridge-unreachable',
		category_slug: 'box-passerelles',
		brand_slug: 'philips-hue',
		product_slug: 'philips-hue-bridge',
		error_code: 'Bridge unreachable',
		difficulty: 2,
		time: '15 min',
		cost: '0 €',
		tools: toolI18n('Routeur'),
		ecosystem: ['zigbee2mqtt', 'home-assistant'],
		title: {
			fr: 'Philips Hue Bridge — pont injoignable',
			en: 'Philips Hue Bridge — bridge unreachable',
			de: 'Hue Bridge — nicht erreichbar',
			it: 'Hue Bridge — non raggiungibile',
			es: 'Hue Bridge — inalcanzable',
			nl: 'Philips Hue Bridge — bridge niet bereikbaar',
		},
		symptoms: {
			fr: 'Home Assistant ou Z2M ne découvre plus le Bridge.',
			en: 'HA or Z2M cannot discover the bridge.',
			de: 'Bridge wird nicht gefunden.',
			it: 'Bridge non scoperto.',
			es: 'Bridge no detectado.',
			nl: 'Home Assistant of Z2M vindt de Bridge niet meer.',
		},
		fix: {
			fr: 'Câble Ethernet direct, même sous-réseau, bouton pairing sur le Bridge, redémarrez le routeur.',
			en: 'Direct Ethernet, same subnet, press link button, reboot router.',
			de: 'Ethernet direkt, gleiches Subnetz, Link-Taste.',
			it: 'Ethernet diretto, stessa subnet.',
			es: 'Ethernet directo, misma subred.',
			nl: 'Sluit de Bridge rechtstreeks met een ethernetkabel aan, zorg dat alles in hetzelfde subnet zit, druk op de koppelknop van de Bridge en herstart de router.',
		},
	},
	{
		slug: 'aqara-thermostat-calibration',
		category_slug: 'tetes-thermostatiques',
		brand_slug: 'aqara',
		product_slug: 'aqara-thermostat-t1',
		error_code: 'Temperature offset',
		difficulty: 2,
		time: '20 min',
		cost: '0 €',
		tools: toolI18n('Thermomètre'),
		ecosystem: ['zigbee2mqtt', 'homey'],
		title: {
			fr: 'Aqara T1 — écart de température / vanne qui claque',
			en: 'Aqara T1 — temperature offset / valve chatter',
			de: 'Aqara T1 — Temperaturabweichung',
			it: 'Aqara T1 — scostamento temperatura',
			es: 'Aqara T1 — desviación de temperatura',
			nl: 'Aqara T1 — temperatuurafwijking / tikkende klep',
		},
		symptoms: {
			fr: 'Pièce trop chaude ou froide malgré consigne correcte.',
			en: 'Room too hot/cold despite setpoint.',
			de: 'Raum zu warm/kalt trotz Sollwert.',
			it: 'Stanza troppo calda/fredda.',
			es: 'Habitación demasiado caliente/fría.',
			nl: 'De ruimte is te warm of te koud, hoewel de ingestelde temperatuur klopt.',
		},
		fix: {
			fr: 'Calibrage offset dans Aqara Home / Z2M, mode vanne adapté (NC/NO), recalibrage après purge radiateur.',
			en: 'Set offset in Aqara Home / Z2M, correct valve mode, recalibrate after radiator bleed.',
			de: 'Offset in App setzen, Ventilmodus prüfen.',
			it: 'Offset in app, modalità valvola.',
			es: 'Offset en app, modo válvula.',
			nl: 'Stel de temperatuurafwijking in via Aqara Home of Z2M, kies de juiste klepmodus (NC/NO) en kalibreer opnieuw nadat u de radiator hebt ontlucht.',
		},
	},
	{
		slug: 'switchbot-curtain-timeout',
		category_slug: 'capteurs-detecteurs',
		brand_slug: 'switchbot',
		product_slug: 'switchbot-curtain-3',
		applicable_products: ['switchbot-hub-2'],
		error_code: 'Motor timeout',
		difficulty: 3,
		time: '25 min',
		cost: '0 €',
		tools: toolI18n('Appli SwitchBot'),
		ecosystem: ['matter', 'homey'],
		title: {
			fr: 'SwitchBot Curtain — timeout moteur',
			en: 'SwitchBot Curtain — motor timeout',
			de: 'SwitchBot Curtain — Motor-Timeout',
			it: 'SwitchBot Curtain — timeout motore',
			es: 'SwitchBot Curtain — timeout motor',
			nl: 'SwitchBot Curtain — time-out van de motor',
		},
		symptoms: {
			fr: 'Rideau s’arrête à mi-course, erreur dans l’app.',
			en: 'Curtain stops mid-travel, app error.',
			de: 'Vorhang stoppt mittig.',
			it: 'Tenda si ferma a metà.',
			es: 'Cortina se detiene a mitad.',
			nl: 'Het gordijn stopt halverwege en de app toont een foutmelding.',
		},
		fix: {
			fr: 'Recalibrage des limites dans l’app, vérifiez rail et charge, Hub 2 à portée Bluetooth.',
			en: 'Recalibrate limits in app, check rail load, Hub 2 in Bluetooth range.',
			de: 'Grenzen neu kalibrieren, Hub-Reichweite.',
			it: 'Ricalibrare limiti, Hub vicino.',
			es: 'Recalibrar límites, Hub cercano.',
			nl: 'Kalibreer de eindposities opnieuw in de app, controleer de rail en de belasting en zorg dat de Hub 2 binnen Bluetooth-bereik staat.',
		},
	},
];

export function productSlugsForError(entry) {
	const slugs = new Set();
	if (entry.product_slug) slugs.add(entry.product_slug);
	for (const s of entry.applicable_products || []) slugs.add(s);
	return [...slugs];
}

export function errorAppliesToProduct(entry, productSlug) {
	return productSlugsForError(entry).includes(productSlug);
}

function troubleEntryToCatalog(entry) {
	const bind = TROUBLE_ENTRY_BINDINGS[entry.id] || {
		category_slug: 'capteurs-detecteurs',
		brand_slug: 'home-assistant',
		product_slug: null,
		error_code: entry.title.fr.split('—')[0]?.trim() || entry.id,
	};
	return {
		slug: entry.id,
		category_slug: bind.category_slug,
		brand_slug: bind.brand_slug,
		product_slug: bind.product_slug,
		applicable_products: bind.applicable_products || [],
		error_code: bind.error_code,
		difficulty: entry.difficulty,
		time: entry.time,
		cost: costI18n(entry.cost),
		tools: toolI18n(entry.tools),
		ecosystem: entry.ecosystem,
		title: entry.title,
		symptoms: entry.symptoms,
		fix: entry.fix,
		caution: entry.caution,
		savNote: entry.savNote,
		...(entry.answer30 ? { answer30: entry.answer30 } : {}),
	};
}

function normalizeTools(tools) {
	if (typeof tools === 'object' && tools !== null && 'fr' in tools) {
		if (tools.en !== tools.fr) return tools;
		return toolI18n(tools.fr);
	}
	return toolI18n(String(tools || ''));
}

function normalizeCost(cost) {
	if (typeof cost === 'object' && cost !== null && 'fr' in cost) {
		if (cost.en !== cost.fr) return cost;
		return costI18n(cost.fr);
	}
	return costI18n(String(cost || '0 €'));
}

function normalizeExtra(entry) {
	return {
		...entry,
		tools: normalizeTools(entry.tools),
		cost: normalizeCost(entry.cost),
		savNote: entry.savNote,
		caution: entry.caution,
	};
}

/** Alias documenté pour les pages statiques par code erreur */
export function getAllCatalogEntries() {
	return buildCatalogErrors();
}

/** Toutes les fiches pour rendu Astro + API fallback */
export function buildCatalogErrors() {
	const fromTrouble = TROUBLE_ENTRIES.map(troubleEntryToCatalog);
	const extras = [
		...MBLOCK_ERROR_ENTRIES,
		...EXTRA_DOMOTIC_ERRORS,
		...FORUM_ERROR_ENTRIES,
		...ESSENTIAL_ERROR_ENTRIES,
	].map(normalizeExtra);
	return [...fromTrouble, ...extras];
}

/** Paires hreflang pour chaque fiche code erreur (8 langues + UK/CA dérivés). */
export function buildErrorCatalogLangPairs() {
	const langs = {
		fr: (slug) => `/domotique/code-erreur/${slug}/`,
		en: (slug) => `/en/smart-home/error/${slug}/`,
		de: (slug) => `/de/smart-home/error/${slug}/`,
		it: (slug) => `/it/domotica/error/${slug}/`,
		es: (slug) => `/es/domotica/error/${slug}/`,
		nl: (slug) => `/nl/smart-home/error/${slug}/`,
	};
	return buildCatalogErrors().map((entry) => {
		const pair = { fr: langs.fr(entry.slug), en: langs.en(entry.slug) };
		pair.de = langs.de(entry.slug);
		pair.it = langs.it(entry.slug);
		pair.es = langs.es(entry.slug);
		pair.nl = langs.nl(entry.slug);
		return pair;
	});
}

/** Entrées pour TroubleshootingCatalog.astro (compatibilité affichage) */
export function buildRenderEntries(lang = 'fr') {
	return buildCatalogErrors().map((e) => ({
		id: e.slug,
		slug: e.slug,
		ecosystem: e.ecosystem || [],
		difficulty: e.difficulty,
		time: e.time,
		cost: pickLocalized(e.cost, lang),
		tools: pickLocalized(e.tools, lang),
		title: e.title,
		symptoms: e.symptoms,
		fix: e.fix,
		caution: e.caution,
		savNote: e.savNote,
		category_slug: e.category_slug,
		brand_slug: e.brand_slug,
		product_slug: e.product_slug,
		applicable_products: e.applicable_products || [],
		error_code: errorCodeForLang(e.error_code, lang),
		error_code_key: e.error_code,
	}));
}

/** @typedef {'fr'|'en'|'de'|'it'|'es'|'nl'} ErrorPageLang */

/** Routes et libellés UI des pages code erreur par langue de publication */
export const ERROR_PAGE_LOCALES = {
	fr: {
		lang: 'fr',
		layoutLang: 'fr',
		homeHref: '/',
		hubHref: '/domotique/',
		hubLabel: 'Domotique',
		errorHubHref: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Codes erreurs & dépannage',
		articlePrefix: '/domotique/code-erreur/',
		homeName: 'Accueil',
		ui: {
			answer30: 'La réponse en 30 secondes',
			causes: 'Causes fréquentes',
			steps: 'Étapes de dépannage pas à pas',
			prevention: 'Prévention et stabilité à long terme',
			conclusionTitle: 'En résumé',
			faqTitle: 'Questions fréquentes',
			readAlso: 'À lire aussi',
			related: 'Autres codes erreur',
			firstTry: 'Première action à tenter',
			metaUpdated: 'Mis à jour le',
			hubCross: 'Répertoire codes erreurs',
			dongleGuide: 'Comparatif dongles Zigbee',
			beginnerGuide: 'Guide débuter en domotique',
			progHub: 'Hub programmation robots',
		},
	},
	en: {
		lang: 'en',
		layoutLang: 'en',
		homeHref: '/en/',
		hubHref: '/en/smart-home/',
		hubLabel: 'Smart home',
		errorHubHref: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Error codes',
		articlePrefix: '/en/smart-home/error/',
		homeName: 'Home',
		ui: {
			answer30: 'The answer in 30 seconds',
			causes: 'Common causes',
			steps: 'Step-by-step troubleshooting',
			prevention: 'Prevention and long-term stability',
			conclusionTitle: 'Bottom line',
			faqTitle: 'Frequently asked questions',
			readAlso: 'Read also',
			related: 'Other error codes',
			firstTry: 'First thing to try',
			metaUpdated: 'Updated',
			hubCross: 'Error codes hub',
			dongleGuide: 'Best Zigbee USB sticks for Home Assistant',
			beginnerGuide: 'Smart home beginner guide',
			progHub: 'Programming hub (robots)',
		},
	},
	de: {
		lang: 'de',
		layoutLang: 'de',
		homeHref: '/de/',
		hubHref: '/de/smart-home/',
		hubLabel: 'Smart Home',
		errorHubHref: '/de/smart-home/fehlercodes-stoerungen-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Fehlercodes',
		articlePrefix: '/de/smart-home/error/',
		homeName: 'Startseite',
		ui: {
			answer30: 'Die Antwort in 30 Sekunden',
			causes: 'Häufige Ursachen',
			steps: 'Schritt-für-Schritt-Anleitung',
			prevention: 'Vorbeugung und dauerhafte Stabilität',
			conclusionTitle: 'Kurz zusammengefasst',
			faqTitle: 'Häufige Fragen',
			readAlso: 'Weiterführende Artikel',
			related: 'Weitere Fehlercodes',
			firstTry: 'Erster Versuch',
			metaUpdated: 'Aktualisiert am',
			hubCross: 'Fehlercode-Übersicht',
			dongleGuide: 'Zigbee-Sticks für Home Assistant',
			beginnerGuide: 'Smart-Home-Einstieg',
			progHub: 'Programmierung (Roboter)',
		},
	},
	es: {
		lang: 'es',
		layoutLang: 'es',
		homeHref: '/es/',
		hubHref: '/es/domotica/',
		hubLabel: 'Domótica',
		errorHubHref: '/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Códigos de error',
		articlePrefix: '/es/domotica/error/',
		homeName: 'Inicio',
		ui: {
			answer30: 'La respuesta en 30 segundos',
			causes: 'Causas frecuentes',
			steps: 'Pasos de diagnóstico',
			prevention: 'Prevención y estabilidad',
			conclusionTitle: 'En resumen',
			faqTitle: 'Preguntas frecuentes',
			readAlso: 'También te puede interesar',
			related: 'Otros códigos de error',
			firstTry: 'Primer paso a probar',
			metaUpdated: 'Actualizado el',
			hubCross: 'Índice de códigos de error',
			dongleGuide: 'Mejores dongles Zigbee',
			beginnerGuide: 'Guía para empezar en domótica',
			progHub: 'Hub de programación',
		},
	},
	it: {
		lang: 'it',
		layoutLang: 'it',
		homeHref: '/it/',
		hubHref: '/it/domotica/',
		hubLabel: 'Domotica',
		errorHubHref: '/it/domotica/codici-errore-risoluzione-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Codici errore',
		articlePrefix: '/it/domotica/error/',
		homeName: 'Home',
		ui: {
			answer30: 'La risposta in 30 secondi',
			causes: 'Cause frequenti',
			steps: 'Passi di risoluzione',
			prevention: 'Prevenzione e stabilità',
			conclusionTitle: 'In sintesi',
			faqTitle: 'Domande frequenti',
			readAlso: 'Articoli correlati',
			related: 'Altri codici errore',
			firstTry: 'Prima azione da provare',
			metaUpdated: 'Aggiornato il',
			hubCross: 'Indice codici errore',
			dongleGuide: 'Migliori chiavette Zigbee',
			beginnerGuide: 'Guida domotica per principianti',
			progHub: 'Hub programmazione',
		},
	},
	uk: {
		lang: 'uk',
		layoutLang: 'en',
		homeHref: '/uk/',
		hubHref: '/en/smart-home/',
		hubLabel: 'Smart home',
		errorHubHref: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Error codes',
		articlePrefix: '/en/smart-home/error/',
		homeName: 'Home',
		ui: {
			answer30: 'The answer in 30 seconds',
			causes: 'Common causes',
			steps: 'Step-by-step troubleshooting',
			prevention: 'Prevention and long-term stability',
			conclusionTitle: 'Bottom line',
			faqTitle: 'Frequently asked questions',
			readAlso: 'Read also',
			related: 'Other error codes',
			firstTry: 'First thing to try',
			metaUpdated: 'Updated',
			hubCross: 'Error codes hub',
			dongleGuide: 'Best Zigbee USB sticks for Home Assistant',
			beginnerGuide: 'Smart home beginner guide',
			progHub: 'Programming hub (robots)',
		},
	},
	ca: {
		lang: 'ca',
		layoutLang: 'en',
		homeHref: '/ca/',
		hubHref: '/en/smart-home/',
		hubLabel: 'Smart home',
		errorHubHref: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Error codes',
		articlePrefix: '/en/smart-home/error/',
		homeName: 'Home',
		ui: {
			answer30: 'The answer in 30 seconds',
			causes: 'Common causes',
			steps: 'Step-by-step troubleshooting',
			prevention: 'Prevention and long-term stability',
			conclusionTitle: 'Bottom line',
			faqTitle: 'Frequently asked questions',
			readAlso: 'Read also',
			related: 'Other error codes',
			firstTry: 'First thing to try',
			metaUpdated: 'Updated',
			hubCross: 'Error codes hub',
			dongleGuide: 'Best Zigbee USB sticks for Home Assistant',
			beginnerGuide: 'Smart home beginner guide',
			progHub: 'Programming hub (robots)',
		},
	},
	nl: {
		lang: 'nl',
		layoutLang: 'nl',
		homeHref: '/nl/',
		hubHref: '/nl/smart-home/',
		hubLabel: 'Smart home',
		errorHubHref: '/nl/smart-home/foutcodes-zigbee-home-assistant-shelly/',
		errorHubLabel: 'Foutcodes',
		articlePrefix: '/nl/smart-home/error/',
		homeName: 'Home',
		ui: {
			answer30: 'Het antwoord in 30 seconden',
			causes: 'Veelvoorkomende oorzaken',
			steps: 'Stap-voor-stap oplossen',
			prevention: 'Voorkomen en stabiliteit',
			conclusionTitle: 'Samengevat',
			faqTitle: 'Veelgestelde vragen',
			readAlso: 'Lees ook',
			related: 'Andere foutcodes',
			firstTry: 'Eerste stap om te proberen',
			metaUpdated: 'Bijgewerkt op',
			hubCross: 'Overzicht foutcodes',
			dongleGuide: 'Beste Zigbee-dongles',
			beginnerGuide: 'Smart-home startersgids',
			progHub: 'Programmeerhub',
		},
	},
};

/** @param {ErrorPageLang} lang */
export function getErrorPageLocale(lang) {
	return ERROR_PAGE_LOCALES[lang] ?? ERROR_PAGE_LOCALES.en;
}

function stripMdBold(text) {
	return String(text || '').replace(/\*\*/g, '');
}

function pickEntryField(entry, field, lang) {
	const raw = entry[field];
	if (raw == null) return '';
	if (typeof raw === 'string') return raw;
	return pickLocalized(raw, lang);
}

function firstSentence(text) {
	const t = stripMdBold(text).trim();
	const m = t.match(/^[^.!?]+[.!?]/);
	return m ? m[0].trim() : t.slice(0, 160);
}

function splitFixSteps(fixText) {
	const plain = stripMdBold(fixText);
	const parts = plain
		.split(/(?:\d+\)\s*|\d+\.\s+|(?:^|\n)\s*[-•]\s+)/)
		.map((s) => s.trim())
		.filter((s) => s.length > 12);
	if (parts.length >= 2) return parts;
	return plain
		.split(/(?<=[.!?])\s+/)
		.map((s) => s.trim())
		.filter((s) => s.length > 20)
		.slice(0, 8);
}

function ecosystemLabel(stack, lang) {
	const map = {
		fr: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'Wi-Fi', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
		en: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'Wi-Fi', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
		de: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'WLAN', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
		it: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'Wi-Fi', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
		es: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'Wi-Fi', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
		nl: { zigbee2mqtt: 'Zigbee2MQTT', zha: 'ZHA', shelly: 'Shelly', sonoff: 'Sonoff', homey: 'Homey', 'home-assistant': 'Home Assistant', wifi: 'Wi-Fi', matter: 'Matter', makeblock: 'mBlock', arduino: 'Arduino' },
	}[lang] ?? {
		zigbee2mqtt: 'Zigbee2MQTT',
		zha: 'ZHA',
		shelly: 'Shelly',
		sonoff: 'Sonoff',
		homey: 'Homey',
		'home-assistant': 'Home Assistant',
		wifi: 'Wi-Fi',
		matter: 'Matter',
		makeblock: 'mBlock',
		arduino: 'Arduino',
	};
	const labels = map;
	return (entryEcosystems) =>
		(entryEcosystems || [])
			.map((k) => labels[k] ?? k)
			.filter(Boolean)
			.join(', ');
}

function autoSubheadline(entry, lang, ctx) {
	const { code, productLabel, brandName } = ctx;
	const diff = entry.difficulty;
	const time = pickLocalized(entry.time, lang) || entry.time;
	const templates = {
		fr: `Guide pour le code « ${code} » (${productLabel || brandName}) : symptômes concrets, diagnostic rapide et correctifs vérifiés — difficulté ${diff}/5, environ ${time} avec ${pickLocalized(entry.tools, lang) || 'les outils listés'}.`,
		en: `Guide to « ${code} » on ${productLabel || brandName}: what you see, how to diagnose it, and fixes that work in real setups — difficulty ${diff}/5, about ${time}.`,
		de: `Hilfe bei « ${code} » (${productLabel || brandName}): Symptome, Diagnose und erprobte Schritte — Schwierigkeit ${diff}/5, etwa ${time}.`,
		it: `Scheda per « ${code} » su ${productLabel || brandName}: sintomi, diagnosi e correzioni testate — difficoltà ${diff}/5, circa ${time}.`,
		es: `Guía para « ${code} » en ${productLabel || brandName}: síntomas, diagnóstico y soluciones comprobadas — dificultad ${diff}/5, unos ${time}.`,
		nl: `Gids voor « ${code} » op ${productLabel || brandName}: symptomen, diagnose en bewezen stappen — moeilijkheid ${diff}/5, ongeveer ${time}.`,
	};
	return templates[lang] ?? templates.en;
}

function autoAnswer30(entry, lang, ctx) {
	const symptoms = stripMdBold(pickEntryField(entry, 'symptoms', lang));
	const fix = stripMdBold(pickEntryField(entry, 'fix', lang));
	const symShort = firstSentence(symptoms);
	const firstStep = splitFixSteps(fix)[0] || firstSentence(fix);
	const stacks = ecosystemLabel(lang)(entry.ecosystem);
	const templates = {
		fr: `**Diagnostic express :** ${symShort} **Première action :** ${firstStep}${stacks ? ` (contexte : ${stacks}).` : '.'}`,
		en: `**Quick read:** ${symShort} **First step:** ${firstStep}${stacks ? ` (stack: ${stacks}).` : '.'}`,
		de: `**Kurzdiagnose:** ${symShort} **Erster Schritt:** ${firstStep}${stacks ? ` (System: ${stacks}).` : '.'}`,
		it: `**Diagnosi rapida${stacks ? ` (${stacks})` : ''}:** ${symShort} **Primo passo:** ${firstStep}`,
		es: `**Diagnóstico rápido${stacks ? ` (${stacks})` : ''}:** ${symShort} **Primer paso:** ${firstStep}`,
		nl: `**Snelle diagnose${stacks ? ` (${stacks})` : ''}:** ${symShort} **Eerste stap:** ${firstStep}`,
	};
	return templates[lang] ?? templates.en;
}

function buildCauseParagraphs(entry, lang, ctx) {
	const symptoms = pickEntryField(entry, 'symptoms', lang);
	const stacks = ecosystemLabel(lang)(entry.ecosystem);
	const cat = entry.category_slug;
	const mains = cat === 'micromodules-relais';
	const robot = cat === 'robots-educatifs';
	if (ERROR_EDITORIAL_LANGS.includes(lang)) {
		return buildCauseParagraphsForLang(lang, {
			productLabel: ctx.productLabel,
			brandName: ctx.brandName,
			code: ctx.code,
			symFirst: firstSentence(symptoms),
			stacks,
			mains,
			robot,
		});
	}
	const textByLang = {
		fr: [
			`Sur ${ctx.productLabel || ctx.brandName}, le message « ${ctx.code} » apparaît le plus souvent lorsque la configuration (réseau, alimentation ou paramétrage logiciel) ne correspond plus à ce que l’appareil attend. Les symptômes décrits ici : ${firstSentence(symptoms)}`,
			`Avant d’ouvrir le boîtier ou de réinitialiser l’appareil, notez le contexte : mise à jour récente, changement de box Wi-Fi, migration Zigbee2MQTT ↔ ZHA, ou coupure secteur. Ces événements expliquent une grande partie des retours communautaires pour la marque ${ctx.brandName}.`,
			mains
				? `Les micromodules sur secteur 230 V ajoutent une cause matérielle fréquente : charge LED trop faible, neutre absent, ou conducteurs serrés au bornier. Ne travaillez jamais sous tension ; coupez le disjoncteur du circuit et vérifiez l’absence de tension.`
				: robot
					? `En classe ou à la maison, les robots éducatifs partagent les mêmes pièges : mauvais port USB, câble charge seule, moniteur série ouvert pendant le téléversement, ou polarité moteur inversée dans mBlock.`
					: `Pour la domotique radio (${stacks || 'Zigbee / Wi-Fi'}), les causes classiques restent la portée radio (LQI bas), un coordinateur saturé, un firmware ou un convertisseur obsolète, ou un appareil « fantôme » encore listé dans l’interface.`,
			`Comparez toujours l’heure indiquée dans les journaux avec l’instant où l’erreur se produit (appairage, automatisation, réveil sur pile). Cela évite de confondre un timeout Zigbee avec une coupure secteur ou une panne cloud temporaire.`,
			`Si le message réapparaît après une coupure électrique, inspectez d’abord alimentation et routeurs radio avant de réinitialiser ${ctx.productLabel || ctx.brandName} : une réinitialisation usine efface parfois des calibrages utiles (Shelly cover, vanne Aqara, offset Hue).`,
			`Croisez cette fiche avec le répertoire des codes erreurs du site : un libellé proche sur une autre marque (Sonoff, Shelly, Homey, Arduino/mBot) oriente souvent vers la même classe de panne réseau ou d’alimentation.`,
		],
		en: [
			`On ${ctx.productLabel || ctx.brandName}, « ${ctx.code} » usually means something in the stack no longer matches how the device was installed: network, power, or app settings. Typical pattern: ${firstSentence(symptoms)}`,
			`Before factory resets, write down recent changes: router swap, VLAN rules, Zigbee channel edits, or moving from Zigbee2MQTT to ZHA (or the reverse). Those migrations trigger many ${ctx.brandName} support threads.`,
			mains
				? `Mains-powered modules often fail because of marginal LED loads, missing neutral, or loose terminations. Switch the breaker off and prove the circuit is dead before opening the wall box.`
				: robot
					? `Educational robots usually fail for mundane reasons: wrong COM port, charge-only USB cable, serial monitor left open, or inverted motor polarity in mBlock.`
					: `For wireless gear (${stacks || 'Zigbee / Wi-Fi'}), check radio range (low LQI), overloaded coordinators, outdated firmware/converters, and ghost devices still paired in the UI.`,
			`Line up log timestamps with what you were doing (pairing, automation, battery wake-up). It separates Zigbee timeouts from cloud outages or Wi-Fi drops.`,
			`If the fault returns after a power cut, check supplies and radio routers before factory-resetting ${ctx.productLabel || ctx.brandName}—resets can wipe useful calibrations.`,
			`Cross-check the site’s error-code index: similar wording on another brand (Sonoff, Shelly, Homey, Arduino/mBot) often points to the same network or power issue class.`,
		],
	};
	return textByLang[lang] ?? textByLang.en;
}

function buildPreventionParagraphs(entry, lang, ctx) {
	if (ERROR_EDITORIAL_LANGS.includes(lang)) {
		return buildPreventionParagraphsForLang(lang, {
			productLabel: ctx.productLabel,
			brandName: ctx.brandName,
			code: ctx.code,
		});
	}
	const templates = {
		fr: [
			`Après résolution, documentez la version firmware, le canal Zigbee ou le VLAN utilisé, et la position des routeurs alimentés (prises ou ampoules sur secteur). Une capture d’écran de l’app ou de Home Assistant accélère le prochain diagnostic.`,
			`Planifiez une vérification légère chaque trimestre : pile des capteurs, disque du serveur Home Assistant, sauvegardes, et suppression des appareils retirés physiquement. Cela limite la réapparition de « ${ctx.code} » sur ${ctx.productLabel || ctx.brandName}.`,
			`Conservez le lien vers cette fiche et le hub de codes erreurs ; en cas de doute sur le câblage 230 V ou la garantie constructeur, arrêtez-vous et utilisez le SAV officiel plutôt qu’une manipulation risquée.`,
			`Pour les installations Home Assistant auto-hébergées, surveillez aussi l’espace disque du Recorder et la charge CPU lors des mises à jour : une base SQLite saturée peut provoquer des timeouts qui ressemblent à une panne d’appareil Zigbee ou Wi-Fi.`,
		],
		en: [
			`After it works again, note firmware versions, Zigbee channel, VLAN layout, and where mains-powered routers sit. Screenshots from the vendor app or Home Assistant save time next incident.`,
			`Quarterly housekeeping helps: sensor batteries, HA disk space, backups, and deleting hardware you removed. That keeps « ${ctx.code} » from returning on ${ctx.productLabel || ctx.brandName}.`,
			`Bookmark this article and the error-code hub. If wiring or warranty is unclear, stop and use official support instead of risky guesses.`,
			`On self-hosted Home Assistant, watch Recorder disk use and CPU during updates—a full SQLite database can cause timeouts that mimic flaky Zigbee or Wi-Fi gear.`,
		],
	};
	return templates[lang] ?? templates.en;
}

function buildAutoConclusion(entry, lang, ctx) {
	const templates = {
		fr: `Le code « ${ctx.code} » sur ${ctx.productLabel || ctx.brandName} se résout en suivant d’abord la piste la plus simple (alimentation, réseau, proximité radio ou port USB), puis les étapes détaillées ci-dessus. Si le symptôme persiste après deux tentatives documentées, orientez-vous vers le SAV constructeur en conservant les journaux et photos du câblage.`,
		en: `For « ${ctx.code} » on ${ctx.productLabel || ctx.brandName}, start with the boring fixes—power, network, radio range, or the correct USB port—then work through the steps above. If it still fails after two logged attempts, contact the manufacturer with screenshots and logs.`,
		de: `Bei « ${ctx.code} » auf ${ctx.productLabel || ctx.brandName} zuerst Strom, Netz und Funkreichweite prüfen, dann die Schritte oben. Bleibt der Fehler nach zwei protokollierten Versuchen, den Hersteller-Support mit Logs kontaktieren.`,
		it: `Per « ${ctx.code} » su ${ctx.productLabel || ctx.brandName}, partite da alimentazione, rete e portata radio, poi seguite i passi sopra. Se persiste dopo due tentativi documentati, contattate l’assistenza con log e screenshot.`,
		es: `Con « ${ctx.code} » en ${ctx.productLabel || ctx.brandName}, empiece por alimentación, red y alcance radio; luego los pasos anteriores. Si sigue tras dos intentos registrados, contacte con soporte con capturas y registros.`,
		nl: `Bij « ${ctx.code} » op ${ctx.productLabel || ctx.brandName}: begin met stroom, netwerk en bereik, volg daarna de stappen hierboven. Blijft het na twee pogingen, neem contact op met support met logs.`,
	};
	return templates[lang] ?? templates.en;
}

function faqSymptomSupplement(symptoms) {
	const parts = stripMdBold(symptoms)
		.trim()
		.split(/(?<=[.!?])\s+/)
		.filter((p) => p.length > 10);
	if (parts.length <= 1) return null;
	return parts.slice(1).join(' ').trim();
}

function buildDefaultFaq(entry, lang, ctx) {
	if (ERROR_EDITORIAL_LANGS.includes(lang)) {
		return buildDefaultFaqForLang(lang, { entry, pickLocalized, splitFixSteps, stripMdBold, firstSentence }, ctx);
	}
	const symptoms = pickEntryField(entry, 'symptoms', lang);
	const fix = pickEntryField(entry, 'fix', lang);
	const caution = pickEntryField(entry, 'caution', lang);
	const sav = pickEntryField(entry, 'savNote', lang);
	const time = pickLocalized(entry.time, lang);
	const meaningExtra = faqSymptomSupplement(symptoms);
	const device = ctx.productLabel || ctx.brandName;
	const buildFrEn = (labels) => {
		const items = [];
		if (meaningExtra) {
			items.push({ question: labels.meaning, answer: meaningExtra });
		}
		items.push(
			{ question: labels.first, answer: splitFixSteps(fix)[0] || fix },
			{
				question: labels.support,
				answer:
					sav ||
					(caution
						? `${caution} ${labels.supportHint}`
						: labels.supportFallback),
			},
			{ question: labels.duration, answer: labels.durationAnswer },
		);
		return items;
	};
	const q = {
		fr: buildFrEn({
			meaning: `Que signifie « ${ctx.code} » sur ${device} ?`,
			first: `Quelle est la première chose à essayer ?`,
			support: `Faut-il contacter le SAV constructeur ?`,
			duration: `Combien de temps prend la réparation ?`,
			supportHint: `Si l’appareil est sous garantie, privilégiez le support officiel avant d’ouvrir le boîtier.`,
			supportFallback: `Si les étapes ci-dessus échouent deux fois, contactez le support ${ctx.brandName} avec photos et version firmware.`,
			durationAnswer: `Comptez environ ${time} pour un diagnostic méthodique (difficulté ${entry.difficulty}/5).`,
		}),
		en: buildFrEn({
			meaning: `What does « ${ctx.code} » mean on ${device}?`,
			first: `What should I try first?`,
			support: `Should I contact manufacturer support?`,
			duration: `How long does troubleshooting take?`,
			supportHint: `If the device is in warranty, use official support before opening the enclosure.`,
			supportFallback: `If the steps above fail twice, contact ${ctx.brandName} support with photos and firmware version.`,
			durationAnswer: `Plan roughly ${time} for a careful pass (difficulty ${entry.difficulty}/5).`,
		}),
	};
	const pack = q[lang] ?? q.en;
	return pack.map((item) => ({ question: item.question, answer: stripMdBold(item.answer) }));
}

function buildReadAlsoLinks(locale) {
	const { lang, ui, errorHubHref, hubHref } = locale;
	const dongle = {
		fr: '/domotique/meilleur-dongle-zigbee-home-assistant/',
		en: '/en/smart-home/best-zigbee-dongle-home-assistant/',
		de: '/de/smart-home/bester-zigbee-stick-home-assistant/',
		es: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
		it: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
		nl: '/en/smart-home/best-zigbee-dongle-home-assistant/',
	}[lang];
	const beginner = {
		fr: '/domotique/debuter-domotique-par-ou-commencer/',
		en: '/en/smart-home/getting-started/',
		de: '/de/smart-home/einstieg/',
		es: '/es/domotica/como-empezar/',
		it: '/it/domotica/come-iniziare/',
		nl: '/en/smart-home/getting-started/',
	}[lang];
	const prog = {
		fr: '/programmation/',
		en: '/en/learn-to-code/',
		de: '/de/arduino/',
		es: '/es/mejor-robot-programable-para-ninos/',
		it: '/it/miglior-robot-educativo-2027/',
		nl: '/en/learn-to-code/',
	}[lang];
	return [
		{
			href: errorHubHref,
			title: ui.hubCross,
			img: '/images/blog-thumbnails/mblock-depannage-codes-erreurs-mbot-arduino.webp',
		},
		{
			href: dongle || hubHref,
			title: ui.dongleGuide,
			img: '/images/models/sonoff-zbdongle-e.webp',
		},
		{
			href: beginner || hubHref,
			title: ui.beginnerGuide,
			img: '/images/blog-thumbnails/erreurs-debutant-domotique-faq.webp',
		},
		{
			href: prog,
			title: ui.progHub,
			img: '/images/products/mbot.webp',
		},
	].slice(0, 3);
}

/**
 * Contenu éditorial structuré pour les pages /code-erreur/ et /error/ (toutes langues).
 * @param {CatalogErrorEntry} entry
 * @param {ErrorPageLang} lang
 * @param {{ productLabel: string, brandName: string, heroImage: string }} ctx
 */
export function buildErrorPageModel(entry, lang, ctx) {
	const locale = getErrorPageLocale(lang);
	const code = errorCodeForLang(entry.error_code, lang);
	const context = { ...ctx, code, brandName: ctx.brandName, productLabel: ctx.productLabel };
	const sub =
		pickEntryField(entry, 'subheadline', lang).trim() || autoSubheadline(entry, lang, context);
	const answer30Pack = entry.answer30;
	let answer30;
	if (answer30Pack != null && typeof answer30Pack === 'object') {
		const answerLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
		const custom = answer30Pack[answerLang];
		answer30 =
			custom != null && String(custom).trim()
				? String(custom).trim()
				: autoAnswer30(entry, lang, context);
	} else {
		answer30 = autoAnswer30(entry, lang, context);
	}
	const fixText = pickEntryField(entry, 'fix', lang);
	const steps = splitFixSteps(fixText);
	const sections = [
		{ id: 'causes', title: locale.ui.causes, paragraphs: buildCauseParagraphs(entry, lang, context) },
		{
			id: 'steps',
			title: locale.ui.steps,
			paragraphs: [
				buildStepsIntroForLang(lang, {
					time: pickLocalized(entry.time, lang) || entry.time,
					tools: pickLocalized(entry.tools, lang),
				}),
			],
			steps,
		},
		{
			id: 'prevention',
			title: locale.ui.prevention,
			paragraphs: buildPreventionParagraphs(entry, lang, context),
		},
	];
	const conclusion =
		pickEntryField(entry, 'conclusion', lang).trim() || buildAutoConclusion(entry, lang, context);
	const customFaq = Array.isArray(entry.faq)
		? entry.faq.map((item) => ({
				question: pickLocalized(item.question, lang),
				answer: stripMdBold(pickLocalized(item.answer, lang)),
			}))
		: [];
	const faq = (customFaq.length >= 3 ? customFaq : buildDefaultFaq(entry, lang, context)).slice(0, 6);
	const readAlso = buildReadAlsoLinks(locale);
	const pageTitle = pickEntryField(entry, 'title', lang);
	return {
		locale,
		code,
		pageTitle,
		sub,
		answer30: stripMdBold(answer30),
		sections,
		conclusion,
		faq,
		readAlso,
		symptoms: stripMdBold(pickEntryField(entry, 'symptoms', lang)),
		fixPlain: stripMdBold(fixText),
	};
}
