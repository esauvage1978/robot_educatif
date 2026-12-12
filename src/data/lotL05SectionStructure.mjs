/**
 * Blocs gabarit rxm pour les index / hubs du lot L05 (section esp32, rubrique, etc.).
 */

const FR_ESP32_INDEX = {
	answer30:
		'Les fiches listées ici sont des <strong>projets ESP32 / ESPHome</strong> pas à pas : capteurs, garage, arrosage, énergie. Choisissez une fiche pour le matériel, le YAML et le câblage.',
	pointsIntro: 'Avant d’ouvrir une fiche projet :',
	points: [
		{ icon: 'tools', title: 'Home Assistant prêt', text: 'Un serveur HA (Green ou Pi) avec ESPHome intégré ou add-on.' },
		{ icon: 'bolt', title: 'Premier flash USB', text: 'Le premier flash se fait en USB ; l’OTA vient ensuite.' },
		{ icon: 'wifi', title: 'Carte identifiée', text: 'DevKit ESP32 ou C6 documentée — évite les cartes sans étiquette claire.' },
		{ icon: 'check', title: 'Niveau affiché', text: 'Chaque projet indique difficulté et temps sur sa fiche.' },
	],
	conclusion:
		'Ouvrez une fiche qui correspond à votre besoin immédiat, puis revenez à cet index pour enchaîner sur un projet voisin (présence, fuite, météo, etc.).',
	faq: [
		{
			question: 'Ces projets sont-ils tous en français ?',
			answer: 'Oui pour les fiches liées ici ; des miroirs anglais existent sur le hub smart home du site.',
		},
	],
};

export const LOT_L05_SECTION_STRUCTURE = {
	'/domotique/projets-esp32/': FR_ESP32_INDEX,
	'/domotique/rubrique/esp32/': {
		answer30:
			'Commencez par <strong>choisir une carte ESP32</strong>, réalisez un <strong>capteur de température</strong>, puis un <strong>projet complet</strong> (garage, idées). ESPHome relie la carte à Home Assistant.',
		pointsIntro: 'Parcours conseillé sur cette rubrique :',
		points: [
			{ icon: 'child', title: 'Carte DevKit', text: 'Comparer ESP32, S3, C6, H2 avant achat.' },
			{ icon: 'tools', title: 'Capteur température', text: 'Premier montage ESPHome avec YAML fourni.' },
			{ icon: 'bolt', title: 'Projet garage', text: 'Relais en contact sec + capteur d’ouverture.' },
			{ icon: 'check', title: 'Hub projets', text: 'Onze fiches détaillées sur l’index projets ESP32.' },
		],
		conclusion:
			'Après le premier capteur, explorez les <a href="/domotique/projets-esp32/">fiches projets ESP32</a> ou installez <a href="/domotique/installer-esphome-home-assistant/">ESPHome dans Home Assistant</a>.',
		faq: [
			{
				question: 'Par quelle carte ESP32 commencer ?',
				answer: 'Une DevKit classique (WROOM-32) ou un C6 si vous visez Thread — détail dans le guide des cartes.',
			},
		],
	},
	'/nl/smart-home/esp32-projects/': {
		answer30:
			'De links hieronder zijn <strong>ESP32- / ESPHome-projecten</strong> stap voor stap: sensoren, garage, bewatering, energie. Open een fiche voor materiaal, YAML en bedrading.',
		pointsIntro: 'Voordat u een projectpagina opent:',
		points: [
			{ icon: 'tools', title: 'Home Assistant klaar', text: 'Een HA-server (Green of Pi) met ESPHome-add-on of integratie.' },
			{ icon: 'bolt', title: 'Eerste flash via USB', text: 'De eerste firmware gaat via USB; daarna kan OTA.' },
			{ icon: 'wifi', title: 'Bord gekozen', text: 'DevKit ESP32 of C6 met duidelijke naam — geen onbekende generic.' },
			{ icon: 'check', title: 'Niveau op de fiche', text: 'Elk project vermeldt moeilijkheid en tijd op de detailpagina.' },
		],
		conclusion:
			'Kies een fiche die past bij uw eerste behoefte en kom terug naar deze index voor naburige projecten (aanwezigheid, lek, weer, enz.).',
		faq: [
			{
				question: 'Zijn deze projecten in het Nederlands?',
				answer: 'De gekoppelde fiches zijn NL; Engelse spiegelpagina’s staan op de smart-home-hub van de site.',
			},
		],
	},
	'/es/domotica/proyectos/': {
		answer30:
			'Los enlaces de esta página son <strong>proyectos ESP32 / ESPHome</strong> paso a paso: sensores, garaje, riego, energía. Abra una ficha para ver material, YAML y cableado.',
		pointsIntro: 'Antes de abrir una ficha de proyecto:',
		points: [
			{ icon: 'tools', title: 'Home Assistant listo', text: 'Servidor HA (Green o Pi) con ESPHome integrado o complemento.' },
			{ icon: 'bolt', title: 'Primer flash por USB', text: 'La primera instalación es por USB; luego puede usar OTA.' },
			{ icon: 'wifi', title: 'Placa identificada', text: 'DevKit ESP32 o C6 documentada — evite placas sin etiqueta clara.' },
			{ icon: 'check', title: 'Nivel en la ficha', text: 'Cada proyecto indica dificultad y tiempo en su página.' },
		],
		conclusion:
			'Elija la ficha que corresponda a su necesidad inmediata y vuelva a este índice para encadenar con un proyecto vecino (presencia, fuga, clima, etc.).',
		faq: [
			{
				question: '¿Estos proyectos están en español?',
				answer: 'Sí para las fichas enlazadas aquí; hay espejos en inglés en el hub smart home del sitio.',
			},
		],
	},
	'/it/domotica/progetti/': {
		answer30:
			'I link di questa pagina sono <strong>progetti ESP32 / ESPHome</strong> passo passo: sensori, garage, irrigazione, energia. Apri una scheda per materiale, YAML e cablaggio.',
		pointsIntro: 'Prima di aprire una scheda progetto:',
		points: [
			{ icon: 'tools', title: 'Home Assistant pronto', text: 'Server HA (Green o Pi) con ESPHome integrato o add-on.' },
			{ icon: 'bolt', title: 'Primo flash USB', text: 'Il primo flash avviene in USB; poi si può usare l’OTA.' },
			{ icon: 'wifi', title: 'Scheda scelta', text: 'DevKit ESP32 o C6 documentata — evitate schede senza etichetta.' },
			{ icon: 'check', title: 'Livello in scheda', text: 'Ogni progetto indica difficoltà e tempo sulla propria pagina.' },
		],
		conclusion:
			'Scegli la scheda adatta al bisogno immediato e torna a questo indice per un progetto vicino (presenza, perdita, meteo, ecc.).',
		faq: [
			{
				question: 'Questi progetti sono in italiano?',
				answer: 'Sì per le schede collegate qui; esistono mirror in inglese sull’hub smart home del sito.',
			},
		],
	},
	'/de/smart-home/projekte/': {
		answer30:
			'Die verlinkten Seiten sind <strong>ESP32- / ESPHome-Projekte</strong> Schritt für Schritt: Sensoren, Garage, Bewässerung, Energie. Öffnen Sie eine Fiche für Material, YAML und Verkabelung.',
		pointsIntro: 'Bevor Sie eine Projektseite öffnen:',
		points: [
			{ icon: 'tools', title: 'Home Assistant bereit', text: 'HA-Server (Green oder Pi) mit ESPHome-Integration oder Add-on.' },
			{ icon: 'bolt', title: 'Erster Flash per USB', text: 'Die erste Firmware läuft per USB; danach ist OTA möglich.' },
			{ icon: 'wifi', title: 'Board gewählt', text: 'Dokumentiertes ESP32- oder C6-DevKit — keine unbeschrifteten Generics.' },
			{ icon: 'check', title: 'Level auf der Seite', text: 'Jedes Projekt nennt Schwierigkeit und Dauer auf der Detailseite.' },
		],
		conclusion:
			'Wählen Sie die Seite passend zu Ihrem nächsten Bedarf und kehren Sie zu diesem Index zurück für verwandte Projekte (Präsenz, Leck, Wetter usw.).',
		faq: [
			{
				question: 'Sind diese Projekte auf Deutsch?',
				answer: 'Ja für die hier verlinkten Seiten; englische Spiegel gibt es im Smart-Home-Hub der Website.',
			},
		],
	},
};

/** Visuels héros des index ESP32 (une image par locale). */
export const LOT_L05_INDEX_HERO = {
	'/domotique/projets-esp32/': '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	'/nl/smart-home/esp32-projects/': '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
	'/es/domotica/proyectos/': '/images/domotique/esp32-rubrique/hero-garage-motorisation-720.webp',
	'/it/domotica/progetti/': '/images/products/esp32-c6-devkitc.webp',
	'/de/smart-home/projekte/': '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
};

/** « À lire aussi » avec vignettes distinctes (index multilingues). */
export const LOT_L05_INDEX_RELATED = {
	'/domotique/projets-esp32/': [
		{ title: 'Quelle carte ESP32 choisir ?', href: '/domotique/quelle-carte-esp32-choisir-domotique/' },
		{ title: 'Installer ESPHome dans Home Assistant', href: '/domotique/installer-esphome-home-assistant/' },
		{ title: 'Rubrique ESP32 (guides)', href: '/domotique/rubrique/esp32/' },
	],
	'/de/smart-home/projekte/': [
		{ title: 'ESP32-Platine für Smart Home', href: '/de/smart-home/welche-esp32-platine-smart-home/' },
		{ title: 'Zigbee-Temperatursensor', href: '/de/smart-home/zigbee-temperatursensor/' },
		{ title: 'Smart-Home-Protokolle', href: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/' },
	],
	'/es/domotica/proyectos/': [
		{ title: 'Sensor de temperatura ESPHome', href: '/es/domotica/esp32-esphome-sensor-temperatura/' },
		{ title: 'Qué placa ESP32 elegir', href: '/es/domotica/que-placa-esp32-domotica/' },
		{ title: 'Actualizaciones OTA ESPHome', href: '/es/domotica/actualizaciones-ota-esphome/' },
		{ title: 'Conecta 4 en Python (1/6)', href: '/es/python-conecta-4-1-cuadricula/' },
	],
	'/it/domotica/progetti/': [
		{ title: 'Sensore temperatura ESPHome', href: '/it/domotica/esp32-esphome-sensore-temperatura/' },
		{ title: 'Progetti ESP32', href: '/it/domotica/progetti-esp32/' },
		{ title: 'Protocolli smart home', href: '/it/domotica/protocolli-smart-home-zigbee-wifi-thread-matter/' },
	],
	'/nl/smart-home/esp32-projects/': [
		{ title: 'Eerste stappen ESP32 + ESPHome', href: '/nl/eerste-stappen-esp32-esphome-homey-pro/' },
		{ title: 'ElectroHobby ESP32-kit', href: '/nl/unboxing-kit-electrohobby-esp32/' },
		{ title: 'Bodemvocht via ESP32', href: '/nl/monkmakes-plant-monitor-bodemvochtsensor/' },
	],
};

const INDEX_LIST_TITLE = {
	fr: 'Fiches projets publiées',
	de: 'Veröffentlichte Projektseiten',
	es: 'Fichas de proyecto publicadas',
	it: 'Schede progetto pubblicate',
	nl: 'Gepubliceerde projectpagina’s',
};

const INDEX_INTRO_TITLE = {
	fr: 'Présentation de l’index',
	de: 'Über diesen Index',
	es: 'Presentación del índice',
	it: 'Presentazione dell’indice',
	nl: 'Over dit overzicht',
};

export function lotL05IndexListTitle(lang) {
	return INDEX_LIST_TITLE[lang] ?? INDEX_LIST_TITLE.fr;
}

export function lotL05IndexIntroTitle(lang) {
	return INDEX_INTRO_TITLE[lang] ?? INDEX_INTRO_TITLE.fr;
}

/** Liens présents sur les index en production — conservés sous le sommaire. */
export const LOT_L05_INDEX_EXTRA_LINKS = {
	'/domotique/projets-esp32/': [
		{ href: '/domotique/debuter-en-domotique-guide-complet/', label: 'Débuter en domotique (guide complet)' },
		{ href: '/domotique/rubrique/robots-aspirateurs/', label: 'Rubrique robots aspirateurs' },
	],
	'/nl/smart-home/esp32-projects/': [
		{ href: '/nl/smart-home/topics/', label: 'Smart home topics' },
		{ href: '/nl/mblock-software-welke-kiezen/', label: 'mBlock-software kiezen' },
		{ href: '/nl/aanbiedingen/elegoo-kerst-sale-2026/', label: 'ELEGOO kerst sale' },
		{ href: '/nl/aanbiedingen/ecovacs-kerstactie-2026/', label: 'Ecovacs kerstactie' },
	],
	'/es/domotica/proyectos/': [],
	'/it/domotica/progetti/': [
		{ href: '/it/python-packaging-pyproject/', label: 'Python packaging pyproject' },
		{ href: '/it/domotica/aggiornamenti-ota-esphome/', label: 'Aggiornamenti OTA ESPHome' },
		{
			href: '/it/domotica/test-heatzy-pilote-pro-filo-pilota-homey/',
			label: 'Test Heatzy Pilote Pro (filo pilota)',
		},
	],
};