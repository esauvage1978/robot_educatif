/**
 * Barre secondaire domotique / smart home (toutes langues du hub).
 */
import { SMART_HOME_TOOL_PATHS } from '../lib/smartHomeToolPaths.mjs';

/** @typedef {'fr'|'en'|'de'|'it'|'es'|'nl'} HubLang */

const RUBRIC = {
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
		de: '/de/smart-home/home-assistant/',
		it: '/it/domotica/home-assistant/',
		es: '/es/domotica/home-assistant/',
		nl: '/en/smart-home/home-assistant/',
	},
	esp32: {
		fr: '/domotique/rubrique/esp32/',
		en: '/en/smart-home/esp32-projects/',
		de: '/de/smart-home/esp32-projekte/',
		it: '/it/domotica/progetti-esp32-domotica/',
		es: '/es/domotica/proyectos-esp32-domotica/',
		nl: '/en/smart-home/esp32-projects/',
	},
	'guides-achat': {
		fr: '/domotique/rubrique/guides-achat/',
		en: '/en/smart-home/buying-guides/',
		de: '/de/smart-home/kaufberater/',
		it: '/it/domotica/guide-acquisto/',
		es: '/es/domotica/guias-compra/',
		nl: '/en/smart-home/buying-guides/',
	},
	'robots-aspirateurs': {
		fr: '/domotique/rubrique/robots-aspirateurs/',
		en: '/en/smart-home/robot-vacuums/',
		de: '/de/smart-home/saugroboter/',
		it: '/it/domotica/robot-aspirapolvere/',
		es: '/es/domotica/robots-aspiradores/',
		nl: '/en/smart-home/robot-vacuums/',
	},
};

const START_PATH = {
	fr: '/domotique/debuter-domotique-par-ou-commencer/',
	en: '/en/smart-home/getting-started/',
	de: '/de/smart-home/einstieg/',
	it: '/it/domotica/come-iniziare/',
	es: '/es/domotica/como-empezar/',
	nl: '/en/smart-home/getting-started/',
};

const LABELS = {
	fr: [
		{ slug: 'configurateur', href: '/domotique/configurateur-projet-domotique/', label: '⚡ Configurateur projet', title: 'Catalogue de projets domotiques' },
		{
			slug: 'couverture',
			hrefKey: 'coverageSimulator',
			label: '📶 Couverture radio',
			title: 'Simulateur Zigbee, Thread, Wi-Fi et Z-Wave',
		},
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Par où commencer', title: 'Parcours pas à pas jusqu’à la première automatisation' },
		{ slug: 'debuter', rubric: 'debuter', label: 'Premières questions', title: 'Rubrique débuter : protocole, budget, box' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'Projets ESP32' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: "Guides d'achat" },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Robots aspirateurs' },
	],
	en: [
		{ slug: 'couverture', hrefKey: 'coverageSimulator', label: '📶 Radio coverage', title: 'Zigbee, Thread, Wi-Fi and Z-Wave estimator' },
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Where to start', title: 'Step-by-step starter path' },
		{ slug: 'debuter', rubric: 'debuter', label: 'First questions', title: 'Beginner topics and FAQs' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'ESP32 projects' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: 'Buying guides' },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Robot vacuums' },
	],
	de: [
		{ slug: 'couverture', hrefKey: 'coverageSimulator', label: '📶 Funkreichweite', title: 'Zigbee-, Thread- und WLAN-Abschätzung' },
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Einstieg', title: 'Schritt-für-Schritt-Ratgeber' },
		{ slug: 'debuter', rubric: 'debuter', label: 'Erste Fragen', title: 'Rubrik Einstieg' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'ESP32-Projekte' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: 'Kaufberater' },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Saugroboter' },
	],
	it: [
		{ slug: 'couverture', hrefKey: 'coverageSimulator', label: '📶 Copertura radio', title: 'Stima Zigbee, Thread e Wi-Fi' },
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Da dove iniziare', title: 'Percorso principianti' },
		{ slug: 'debuter', rubric: 'debuter', label: 'Prime domande', title: 'Rubrica principianti' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'Progetti ESP32' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: 'Guide acquisto' },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Robot aspirapolvere' },
	],
	es: [
		{ slug: 'couverture', hrefKey: 'coverageSimulator', label: '📶 Cobertura radio', title: 'Estimador Zigbee, Thread y Wi-Fi' },
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Por dónde empezar', title: 'Ruta para principiantes' },
		{ slug: 'debuter', rubric: 'debuter', label: 'Primeras preguntas', title: 'Rúbrica principiantes' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'Proyectos ESP32' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: 'Guías de compra' },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Robots aspiradores' },
	],
	nl: [
		{ slug: 'couverture', hrefKey: 'coverageSimulator', label: '📶 Radio bereik', title: 'Zigbee-dekking (EN tool)' },
		{ slug: 'guide-debuter', hrefFrom: 'start', label: 'Startgids', title: 'Uitgebreid stappenplan (Engels)' },
		{ slug: 'debuter', rubric: 'debuter', label: 'Eerste vragen', title: 'Beginnersrubriek' },
		{ slug: 'home-assistant', rubric: 'home-assistant', label: 'Home Assistant' },
		{ slug: 'esp32', rubric: 'esp32', label: 'ESP32-projecten' },
		{ slug: 'guides-achat', rubric: 'guides-achat', label: 'Koopgidsen' },
		{ slug: 'robots-aspirateurs', rubric: 'robots-aspirateurs', label: 'Robotstofzuigers' },
	],
};

function hrefFor(row, lang) {
	if (row.href) return row.href;
	if (row.hrefFrom === 'start') return START_PATH[lang] || START_PATH.en;
	if (row.hrefKey) {
		const p = SMART_HOME_TOOL_PATHS[row.hrefKey];
		return (p && (p[lang] || p.en || p.fr)) || '';
	}
	if (row.rubric) return RUBRIC[row.rubric]?.[lang] || RUBRIC[row.rubric]?.en || '';
	return '';
}

/** @param {HubLang} lang */
export function domotiqueSubnavCategories(lang) {
	const loc = lang === 'nl' ? 'nl' : lang;
	const rows = LABELS[loc] || LABELS.en;
	return rows
		.map((row) => {
			const href = hrefFor(row, loc);
			if (!href) return null;
			return {
				slug: row.slug,
				href,
				label: row.label,
				title: row.title,
			};
		})
		.filter(Boolean);
}