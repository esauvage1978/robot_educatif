/**
 * Illustrations héros des fiches projets ESP32 (photos atelier / vignettes rubrique).
 * Pas de blog-placeholder : uniquement des fichiers sous /public/images/.
 */
export const PROJECT_HERO = {
	'temperature-humidity': {
		src: '/images/domotique/esp32-rubrique/vignette-temperature-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-temperature-400.webp',
		width: 800,
		height: 450,
	},
	'garage-door': {
		src: '/images/domotique/esp32-rubrique/vignette-garage-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-garage-400.webp',
		width: 800,
		height: 450,
	},
	'mmwave-presence': {
		src: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
		srcSmall: '/images/domotique/esp32-rubrique/hero-esp32-devkit-480.webp',
		width: 960,
		height: 540,
	},
	'energy-meter': {
		src: '/images/domotique/esp32-rubrique/vignette-carte-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-carte-400.webp',
		width: 800,
		height: 450,
	},
	'water-leak': {
		src: '/images/domotique/projets-esp32/detecteur-fuite-eau-hero.webp',
		srcSmall: '/images/domotique/projets-esp32/detecteur-fuite-eau-hero.webp',
		width: 1600,
		height: 900,
	},
	'weather-station': {
		src: '/images/domotique/esp32-rubrique/vignette-idees-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-idees-400.webp',
		width: 800,
		height: 450,
	},
	irrigation: {
		src: '/images/domotique/esp32-rubrique/vignette-kit-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-kit-400.webp',
		width: 800,
		height: 450,
	},
	doorbell: {
		src: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
		srcSmall: '/images/domotique/esp32-rubrique/hero-esp32-devkit-480.webp',
		width: 960,
		height: 540,
	},
	'door-window-sensor': {
		src: '/images/products/esp32-c6-devkitc.webp',
		srcSmall: '/images/products/esp32-c6-devkitc.webp',
		width: 600,
		height: 600,
	},
	'led-lighting': {
		src: '/images/domotique/esp32-rubrique/vignette-idees-800.webp',
		srcSmall: '/images/domotique/esp32-rubrique/vignette-idees-400.webp',
		width: 800,
		height: 450,
	},
	'softener-salt-level': {
		src: '/images/domotique/adoucisseur/adoucisseur-2-ouvert.webp',
		srcSmall: '/images/domotique/adoucisseur/adoucisseur-2-ouvert.webp',
		width: 1200,
		height: 900,
	},
};

const FALLBACK = {
	src: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	srcSmall: '/images/domotique/esp32-rubrique/hero-esp32-devkit-480.webp',
	width: 960,
	height: 540,
};

/** @param {string} projectId */
export function heroForProject(projectId) {
	return PROJECT_HERO[projectId] ?? FALLBACK;
}