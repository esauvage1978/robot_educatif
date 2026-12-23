/** Descriptions éditoriales par groupe de marque (pas d’offres inventées). */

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

const KEYWORDS = [
	[/\b(3d|maker|printer|imprim|stamp|druck)/i, 'imprimantes 3D et fabrication numérique'],
	[/\b(robot|vacuum|aspir|saug|deebot|narwal|roomba)/i, 'robots aspirateurs, éducation ou entretien autonome'],
	[/\b(smart|domot|homey|zigbee|wifi|shelly|meross)/i, 'domotique et objets connectés'],
	[/\b(laser|graveur|engrav)/i, 'gravure laser et outils makers'],
	[/\b(battery|batter|power|ecoflow|bluetti)/i, 'énergie portable et alimentation de secours'],
];

function langueUi(lang) {
	if (lang === 'uk' || lang === 'ca' || lang === 'us') return 'en';
	return lang in BLURBS.narwal ? lang : 'en';
}

function sujetFallback(nom, famille) {
	const n = `${nom}`;
	for (const [re, topic] of KEYWORDS) if (re.test(n)) return topic;
	return famille === 'revendeur' ? 'matériel tech, robots et domotique' : 'produits tech liés à nos thèmes robots et maison connectée';
}

const ETIQUETTE_TOPIC = {
	fr: {
		'imprimantes 3D et fabrication numérique': 'Impression 3D & makers',
		'robots aspirateurs, éducation ou entretien autonome': 'Robots & aspiration',
		'domotique et objets connectés': 'Domotique & connecté',
		'gravure laser et outils makers': 'Gravure laser & atelier',
		'énergie portable et alimentation de secours': 'Énergie portable',
		'matériel tech, robots et domotique': 'Tech, robots & domotique',
		'produits tech liés à nos thèmes robots et maison connectée': 'Robots & maison connectée',
	},
	en: {
		'imprimantes 3D et fabrication numérique': '3D printing & makers',
		'robots aspirateurs, éducation ou entretien autonome': 'Robots & floor care',
		'domotique et objets connectés': 'Smart home',
		'gravure laser et outils makers': 'Laser & workshop tools',
		'énergie portable et alimentation de secours': 'Portable power',
		'matériel tech, robots et domotique': 'Tech, robots & smart home',
		'produits tech liés à nos thèmes robots et maison connectée': 'Robots & connected home',
	},
	de: {
		'imprimantes 3D et fabrication numérique': '3D-Druck & Maker',
		'robots aspirateurs, éducation ou entretien autonome': 'Roboter & Staubsauger',
		'domotique et objets connectés': 'Smart Home',
		'gravure laser et outils makers': 'Laser & Werkstatt',
		'énergie portable et alimentation de secours': 'Portable Power',
		'matériel tech, robots et domotique': 'Tech, Roboter & Smart Home',
		'produits tech liés à nos thèmes robots et maison connectée': 'Roboter & vernetztes Zuhause',
	},
	it: {
		'imprimantes 3D et fabrication numérique': 'Stampa 3D & maker',
		'robots aspirateurs, éducation ou entretien autonome': 'Robot & pulizia pavimenti',
		'domotique et objets connectés': 'Smart home',
		'gravure laser et outils makers': 'Laser & laboratorio',
		'énergie portable et alimentation de secours': 'Energia portatile',
		'matériel tech, robots et domotique': 'Tech, robot e domotica',
		'produits tech liés à nos thèmes robots et maison connectée': 'Robot e casa connessa',
	},
	es: {
		'imprimantes 3D et fabrication numérique': 'Impresión 3D & makers',
		'robots aspirateurs, éducation ou entretien autonome': 'Robots & limpieza',
		'domotique et objets connectés': 'Domótica',
		'gravure laser et outils makers': 'Láser & taller',
		'énergie portable et alimentation de secours': 'Energía portátil',
		'matériel tech, robots et domotique': 'Tech, robots y domótica',
		'produits tech liés à nos thèmes robots et maison connectée': 'Robots y hogar conectado',
	},
	nl: {
		'imprimantes 3D et fabrication numérique': '3D-printen & makers',
		'robots aspirateurs, éducation ou entretien autonome': 'Robots & vloeronderhoud',
		'domotique et objets connectés': 'Smart home',
		'gravure laser et outils makers': 'Laser & werkplaats',
		'énergie portable et alimentation de secours': 'Draagbare stroom',
		'matériel tech, robots et domotique': 'Tech, robots & domotica',
		'produits tech liés à nos thèmes robots et maison connectée': 'Robots & slim huis',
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

/** Une ligne courte pour les cartes hub (sans répéter le pays). */
export function etiquettePartenaire(partner, lang) {
	const ui = langueUi(lang);
	if (partner.groupe && ETIQUETTE_GROUPE[partner.groupe]?.[ui]) {
		return ETIQUETTE_GROUPE[partner.groupe][ui];
	}
	const raw = sujetFallback(partner.nom, partner.famille);
	const table = ETIQUETTE_TOPIC[ui] || ETIQUETTE_TOPIC.en;
	return table[raw] || raw;
}

const SENT = {
	fr: (nom, topic, pays) =>
		`${nom} est un partenaire affilié du site pour le marché ${pays}. La marque est connue pour ${topic} ; les liens ci-dessous mènent vers sa boutique officielle lorsque le programme le permet.`,
	en: (nom, topic, pays) =>
		`${nom} is an affiliate partner on this site for the ${pays} market. The brand is known for ${topic}; the links below lead to its official store when the programme allows.`,
	de: (nom, topic, pays) =>
		`${nom} ist Affiliate-Partner dieser Website für den Markt ${pays}. Die Marke steht für ${topic}; die Links führen — sofern das Programm es erlaubt — in den offiziellen Shop.`,
	it: (nom, topic, pays) =>
		`${nom} è partner affiliato del sito per il mercato ${pays}. Il marchio è noto per ${topic}; i link sotto portano al negozio ufficiale quando il programma lo consente.`,
	es: (nom, topic, pays) =>
		`${nom} es socio afiliado del sitio para el mercado ${pays}. La marca es conocida por ${topic}; los enlaces llevan a la tienda oficial cuando el programa lo permite.`,
	nl: (nom, topic, pays) =>
		`${nom} is affiliatepartner van de site voor de markt ${pays}. Het merk staat bekend om ${topic}; de links gaan naar de officiële shop wanneer het programma dat toelaat.`,
};

export function descriptionPartenaire(partner, lang, paysLabel) {
	const ui = langueUi(lang);
	const g = partner.groupe;
	if (g && BLURBS[g]?.[ui]) return BLURBS[g][ui];
	if (g && BLURBS[g]?.en) return BLURBS[g].en;
	const topic = sujetFallback(partner.nom, partner.famille);
	const fn = SENT[ui] || SENT.en;
	return fn(partner.nom, topic, paysLabel);
}