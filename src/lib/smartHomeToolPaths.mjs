/** Chemins des hubs outils domotique (hreflang). */
export const SMART_HOME_TOOL_PATHS = {
	troubleshooting: {
		fr: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
		en: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		uk: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		ca: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		de: '/de/smart-home/fehlercodes-stoerungen-zigbee-home-assistant-shelly/',
		it: '/it/domotica/codici-errore-risoluzione-zigbee-home-assistant-shelly/',
		es: '/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/',
		nl: '/nl/smart-home/foutcodes-zigbee-home-assistant-shelly/',
	},
	spareParts: {
		fr: '/domotique/pieces-detachees-capteurs-compatibles-moins-cher/',
		en: '/en/smart-home/spare-parts-sensors-compatible-budget/',
		de: '/de/smart-home/ersatzteile-sensoren-kompatible-guenstiger/',
		it: '/it/domotica/ricambi-sensori-compatibili-economici/',
		es: '/es/domotica/repuestos-sensores-compatibles-baratos/',
	},
	compatMatrix: {
		fr: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
		en: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
		de: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/',
		it: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/',
		es: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/',
	},
	coverageSimulator: {
		fr: '/domotique/simulateur-couverture-zigbee/',
		en: '/en/smart-home/zigbee-coverage-simulator/',
		uk: '/en/smart-home/zigbee-coverage-simulator/',
		ca: '/en/smart-home/zigbee-coverage-simulator/',
		de: '/de/smart-home/zigbee-reichweiten-simulator/',
		it: '/it/domotica/simulatore-copertura-zigbee/',
		es: '/es/domotica/simulador-cobertura-zigbee/',
		nl: '/en/smart-home/zigbee-coverage-simulator/',
	},
	protocolHub: {
		fr: '/domotique/matrice-protocoles-hubs-domotique/',
		en: '/en/smart-home/protocols-hubs-matrix-installation-cost/',
		uk: '/en/smart-home/protocols-hubs-matrix-installation-cost/',
		ca: '/en/smart-home/protocols-hubs-matrix-installation-cost/',
		de: '/de/smart-home/protokolle-hubs-matrix-installationskosten/',
		it: '/it/domotica/matrice-protocolli-hub-costo-installazione/',
		es: '/es/domotica/matriz-protocolos-hubs-costo-instalacion/',
		nl: '/nl/smart-home/protocollen-hubs-matrix-installatiekosten/',
	},
	esp32BomGenerator: {
		fr: '/domotique/generateur-projet-esp32-bom/',
		en: '/en/smart-home/esp32-project-bom-generator/',
		uk: '/en/smart-home/esp32-project-bom-generator/',
		ca: '/en/smart-home/esp32-project-bom-generator/',
		de: '/de/smart-home/esp32-projekt-stueckliste-generator/',
		it: '/it/domotica/generatore-progetto-esp32-bom/',
		es: '/es/domotica/generador-proyecto-esp32-bom/',
		nl: '/en/smart-home/esp32-project-bom-generator/',
	},
};

export const SMART_HOME_TOOL_LANG_PAIRS = Object.keys(SMART_HOME_TOOL_PATHS).map((key) => {
	const p = SMART_HOME_TOOL_PATHS[key];
	return {
		fr: p.fr,
		en: p.en,
		de: p.de,
		it: p.it,
		es: p.es,
		...(p.uk ? { uk: p.uk } : {}),
		...(p.ca ? { ca: p.ca } : {}),
		...(p.nl ? { nl: p.nl } : {}),
	};
});