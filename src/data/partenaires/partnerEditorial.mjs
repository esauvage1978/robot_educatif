/**
 * Catégories et descriptions éditoriales par groupe de marque (SSOT).
 * Pas d’affirmation robots/domotique sans données explicites.
 */

export function cleEditoriale(groupe, slug = '') {
	const base = groupe || slug;
	return (
		base
			.replace(/-(france|germany|italy|spain)$/i, '')
			.replace(/-(fr|de|uk|us|it|es|nl|eu|ca|ch|at|be|global)$/i, '') || base
	);
}

export const LIBELLE_CATEGORIE = {
	neutre: {
		fr: 'Partenaire affilié',
		en: 'Affiliate partner',
		de: 'Affiliate-Partner',
		it: 'Partner affiliato',
		es: 'Socio afiliado',
		nl: 'Affiliatepartner',
	},
	gaming: {
		fr: 'Jeux vidéo & gaming',
		en: 'Video games & gaming',
		de: 'Videospiele & Gaming',
		it: 'Videogiochi & gaming',
		es: 'Videojuegos & gaming',
		nl: 'Videogames & gaming',
	},
	security: {
		fr: 'Cybersécurité',
		en: 'Cybersecurity',
		de: 'Cybersicherheit',
		it: 'Cybersicurezza',
		es: 'Ciberseguridad',
		nl: 'Cybersecurity',
	},
	toys: {
		fr: 'Jouets & loisirs',
		en: 'Toys & leisure',
		de: 'Spielzeug & Freizeit',
		it: 'Giocattoli & tempo libero',
		es: 'Juguetes & ocio',
		nl: 'Speelgoed & vrije tijd',
	},
	culture: {
		fr: 'Culture & librairie',
		en: 'Culture & books',
		de: 'Kultur & Buchhandel',
		it: 'Cultura & libreria',
		es: 'Cultura & librería',
		nl: 'Cultuur & boeken',
	},
	appliances: {
		fr: 'Électroménager',
		en: 'Home appliances',
		de: 'Haushaltsgeräte',
		it: 'Elettrodomestici',
		es: 'Electrodomésticos',
		nl: 'Huishoudelijke apparaten',
	},
	robot_vacuum: {
		fr: 'Robots aspirateurs',
		en: 'Robot vacuums',
		de: 'Saugroboter',
		it: 'Robot aspirapolvere',
		es: 'Robots aspiradores',
		nl: 'Robotstofzuigers',
	},
	printing_3d: {
		fr: 'Impression 3D & makers',
		en: '3D printing & makers',
		de: '3D-Druck & Maker',
		it: 'Stampa 3D & maker',
		es: 'Impresión 3D & makers',
		nl: '3D-printen & makers',
	},
	smart_home: {
		fr: 'Domotique & connecté',
		en: 'Smart home',
		de: 'Smart Home',
		it: 'Smart home & domotica',
		es: 'Domótica & conectado',
		nl: 'Smart home',
	},
	energy: {
		fr: 'Énergie portable & solaire',
		en: 'Portable & solar power',
		de: 'Portable Energie & Solar',
		it: 'Energia portatile & solare',
		es: 'Energía portátil & solar',
		nl: 'Draagbare stroom & zonne-energie',
	},
	pc_hardware: {
		fr: 'Informatique & périphériques',
		en: 'Computing & peripherals',
		de: 'Computer & Zubehör',
		it: 'Informatica & periferiche',
		es: 'Informática & periféricos',
		nl: 'Computing & randapparatuur',
	},
	marketplace: {
		fr: 'Enseigne & marketplace',
		en: 'Retailer & marketplace',
		de: 'Händler & Marktplatz',
		it: 'Negozio & marketplace',
		es: 'Tienda & marketplace',
		nl: 'Winkel & marketplace',
	},
	telecom: {
		fr: 'Télécom & mobiles',
		en: 'Telecom & mobile',
		de: 'Telekom & Mobilfunk',
		it: 'Telecom & mobile',
		es: 'Telecom & móvil',
		nl: 'Telecom & mobiel',
	},
	software: {
		fr: 'Logiciels & licences',
		en: 'Software & licences',
		de: 'Software & Lizenzen',
		it: 'Software & licenze',
		es: 'Software & licencias',
		nl: 'Software & licenties',
	},
	vape: {
		fr: 'Cigarette électronique',
		en: 'Vaping products',
		de: 'E-Zigaretten & Dampfen',
		it: 'Sigarette elettroniche',
		es: 'Vapeo & cigarrillos electrónicos',
		nl: 'E-sigaretten & vapen',
	},
	surveillance: {
		fr: 'Vidéosurveillance',
		en: 'Video surveillance',
		de: 'Videoüberwachung',
		it: 'Videosorveglianza',
		es: 'Videovigilancia',
		nl: 'Videobewaking',
	},
	audio_video: {
		fr: 'Audio, vidéo & home cinéma',
		en: 'Audio, video & home cinema',
		de: 'Audio, Video & Heimkino',
		it: 'Audio, video & home cinema',
		es: 'Audio, vídeo & home cinema',
		nl: 'Audio, video & home cinema',
	},
	vr_ar: {
		fr: 'VR, AR & lunettes connectées',
		en: 'VR, AR & smart glasses',
		de: 'VR, AR & Smart Glasses',
		it: 'VR, AR & occhiali smart',
		es: 'VR, AR & gafas inteligentes',
		nl: 'VR, AR & slimme brillen',
	},
	apple_reseller: {
		fr: 'Revendeur Apple',
		en: 'Apple reseller',
		de: 'Apple-Händler',
		it: 'Rivenditore Apple',
		es: 'Distribuidor Apple',
		nl: 'Apple-reseller',
	},
	maker_stem: {
		fr: 'Robotique & STEM',
		en: 'Robotics & STEM',
		de: 'Robotik & MINT',
		it: 'Robotica & STEM',
		es: 'Robótica & STEM',
		nl: 'Robotica & STEM',
	},
	office_it: {
		fr: 'Bureautique & consommables',
		en: 'Office supplies & consumables',
		de: 'Bürobedarf & Verbrauchsmaterial',
		it: 'Forniture per ufficio',
		es: 'Material de oficina',
		nl: 'Kantoor & verbruiksartikelen',
	},
	electronics_parts: {
		fr: 'Électronique & composants',
		en: 'Electronics & components',
		de: 'Elektronik & Bauteile',
		it: 'Elettronica & componenti',
		es: 'Electrónica & componentes',
		nl: 'Elektronica & componenten',
	},
};

/** Catégorie éditoriale par clé de groupe (slug normalisé ou brut). */
export const CATEGORIE_PAR_GROUPE = {
	'1fodiscount': 'marketplace',
	'3dmakerpro': 'printing_3d',
	abacus: 'culture',
	acer: 'pc_hardware',
	'acer-ch': 'pc_hardware',
	'acer-gadget-partner-newease': 'pc_hardware',
	'acer-ie': 'pc_hardware',
	'agm-mobile-limited': 'pc_hardware',
	'air-q': 'smart_home',
	airdroid: 'telecom',
	akko: 'pc_hardware',
	aliexpress: 'marketplace',
	allpowers: 'energy',
	amazon: 'marketplace',
	'anker-solix': 'energy',
	anthbot: 'robot_vacuum',
	anycubic: 'printing_3d',
	aosu: 'smart_home',
	'aosu-life': 'smart_home',
	apolosign: 'pc_hardware',
	'applian-llc': 'software',
	arzopa: 'pc_hardware',
	atomstack: 'printing_3d',
	autelpilot: 'surveillance',
	'av-access': 'pc_hardware',
	'azurefilm-technologies-am': 'printing_3d',
	'back-to-the-office-ie': 'marketplace',
	'baseus-technology-us-inc': 'pc_hardware',
	'batterie-boutique': 'energy',
	beatbot: 'robot_vacuum',
	bissell: 'appliances',
	blazevideo: 'surveillance',
	bluetti: 'energy',
	botslab: 'robot_vacuum',
	cambuy: 'marketplace',
	'carverall-laser-engraving': 'printing_3d',
	cheapfixit: 'marketplace',
	comet: 'marketplace',
	comspot: 'marketplace',
	creality: 'printing_3d',
	'creality-3d-technology-llc': 'printing_3d',
	'creality-falcon': 'printing_3d',
	crealityofficialstore: 'printing_3d',
	cultura: 'culture',
	'cyber-suite-saas': 'security',
	datouboss: 'marketplace',
	digitnow: 'pc_hardware',
	druckerpatronenexpress: 'office_it',
	ecoflow: 'energy',
	ecovacs: 'robot_vacuum',
	einstar: 'printing_3d',
	'eksa-inc': 'pc_hardware',
	elegoo: 'printing_3d',
	elv: 'electronics_parts',
	'elv-at': 'electronics_parts',
	'elv-ch': 'electronics_parts',
	'eompos-com': 'marketplace',
	eurekakids: 'toys',
	euronics: 'marketplace',
	'fast-technology-limited': 'pc_hardware',
	fitbag: 'marketplace',
	gardepro: 'surveillance',
	gearvita: 'marketplace',
	geekbuying: 'marketplace',
	geekom: 'pc_hardware',
	geekvape: 'vape',
	getdigital: 'marketplace',
	getgoods: 'marketplace',
	'gl-inet': 'smart_home',
	'gl-technologies-hong-kong-limited': 'marketplace',
	'gmk-tec-mini-pc': 'pc_hardware',
	'goldenegg-usa': 'marketplace',
	growatt: 'energy',
	gsmnet: 'telecom',
	handy24zubehor: 'telecom',
	'hannto-technology-co-ltd': 'printing_3d',
	'hero-wars': 'gaming',
	'hero-wars-france': 'gaming',
	'hero-wars-germany': 'gaming',
	'hm-sat-de-heimkino-und-satelliten-technik': 'audio_video',
	'hong-kong-growatt-new-energy-co-ltd': 'energy',
	'hongkong-elegoo-technology-limited': 'printing_3d',
	honiture: 'robot_vacuum',
	iegeek: 'surveillance',
	ikier: 'printing_3d',
	imou: 'smart_home',
	inffni: 'smart_home',
	ingnok: 'smart_home',
	irobot: 'robot_vacuum',
	'it-versand-com-de-at': 'marketplace',
	jubee: 'marketplace',
	juguetesonline: 'toys',
	kaspersky: 'security',
	'kawa-electronics': 'electronics_parts',
	keysfan: 'software',
	keysoff: 'software',
	lagenio: 'smart_home',
	layerline: 'printing_3d',
	lockin: 'smart_home',
	'mactrade-apple-store': 'apple_reseller',
	makerfire: 'printing_3d',
	'mediamarkt-ch': 'marketplace',
	'meross-smarthome': 'smart_home',
	mibro: 'pc_hardware',
	'minddo-ai': 'smart_home',
	minoston: 'smart_home',
	'mint-outdoor': 'pc_hardware',
	'mondo-robotics-beni': 'robot_vacuum',
	moulinex: 'appliances',
	mvolo: 'pc_hardware',
	'my-mini-maker': 'printing_3d',
	narwal: 'robot_vacuum',
	netzwerkartikel: 'marketplace',
	nexters: 'gaming',
	'outin-germany': 'appliances',
	phrozen: 'printing_3d',
	'porton-private-cloud-storage': 'smart_home',
	powerplanet: 'energy',
	'powerup-toys': 'toys',
	refoss: 'smart_home',
	refurbished: 'marketplace',
	'revolution-soft': 'gaming',
	'revopoint-3d-technologies-inc': 'printing_3d',
	robotime: 'printing_3d',
	rowenta: 'appliances',
	sainsmart: 'maker_stem',
	sharkninja: 'appliances',
	shelly: 'smart_home',
	shifter: 'pc_hardware',
	'shining-3d': 'printing_3d',
	'sk-led': 'pc_hardware',
	smtav: 'pc_hardware',
	sparkblocks: 'printing_3d',
	'stecker-express': 'marketplace',
	stepmotech: 'pc_hardware',
	'stormforce-gaming': 'gaming',
	technaxx: 'audio_video',
	tesmart: 'pc_hardware',
	tessan: 'smart_home',
	thephonelab: 'telecom',
	toolmacher: 'pc_hardware',
	torro: 'marketplace',
	ubuy: 'marketplace',
	'ubuy-be': 'marketplace',
	ugovaper: 'vape',
	ugovapor: 'vape',
	wirkaufens: 'marketplace',
	xppen: 'pc_hardware',
	'xrshop-tienda-de-vr-ar-mr-y-ai-glasses': 'vr_ar',
	'yose-power': 'energy',
	zosi: 'surveillance',
};

/** Descriptions factuelles spécifiques (prioritaires sur les gabarits). */
export const DESCRIPTION_PAR_GROUPE = {
	'hero-wars': {
		fr: (nom, pays) =>
			`${nom} renvoie vers Hero Wars, jeu de rôle fantasy en ligne et sur mobile édité par Nexters Global Limited. Partenaire affilié de robot-educatif.info pour le marché ${pays} ; les liens pointent vers l’offre officielle du programme.`,
		en: (nom, pays) =>
			`${nom} links to Hero Wars, a fantasy RPG available on web and mobile, published by Nexters Global Limited. Affiliate partner on robot-educatif.info for the ${pays} market; links lead to the programme’s official offer.`,
		de: (nom, pays) =>
			`${nom} verweist auf Hero Wars, ein Fantasy-Rollenspiel im Browser und auf Mobilgeräten von Nexters Global Limited. Affiliate-Partner von robot-educatif.info für den Markt ${pays}; die Links führen zum offiziellen Programmangebot.`,
		it: (nom, pays) =>
			`${nom} porta a Hero Wars, RPG fantasy online e su mobile edito da Nexters Global Limited. Partner affiliato di robot-educatif.info per il mercato ${pays}; i link puntano all’offerta ufficiale del programma.`,
		es: (nom, pays) =>
			`${nom} enlaza con Hero Wars, RPG de fantasía en web y móvil editado por Nexters Global Limited. Socio afiliado de robot-educatif.info para el mercado ${pays}; los enlaces llevan a la oferta oficial del programa.`,
		nl: (nom, pays) =>
			`${nom} verwijst naar Hero Wars, een fantasy-RPG online en op mobiel van Nexters Global Limited. Affiliatepartner van robot-educatif.info voor de markt ${pays}; de links gaan naar het officiële programma-aanbod.`,
	},
	nexters: {
		fr: (nom, pays) =>
			`${nom} (Nexters Global Limited) édite et monétise des jeux free-to-play dont la franchise Hero Wars. Partenaire affilié pour le marché ${pays}.`,
		en: (nom, pays) =>
			`${nom} (Nexters Global Limited) publishes free-to-play games including the Hero Wars franchise. Affiliate partner for the ${pays} market.`,
		de: (nom, pays) =>
			`${nom} (Nexters Global Limited) veröffentlicht Free-to-play-Spiele, darunter die Hero-Wars-Reihe. Affiliate-Partner für den Markt ${pays}.`,
		it: (nom, pays) =>
			`${nom} (Nexters Global Limited) pubblica giochi free-to-play tra cui la serie Hero Wars. Partner affiliato per il mercato ${pays}.`,
		es: (nom, pays) =>
			`${nom} (Nexters Global Limited) publica juegos free-to-play, entre ellos la saga Hero Wars. Socio afiliado para el mercado ${pays}.`,
		nl: (nom, pays) =>
			`${nom} (Nexters Global Limited) publiceert free-to-play-games waaronder Hero Wars. Affiliatepartner voor de markt ${pays}.`,
	},
	'stormforce-gaming': {
		fr: (nom, pays) =>
			`${nom} est un assembleur de PC gaming basé au Royaume-Uni (marque de Feb / Stormforce Gaming). Partenaire affilié pour le marché ${pays}.`,
		en: (nom, pays) =>
			`${nom} is a UK-based gaming PC builder (Stormforce Gaming, Feb brand). Affiliate partner for the ${pays} market.`,
		de: (nom, pays) =>
			`${nom} ist ein britischer PC-Gaming-Systemintegrator (Stormforce Gaming). Affiliate-Partner für den Markt ${pays}.`,
		it: (nom, pays) =>
			`${nom} è un assemblatore di PC gaming nel Regno Unito (Stormforce Gaming). Partner affiliato per il mercato ${pays}.`,
		es: (nom, pays) =>
			`${nom} es un ensamblador de PCs gaming en el Reino Unido (Stormforce Gaming). Socio afiliado para el mercado ${pays}.`,
		nl: (nom, pays) =>
			`${nom} is een Britse gaming-PC-bouwer (Stormforce Gaming). Affiliatepartner voor de markt ${pays}.`,
	},
	kaspersky: {
		fr: (nom, pays) =>
			`${nom} commercialise des solutions antivirus et cybersécurité Kaspersky Lab. Partenaire affilié pour le marché ${pays}.`,
		en: (nom, pays) =>
			`${nom} distributes antivirus and cybersecurity solutions from Kaspersky. Affiliate partner for the ${pays} market.`,
		de: (nom, pays) =>
			`${nom} vertreibt Antivirus- und Cybersicherheitslösungen von Kaspersky. Affiliate-Partner für den Markt ${pays}.`,
		it: (nom, pays) =>
			`${nom} distribuisce soluzioni antivirus e di cybersicurezza Kaspersky. Partner affiliato per il mercato ${pays}.`,
		es: (nom, pays) =>
			`${nom} distribuye soluciones antivirus y de ciberseguridad Kaspersky. Socio afiliado para el mercado ${pays}.`,
		nl: (nom, pays) =>
			`${nom} levert antivirus- en cybersecurity-oplossingen van Kaspersky. Affiliatepartner voor de markt ${pays}.`,
	},
	cultura: {
		fr: (nom, pays) =>
			`${nom} est l’enseigne française Cultura (livres, culture, loisirs créatifs, jeux). Partenaire affilié pour le marché ${pays}.`,
		en: (nom, pays) =>
			`${nom} is the French retailer Cultura (books, culture, creative leisure, games). Affiliate partner for the ${pays} market.`,
		de: (nom, pays) =>
			`${nom} ist die französische Kette Cultura (Bücher, Kultur, kreatives Hobby). Affiliate-Partner für den Markt ${pays}.`,
		it: (nom, pays) =>
			`${nom} è la catena francese Cultura (libri, cultura, tempo libero creativo). Partner affiliato per il mercato ${pays}.`,
		es: (nom, pays) =>
			`${nom} es la cadena francesa Cultura (libros, cultura, ocio creativo). Socio afiliado para el mercado ${pays}.`,
		nl: (nom, pays) =>
			`${nom} is de Franse keten Cultura (boeken, cultuur, creatieve vrije tijd). Affiliatepartner voor de markt ${pays}.`,
	},
	juguetesonline: {
		fr: (nom, pays) =>
			`${nom} est la boutique en ligne espagnole JuguetesOnline (jouets et jeux pour enfants). Partenaire affilié pour le marché ${pays}.`,
		en: (nom, pays) =>
			`${nom} is the Spanish online toy store JuguetesOnline. Affiliate partner for the ${pays} market.`,
		de: (nom, pays) =>
			`${nom} ist der spanische Online-Spielzeugshop JuguetesOnline. Affiliate-Partner für den Markt ${pays}.`,
		it: (nom, pays) =>
			`${nom} è il negozio online spagnolo JuguetesOnline (giocattoli). Partner affiliato per il mercato ${pays}.`,
		es: (nom, pays) =>
			`${nom} es la tienda online española JuguetesOnline (juguetes infantiles). Socio afiliado para el mercado ${pays}.`,
		nl: (nom, pays) =>
			`${nom} is de Spaanse online speelgoedwinkel JuguetesOnline. Affiliatepartner voor de markt ${pays}.`,
	},
};

const GABARIT_NEUTRE = {
	fr: (nom, pays) =>
		`${nom} est un partenaire affilié de robot-educatif.info pour le marché ${pays}. Les liens de cette fiche pointent vers l'offre officielle du partenaire.`,
	en: (nom, pays) =>
		`${nom} is an affiliate partner on robot-educatif.info for the ${pays} market. The links on this profile point to the partner's official offer.`,
	de: (nom, pays) =>
		`${nom} ist Affiliate-Partner von robot-educatif.info für den Markt ${pays}. Die Links dieser Seite führen zum offiziellen Partnerangebot.`,
	it: (nom, pays) =>
		`${nom} è partner affiliato di robot-educatif.info per il mercato ${pays}. I link di questa scheda puntano all'offerta ufficiale del partner.`,
	es: (nom, pays) =>
		`${nom} es socio afiliado de robot-educatif.info para el mercado ${pays}. Los enlaces de esta ficha llevan a la oferta oficial del socio.`,
	nl: (nom, pays) =>
		`${nom} is affiliatepartner van robot-educatif.info voor de markt ${pays}. De links op dit profiel gaan naar het officiële partneraanbod.`,
};

const GABARIT_CATEGORIE = {
	gaming: {
		fr: (nom, pays) =>
			`${nom} relève du jeu vidéo (partenaire affilié pour le marché ${pays}). Les liens mènent vers l'offre officielle du programme.`,
		en: (nom, pays) =>
			`${nom} is a video-game affiliate programme for the ${pays} market. Links lead to the official offer.`,
		de: (nom, pays) =>
			`${nom} ist ein Videospiel-Affiliateprogramm für den Markt ${pays}. Links führen zum offiziellen Angebot.`,
		it: (nom, pays) =>
			`${nom} è un programma affiliato videogiochi per il mercato ${pays}. I link portano all'offerta ufficiale.`,
		es: (nom, pays) =>
			`${nom} es un programa afiliado de videojuegos para el mercado ${pays}. Los enlaces llevan a la oferta oficial.`,
		nl: (nom, pays) =>
			`${nom} is een videogame-affiliateprogramma voor de markt ${pays}. Links gaan naar het officiële aanbod.`,
	},
	marketplace: {
		fr: (nom, pays) =>
			`${nom} est une enseigne ou plateforme d'achat en ligne (partenaire affilié pour le marché ${pays}). Les liens pointent vers sa boutique officielle lorsque le programme le permet.`,
		en: (nom, pays) =>
			`${nom} is an online retailer or marketplace (affiliate partner for the ${pays} market). Links point to its official store when the programme allows.`,
		de: (nom, pays) =>
			`${nom} ist ein Online-Händler oder Marktplatz (Affiliate-Partner für den Markt ${pays}). Links führen zum offiziellen Shop, sofern das Programm es erlaubt.`,
		it: (nom, pays) =>
			`${nom} è un negozio o marketplace online (partner affiliato per il mercato ${pays}). I link portano al negozio ufficiale quando previsto dal programma.`,
		es: (nom, pays) =>
			`${nom} es una tienda o marketplace online (socio afiliado para el mercado ${pays}). Los enlaces llevan a la tienda oficial cuando el programa lo permite.`,
		nl: (nom, pays) =>
			`${nom} is een online winkel of marketplace (affiliatepartner voor de markt ${pays}). Links gaan naar de officiële shop wanneer het programma dat toelaat.`,
	},
};

const OFFRE_NUMERIQUE = new Set(['gaming', 'software', 'security']);

function langueUi(lang) {
	if (lang === 'uk' || lang === 'ca' || lang === 'us') return 'en';
	return lang in LIBELLE_CATEGORIE.neutre ? lang : 'en';
}

function resolveCategorieId(partner) {
	const g = partner.groupe || '';
	const cle = cleEditoriale(g, partner.slug);
	return CATEGORIE_PAR_GROUPE[cle] || CATEGORIE_PAR_GROUPE[g] || 'neutre';
}

export function categoriePartenaire(partner) {
	return resolveCategorieId(partner);
}

export function etiquetteCategorie(partner, lang) {
	const ui = langueUi(lang);
	const catId = resolveCategorieId(partner);
	return LIBELLE_CATEGORIE[catId]?.[ui] || LIBELLE_CATEGORIE.neutre[ui];
}

export function partenaireOffreNumerique(partner) {
	return OFFRE_NUMERIQUE.has(resolveCategorieId(partner));
}

export function descriptionEditoriale(partner, lang, paysLabel) {
	const ui = langueUi(lang);
	const cle = cleEditoriale(partner.groupe, partner.slug);
	const spec = DESCRIPTION_PAR_GROUPE[cle] || DESCRIPTION_PAR_GROUPE[partner.groupe];
	if (spec?.[ui]) return spec[ui](partner.nom, paysLabel);
	if (spec?.en) return spec.en(partner.nom, paysLabel);

	const catId = resolveCategorieId(partner);
	const gabaritCat = GABARIT_CATEGORIE[catId]?.[ui] || GABARIT_CATEGORIE[catId]?.en;
	if (gabaritCat) return gabaritCat(partner.nom, paysLabel);

	const neutre = GABARIT_NEUTRE[ui] || GABARIT_NEUTRE.en;
	return neutre(partner.nom, paysLabel);
}