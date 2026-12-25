/** Descriptions éditoriales par groupe de marque (pas d’offres inventées). */

import {
	etiquetteCategorie,
	descriptionEditoriale,
	partenaireOffreNumerique,
	categoriePartenaire,
} from './partnerEditorial.mjs';

const BLURBS = {
	narwal: {
		fr: 'Narwal conçoit des robots aspirateurs-laveurs avec stations d’accueil automatiques, très suivis dans nos guides domotique et entretien des sols.',
		en: 'Narwal makes robot vacuum-mop systems with self-cleaning dock stations — a regular reference in our smart-home and floor-care coverage.',
		de: 'Narwal baut Saug- und Wischroboter mit Selbstreinigungsstationen — ein häufiges Thema in unseren Smart-Home- und Bodenpflege-Artikeln.',
		it: 'Narwal produce robot aspirapolvere e lavapavimenti con base autopulente, citati spesso nelle nostre guide smart home e pulizia pavimenti.',
		es: 'Narwal fabrica robots aspiradores y fregasuelos con base de autolimpieza, habituales en nuestras guías de domótica y cuidado del suelo.',
		nl: 'Narwal maakt robotstofzuigers met dweilfunctie en zelfreinigende stations — bekend uit onze smart-home en vloeronderhoudsgidsen.',
	},
	ecovacs: {
		fr: 'ECOVACS (DEEBOT, WINBOT) est un fabricant majeur de robots aspirateurs et de vitres, présent dans nos comparatifs domotique.',
		en: 'ECOVACS (DEEBOT, WINBOT) is a leading robot vacuum and window-cleaning brand featured in our smart-home comparisons.',
		de: 'ECOVACS (DEEBOT, WINBOT) ist ein großer Hersteller von Saugrobotern und Fensterreinigungsrobotern in unseren Smart-Home-Vergleichen.',
		it: 'ECOVACS (DEEBOT, WINBOT) è un produttore importante di robot aspirapolvere e per vetri nei nostri confronti smart home.',
		es: 'ECOVACS (DEEBOT, WINBOT) es un fabricante destacado de robots aspiradores y limpiacristales en nuestros comparativos.',
		nl: 'ECOVACS (DEEBOT, WINBOT) is een grote speler in robotstofzuigers en raamrobots in onze smart-home-vergelijkingen.',
	},
	elegoo: {
		fr: 'ELEGOO propose des imprimantes 3D FDM et résine pour makers et classes STEM — une marque clé de notre rubrique fabrication numérique.',
		en: 'ELEGOO offers FDM and resin 3D printers for makers and STEM classrooms — core to our digital fabrication coverage.',
		de: 'ELEGOO bietet FDM- und Resin-3D-Drucker für Maker und STEM-Unterricht — zentral in unserer Rubrik digitale Fertigung.',
		it: 'ELEGOO propone stampanti 3D FDM e resina per maker e didattica STEM.',
		es: 'ELEGOO ofrece impresoras 3D FDM y resina para makers y aulas STEM.',
		nl: 'ELEGOO levert FDM- en hars-3D-printers voor makers en STEM-onderwijs.',
	},
	creality: {
		fr: 'Creality est un constructeur d’imprimantes 3D grand public et pro (filament et résine), souvent cité dans nos guides atelier et classe.',
		en: 'Creality builds consumer and prosumer 3D printers (FDM and resin), often cited in our workshop and classroom guides.',
		de: 'Creality stellt 3D-Drucker für Heimwerker und Fortgeschrittene her — oft in Werkstatt- und Klassenführern genannt.',
		it: 'Creality produce stampanti 3D per hobbisti e prosumer, citate nelle guide laboratorio e scuola.',
		es: 'Creality fabrica impresoras 3D para hogar y prosumer, citadas en guías de taller y aula.',
		nl: 'Creality maakt 3D-printers voor makers en gevorderden, vaak genoemd in werkplaats- en klasgidsen.',
	},
	anycubic: {
		fr: 'Anycubic fabrique des imprimantes 3D et accessibles pour makers ; la marque apparaît dans nos sélections impression 3D.',
		en: 'Anycubic makes affordable 3D printers for makers, featured in our 3D printing picks.',
		de: 'Anycubic bietet erschwingliche 3D-Drucker für Maker.',
		it: 'Anycubic produce stampanti 3D accessibili per maker.',
		es: 'Anycubic fabrica impresoras 3D asequibles para makers.',
		nl: 'Anycubic maakt betaalbare 3D-printers voor makers.',
	},
	shelly: {
		fr: 'Shelly fabrique des relais et prises Wi‑Fi/Zigbee pour la domotique (Home Assistant, Homey) — au cœur de nos guides compatibilité.',
		en: 'Shelly makes Wi‑Fi/Zigbee relays and plugs for home automation (Home Assistant, Homey) — central to our compatibility guides.',
		de: 'Shelly baut WLAN-/Zigbee-Aktoren und Steckdosen für Smart Home (Home Assistant, Homey).',
		it: 'Shelly produce relè e prese Wi‑Fi/Zigbee per domotica (Home Assistant, Homey).',
		es: 'Shelly fabrica relés y enchufes Wi‑Fi/Zigbee para domótica (Home Assistant, Homey).',
		nl: 'Shelly maakt Wi‑Fi/Zigbee-schakelaars en stopcontacten voor domotica.',
	},
	ecoflow: {
		fr: 'EcoFlow conçoit des stations électriques portables utiles en secours domotique (box, Home Assistant) et mobilité.',
		en: 'EcoFlow builds portable power stations useful for smart-home backup and mobility.',
		de: 'EcoFlow baut tragbare Powerstations für Smart-Home-Backup und Mobilität.',
		it: 'EcoFlow produce power station portatili per backup domotico e mobilità.',
		es: 'EcoFlow fabrica estaciones eléctricas portátiles para respaldo domótico.',
		nl: 'EcoFlow maakt draagbare powerstations voor smart-home-back-up.',
	},
	amazon: {
		fr: 'Amazon France : marketplace où nous pointons robots éducatifs, Raspberry Pi et accessoires domotique via notre tag affilié.',
		en: 'Amazon marketplace listings for educational robots, Raspberry Pi, and smart-home accessories via our affiliate tag.',
		de: 'Amazon DE: Marktplatz für Lernroboter, Raspberry Pi und Smart-Home-Zubehör über unser Partner-Tag.',
		it: 'Amazon IT: marketplace per robot educativi, Raspberry Pi e accessori smart home.',
		es: 'Amazon ES: marketplace de robots educativos, Raspberry Pi y accesorios domóticos.',
		nl: 'Amazon NL: marketplace voor educatieve robots, Raspberry Pi en smart-home-accessoires.',
	},
	irobot: {
		fr: 'iRobot commercialise les robots Roomba et Braava, références historiques de l’aspiration et lavage autonomes.',
		en: 'iRobot sells Roomba and Braava robots — long-standing names in autonomous vacuuming and mopping.',
		de: 'iRobot vertreibt Roomba- und Braava-Roboter — bekannte Namen bei Saug- und Wischrobotern.',
		it: 'iRobot vende i robot Roomba e Braava, storici nell’aspirazione e lavaggio autonomi.',
		es: 'iRobot vende robots Roomba y Braava, referencias en aspiración y fregado autónomos.',
		nl: 'iRobot verkoopt Roomba- en Braava-robots — bekende namen in autonoom stofzuigen en dweilen.',
	},
	sainsmart: {
		fr: 'SunFounder / SainSmart propose des kits robotiques, Arduino et Raspberry Pi pour l’apprentissage du code.',
		en: 'SunFounder / SainSmart offers robotics, Arduino, and Raspberry Pi kits for learning to code.',
		de: 'SunFounder / SainSmart bietet Roboter-, Arduino- und Raspberry-Pi-Kits zum Programmierenlernen.',
		it: 'SunFounder / SainSmart offre kit robotici, Arduino e Raspberry Pi per imparare a programmare.',
		es: 'SunFounder / SainSmart ofrece kits de robótica, Arduino y Raspberry Pi para aprender a programar.',
		nl: 'SunFounder / SainSmart levert robot-, Arduino- en Raspberry Pi-kits om te leren programmeren.',
	},
};

const ETIQUETTE_GROUPE = {
	amazon: {
		fr: 'Marketplace · robots & domotique',
		en: 'Marketplace · robots & smart home',
		de: 'Marktplatz · Roboter & Smart Home',
		it: 'Marketplace · robot e domotica',
		es: 'Marketplace · robots y domótica',
		nl: 'Marketplace · robots & domotica',
	},
};

function langueUi(lang) {
	if (lang === 'uk' || lang === 'ca' || lang === 'us') return 'en';
	return lang in BLURBS.narwal ? lang : 'en';
}

function cleGroupe(partner) {
	const g = partner.groupe || '';
	if (BLURBS[g]) return g;
	const base = g
		.replace(/-(france|germany|italy|spain)$/i, '')
		.replace(/-(fr|de|uk|us|it|es|nl|eu|ca|global)$/i, '');
	return BLURBS[base] ? base : g;
}

/** Une ligne courte pour les cartes hub (sans répéter le pays). */
export function etiquettePartenaire(partner, lang) {
	const ui = langueUi(lang);
	if (partner.groupe && ETIQUETTE_GROUPE[partner.groupe]?.[ui]) {
		return ETIQUETTE_GROUPE[partner.groupe][ui];
	}
	return etiquetteCategorie(partner, lang);
}

export function descriptionPartenaire(partner, lang, paysLabel) {
	const ui = langueUi(lang);
	const g = cleGroupe(partner);
	if (g && BLURBS[g]?.[ui]) return BLURBS[g][ui];
	if (g && BLURBS[g]?.en) return BLURBS[g].en;
	return descriptionEditoriale(partner, lang, paysLabel);
}

export { partenaireOffreNumerique, categoriePartenaire };