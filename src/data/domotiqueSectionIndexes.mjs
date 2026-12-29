import { getAllCatalogEntries } from './unifiedErrorCatalog.mjs';
import { listProjects, projectPath, ESP32_HUB_PATHS } from './esp32Projects/index.mjs';
import { UI } from './esp32Projects/ui.mjs';
import { SMART_HOME_TOOL_PATHS } from '../lib/smartHomeToolPaths.mjs';

/** Chemins des index « dossier » (403 DirectoryIndex) — hreflang réciproques. */
export const SECTION_INDEX_PATHS = {
	'code-error': {
		fr: '/domotique/code-erreur/',
		en: '/en/smart-home/error/',
		uk: '/en/smart-home/error/',
		ca: '/en/smart-home/error/',
		de: '/de/smart-home/error/',
		it: '/it/domotica/error/',
		es: '/es/domotica/error/',
		nl: '/nl/smart-home/error/',
	},
	'esp32-projects': {
		fr: '/domotique/projets-esp32/',
		en: '/en/smart-home/esp32-projects/',
		de: '/de/smart-home/projekte/',
		it: '/it/domotica/progetti/',
		es: '/es/domotica/proyectos/',
		nl: '/nl/smart-home/esp32-projects/',
	},
	rubrique: {
		fr: '/domotique/rubrique/',
		en: '/en/smart-home/topics/',
		de: '/de/smart-home/themen/',
		it: '/it/domotica/temi/',
		es: '/es/domotica/temas/',
		nl: '/nl/smart-home/topics/',
	},
};

/** Paires hreflang à fusionner dans LANG_PAIRS. */
export const SECTION_INDEX_LANG_PAIRS = Object.keys(SECTION_INDEX_PATHS).map((key) => ({
	...SECTION_INDEX_PATHS[key],
}));

const LANGS_PAGE = ['fr', 'en', 'de', 'it', 'es', 'nl'];

function pick(obj, lang) {
	if (!obj) return '';
	if (typeof obj === 'string') return obj;
	return obj[lang] || obj.fr || obj.en || '';
}

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
function detailLangForErrors(lang) {
	if (lang === 'fr') return 'fr';
	return 'en';
}

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function errorCodeDetailBase(lang) {
	const d = detailLangForErrors(lang);
	return d === 'fr' ? '/domotique/code-erreur/' : '/en/smart-home/error/';
}

const COPY = {
	fr: {
		codeError: {
			title: 'Codes erreur et dépannage domotique',
			description:
				'Index des fiches code erreur et symptômes (Zigbee, Home Assistant, Shelly, robots éducatifs, etc.) publiées sur le site.',
			hubLabel: 'Catalogue interactif (filtres)',
			lead: 'Chaque lien mène vers une fiche détaillée : symptômes, diagnostic et correctifs documentés.',
		},
		esp32: {
			title: 'Projets ESP32 et ESPHome',
			description: 'Les projets domotique ESP32 publiés avec tutoriel ESPHome et intégration Home Assistant.',
			hubLabel: 'Hub idées de projets',
			lead: 'Onze projets pas à pas : capteurs, garage, arrosage, énergie, présence mmWave, etc.',
		},
		rubrique: {
			title: 'Rubriques domotique',
			description: 'Les cinq rubriques éditoriales domotique : débuter, Home Assistant, ESP32, guides d’achat, robots aspirateurs.',
			hubLabel: 'Accueil domotique',
			lead: 'Sélectionnez une rubrique pour voir les guides associés.',
		},
	},
	en: {
		codeError: {
			title: 'Smart home error codes index',
			description: 'Index of published error-code and troubleshooting articles (Zigbee, Home Assistant, Shelly, educational robots, and more).',
			hubLabel: 'Interactive troubleshooting catalog',
			lead: 'Each link opens a full article with symptoms, diagnosis, and documented fixes.',
		},
		esp32: {
			title: 'ESP32 and ESPHome project guides',
			description: 'Published ESP32 smart-home projects with ESPHome walkthroughs and Home Assistant integration.',
			hubLabel: 'ESP32 project ideas hub',
			lead: 'Eleven step-by-step builds: sensors, garage door, irrigation, energy, mmWave presence, and more.',
		},
		rubrique: {
			title: 'Smart home guide sections',
			description: 'Five editorial sections: getting started, Home Assistant, ESP32, buying guides, and robot vacuums.',
			hubLabel: 'Smart home home',
			lead: 'Open a section to browse its guides.',
		},
	},
	de: {
		codeError: {
			title: 'Fehlercodes Smart Home',
			description: 'Übersicht der veröffentlichten Fehlercode- und Störungsartikel (Zigbee, Home Assistant, Shelly, Lernroboter).',
			hubLabel: 'Interaktiver Fehlerkatalog',
			lead: 'Die Detailseiten sind auf Französisch oder Englisch verlinkt — Inhalte unverändert vom Redaktionsteam.',
		},
		esp32: {
			title: 'ESP32-Projekte',
			description: 'Veröffentlichte ESP32-/ESPHome-Projekte mit Home-Assistant-Anbindung.',
			hubLabel: 'ESP32-Projektideen',
			lead: 'Elf Schritt-für-Schritt-Projekte aus dem Projektregister.',
		},
		rubrique: {
			title: 'Smart-Home-Rubriken',
			description: 'Fünf Rubriken: Einstieg, Home Assistant, ESP32, Kaufberatung, Saugroboter.',
			hubLabel: 'Smart-Home-Start',
			lead: 'Rubrik wählen, um die verknüpften Artikel zu öffnen.',
		},
	},
	it: {
		codeError: {
			title: 'Codici errore domotica',
			description: 'Indice delle schede errori e risoluzione problemi pubblicate (Zigbee, Home Assistant, Shelly, robot educativi).',
			hubLabel: 'Catalogo interattivo',
			lead: 'Ogni scheda dettagliata è collegata nella versione francese o inglese disponibile sul sito.',
		},
		esp32: {
			title: 'Progetti ESP32',
			description: 'Progetti domotici ESP32 pubblicati con ESPHome e Home Assistant.',
			hubLabel: 'Hub idee ESP32',
			lead: 'Undici progetti dal registro editoriale.',
		},
		rubrique: {
			title: 'Sezioni domotica',
			description: 'Cinque sezioni: iniziare, Home Assistant, ESP32, guide acquisto, robot aspirapolvere.',
			hubLabel: 'Home domotica',
			lead: 'Apri una sezione per i guide collegati.',
		},
	},
	es: {
		codeError: {
			title: 'Códigos de error domótica',
			description: 'Índice de fichas de códigos de error y resolución publicadas (Zigbee, Home Assistant, Shelly, robots educativos).',
			hubLabel: 'Catálogo interactivo',
			lead: 'Cada enlace abre la ficha en francés o inglés según la versión publicada.',
		},
		esp32: {
			title: 'Proyectos ESP32',
			description: 'Proyectos domóticos ESP32 publicados con ESPHome e integración en Home Assistant.',
			hubLabel: 'Hub de ideas ESP32',
			lead: 'Once proyectos del registro editorial.',
		},
		rubrique: {
			title: 'Secciones domótica',
			description: 'Cinco secciones: empezar, Home Assistant, ESP32, guías de compra, robots aspiradores.',
			hubLabel: 'Inicio domótica',
			lead: 'Elija una sección para ver las guías asociadas.',
		},
	},
	nl: {
		codeError: {
			title: 'Smart home foutcodes',
			description: 'Overzicht van gepubliceerde foutcode- en storingsartikelen (Zigbee, Home Assistant, Shelly).',
			hubLabel: 'Interactieve catalogus',
			lead: 'Detailpagina’s zijn gelinkt in het Frans of Engels, zoals op de site gepubliceerd.',
		},
		esp32: {
			title: 'ESP32-projecten',
			description: 'Gepubliceerde ESP32-projecten met ESPHome en Home Assistant.',
			hubLabel: 'ESP32-projectideeën',
			lead: 'Elf projecten; links wijzen naar de gelokaliseerde of Engelse versie.',
		},
		rubrique: {
			title: 'Smart home onderwerpen',
			description: 'Vijf rubrieken: starten, Home Assistant, ESP32, koopgidsen, robotstofzuigers.',
			hubLabel: 'Smart home',
			lead: 'Kies een rubriek om de gekoppelde gidsen te openen.',
		},
	},
};

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function sectionCopy(lang, section) {
	const L = COPY[lang] || COPY.en;
	if (section === 'code-error') return L.codeError;
	if (section === 'esp32-projects') return L.esp32;
	return L.rubrique;
}

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function hubPathForSection(lang, section) {
	const domBase =
		lang === 'fr'
			? '/domotique/'
			: lang === 'de'
				? '/de/smart-home/'
				: lang === 'it'
					? '/it/domotica/'
					: lang === 'es'
						? '/es/domotica/'
						: lang === 'nl'
							? '/nl/smart-home/'
							: '/en/smart-home/';
	if (section === 'code-error') {
		return SMART_HOME_TOOL_PATHS.troubleshooting[lang === 'fr' ? 'fr' : lang === 'de' ? 'de' : lang === 'it' ? 'it' : lang === 'es' ? 'es' : 'en'];
	}
	if (section === 'esp32-projects') {
		return ESP32_HUB_PATHS[lang === 'nl' ? 'en' : lang] || ESP32_HUB_PATHS.en;
	}
	return domBase;
}

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function buildCodeErrorIndexItems(lang) {
	const displayLang = ['fr', 'en', 'de', 'it', 'es', 'nl'].includes(lang) ? lang : 'en';
	const linkLang = detailLangForErrors(lang);
	const base = errorCodeDetailBase(lang);
	return getAllCatalogEntries()
		.map((e) => ({
			href: `${base}${e.slug}/`,
			title: pick(e.title, displayLang),
			meta: e.error_code ? String(e.error_code) : e.slug,
		}))
		.sort((a, b) => a.title.localeCompare(b.title, linkLang === 'fr' ? 'fr' : 'en'));
}

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function buildEsp32IndexItems(lang) {
	const projectLang = LANGS_PAGE.includes(lang) && lang !== 'nl' ? lang : 'en';
	const ui = UI[projectLang] || UI.en;
	return listProjects().map((p) => {
		const slug = p.slugs[projectLang];
		const loc = p.locales[projectLang] || p.locales.en;
		return {
			href: projectPath(projectLang, slug),
			title: loc.h1,
			meta: ui.levels[p.level],
		};
	});
}

const RUBRIQUE_CHILD_PATHS = {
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
	'robots-aspirateurs': {
		fr: '/domotique/rubrique/robots-aspirateurs/',
		en: '/en/smart-home/robot-vacuums/',
		de: '/de/smart-home/',
		it: '/it/domotica/',
		es: '/es/domotica/',
		nl: '/en/smart-home/robot-vacuums/',
	},
};

const RUBRIQUE_TITLES = {
	debuter: {
		fr: 'Débuter en domotique',
		en: 'Getting started with smart home',
		de: 'Smart Home Einstieg',
		it: 'Iniziare con la domotica',
		es: 'Empezar en domótica',
		nl: 'Starten met smart home',
	},
	'home-assistant': {
		fr: 'Home Assistant',
		en: 'Home Assistant',
		de: 'Home Assistant',
		it: 'Home Assistant',
		es: 'Home Assistant',
		nl: 'Home Assistant',
	},
	esp32: {
		fr: 'Projets ESP32',
		en: 'ESP32 projects',
		de: 'ESP32-Projekte',
		it: 'Progetti ESP32',
		es: 'Proyectos ESP32',
		nl: 'ESP32-projecten',
	},
	'guides-achat': {
		fr: "Guides d'achat domotique",
		en: 'Smart home buying guides',
		de: 'Kaufberatung Smart Home',
		it: 'Guide acquisto domotica',
		es: 'Guías de compra domótica',
		nl: 'Koopgidsen smart home',
	},
	'robots-aspirateurs': {
		fr: 'Robots aspirateurs',
		en: 'Robot vacuums',
		de: 'Saugroboter',
		it: 'Robot aspirapolvere',
		es: 'Robots aspiradores',
		nl: 'Robotstofzuigers',
	},
};

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function buildRubriqueIndexItems(lang) {
	const L = lang === 'nl' ? 'en' : lang;
	return Object.keys(RUBRIQUE_CHILD_PATHS).map((key) => ({
		href: RUBRIQUE_CHILD_PATHS[key][lang] || RUBRIQUE_CHILD_PATHS[key].en,
		title: RUBRIQUE_TITLES[key][lang] || RUBRIQUE_TITLES[key][L],
		meta: key,
	}));
}

/** @param {'code-error'|'esp32-projects'|'rubrique'} section @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function buildSectionIndexItems(section, lang) {
	if (section === 'code-error') return buildCodeErrorIndexItems(lang);
	if (section === 'esp32-projects') return buildEsp32IndexItems(lang);
	return buildRubriqueIndexItems(lang);
}

/** @param {'code-error'|'esp32-projects'|'rubrique'} section @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang */
export function articlePathForSection(section, lang) {
	return SECTION_INDEX_PATHS[section][lang];
}

function compatMatrixPath(lang) {
	if (lang === 'fr') return '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/';
	if (lang === 'de') return '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/';
	if (lang === 'it') return '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/';
	if (lang === 'es') return '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/';
	return '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/';
}

const RUBRIQUE_UI = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Cinq <strong>rubriques</strong> pour parcourir la domotique du site : débuter, Home Assistant, ESP32, guides d’achat et robots aspirateurs. Ouvrez la section qui correspond à votre étape.',
		answerCta: 'Voir les rubriques',
		answerCtaHash: '#section-index-cards',
		pointsTitle: 'Les points à vérifier',
		points: [
			{ icon: 'ti-target', title: 'Objectif', text: 'Sécurité, confort, énergie : la rubrique change.' },
			{ icon: 'ti-home', title: 'Box', text: 'Home Assistant local vs cloud fabricant.' },
			{
				icon: 'ti-zigbee',
				title: 'Protocole',
				text: `Zigbee pour capteurs — voir la <a href="${compatMatrixPath('fr')}">matrice compatibilité</a>.`,
			},
		],
		listTitle: 'Rubriques du site',
		conclusionTitle: 'Conclusion',
		conclusionHtml:
			'Commencez par <strong>Débuter</strong> si vous n’avez pas encore de serveur ; sinon ouvrez <strong>Home Assistant</strong> ou <strong>Guides d’achat</strong> selon votre liste de courses.',
		faqTitle: 'FAQ',
		faqSchema: [
			{
				question: 'À quoi sert cet index rubriques ?',
				answer:
					'Il liste les cinq rubriques domotique (débuter, Home Assistant, ESP32, guides d’achat, robots aspirateurs) avec liens vers les hubs détaillés.',
			},
			{
				question: 'Par où commencer en domotique ?',
				answer: 'Rubrique Débuter, puis une clé Zigbee si vous choisissez Home Assistant.',
			},
			{
				question: 'Où comparer les protocoles et hubs ?',
				answer: `Matrice interactive <a href="${compatMatrixPath('fr')}">Protocole × box</a>.`,
			},
		],
		readAlsoTitle: 'À lire aussi',
		readAlso: [
			{
				href: '/domotique/debuter-domotique-par-ou-commencer/',
				title: 'Débuter en domotique',
				image: '/images/blog-thumbnails/domotique-hub.png',
			},
			{
				href: '/domotique/protocoles-domotique-zigbee-wifi-thread-matter/',
				title: 'Protocoles Zigbee, Matter, Wi-Fi',
				image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
			},
			{
				href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
				title: 'Meilleur dongle Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
		],
		heroImage: '/images/blog-thumbnails/domotique-hub.png',
		heroAlt: 'Rubriques domotique sur Robot Éducatif',
		listImage: '/images/blog-thumbnails/domotique-hub.png',
	},
	en: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Five <strong>sections</strong> organise our smart-home guides. Pick the stage that fits: getting started, Home Assistant, ESP32, buying guides, or robot vacuums.',
		answerCta: 'Browse sections',
		answerCtaHash: '#section-index-cards',
		pointsTitle: 'Checklist',
		points: [
			{ icon: 'ti-target', title: 'Goal', text: 'Security, comfort, or energy savings.' },
			{ icon: 'ti-home', title: 'Hub', text: 'Local Home Assistant vs vendor cloud.' },
			{
				icon: 'ti-zigbee',
				title: 'Protocols',
				text: `See the <a href="${compatMatrixPath('en')}">compatibility matrix</a> before buying sensors.`,
			},
		],
		listTitle: 'Site sections',
		conclusionTitle: 'Conclusion',
		conclusionHtml:
			'Start with <strong>Getting started</strong> if you have no hub yet; otherwise open <strong>Home Assistant</strong> or <strong>Buying guides</strong> for your shopping list.',
		faqTitle: 'FAQ',
		faqSchema: [
			{
				question: 'What is this index?',
				answer: 'It lists five editorial smart-home sections with links to detailed hubs.',
			},
			{
				question: 'Where to start?',
				answer: 'Getting started section, then a Zigbee dongle if you use Home Assistant.',
			},
			{
				question: 'Protocol matrix?',
				answer: `Interactive tool at <a href="${compatMatrixPath('en')}">compatibility matrix</a>.`,
			},
		],
		readAlsoTitle: 'Read also',
		readAlso: [
			{
				href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/',
				title: 'Protocols',
				image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
			},
			{
				href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
				title: 'Zigbee stick',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
				title: 'Hub matrix',
				image: '/images/blog-thumbnails/domotique-hub.png',
			},
		],
		heroImage: '/images/blog-thumbnails/domotique-hub.png',
		heroAlt: 'Smart home topic sections',
		listImage: '/images/blog-thumbnails/domotique-hub.png',
	},
	nl: {
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'Vijf <strong>rubrieken</strong> ordenen onze smart-home-gidsen: starten, Home Assistant, ESP32, koopgidsen en robotstofzuigers. Kies wat bij uw stap past.',
		answerCta: 'Rubrieken bekijken',
		answerCtaHash: '#section-index-cards',
		pointsTitle: 'Checklist',
		points: [
			{ icon: 'ti-target', title: 'Doel', text: 'Veiligheid, comfort of energie.' },
			{ icon: 'ti-home', title: 'Hub', text: 'Lokale Home Assistant vs cloud.' },
			{
				icon: 'ti-zigbee',
				title: 'Protocollen',
				text: `Zie de <a href="${compatMatrixPath('en')}">compatibiliteitsmatrix</a> (EN).`,
			},
		],
		listTitle: 'Rubrieken op de site',
		conclusionTitle: 'Conclusie',
		conclusionHtml:
			'Begin bij <strong>Starten</strong> als u nog geen hub heeft; anders open <strong>Home Assistant</strong> of <strong>Koopgidsen</strong>.',
		faqTitle: 'FAQ',
		faqSchema: [
			{
				question: 'Waarvoor dient deze index?',
				answer: 'Vijf redactionele rubrieken met links naar de uitgewerkte hubs.',
			},
			{
				question: 'Waar beginnen?',
				answer: 'Rubriek Starten, daarna een Zigbee-stick als u Home Assistant gebruikt.',
			},
			{
				question: 'Protocolmatrix?',
				answer: `Interactief hulpmiddel: <a href="${compatMatrixPath('en')}">compatibiliteitsmatrix</a>.`,
			},
		],
		readAlsoTitle: 'Lees ook',
		readAlso: [
			{
				href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/',
				title: 'Protocollen',
				image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
			},
			{
				href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
				title: 'Zigbee-stick',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
				title: 'Hubmatrix',
				image: '/images/blog-thumbnails/domotique-hub.png',
			},
		],
		heroImage: '/images/blog-thumbnails/domotique-hub.png',
		heroAlt: 'Smart-home-rubrieken',
		listImage: '/images/blog-thumbnails/domotique-hub.png',
	},
};

/** @param {'fr'|'en'|'de'|'it'|'es'|'nl'} lang @param {'code-error'|'esp32-projects'|'rubrique'} section */
export function sectionIndexUi(lang, section) {
	if (section === 'rubrique') {
		return RUBRIQUE_UI[lang] || RUBRIQUE_UI.en;
	}
	const L = COPY[lang] || COPY.en;
	const hub = hubPathForSection(lang, section);
	const matrix = compatMatrixPath(lang === 'nl' ? 'en' : lang);
	const sectionKey = section === 'code-error' ? 'codeError' : 'esp32';
	const copy = L[sectionKey];
	const fallbackEn = section === 'code-error' ? COPY.en.codeError : COPY.en.esp32;
	const titleBlock =
		lang === 'fr'
			? {
					answerTitle: 'La réponse en 30 secondes',
					pointsTitle: 'Les points à vérifier',
					conclusionTitle: 'Conclusion',
					faqTitle: 'FAQ',
					readAlsoTitle: 'À lire aussi',
					listTitle: 'Articles listés',
					answerCta: 'Voir la liste',
				}
			: {
					answerTitle: 'The answer in 30 seconds',
					pointsTitle: 'Checklist',
					conclusionTitle: 'Conclusion',
					faqTitle: 'FAQ',
					readAlsoTitle: 'Read also',
					listTitle: 'Listed pages',
					answerCta: 'Open the list',
				};
	return {
		...titleBlock,
		answerHtml: copy.lead || fallbackEn.lead,
		answerCtaHash: '#section-index-cards',
		points: [
			{
				icon: 'ti-target',
				title: lang === 'fr' ? 'Usage' : 'Use',
				text: copy.hubLabel || fallbackEn.hubLabel,
			},
			{
				icon: 'ti-home',
				title: 'Hub',
				text: `<a href="${hub}">${copy.hubLabel || fallbackEn.hubLabel}</a>`,
			},
			{
				icon: 'ti-zigbee',
				title: lang === 'fr' ? 'Matrice' : 'Matrix',
				text: `<a href="${matrix}">${lang === 'fr' ? 'Compatibilité' : 'Compatibility'}</a>`,
			},
		],
		conclusionHtml:
			lang === 'fr'
				? `Ouvrez le <a href="${hub}">${copy.hubLabel}</a> pour filtrer avant de parcourir chaque fiche.`
				: `Use the <a href="${hub}">${copy.hubLabel}</a> hub to filter, then open each article below.`,
		faqSchema: [
			{
				question: copy.title,
				answer: copy.description,
			},
		],
		readAlso: [
			{
				href: hub,
				title: copy.hubLabel,
				image: '/images/blog-thumbnails/domotique-hub.png',
			},
			{
				href: matrix,
				title: lang === 'fr' ? 'Matrice compatibilité' : 'Compatibility matrix',
				image: '/images/products/homey-pro-mini.webp',
			},
		],
		heroImage: '/images/blog-thumbnails/domotique-hub.png',
		heroAlt: copy.title,
		listImage: '/images/blog-thumbnails/domotique-hub.png',
	};
}