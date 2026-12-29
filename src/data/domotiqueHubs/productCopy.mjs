/**
 * Textes fiches produits du hub domotique (par langue).
 * Les prix sont gérés par ProductBox (amazonOffer + catalogue products.json).
 */

/** @typedef {'fr'|'en'|'de'|'it'|'es'|'nl'} HubLang */

/** @type {Record<string, Partial<Record<HubLang, { description?: string; pros?: string[]; badge?: string }>>>} */
export const DOMOTIQUE_HUB_PRODUCT_COPY = {
	'home-assistant-green': {
		fr: {
			description: 'Box Home Assistant prête à l’emploi, sans monter un Raspberry Pi.',
			pros: ['Home Assistant préinstallé', 'Silencieuse et compacte', 'Mises à jour officielles Nabu Casa'],
			badge: 'Hub clé en main',
		},
		en: {
			description: 'Plug-and-play Home Assistant appliance — no Pi assembly required.',
			pros: ['Home Assistant pre-installed', 'Fanless and compact', 'Official Nabu Casa updates'],
			badge: 'Turn-key hub',
		},
		de: {
			description: 'Home-Assistant-Box ohne Raspberry-Pi-Montage.',
			pros: ['Home Assistant vorinstalliert', 'Lüfterlos und kompakt', 'Offizielle Updates'],
			badge: 'Fertige Zentrale',
		},
		it: {
			description: 'Box Home Assistant pronta all’uso, senza assemblare un Raspberry Pi.',
			pros: ['Home Assistant preinstallato', 'Silenziosa e compatta', 'Aggiornamenti ufficiali'],
			badge: 'Hub chiavi in mano',
		},
		es: {
			description: 'Caja Home Assistant lista para usar, sin montar un Raspberry Pi.',
			pros: ['Home Assistant preinstalado', 'Silenciosa y compacta', 'Actualizaciones oficiales'],
			badge: 'Hub llave en mano',
		},
		nl: {
			description: 'Home Assistant-box zonder Raspberry Pi te bouwen.',
			pros: ['Home Assistant vooraf geïnstalleerd', 'Stil en compact', 'Officiële updates'],
			badge: 'Kant-en-klare hub',
		},
	},
	'sonoff-zbdongle-e': {
		fr: {
			description: 'Clé USB coordinateur Zigbee 3.0 pour Home Assistant (ZHA ou Zigbee2MQTT).',
			pros: ['Zigbee 3.0 fiable', 'Compatible ZHA et Z2M', 'Bon rapport qualité-prix'],
		},
		en: {
			description: 'USB Zigbee 3.0 coordinator for Home Assistant (ZHA or Zigbee2MQTT).',
			pros: ['Reliable Zigbee 3.0', 'Works with ZHA and Z2M', 'Affordable entry stick'],
		},
		de: {
			description: 'USB-Zigbee-3.0-Koordinator für Home Assistant (ZHA oder Zigbee2MQTT).',
			pros: ['Zuverlässiges Zigbee 3.0', 'ZHA und Z2M', 'Günstiger Einstieg'],
		},
		it: {
			description: 'Chiavetta USB Zigbee 3.0 per Home Assistant (ZHA o Zigbee2MQTT).',
			pros: ['Zigbee 3.0 affidabile', 'ZHA e Z2M', 'Prezzo accessibile'],
		},
		es: {
			description: 'Dongle USB Zigbee 3.0 para Home Assistant (ZHA o Zigbee2MQTT).',
			pros: ['Zigbee 3.0 fiable', 'ZHA y Z2M', 'Precio contenido'],
		},
		nl: {
			description: 'USB-Zigbee-3.0-coördinator voor Home Assistant (ZHA of Zigbee2MQTT).',
			pros: ['Betrouwbaar Zigbee 3.0', 'ZHA en Z2M', 'Betaalbare stick'],
		},
	},
	'esp32-c6-devkitc': {
		fr: {
			description: 'Carte ESP32-C6 pour projets Wi‑Fi 6, Thread et ESPHome.',
			pros: ['Wi‑Fi 6 et Bluetooth LE', 'Idéale ESPHome / HA', 'Prix modeste'],
		},
		en: {
			description: 'ESP32-C6 dev board for Wi‑Fi 6, Thread and ESPHome builds.',
			pros: ['Wi‑Fi 6 and Bluetooth LE', 'Great for ESPHome', 'Low cost'],
		},
		de: {
			description: 'ESP32-C6-Entwicklungsboard für Wi‑Fi 6, Thread und ESPHome.',
			pros: ['Wi‑Fi 6 und BLE', 'Für ESPHome geeignet', 'Günstig'],
		},
		it: {
			description: 'Scheda ESP32-C6 per Wi‑Fi 6, Thread e progetti ESPHome.',
			pros: ['Wi‑Fi 6 e Bluetooth LE', 'Adatta a ESPHome', 'Prezzo basso'],
		},
		es: {
			description: 'Placa ESP32-C6 para Wi‑Fi 6, Thread y ESPHome.',
			pros: ['Wi‑Fi 6 y Bluetooth LE', 'Ideal para ESPHome', 'Precio bajo'],
		},
		nl: {
			description: 'ESP32-C6-bord voor Wi‑Fi 6, Thread en ESPHome.',
			pros: ['Wi‑Fi 6 en BLE', 'Geschikt voor ESPHome', 'Lage prijs'],
		},
	},
	'raspberry-pi-5-4gb': {
		fr: {
			description: 'Mini-ordinateur pour Home Assistant, Zigbee en USB et projets avancés.',
			pros: ['Performant pour HA OS', 'Double sortie 4K', 'Écosystème GPIO riche'],
			badge: 'Option DIY',
		},
		en: {
			description: 'Single-board computer for Home Assistant OS, USB Zigbee and makers.',
			pros: ['Strong HA OS performance', 'Dual 4K output', 'Large GPIO ecosystem'],
			badge: 'DIY option',
		},
		de: {
			description: 'Einzelplatinen-PC für Home Assistant OS und USB-Zigbee.',
			pros: ['Leistungsstark für HA OS', 'Dual 4K', 'Vielseitige GPIOs'],
			badge: 'DIY-Option',
		},
		it: {
			description: 'Mini PC per Home Assistant OS e dongle Zigbee USB.',
			pros: ['Buone prestazioni con HA OS', 'Doppia uscita 4K', 'GPIO versatili'],
			badge: 'Opzione fai-da-te',
		},
		es: {
			description: 'Ordenador compacto para Home Assistant OS y Zigbee por USB.',
			pros: ['Rendimiento sólido con HA OS', 'Salida 4K doble', 'GPIO amplios'],
			badge: 'Opción DIY',
		},
		nl: {
			description: 'Mini-pc voor Home Assistant OS en USB-Zigbee.',
			pros: ['Krachtig voor HA OS', 'Dubbele 4K-uitgang', 'Uitgebreide GPIO'],
			badge: 'DIY-optie',
		},
	},
};

/** @param {string} productId @param {HubLang} lang */
export function domotiqueHubProductOverrides(productId, lang) {
	return DOMOTIQUE_HUB_PRODUCT_COPY[productId]?.[lang] || DOMOTIQUE_HUB_PRODUCT_COPY[productId]?.en || {};
}

/** Marché Amazon pour les prix affichés (NL → DE, EN hub → UK pour £/€ cohérents). */
export function domotiqueHubPriceMarket(lang, articleMarket) {
	if (lang === 'nl') return 'de';
	if (lang === 'en') return 'uk';
	return articleMarket;
}