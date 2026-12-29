import catalog from './esp32-project-generator.json' with { type: 'json' };
import { ESP32_PROJECT_BASES } from './esp32Projects/index.mjs';
import { domotiquePath } from '../lib/domotiqueI18n.mjs';
import { goLinkForAsin } from '../lib/esp32ProjectGeneratorGo.mjs';
import { currencyFor, priceForPart, bomListForProject } from '../lib/esp32ProjectGeneratorCore.mjs';

export const ESP32_BOM_PATHS = {
	fr: '/domotique/generateur-projet-esp32-bom/',
	en: '/en/smart-home/esp32-project-bom-generator/',
	uk: '/en/smart-home/esp32-project-bom-generator/',
	ca: '/en/smart-home/esp32-project-bom-generator/',
	de: '/de/smart-home/esp32-projekt-stueckliste-generator/',
	es: '/es/domotica/generador-proyecto-esp32-bom/',
	it: '/it/domotica/generatore-progetto-esp32-bom/',
	nl: '/en/smart-home/esp32-project-bom-generator/',
};

export function copyLang(lang) {
	if (lang === 'uk' || lang === 'ca') return 'en';
	return lang;
}

function localeFor(lang) {
	const map = {
		fr: 'fr-FR',
		de: 'de-DE',
		it: 'it-IT',
		es: 'es-ES',
		nl: 'nl-NL',
		uk: 'en-GB',
		ca: 'en-CA',
		en: 'en-US',
	};
	return map[lang] || 'en-US';
}

import { ESP32_PROJECTS } from './esp32Projects/index.mjs';

export function projectTutorialPath(lang, projectId) {
	const def = catalog.projects.find((p) => p.id === projectId);
	if (!def) return null;
	const copy = copyLang(lang);
	if (def.esp32ProjectId) {
		const raw = ESP32_PROJECTS.find((p) => p.id === def.esp32ProjectId);
		if (!raw) return null;
		const slug = raw.slugs[copy] ?? raw.slugs.en;
		let base = ESP32_PROJECT_BASES[copy] ?? ESP32_PROJECT_BASES.en;
		if (lang === 'uk') base = ESP32_PROJECT_BASES.en.replace(/^\/en\//, '/uk/');
		if (lang === 'ca') base = ESP32_PROJECT_BASES.en.replace(/^\/en\//, '/ca/');
		if (lang === 'nl') base = '/en/smart-home/esp32-projects/';
		return `${base}${slug}/`;
	}
	if (lang === 'fr' && def.guideFr) return def.guideFr;
	if (copy === 'en' && def.guideEn) {
		let h = def.guideEn;
		if (lang === 'uk') h = h.replace(/^\/en\//, '/uk/');
		if (lang === 'ca') h = h.replace(/^\/en\//, '/ca/');
		return h;
	}
	if (def.guideFr && copy !== 'en') {
		try {
			const slug = def.guideFr.replace(/^\/domotique\//, '').replace(/\/$/, '');
			return domotiquePath(copy, slug);
		} catch {
			return def.guideEn?.replace(/^\/en\//, `/${lang}/`) ?? def.guideFr;
		}
	}
	return def.guideEn ?? def.guideFr ?? null;
}

const PAGE_FR = {
	title: 'Générateur de projet ESP32 domotique + liste de courses (BOM)',
	description:
		'Choisissez un projet domotique ESP32 (Linky, CO₂, fuite d’eau, météo, fil pilote…), la carte, l’écosystème et l’alimentation : câblage GPIO, YAML ESPHome à copier et BOM interactif avec budget.',
	hubLabel: 'Domotique',
	tocTool: 'Générateur',
	tocLearn: 'Comprendre le montage',
	tocFaq: 'FAQ',
	intro:
		'Ce générateur complète les tutos ESP32 du site : il assemble en quelques clics le câblage recommandé, un squelette YAML ESPHome (ou MQTT) et une liste de courses avec liens d’achat. Les broches GPIO sont adaptées à la carte choisie (DevKit WROOM, ESP32-C3 Mini ou ESP32-S3). Vérifiez toujours la notice de vos modules avant de mettre sous tension.',
	learnTitle: 'Avant de souder',
	learnBlocks: [
		{
			title: 'Tension 3,3 V et masse commune',
			body: 'La plupart des capteurs I2C et UART se câblent en 3,3 V sur l’ESP32. Ne branchez jamais un module 5 V tolérant sur une broche GPIO sans adaptateur. Reliez toutes les masses (GND) entre la carte, le capteur et l’alimentation.',
		},
		{
			title: 'ESPHome, Home Assistant et Homey',
			body: 'Avec l’option Home Assistant, le YAML généré utilise l’API native ESPHome. Sur Homey, flashez d’abord via ESPHome puis ajoutez l’appareil MQTT ou l’intégration ESPHome selon votre version. Le mode autonome expose une page Web locale via le composant web_server d’ESPHome.',
		},
		{
			title: 'Sécurité électrique',
			body: 'Les projets fil pilote, garage ou compteur ne doivent jamais toucher au 230 V sur la carte ESP32. Utilisez des relais à contact sec, des diodes de roue libre et coupez le courant au tableau avant d’ouvrir un coffret. Le capteur optique Linky reste la méthode la plus sûre en France.',
		},
	],
	readAlso: [
		{ title: 'Idées de projets ESP32', href: '/domotique/projets-esp32-domotique/' },
		{ title: 'Installer ESPHome dans Home Assistant', href: '/domotique/installer-esphome-home-assistant/' },
		{ title: 'Flasher un ESP32 avec ESPHome', href: '/domotique/flasher-code-esp32-esphome/' },
		{ title: 'Quelle carte ESP32 pour la domotique ?', href: '/domotique/quelle-carte-esp32-choisir-domotique/' },
	],
	faq: [
		{
			question: 'Les broches GPIO proposées sont-elles garanties sur toutes les cartes ?',
			answer:
				'Non : nous évitions les broches de boot/flash et indiquons des valeurs courantes pour DevKit, C3 et S3. Si votre module utilise d’autres broches, adaptez le YAML et le tableau en conservant la même fonction (I2C, UART, entrée numérique).',
		},
		{
			question: 'Puis-je utiliser une ESP32-C6 DevKitC au lieu de la S3 ?',
			answer:
				'Oui pour la plupart des projets : choisissez « ESP32 DevKit » ou « ESP32-S3 » selon les broches I2C disponibles et changez la ligne board: dans le YAML (esp32-c6-devkitc-1 est documenté sur le site).',
		},
		{
			question: 'Le budget BOM inclut-il les frais de port ?',
			answer:
				'Non, ce sont des prix indicatifs par composant. Cochez les lignes déjà en votre possession pour voir le reste à commander. Les liens Amazon passent par les redirections /go/ du site.',
		},
		{
			question: 'Comment partager ma configuration ?',
			answer:
				'L’URL se met à jour automatiquement (projet, carte, hub, alimentation). Utilisez « Copier le lien » ou imprimez la page pour emporter le câblage et la BOM.',
		},
	],
};

const PAGE_EN = {
	title: 'ESP32 smart home project generator + parts list (BOM)',
	description:
		'Pick an ESP32 smart home project (energy meter, CO₂, leak, weather, heating relay…), board, hub and power: GPIO wiring table, copy-ready ESPHome YAML and interactive BOM with budget.',
	hubLabel: 'Smart home',
	tocTool: 'Generator',
	tocLearn: 'Wiring basics',
	tocFaq: 'FAQ',
	intro:
		'This tool complements our ESP32 tutorials: it builds recommended wiring, an ESPHome (or MQTT) YAML skeleton and a shopping list with affiliate links. GPIO pins adapt to your board (DevKit WROOM, ESP32-C3 Mini or ESP32-S3). Always read your module datasheet before powering on.',
	learnTitle: 'Before you wire',
	learnBlocks: [
		{
			title: '3.3 V logic and common ground',
			body: 'Most I2C/UART sensors run at 3.3 V on the ESP32. Do not drive 5 V-only modules directly from GPIO. Tie all GND nets together between board, sensor and supply.',
		},
		{
			title: 'ESPHome, Home Assistant and Homey',
			body: 'With Home Assistant selected, YAML uses the native ESPHome API. On Homey, flash with ESPHome first, then add MQTT or ESPHome depending on your firmware. Standalone mode enables the ESPHome web_server component for local pages.',
		},
		{
			title: 'Electrical safety',
			body: 'Heating relay, garage and metering projects must never expose mains voltage to the ESP32. Use dry-contact relays, flyback diodes and isolate mains work to qualified installers. Optical pulse counting is the safest option where available.',
		},
	],
	readAlso: [
		{ title: 'ESP32 project ideas', href: '/en/smart-home/esp32-smart-home-project-ideas/' },
		{ title: 'Install ESPHome on Home Assistant', href: '/en/smart-home/install-esphome-home-assistant/' },
		{ title: 'Flash ESP32 with ESPHome', href: '/en/smart-home/flash-esp32-esphome/' },
		{ title: 'Which ESP32 board?', href: '/en/smart-home/which-esp32-board-for-smart-home/' },
	],
	faq: [
		{
			question: 'Are the GPIO pins fixed for every board?',
			answer:
				'No — we skip strapping pins and suggest common DevKit/C3/S3 mappings. If your module needs different pins, keep the same function (I2C, UART, digital in) and update the YAML accordingly.',
		},
		{
			question: 'Can I use ESP32-C6 DevKitC instead of S3?',
			answer:
				'Yes for most builds: pick DevKit or S3 in the tool and set board: to esp32-c6-devkitc-1 in YAML as documented on the site.',
		},
		{
			question: 'Does the BOM include shipping?',
			answer:
				'No — amounts are indicative per part. Tick items you already own. Amazon links use this site’s /go/ redirects.',
		},
		{
			question: 'How do I share my setup?',
			answer:
				'The URL updates live (?project=&board=&hub=&power=). Use Copy link or print the page for wiring and BOM.',
		},
	],
};

const PAGE_DE = {
	...PAGE_EN,
	title: 'ESP32 Smart-Home-Projektgenerator + Stückliste (BOM)',
	description:
		'ESP32-Projekt wählen (Energiezähler, CO₂, Leckage, Wetter, Stellantrieb…), Platine, Hub und Stromversorgung: GPIO-Verdrahtung, ESPHome-YAML und interaktive Stückliste mit Budget.',
	hubLabel: 'Smart Home',
	tocTool: 'Generator',
	tocLearn: 'Verkabelung',
	tocFaq: 'FAQ',
	intro:
		'Dieses Tool ergänzt unsere ESP32-Tutorials: empfohlene Verdrahtung, ESPHome-YAML und Einkaufsliste mit Affiliate-Links. GPIOs passen sich an DevKit WROOM, ESP32-C3 Mini oder ESP32-S3 an. Datenblatt lesen, bevor Sie Spannung anlegen.',
	learnTitle: 'Vor dem Verdrahten',
	learnBlocks: [
		{
			title: '3,3-V-Logik und gemeinsame Masse',
			body: 'I2C- und UART-Sensoren laufen an den ESP32 mit 3,3 V. Keine 5-V-Module direkt an GPIO. Alle GND-Leitungen verbinden.',
		},
		{
			title: 'ESPHome, Home Assistant und Homey',
			body: 'Mit Home Assistant nutzt das YAML die native ESPHome-API. Auf Homey zuerst flashen, dann MQTT oder ESPHome hinzufügen. Autonomer Modus nutzt web_server.',
		},
		{
			title: 'Elektrische Sicherheit',
			body: 'Heizungsrelais, Garage und Zähler: nie Netzspannung an den ESP32. Trockenkontakt-Relais, Freilaufdioden, Arbeiten am 230 V nur durch Fachpersonal.',
		},
	],
	readAlso: [
		{ title: 'ESP32-Projektideen', href: '/de/smart-home/esp32-smart-home-projektideen/' },
		{ title: 'ESPHome in Home Assistant', href: '/de/smart-home/esphome-home-assistant-installieren/' },
		{ title: 'ESP32 flashen', href: '/de/smart-home/esp32-esphome-flashen/' },
		{ title: 'Welche ESP32-Platine?', href: '/de/smart-home/welche-esp32-platine-smart-home/' },
	],
	faq: [
		{
			question: 'Sind die GPIOs auf jeder Platine gleich?',
			answer:
				'Nein — Strapping-Pins werden gemieden. Bei anderen Pins Funktion (I2C, UART, Digital) beibehalten und YAML anpassen.',
		},
		{
			question: 'ESP32-C6 DevKitC statt S3?',
			answer: 'Ja meist — board: esp32-c6-devkitc-1 im YAML setzen, wie auf der Seite beschrieben.',
		},
		{
			question: 'Enthält die BOM Versandkosten?',
			answer: 'Nein, Richtpreise pro Teil. Eigene Teile abhaken. Amazon-Links über /go/.',
		},
		{
			question: 'Konfiguration teilen?',
			answer: 'URL aktualisiert sich live. Link kopieren oder Seite drucken.',
		},
	],
};

const PAGE_IT = {
	...PAGE_EN,
	title: 'Generatore progetto ESP32 domotica + distinta base (BOM)',
	description:
		'Scegli progetto ESP32 (energia, CO₂, perdita acqua, meteo, filo pilota…), scheda, hub e alimentazione: cablaggio GPIO, YAML ESPHome e BOM interattivo con budget.',
	hubLabel: 'Domotica',
	tocTool: 'Generatore',
	tocLearn: 'Cablaggio',
	tocFaq: 'FAQ',
	intro:
		'Strumento complementare ai tutorial ESP32: cablaggio consigliato, YAML ESPHome e lista acquisti con link affiliati. GPIO adattati a DevKit, ESP32-C3 Mini o ESP32-S3. Leggere il datasheet prima di alimentare.',
	learnTitle: 'Prima di cablare',
	learnBlocks: [
		{
			title: 'Logica 3,3 V e massa comune',
			body: 'La maggior parte dei sensori I2C/UART funziona a 3,3 V sull’ESP32. Collegare tutte le masse insieme. Evitare moduli solo 5 V su GPIO.',
		},
		{
			title: 'ESPHome, Home Assistant e Homey',
			body: 'Con Home Assistant il YAML usa l’API ESPHome. Su Homey flashate prima, poi MQTT o integrazione ESPHome. Modalità autonoma con web_server.',
		},
		{
			title: 'Sicurezza elettrica',
			body: 'Fil pilota, garage e contatore: mai 230 V sulla scheda. Relè a contatto pulito e intervento su rete solo da installatore qualificato.',
		},
	],
	readAlso: [
		{ title: 'Progetti ESP32', href: '/it/domotica/progetti-esp32-domotica/' },
		{ title: 'Installare ESPHome', href: '/it/domotica/installare-esphome-home-assistant/' },
		{ title: 'Flash ESP32', href: '/it/domotica/flashare-esp32-esphome/' },
		{ title: 'Quale scheda ESP32?', href: '/it/domotica/quale-scheda-esp32-domotica/' },
	],
	faq: [
		{ question: 'I GPIO sono fissi?', answer: 'No — pin di boot evitati; adattare YAML se servono altre GPIO mantenendo la funzione.' },
		{ question: 'ESP32-C6 al posto della S3?', answer: 'Sì in molti casi: board: esp32-c6-devkitc-1 nel YAML.' },
		{ question: 'Spedizione inclusa?', answer: 'No, prezzi indicativi; spunta ciò che hai già.' },
		{ question: 'Come condividere?', answer: 'URL con parametri + Copia link o stampa.' },
	],
};

const PAGE_ES = {
	...PAGE_EN,
	title: 'Generador de proyecto ESP32 domótica + lista de materiales (BOM)',
	description:
		'Elige proyecto ESP32 (contador, CO₂, fuga, estación meteo, hilo piloto…), placa, hub y alimentación: cableado GPIO, YAML ESPHome y BOM interactivo con presupuesto.',
	hubLabel: 'Domótica',
	tocTool: 'Generador',
	tocLearn: 'Cableado',
	tocFaq: 'FAQ',
	intro:
		'Herramienta que complementa los tutoriales ESP32: cableado recomendado, YAML ESPHome y lista de compra con enlaces /go/. GPIO adaptados a DevKit, ESP32-C3 Mini o ESP32-S3.',
	learnTitle: 'Antes de cablear',
	learnBlocks: [
		{
			title: 'Lógica 3,3 V y masa común',
			body: 'La mayoría de sensores I2C/UART van a 3,3 V en el ESP32. Una todas las masas. No conecte módulos solo 5 V a GPIO.',
		},
		{
			title: 'ESPHome, Home Assistant y Homey',
			body: 'Con Home Assistant el YAML usa la API nativa ESPHome. En Homey flashee primero, luego MQTT o ESPHome. Modo autónomo con web_server.',
		},
		{
			title: 'Seguridad eléctrica',
			body: 'Calefacción, garaje y contador: nunca 230 V en la placa. Relé de contacto seco y trabajo en red solo por instalador cualificado.',
		},
	],
	readAlso: [
		{ title: 'Proyectos ESP32', href: '/es/domotica/proyectos-esp32-domotica/' },
		{ title: 'Instalar ESPHome', href: '/es/domotica/instalar-esphome-home-assistant/' },
		{ title: 'Flashear ESP32', href: '/es/domotica/flashear-esp32-esphome/' },
		{ title: '¿Qué placa ESP32?', href: '/es/domotica/que-placa-esp32-domotica/' },
	],
	faq: [
		{ question: '¿GPIO fijos?', answer: 'No — evitamos pines de arranque; adapta el YAML manteniendo la función.' },
		{ question: '¿ESP32-C6 en lugar de S3?', answer: 'Sí a menudo: board esp32-c6-devkitc-1.' },
		{ question: '¿Envío incluido?', answer: 'No, precios orientativos.' },
		{ question: '¿Compartir?', answer: 'URL con parámetros o imprimir la página.' },
	],
};

const PAGE_NL = {
	...PAGE_EN,
	title: 'ESP32 smart-home projectgenerator + stuklijst (BOM)',
	description:
		'Kies een ESP32-project (energie, CO₂, lek, weer, sturing…), board, hub en voeding: GPIO-schema, ESPHome-YAML en interactieve stuklijst met budget.',
	hubLabel: 'Domotica',
	tocTool: 'Generator',
	tocLearn: 'Bekabeling',
	intro:
		'Aanvulling op de ESP32-tutorials: aanbevolen bekabeling, ESPHome-YAML en boodschappenlijst met partnerlinks naar Amazon. GPIO’s voor DevKit, C3 Mini of S3.',
	learnTitle: 'Voor u bekabelt',
	learnBlocks: [
		{
			title: '3,3 V en gemeenschappelijke massa',
			body: 'De meeste I2C-/UART-sensoren draaien op 3,3 V aan de ESP32. Verbind alle GND-draden. Geen 5 V-only modules op GPIO.',
		},
		{
			title: 'ESPHome, Home Assistant en Homey',
			body: 'Met Home Assistant gebruikt het YAML de native ESPHome-API. Op Homey eerst flashen, daarna MQTT of ESPHome. Standalone via web_server.',
		},
		{
			title: 'Elektrische veiligheid',
			body: 'Verwarming, garage en meter: nooit 230 V op het board. Droge-contactrelais; netwerkwerk door een erkend installateur.',
		},
	],
	readAlso: [
		{ title: 'ESP32-projectideeën (EN)', href: '/en/smart-home/esp32-smart-home-project-ideas/' },
		{ title: 'ESPHome installeren (EN)', href: '/en/smart-home/install-esphome-home-assistant/' },
		{ title: 'ESP32 flashen (EN)', href: '/en/smart-home/flash-esp32-esphome/' },
		{ title: 'Welk ESP32-board? (EN)', href: '/en/smart-home/which-esp32-board-for-smart-home/' },
	],
	faq: [
		{
			question: 'Zijn de GPIO-pinnen op elk board gelijk?',
			answer: 'Nee — we vermijden strap-pinnen. Pas het YAML aan als uw module andere pinnen gebruikt, met dezelfde functie (I2C, UART, digitaal).',
		},
		{
			question: 'ESP32-C6 DevKitC in plaats van S3?',
			answer: 'Vaak wel: kies DevKit of S3 in de tool en zet board: esp32-c6-devkitc-1 in het YAML.',
		},
		{
			question: 'Is verzending inbegrepen in de BOM?',
			answer: 'Nee, richtprijzen per onderdeel. Vink aan wat u al heeft. Amazon-links lopen via onze partnerlinks op deze site.',
		},
		{
			question: 'Configuratie delen?',
			answer: 'De URL werkt bij (?project=&board=&hub=&power=). Gebruik Link kopiëren of print de pagina.',
		},
	],
};

export const ESP32_BOM_PAGE = {
	fr: PAGE_FR,
	en: PAGE_EN,
	uk: PAGE_EN,
	ca: PAGE_EN,
	de: PAGE_DE,
	it: PAGE_IT,
	es: PAGE_ES,
	nl: PAGE_NL,
};

function expandReadAlso(lang, links) {
	return links.map((l) => {
		if (lang === 'uk') return { ...l, href: l.href.replace(/^\/en\//, '/uk/') };
		if (lang === 'ca') return { ...l, href: l.href.replace(/^\/en\//, '/ca/') };
		return l;
	});
}

export function faqSchemaItems(lang) {
	const page = ESP32_BOM_PAGE[lang] ?? ESP32_BOM_PAGE.fr;
	return page.faq.map((item) => ({ question: item.question, answer: item.answer }));
}

export function webApplicationJsonLd(lang, siteBase = 'https://robot-educatif.info') {
	const page = ESP32_BOM_PAGE[lang] ?? ESP32_BOM_PAGE.fr;
	const path = ESP32_BOM_PATHS[lang] ?? ESP32_BOM_PATHS.fr;
	const cur = currencyFor(lang);
	return {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: page.title,
		description: page.description,
		url: `${siteBase}${path}`,
		applicationCategory: 'DesignApplication',
		operatingSystem: 'Any',
		offers: { '@type': 'Offer', price: '0', priceCurrency: cur.code },
		browserRequirements: 'Requires JavaScript',
		inLanguage: localeFor(lang).split('-')[0],
	};
}

const UI_FR = {
	hint: 'Sélectionnez un projet, puis affinez carte, hub et alimentation. Le câblage, le YAML et la BOM se mettent à jour instantanément.',
	project: 'Projet domotique',
	board: 'Carte ESP32',
	hub: 'Écosystème / hub',
	power: 'Alimentation',
	difficulty: 'Difficulté',
	time: 'Temps estimé',
	wiringTitle: 'Câblage GPIO',
	colSignal: 'Fil / broche capteur',
	colGpio: 'Broche ESP32',
	colVolt: 'Tension',
	colNote: 'Remarque',
	yamlTitle: 'Squelette YAML',
	copyYaml: 'Copier le YAML',
	copied: 'Copié',
	bomTitle: 'Liste de courses (BOM)',
	bomOwned: 'Déjà en ma possession',
	bomTotal: 'Budget estimé (reste à acheter)',
	buyAmazon: 'Amazon',
	copyLink: 'Copier le lien',
	linkCopied: 'Lien copié',
	print: 'Imprimer la fiche',
	tutorial: 'Tutoriel détaillé',
	level1: 'Débutant',
	level2: 'Intermédiaire',
	level3: 'Avancé',
	level4: 'Avancé+',
	boardDevkit: 'ESP32 DevKit V1 (WROOM-32)',
	boardC3: 'ESP32-C3 Mini',
	boardS3: 'ESP32-S3 DevKit',
	boardDevkitNote: 'Broches I2C courantes 21/22, large choix de modules.',
	boardC3Note: 'Compact, économe — idéal capteurs sur pile USB.',
	boardS3Note: 'Recommandé I2C rapide, USB natif, projets CO₂ / mmWave.',
	hubHa: 'Home Assistant (ESPHome natif)',
	hubHomey: 'Homey / MQTT',
	hubStandalone: 'Autonome (Web Server Wi-Fi)',
	powerUsb: 'USB-C 5 V',
	powerBattery: 'Batterie + deep sleep',
	powerDin: 'Rail DIN 230 V → 5 V',
	projectLinky: 'Suivi compteur / impulsions',
	projectCo2: 'CO₂ & qualité d’air (SCD41 / SGP40)',
	projectWater: 'Fuite d’eau & humidité',
	projectWeather: 'Température, humidité, pression',
	projectFil: 'Radiateur fil pilote / relais',
	projectIrrigation: 'Arrosage & plante connectée',
	projectMm: 'Présence mmWave (LD2410)',
	projectGarage: 'Porte de garage / portail',
	partLabels: {
		'board-devkit': 'ESP32 DevKit WROOM-32',
		'board-c3': 'ESP32-C3 Mini',
		'board-s3': 'ESP32-C3/S3 DevKitC',
		bme280: 'Module BME280 (I2C)',
		sht40: 'Capteur SHT40 / DHT (secours)',
		scd41: 'Capteur CO₂ SCD41 (I2C)',
		sgp40: 'VOC SGP40 (option qualité air)',
		lm393: 'Capteur optique LM393 (impulsions)',
		pzem: 'Pince / compteur PZEM-004T (S0)',
		'water-probe': 'Sonde fuite/humidité conductive',
		'relay-3v3': 'Module relais 1 canal 3,3 V',
		'flyback-diode': 'Diode roue libre 1N4007',
		'soil-cap': 'Sonde humidité sol capacitive',
		'pump-relay': 'Relais pompe / électrovanne',
		ld2410: 'Capteur présence HLK-LD2410',
		reed: 'Contact magnétique reed',
		dupont: 'Fils Dupont + breadboard',
		enclosure: 'Boîtier ventilé',
		'usb-psu': 'Chargeur USB 5 V 1 A',
		'battery-kit': 'Kit batterie Li-ion + chargeur TP4056',
		'din-psu': 'Alimentation DIN 230 V → 5 V (installateur)',
	},
	wiringRoles: {
		sensorPower: 'Alimentation capteur',
		ground: 'Masse commune',
		pulseIn: 'Entrée impulsions (pull-up interne)',
		i2cSda: 'Bus I2C données',
		i2cScl: 'Bus I2C horloge',
		digitalIn: 'Entrée numérique',
		analogIn: 'Entrée analogique (si supportée)',
		relayIn: 'Commande bobine relais',
		relayContact: 'Contact sec (ne pas raccorder au 230 V sur la carte)',
		pilotWire: 'Fil pilote / commande chauffage',
		uartRx: 'UART RX (vers TX capteur)',
		uartTx: 'UART TX (vers RX capteur)',
		reedIn: 'Entrée reed (pull-up)',
	},
	safetyLinky:
		'Ne touchez pas aux borniers du compteur : capteur optique sur la LED uniquement. Hors France, préférez une sortie S0 ou PZEM sur circuit contrôlé.',
	safetyFilPilote:
		'Travaux sur fil pilote ou 230 V : coupez le disjoncteur. La carte ESP32 ne voit que la bobine 3,3 V du relais ; le contact commute le fil pilote selon la notice du radiateur.',
	safetyGarage:
		'Coupez le disjoncteur motorisation. Relais en contact sec sur bornier poussoir uniquement (pas en parallèle du 230 V moteur).',
	safety230: '230 V — intervention par personne qualifiée ; ESP32 en basse tension uniquement.',
	mqttHint: 'Ajoutez un bloc mqtt: avec broker Homey et reprenez les entity_id ci-dessous.',
};

const UI_EN = {
	hint: 'Pick a project, then board, hub and power. Wiring, YAML and BOM update instantly.',
	project: 'Smart home project',
	board: 'ESP32 board',
	hub: 'Ecosystem / hub',
	power: 'Power',
	difficulty: 'Difficulty',
	time: 'Estimated time',
	wiringTitle: 'GPIO wiring',
	colSignal: 'Wire / sensor pin',
	colGpio: 'ESP32 pin',
	colVolt: 'Voltage',
	colNote: 'Note',
	yamlTitle: 'YAML skeleton',
	copyYaml: 'Copy YAML',
	copied: 'Copied',
	bomTitle: 'Parts list (BOM)',
	bomOwned: 'Already own',
	bomTotal: 'Estimated budget (still to buy)',
	buyAmazon: 'Amazon',
	copyLink: 'Copy link',
	linkCopied: 'Link copied',
	print: 'Print sheet',
	tutorial: 'Full tutorial',
	level1: 'Beginner',
	level2: 'Intermediate',
	level3: 'Advanced',
	level4: 'Advanced+',
	boardDevkit: 'ESP32 DevKit V1 (WROOM-32)',
	boardC3: 'ESP32-C3 Mini',
	boardS3: 'ESP32-S3 DevKit',
	boardDevkitNote: 'Classic 21/22 I2C, wide shield support.',
	boardC3Note: 'Compact, efficient — great for USB sensors.',
	boardS3Note: 'Best for fast I2C, native USB, CO₂ / mmWave.',
	hubHa: 'Home Assistant (native ESPHome)',
	hubHomey: 'Homey / MQTT',
	hubStandalone: 'Standalone (Wi-Fi web server)',
	powerUsb: 'USB-C 5 V',
	powerBattery: 'Battery + deep sleep',
	powerDin: 'DIN rail 230 V → 5 V',
	projectLinky: 'Energy meter / pulse counting',
	projectCo2: 'CO₂ & indoor air (SCD41 / SGP40)',
	projectWater: 'Water leak & humidity',
	projectWeather: 'Temperature, humidity, pressure',
	projectFil: 'Electric heat / pilot relay',
	projectIrrigation: 'Irrigation & plant monitoring',
	projectMm: 'mmWave presence (LD2410)',
	projectGarage: 'Garage door / gate',
	partLabels: {
		'board-devkit': 'ESP32 DevKit WROOM-32',
		'board-c3': 'ESP32-C3 Mini',
		'board-s3': 'ESP32-S3 DevKitC',
		bme280: 'BME280 module (I2C)',
		sht40: 'SHT40 / backup humidity sensor',
		scd41: 'SCD41 CO₂ sensor (I2C)',
		sgp40: 'SGP40 VOC (optional)',
		lm393: 'LM393 optical pulse sensor',
		pzem: 'PZEM-004T clamp / S0 meter',
		'water-probe': 'Conductive leak / moisture probe',
		'relay-3v3': '1-channel 3.3 V relay module',
		'flyback-diode': 'Flyback diode 1N4007',
		'soil-cap': 'Capacitive soil moisture probe',
		'pump-relay': 'Pump / valve relay',
		ld2410: 'HLK-LD2410 presence sensor',
		reed: 'Wired magnetic reed switch',
		dupont: 'Dupont wires + breadboard',
		enclosure: 'Vented enclosure',
		'usb-psu': 'USB 5 V 1 A charger',
		'battery-kit': 'Li-ion battery + TP4056 charger',
		'din-psu': 'DIN 230 V → 5 V supply (installer)',
	},
	wiringRoles: {
		sensorPower: 'Sensor power',
		ground: 'Common ground',
		pulseIn: 'Pulse input (internal pull-up)',
		i2cSda: 'I2C data',
		i2cScl: 'I2C clock',
		digitalIn: 'Digital input',
		analogIn: 'Analog input (if available)',
		relayIn: 'Relay coil control',
		relayContact: 'Dry contact (never mains on the board)',
		pilotWire: 'Pilot / heating control',
		uartRx: 'UART RX (to sensor TX)',
		uartTx: 'UART TX (to sensor RX)',
		reedIn: 'Reed input (pull-up)',
	},
	safetyLinky: 'Do not open the utility meter — use an optical sensor on the pulse LED. Outside France, use S0 or a licensed CT meter.',
	safetyFilPilote: 'Switch off the breaker. ESP32 drives only the 3.3 V coil; mains switching stays inside the approved relay/pilot wiring.',
	safetyGarage: 'Isolate the opener. Relay on dry push-button terminals only, never parallel to motor mains.',
	safety230: 'Mains work — qualified installer only; ESP32 stays low voltage.',
	mqttHint: 'Add an mqtt: section pointing to your Homey broker and mirror the entity ids below.',
};

const UI_DE = {
	...UI_EN,
	hint: 'Projekt, Platine, Hub und Stromversorgung wählen — Verdrahtung, YAML und Stückliste aktualisieren sich sofort.',
	project: 'Smart-Home-Projekt',
	board: 'ESP32-Platine',
	hub: 'Ökosystem / Zentrale',
	power: 'Stromversorgung',
	wiringTitle: 'GPIO-Verdrahtung',
	yamlTitle: 'YAML-Gerüst',
	bomTitle: 'Stückliste (BOM)',
	projectLinky: 'Energiezähler / Impulse',
	projectCo2: 'CO₂ & Luftqualität (SCD41 / SGP40)',
	projectWater: 'Wasserleck & Feuchte',
	projectWeather: 'Temperatur, Feuchte, Druck',
	projectFil: 'Elektroheizung / Stellrelais',
	projectIrrigation: 'Bewässerung & Pflanzenmonitor',
	projectMm: 'mmWave-Präsenz (LD2410)',
	projectGarage: 'Garagentor / Tor',
	partLabels: {
		...UI_EN.partLabels,
		'board-s3': 'ESP32-S3 / C6 DevKitC',
		lm393: 'Optischer Sensor LM393',
		pzem: 'PZEM-004T / S0-Zähler',
	},
};

const UI_IT = {
	...UI_EN,
	hint: 'Scegli progetto, scheda, hub e alimentazione — cablaggio, YAML e distinta si aggiornano subito.',
	project: 'Progetto domotico',
	board: 'Scheda ESP32',
	hub: 'Ecosistema / hub',
	power: 'Alimentazione',
	wiringTitle: 'Cablaggio GPIO',
	bomTitle: 'Distinta base (BOM)',
	projectLinky: 'Contatore / impulsi',
	projectCo2: 'CO₂ e qualità aria (SCD41 / SGP40)',
	projectWater: 'Perdita acqua e umidità',
	projectWeather: 'Temperatura, umidità, pressione',
	projectFil: 'Radiatore / filo pilota',
	projectIrrigation: 'Irrigazione e pianta connessa',
	projectMm: 'Presenza mmWave (LD2410)',
	projectGarage: 'Porta garage / cancello',
};

const UI_ES = {
	...UI_EN,
	hint: 'Elige proyecto, placa, hub y alimentación — cableado, YAML y BOM al instante.',
	project: 'Proyecto domótico',
	board: 'Placa ESP32',
	hub: 'Ecosistema / hub',
	power: 'Alimentación',
	wiringTitle: 'Cableado GPIO',
	bomTitle: 'Lista de materiales (BOM)',
	projectLinky: 'Contador / impulsos',
	projectCo2: 'CO₂ y calidad del aire (SCD41 / SGP40)',
	projectWater: 'Fuga de agua y humedad',
	projectWeather: 'Temperatura, humedad, presión',
	projectFil: 'Radiador / hilo piloto',
	projectIrrigation: 'Riego y planta conectada',
	projectMm: 'Presencia mmWave (LD2410)',
	projectGarage: 'Puerta garaje / portón',
};

const UI_NL = {
	...UI_EN,
	hint: 'Kies een project, daarna board, hub en voeding. Bekabeling, YAML en stuklijst werken direct bij.',
	project: 'Domoticaproject',
	board: 'ESP32-board',
	hub: 'Ecosysteem / hub',
	power: 'Voeding',
	difficulty: 'Moeilijkheid',
	time: 'Geschatte tijd',
	wiringTitle: 'GPIO-bekabeling',
	colSignal: 'Draad / sensorpin',
	colGpio: 'ESP32-pin',
	colVolt: 'Spanning',
	colNote: 'Opmerking',
	yamlTitle: 'YAML-skelet',
	copyYaml: 'YAML kopiëren',
	copied: 'Gekopieerd',
	bomTitle: 'Stuklijst (BOM)',
	bomOwned: 'Heb ik al',
	bomTotal: 'Geschat budget (nog te kopen)',
	buyAmazon: 'Amazon',
	copyLink: 'Link kopiëren',
	linkCopied: 'Link gekopieerd',
	print: 'Fiche afdrukken',
	tutorial: 'Volledige tutorial',
	projectLinky: 'Energieteller / impulsen',
	projectCo2: 'CO₂ & binnenlucht (SCD41 / SGP40)',
	projectWater: 'Waterlekkage & vocht',
	projectWeather: 'Temperatuur, vocht, druk',
	projectFil: 'Elektrische verwarming / relais',
	projectIrrigation: 'Bewatering & plantmonitor',
	projectMm: 'mmWave-aanwezigheid (LD2410)',
	projectGarage: 'Garagedeur / poort',
	partLabels: {
		'board-devkit': 'ESP32 DevKit WROOM-32',
		'board-c3': 'ESP32-C3 Mini',
		'board-s3': 'ESP32-S3 DevKitC',
		bme280: 'BME280-module (I2C)',
		sht40: 'SHT40 / reserve-vochtsensor',
		scd41: 'SCD41 CO₂-sensor (I2C)',
		sgp40: 'SGP40 VOC (optioneel)',
		lm393: 'Optische impulssensor LM393',
		pzem: 'PZEM-004T / S0-teller',
		'water-probe': 'Lek-/vochtsonde',
		'relay-3v3': '1-kanaals 3,3 V-relaismodule',
		'flyback-diode': 'Vrijloopdiode 1N4007',
		'soil-cap': 'Capacitieve bodemvochtsensor',
		'pump-relay': 'Pomp-/kleprelais',
		ld2410: 'HLK-LD2410 aanwezigheidssensor',
		reed: 'Magnetisch reed-contact',
		dupont: 'Dupont-draden + breadboard',
		enclosure: 'Geventileerde behuizing',
		'usb-psu': 'USB 5 V-lader',
		'battery-kit': 'Li-ion-accu + TP4056',
		'din-psu': 'DIN 230 V → 5 V (installateur)',
	},
	wiringRoles: {
		sensorPower: 'Sensorvoeding',
		ground: 'Gemeenschappelijke massa',
		pulseIn: 'Impulsingang (interne pull-up)',
		i2cSda: 'I2C data',
		i2cScl: 'I2C klok',
		digitalIn: 'Digitale ingang',
		analogIn: 'Analoge ingang (indien beschikbaar)',
		relayIn: 'Relais spoel',
		relayContact: 'Vrij contact (geen netspanning op board)',
		pilotWire: 'Stuur-/verwarmingslijn',
		uartRx: 'UART RX (naar TX sensor)',
		uartTx: 'UART TX (naar RX sensor)',
		reedIn: 'Reed-ingang (pull-up)',
	},
	safetyLinky:
		'Open de energiemeter niet — gebruik een optische sensor op de impuls-LED. Buiten Frankrijk: S0 of PZEM onder deskundige begeleiding.',
	safetyFilPilote:
		'Schakel de automaten uit. Alleen de 3,3 V spoel op de ESP32; schakel het verwarmingscontact volgens de handleiding.',
	safetyGarage:
		'Spanningsloos maken. Relais alleen op droge drukknoppen, nooit parallel aan motor-230 V.',
	safety230: '230 V — alleen door een erkend installateur; ESP32 blijft laagspanning.',
	mqttHint: 'Voeg mqtt: toe met uw Homey-broker en spiegel de entity_id’s hieronder.',
};

export const ESP32_BOM_UI = {
	fr: UI_FR,
	en: UI_EN,
	uk: UI_EN,
	ca: UI_EN,
	de: UI_DE,
	it: UI_IT,
	es: UI_ES,
	nl: UI_NL,
};

function buildGoByAsin() {
	const goByAsin = {};
	for (const part of Object.values(catalog.bomParts)) {
		if (!part.asin) continue;
		goByAsin[part.asin] = {};
		for (const mkt of ['fr', 'en', 'uk', 'ca', 'de', 'it', 'es', 'nl']) {
			const link = goLinkForAsin(part.asin, mkt);
			if (link) goByAsin[part.asin][mkt] = link;
		}
	}
	return goByAsin;
}

const GO_BY_ASIN_PAYLOAD = buildGoByAsin();

export function buildClientPayload(lang) {
	const ui = ESP32_BOM_UI[lang] ?? ESP32_BOM_UI.fr;
	const pagePath = ESP32_BOM_PATHS[lang] ?? ESP32_BOM_PATHS.fr;
	const projects = catalog.projects.map((p) => {
		const titleKey = `project${p.id.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('')}`;
		const idCamel =
			p.id === 'linky'
				? 'projectLinky'
				: p.id === 'co2'
					? 'projectCo2'
					: p.id === 'water-leak'
						? 'projectWater'
						: p.id === 'weather'
							? 'projectWeather'
							: p.id === 'fil-pilote'
								? 'projectFil'
								: p.id === 'irrigation'
									? 'projectIrrigation'
									: p.id === 'mmwave'
										? 'projectMm'
										: 'projectGarage';
		return {
			id: p.id,
			title: ui[idCamel] ?? p.id,
			difficulty: p.difficulty,
			time: p.timeHours,
			tutorial: projectTutorialPath(lang, p.id),
			bomKeys: bomListForProject(p, lang),
			wiring: p.wiring,
			yamlId: p.yamlId,
			safetyKey: p.safetyKey ?? null,
		};
	});

	const boards = catalog.boards;
	const hubs = catalog.hubs;
	const power = catalog.power;
	const parts = catalog.bomParts;

	return {
		lang,
		pagePath,
		ui,
		currency: currencyFor(lang),
		projects,
		boards,
		hubs,
		power,
		parts,
		goByAsin: GO_BY_ASIN_PAYLOAD,
	};
}

export { catalog as ESP32_BOM_CATALOG };