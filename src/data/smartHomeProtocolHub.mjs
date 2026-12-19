import { PRODUCT_GO_BY_MARKET } from './productGoByMarket.mjs';

/** @typedef {'fr'|'en'|'uk'|'ca'|'de'|'it'|'es'|'nl'} HubMarket */
/** @typedef {'fr'|'en'|'de'|'it'|'es'|'nl'} HubCopyLang */

export const PROTOCOL_HUB_PATHS = {
	fr: '/domotique/matrice-protocoles-hubs-domotique/',
	en: '/en/smart-home/protocols-hubs-matrix-installation-cost/',
	uk: '/uk/smart-home/protocols-hubs-matrix-installation-cost/',
	ca: '/ca/smart-home/protocols-hubs-matrix-installation-cost/',
	de: '/de/smart-home/protokolle-hubs-matrix-installationskosten/',
	it: '/it/domotica/matrice-protocolli-hub-costo-installazione/',
	es: '/es/domotica/matriz-protocolos-hubs-costo-instalacion/',
	nl: '/nl/smart-home/protocollen-hubs-matrix-installatiekosten/',
};

/** Marché Amazon /go/ */
export function marketFromLang(lang) {
	if (lang === 'en') return 'us';
	if (lang === 'uk') return 'uk';
	if (lang === 'ca') return 'ca';
	return lang;
}

export function copyLang(lang) {
	if (lang === 'uk' || lang === 'ca') return 'en';
	return lang;
}

function go(productId, lang) {
	const market = marketFromLang(lang);
	return PRODUCT_GO_BY_MARKET[productId]?.[market] ?? null;
}

/** Liens /go/ vérifiés (hors PRODUCT_GO_BY_MARKET) */
const PI5_4GB_GO = {
	fr: '/go/az-fr-03bbe7f3f8/',
	us: '/go/az-us-19d260b107/',
	uk: '/go/az-gb-02b633bd53/',
	ca: '/go/az-ca-0e3e7b567d/',
	de: '/go/az-de-524be900b3/',
	it: '/go/az-it-36560c425d/',
	es: '/go/az-es-18bd34bb34/',
	nl: '/go/az-nl-455fc0e82a/',
};

const HOMEY_MINI_GO = {
	fr: '/go/az-fr-59b6e6a210/',
	us: '/go/az-us-31104b5937/',
	uk: '/go/az-gb-13f8080186/',
	ca: '/go/az-ca-08866e5ffd/',
	de: '/go/az-de-2285c95e2d/',
	it: '/go/az-it-66f15db8e8/',
	es: '/go/az-es-27c47b19db/',
	nl: '/go/az-nl-dac533d058/',
};

export function hubGoLinks(lang) {
	const m = marketFromLang(lang);
	return {
		green: go('home-assistant-green', lang),
		dongle: go('sonoff-zbdongle-e', lang),
		pi5: PI5_4GB_GO[m] ?? PI5_4GB_GO.us,
		homeyMini: HOMEY_MINI_GO[m] ?? HOMEY_MINI_GO.us,
	};
}

export const HUB_CALC_OPTIONS = [
	{
		id: 'ha-green',
		needsDongle: true,
		subscriptionEur: 0,
		hardwareEur: { fr: 119, us: 129, uk: 109, ca: 175, de: 119, it: 119, es: 119, nl: 119 },
		links: (lang) => ({ main: hubGoLinks(lang).green, extra: hubGoLinks(lang).dongle }),
	},
	{
		id: 'ha-pi-dongle',
		needsDongle: false,
		subscriptionEur: 0,
		hardwareEur: { fr: 165, us: 175, uk: 155, ca: 230, de: 165, it: 165, es: 165, nl: 165 },
		links: (lang) => ({ main: hubGoLinks(lang).pi5, extra: hubGoLinks(lang).dongle }),
	},
	{
		id: 'homey-pro',
		needsDongle: false,
		subscriptionEur: 0,
		hardwareEur: { fr: 399, us: 399, uk: 349, ca: 549, de: 399, it: 399, es: 399, nl: 399 },
		links: () => ({}),
	},
	{
		id: 'homey-mini',
		needsDongle: false,
		subscriptionEur: 0,
		hardwareEur: { fr: 119, us: 129, uk: 109, ca: 175, de: 119, it: 119, es: 119, nl: 119 },
		links: (lang) => ({ main: hubGoLinks(lang).homeyMini }),
	},
];

export const DEVICE_UNIT_EUR = {
	door: 14,
	temp: 12,
	motion: 18,
	plug: 22,
	light: 26,
	trv: 38,
};

export const PROTOCOL_ROWS = [
	{
		id: 'zigbee',
		filters: ['sensors', 'mesh', 'battery'],
		cells: {
			local: { fr: 'Local si coordinateur (ZHA / Z2M / Homey)', en: 'Local with a coordinator (ZHA / Z2M / Homey)' },
			mesh: { fr: 'Maillage 2,4 GHz, portée étendue par routeurs', en: '2.4 GHz mesh; routers extend range' },
			battery: { fr: 'Très bon (capteurs CR2032/CR2450)', en: 'Very good (CR2032/CR2450 sensors)' },
			max: { fr: '~200+ nœuds (selon coordinateur)', en: '~200+ nodes (coordinator dependent)' },
			bridge: { fr: 'Dongle USB ou hub intégré', en: 'USB dongle or built-in hub' },
		},
	},
	{
		id: 'thread',
		filters: ['matter', 'mesh', 'battery'],
		cells: {
			local: { fr: 'Local avec border router (Homey, Apple TV, Nest…)', en: 'Local with a border router (Homey, Apple TV, Nest…)' },
			mesh: { fr: 'Maillage IPv6 basse consommation', en: 'Low-power IPv6 mesh' },
			battery: { fr: 'Excellent pour capteurs', en: 'Excellent for sensors' },
			max: { fr: 'Dépend des border routers', en: 'Depends on border routers' },
			bridge: { fr: 'Border router Thread obligatoire', en: 'Thread border router required' },
		},
	},
	{
		id: 'matter',
		filters: ['matter', 'sensors'],
		cells: {
			local: { fr: 'Local possible, souvent via hub compatible Matter', en: 'Local possible via Matter-capable hub' },
			mesh: { fr: 'Wi-Fi ou Thread selon appareil', en: 'Wi-Fi or Thread depending on device' },
			battery: { fr: 'Variable selon fabricant', en: 'Varies by vendor' },
			max: { fr: 'Interopérabilité > taille réseau unique', en: 'Interop focus more than one giant network' },
			bridge: { fr: 'Parfois aucun (Wi-Fi), parfois Thread border', en: 'Sometimes none (Wi-Fi); sometimes Thread border' },
		},
	},
	{
		id: 'zwave',
		filters: ['mesh', 'sensors'],
		cells: {
			local: { fr: 'Local avec contrôleur Z-Wave', en: 'Local with Z-Wave controller' },
			mesh: { fr: 'Maillage sub-GHz (moins de collisions Wi-Fi)', en: 'Sub-GHz mesh (less Wi-Fi collision)' },
			battery: { fr: 'Bon sur serrures / capteurs', en: 'Good on locks / sensors' },
			max: { fr: '232 nœuds par réseau', en: '232 nodes per network' },
			bridge: { fr: 'Clé Z-Wave (Homey Pro, certaines box)', en: 'Z-Wave stick (Homey Pro, some hubs)' },
		},
	},
	{
		id: 'wifi',
		filters: ['sensors'],
		cells: {
			local: { fr: 'Local si API LAN (Shelly…) ; cloud sinon', en: 'Local if LAN API (Shelly…); else cloud' },
			mesh: { fr: 'Pas de maillage natif (couverture = routeur)', en: 'No native mesh (router coverage only)' },
			battery: { fr: 'Médiocre (capteurs Wi-Fi gourmands)', en: 'Poor (Wi-Fi sensors are hungry)' },
			max: { fr: 'Limité par le routeur / VLAN', en: 'Limited by router / VLAN' },
			bridge: { fr: 'Aucun (mais routeur solide)', en: 'None (but solid router)' },
		},
	},
];

export const ECOSYSTEM_HUB_ROWS = [
	{
		id: 'home-assistant',
		priceHint: { fr: 'Green ~120 € ou Pi 5 + dongle ~160 €', en: 'Green ~$130 or Pi 5 + dongle ~$175' },
		local: { fr: 'Oui', en: 'Yes' },
		cloud: { fr: 'Optionnel (Nabu Casa)', en: 'Optional (Nabu Casa)' },
		forWho: {
			fr: 'Automatisations avancées, données chez vous',
			en: 'Advanced automations, data stays at home',
		},
	},
	{
		id: 'homey',
		priceHint: { fr: 'Pro mini ~120 €, Pro ~400 €', en: 'Pro mini ~$130, Pro ~$400' },
		local: { fr: 'Oui (Flows locaux)', en: 'Yes (local Flows)' },
		cloud: { fr: 'Facultatif', en: 'Optional' },
		forWho: { fr: 'Boîtier prêt, multi-protocoles', en: 'Ready-made hub, multi-protocol' },
	},
	{
		id: 'homekit',
		priceHint: { fr: 'HomePod mini / Apple TV (hub)', en: 'HomePod mini / Apple TV as hub' },
		local: { fr: 'Oui sur LAN', en: 'Yes on LAN' },
		cloud: { fr: 'Accès distant via iCloud', en: 'Remote via iCloud' },
		forWho: { fr: 'Écosystème Apple, simplicité', en: 'Apple ecosystem, simplicity' },
	},
	{
		id: 'alexa',
		priceHint: { fr: 'Echo dès ~30 €', en: 'Echo from ~$35' },
		local: { fr: 'Partiel', en: 'Partial' },
		cloud: { fr: 'Souvent requis', en: 'Often required' },
		forWho: { fr: 'Commande vocale rapide', en: 'Fast voice control' },
	},
	{
		id: 'google',
		priceHint: { fr: 'Nest / enceintes Google', en: 'Nest / Google speakers' },
		local: { fr: 'Partiel', en: 'Partial' },
		cloud: { fr: 'Souvent requis', en: 'Often required' },
		forWho: { fr: 'Ménage déjà sur Google', en: 'Households already on Google' },
	},
];

const META_FR = {
	title: 'Matrice protocoles & hubs domotique + calculateur de budget',
	description:
		'Hub pilier : quel box pour Alexa, HomeKit, Home Assistant ou Homey ? Matrice Zigbee, Thread, Matter, Z-Wave et Wi-Fi, et simulateur du coût réel d’une installation (100 % local, sans abonnement obligatoire).',
	shortAnswerTitle: 'Réponse courte',
	catAnswer:
		'Pour une maison complète en local, partez sur <strong>Home Assistant</strong> (Green ou Raspberry Pi + dongle Zigbee) ou un <strong>Homey Pro / mini</strong> si vous voulez un boîtier tout-en-un. Les assistants Alexa / Google / Apple conviennent surtout à la voix et à quelques appareils Matter — croisez toujours protocole et hub dans le tableau ci-dessous avant d’acheter.',
	hubTableTitle: 'Quel hub pour quel écosystème ?',
	protocolTitle: 'Matrice de compatibilité des protocoles',
	calcTitle: 'Calculateur : coût réel d’une installation domotique',
	methodTitle: 'Comment on a choisi ces chiffres',
	methodBody:
		'Prix matériel indicatifs relevés sur Amazon.fr / fabricants en décembre 2026, arrondis. Abonnement cloud optionnel (Home Assistant Cloud, services tiers) : 0 € si vous restez 100 % local. Protocoles : documentation CSA Matter, Zigbee Alliance, docs Home Assistant et fiches Athom Homey. Nous mettons à jour après chaque test publié sur le site (Homey mini, dongles Zigbee, etc.).',
	sources:
		'Sources : <a href="https://www.home-assistant.io/">home-assistant.io</a>, <a href="https://homey.app/">homey.app</a>, <a href="https://csa-iot.org/all-solutions/matter/">Matter (CSA)</a>, <a href="https://zigbeealliance.org/">Connectivity Standards Alliance / Zigbee</a>.',
	conclusionTitle: 'Notre recommandation',
	conclusionHtml:
		'Commencez par <strong>un hub local</strong> (Home Assistant Green ou Homey Pro mini) et <strong>3 à 5 capteurs Zigbee</strong> (ouverture + température) avant d’acheter des dizaines de modules. Utilisez le calculateur pour éviter de payer deux fois un coordinateur, et la <a href="/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/">matrice appareils × box</a> pour chaque achat.',
	faqTitle: 'FAQ domotique : hubs et protocoles',
	readAlsoTitle: 'À lire aussi sur la domotique',
};

const META_EN = {
	title: 'Smart home protocol & hub matrix + real installation cost calculator',
	description:
		'Compare Zigbee, Thread, Matter, Z-Wave and Wi-Fi; see which hub fits Home Assistant, Homey, Apple Home, Alexa or Google Home; estimate a realistic hardware budget client-side.',
	shortAnswerTitle: 'Short answer',
	catAnswer:
		'For a mostly <strong>local</strong> home, choose <strong>Home Assistant</strong> (Green or Raspberry Pi + Zigbee dongle) or <strong>Homey Pro / mini</strong> for an all-in-one box. Alexa, Google and Apple hubs are great for voice and Matter accessories, but check the matrix before you buy sensors.',
	hubTableTitle: 'Which hub for which ecosystem?',
	protocolTitle: 'Protocol compatibility matrix',
	calcTitle: 'Calculator: real smart home installation cost',
	methodTitle: 'How we picked these figures',
	methodBody:
		'Indicative hardware prices checked on Amazon and vendors in December 2026, rounded. Optional cloud subscriptions are zero if you stay fully local. Protocol facts come from Matter CSA docs, Zigbee / Thread references, Home Assistant and Homey documentation, cross-checked with our on-site reviews.',
	sources:
		'Sources: <a href="https://www.home-assistant.io/">home-assistant.io</a>, <a href="https://homey.app/">homey.app</a>, <a href="https://csa-iot.org/all-solutions/matter/">Matter (CSA)</a>.',
	conclusionTitle: 'Our recommendation',
	conclusionHtml:
		'Start with <strong>one local hub</strong> (Home Assistant Green or Homey Pro mini) and <strong>3–5 Zigbee sensors</strong> before bulk-buying switches. Use the calculator to avoid paying for two coordinators, and the <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">device × hub matrix</a> before every purchase.',
	faqTitle: 'FAQ: hubs and protocols',
	readAlsoTitle: 'More smart home guides',
};

/** @type {Record<HubCopyLang, typeof META_FR>} */
export const PROTOCOL_HUB_META = {
	fr: META_FR,
	en: META_EN,
	de: {
		...META_EN,
		shortAnswerTitle: 'Kurzantwort',
		title: 'Smart-Home-Protokolle & Hub-Matrix + Installationskosten-Rechner',
		description:
			'Zigbee, Thread, Matter, Z-Wave und WLAN vergleichen; Hub-Wahl für Home Assistant, Homey, Apple Home, Alexa oder Google; realistisches Budget im Rechner.',
		catAnswer:
			'Für ein überwiegend <strong>lokales</strong> Zuhause: <strong>Home Assistant</strong> (Green oder Raspberry Pi + Zigbee-Stick) oder <strong>Homey Pro / mini</strong>. Sprach-Ökosysteme eignen sich vor allem für Voice und einzelne Matter-Geräte — Matrix vor dem Kauf prüfen.',
		hubTableTitle: 'Welcher Hub zu welchem Ökosystem?',
		protocolTitle: 'Protokoll-Matrix',
		calcTitle: 'Rechner: reale Smart-Home-Installationskosten',
		methodTitle: 'So haben wir die Werte gewählt',
		methodBody:
			'Richtpreise Amazon / Hersteller Dezember 2026. Cloud-Abo optional — 0 € bei rein lokalem Betrieb. Quellen: CSA Matter, Zigbee, Home Assistant- und Homey-Dokumentation.',
		sources: META_EN.sources,
		conclusionTitle: 'Unsere Empfehlung',
		conclusionHtml:
			'Starten Sie mit <strong>einem lokalen Hub</strong> und wenigen Zigbee-Sensoren. Nutzen Sie die <a href="/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/">Geräte-Matrix</a> vor jedem Kauf.',
		faqTitle: 'FAQ: Hubs und Protokolle',
		readAlsoTitle: 'Mehr Smart-Home-Ratgeber',
	},
	it: {
		...META_EN,
		shortAnswerTitle: 'Risposta breve',
		title: 'Matrice protocolli e hub domotica + calcolatore costi',
		description:
			'Confronta Zigbee, Thread, Matter, Z-Wave e Wi-Fi; scegli hub Home Assistant, Homey, Apple Home, Alexa o Google; budget realistico lato client.',
		catAnswer:
			'Per una casa <strong>locale</strong>: <strong>Home Assistant</strong> (Green o Raspberry Pi + chiavetta Zigbee) o <strong>Homey Pro / mini</strong>. Alexa, Google e Apple sono ideali per la voce — consultate la matrice prima dell’acquisto.',
		hubTableTitle: 'Quale hub per quale ecosistema?',
		protocolTitle: 'Matrice di compatibilità dei protocolli',
		calcTitle: 'Calcolatore: costo reale dell’installazione',
		methodTitle: 'Come abbiamo scelto questi dati',
		methodBody:
			'Prezzi indicativi dicembre 2026. Abbonamento cloud opzionale (0 € se tutto locale). Fonti: documentazione Matter, Zigbee, Home Assistant e Homey.',
		conclusionTitle: 'La nostra raccomandazione',
		conclusionHtml:
			'Partite da <strong>un hub locale</strong> e pochi sensori Zigbee. Usate la <a href="/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/">matrice dispositivi × hub</a>.',
		faqTitle: 'FAQ: hub e protocolli',
		readAlsoTitle: 'Da leggere anche',
	},
	es: {
		...META_EN,
		shortAnswerTitle: 'Respuesta corta',
		title: 'Matriz de protocolos y hubs domótica + calculadora de coste',
		description:
			'Compara Zigbee, Thread, Matter, Z-Wave y Wi-Fi; elige hub Home Assistant, Homey, Apple Home, Alexa o Google; presupuesto real en el navegador.',
		catAnswer:
			'Para un hogar <strong>local</strong>: <strong>Home Assistant</strong> (Green o Raspberry Pi + dongle Zigbee) o <strong>Homey Pro / mini</strong>. Alexa, Google y Apple encajan sobre todo con la voz — revise la matriz antes de comprar.',
		hubTableTitle: '¿Qué hub para qué ecosistema?',
		protocolTitle: 'Matriz de compatibilidad de protocolos',
		calcTitle: 'Calculadora: coste real de instalación',
		methodTitle: 'Cómo elegimos estas cifras',
		methodBody:
			'Precios orientativos diciembre 2026. Suscripción cloud opcional (0 € si todo es local). Fuentes: Matter CSA, Zigbee, documentación Home Assistant y Homey.',
		conclusionTitle: 'Nuestra recomendación',
		conclusionHtml:
			'Empiece con <strong>un hub local</strong> y pocos sensores Zigbee. Consulte la <a href="/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/">matriz dispositivo × hub</a>.',
		faqTitle: 'FAQ: hubs y protocolos',
		readAlsoTitle: 'También en domótica',
	},
	nl: {
		...META_EN,
		shortAnswerTitle: 'Kort antwoord',
		title: 'Protocol- en hubmatrix slimme woning + installatiekosten',
		description:
			'Vergelijk Zigbee, Thread, Matter, Z-Wave en wifi; kies een hub (Home Assistant, Homey, Apple, Alexa, Google); realistisch budget in de browser.',
		catAnswer:
			'Voor een grotendeels <strong>lokale</strong> woning: <strong>Home Assistant</strong> (Green of Raspberry Pi + Zigbee-dongle) of <strong>Homey Pro / mini</strong>. Spraakhubs zijn vooral geschikt voor voice — check de matrix vóór aankoop.',
		hubTableTitle: 'Welke hub bij welk ecosysteem?',
		protocolTitle: 'Protocolcompatibiliteit',
		calcTitle: 'Rekenmachine: reële installatiekosten',
		methodTitle: 'Hoe we deze cijfers kozen',
		methodBody:
			'Richtprijzen december 2026. Cloudabonnement optioneel (€ 0 bij volledig lokaal). Bronnen: Matter, Zigbee, Home Assistant- en Homey-docs.',
		conclusionTitle: 'Onze aanbeveling',
		conclusionHtml:
			'Begin met <strong>één lokale hub</strong> en enkele Zigbee-sensoren. Gebruik de <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">apparaat × hub-matrix</a> (EN) vóór elke aankoop.',
		faqTitle: 'FAQ: hubs en protocollen',
		readAlsoTitle: 'Meer smart-home gidsen',
	},
};

export const PROTOCOL_UI = {
	fr: {
		filterNeed: 'Filtrer par besoin',
		all: 'Tous',
		filters: { sensors: 'Capteurs', mesh: 'Maillage / portée', matter: 'Matter / Thread', battery: 'Piles' },
		colLocal: 'Local / cloud',
		colMesh: 'Maillage / portée',
		colBattery: 'Piles',
		colMax: 'Appareils max.',
		colBridge: 'Dongle / bridge',
		proto: { zigbee: 'Zigbee', thread: 'Thread', matter: 'Matter', zwave: 'Z-Wave', wifi: 'Wi-Fi' },
		hubCols: { system: 'Écosystème / hub', price: 'Prix indicatif', local: 'Local', cloud: 'Cloud', forWho: 'Pour qui' },
		hubNames: {
			'home-assistant': 'Home Assistant',
			homey: 'Homey Pro / mini',
			homekit: 'Apple HomeKit',
			alexa: 'Amazon Alexa',
			google: 'Google Home',
		},
		calc: {
			hub: 'Box / hub',
			door: 'Capteurs ouverture',
			temp: 'Capteurs température',
			motion: 'Détecteurs mouvement',
			plug: 'Prises connectées (routeurs)',
			light: 'Modules / ampoules éclairage',
			trv: 'Têtes thermostatiques',
			total: 'Budget matériel estimé',
			sub: 'Abonnement cloud (optionnel)',
			grand: 'Total sur 1 an',
			tips: 'Conseils',
			tipMesh: 'Placez 1 prise Zigbee tous les 8–10 m pour solidifier le maillage.',
			tipLocal: 'Zéro abonnement si vous restez sur Home Assistant / Homey en local.',
			currency: '€',
		},
		hubOpts: {
			'ha-green': 'Home Assistant Green (+ dongle Zigbee)',
			'ha-pi-dongle': 'Raspberry Pi 5 kit + dongle Zigbee',
			'homey-pro': 'Homey Pro',
			'homey-mini': 'Homey Pro mini',
		},
	},
	en: {
		filterNeed: 'Filter by need',
		all: 'All',
		filters: { sensors: 'Sensors', mesh: 'Mesh / range', matter: 'Matter / Thread', battery: 'Battery' },
		colLocal: 'Local / cloud',
		colMesh: 'Mesh / range',
		colBattery: 'Battery life',
		colMax: 'Max devices',
		colBridge: 'Dongle / bridge',
		proto: { zigbee: 'Zigbee', thread: 'Thread', matter: 'Matter', zwave: 'Z-Wave', wifi: 'Wi-Fi' },
		hubCols: { system: 'Ecosystem / hub', price: 'Typical price', local: 'Local', cloud: 'Cloud', forWho: 'Best for' },
		hubNames: {
			'home-assistant': 'Home Assistant',
			homey: 'Homey Pro / mini',
			homekit: 'Apple HomeKit',
			alexa: 'Amazon Alexa',
			google: 'Google Home',
		},
		calc: {
			hub: 'Hub',
			door: 'Door / window sensors',
			temp: 'Temperature sensors',
			motion: 'Motion sensors',
			plug: 'Smart plugs (routers)',
			light: 'Lighting modules / bulbs',
			trv: 'Thermostatic heads',
			total: 'Estimated hardware',
			sub: 'Optional cloud plan',
			grand: 'First-year total',
			tips: 'Tips',
			tipMesh: 'Add one powered Zigbee plug every 25–30 ft to strengthen mesh.',
			tipLocal: 'No subscription if you run Home Assistant or Homey locally.',
			currency: '$',
		},
		hubOpts: {
			'ha-green': 'Home Assistant Green (+ Zigbee dongle)',
			'ha-pi-dongle': 'Raspberry Pi 5 kit + Zigbee dongle',
			'homey-pro': 'Homey Pro',
			'homey-mini': 'Homey Pro mini',
		},
	},
};

['de', 'it', 'es', 'nl'].forEach((l) => {
	if (!PROTOCOL_UI[l]) PROTOCOL_UI[l] = { ...PROTOCOL_UI.en };
});

export function readAlsoLinks(lang) {
	const paths = {
		fr: [
			{ title: 'Quelle box domotique choisir', href: '/domotique/quelle-box-domotique-choisir-debutant/' },
			{ title: 'Protocoles Zigbee, Thread, Matter', href: '/domotique/protocoles-domotique-zigbee-wifi-thread-matter/' },
			{ title: 'Meilleur dongle Zigbee', href: '/domotique/meilleur-dongle-zigbee-home-assistant/' },
			{ title: 'Matrice appareils × box', href: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/' },
		],
		en: [
			{ title: 'Which smart home hub?', href: '/en/smart-home/which-smart-home-hub-for-beginners/' },
			{ title: 'Zigbee, Thread, Matter explained', href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/' },
			{ title: 'Best Zigbee dongle', href: '/en/smart-home/best-zigbee-dongle-home-assistant/' },
			{ title: 'Device compatibility matrix', href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/' },
		],
		de: [
			{ title: 'Welche Zentrale?', href: '/de/smart-home/welche-smart-home-zentrale-fuer-einsteiger/' },
			{ title: 'Protokolle erklärt', href: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/' },
			{ title: 'Bester Zigbee-Stick', href: '/de/smart-home/bester-zigbee-stick-home-assistant/' },
			{ title: 'Kompatibilitätsmatrix', href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/' },
		],
		it: [
			{ title: 'Quale box domotica', href: '/it/domotica/quale-box-domotica-per-principianti/' },
			{ title: 'Protocolli spiegati', href: '/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/' },
			{ title: 'Miglior dongle Zigbee', href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/' },
			{ title: 'Matrice compatibilità', href: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/' },
		],
		es: [
			{ title: 'Qué hub elegir', href: '/es/domotica/que-box-domotica-elegir-principiante/' },
			{ title: 'Protocolos explicados', href: '/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/' },
			{ title: 'Mejor dongle Zigbee', href: '/es/domotica/mejor-dongle-zigbee-home-assistant/' },
			{ title: 'Matriz compatibilidad', href: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/' },
		],
		nl: [
			{ title: 'Smart home starten (EN)', href: '/en/smart-home/getting-started/' },
			{ title: 'Protocol matrix (EN)', href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/' },
			{ title: 'ESP32-projecten', href: '/nl/smart-home/esp32-projects/' },
			{ title: 'Home Assistant Green vs Pi (EN)', href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/' },
		],
	};
	const copy = copyLang(lang);
	return (paths[copy] ?? paths.en).map((l) => {
		if (lang === 'uk') return { ...l, href: l.href.replace(/^\/en\//, '/uk/') };
		if (lang === 'ca') return { ...l, href: l.href.replace(/^\/en\//, '/ca/') };
		return l;
	});
}

export function faqSchemaItems(lang) {
	return faqFor(lang).map((item) => ({ question: item.q, answer: item.a.replace(/<[^>]+>/g, '') }));
}

export function webApplicationJsonLd(lang, siteBase = 'https://robot-educatif.info') {
	const copy = copyLang(lang);
	const meta = PROTOCOL_HUB_META[copy] ?? PROTOCOL_HUB_META.en;
	const path = PROTOCOL_HUB_PATHS[lang] ?? PROTOCOL_HUB_PATHS.fr;
	const priceCurrency =
		lang === 'uk' ? 'GBP' : lang === 'en' || lang === 'ca' ? 'USD' : 'EUR';
	return {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: meta.calcTitle,
		description: meta.description,
		url: `${siteBase}${path}`,
		applicationCategory: 'UtilityApplication',
		operatingSystem: 'Any',
		offers: { '@type': 'Offer', price: '0', priceCurrency },
		browserRequirements: 'Requires JavaScript',
	};
}

export function faqFor(lang) {
	const copy = copyLang(lang);
	const links = hubGoLinks(lang);
	const d = links.dongle
		? `<a href="${links.dongle}" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a>`
		: 'a Zigbee USB coordinator';
	const blocks = {
		fr: [
			{
				q: 'Faut-il plusieurs hubs Matter différents ?',
				a: 'Non : un seul contrôleur Matter (Home Assistant, Homey, HomePod) peut orchestrer des appareils multi-marques. Évitez de mélanger quatre clouds propriétaires.',
			},
			{
				q: 'Zigbee ou Wi-Fi pour les capteurs ?',
				a: 'Zigbee reste plus économe en piles et forme un maillage. Le Wi-Fi convient aux prises routeurs, pas aux dizaines de capteurs CR2032.',
			},
			{
				q: 'Le calculateur inclut-il la main-d’œuvre ?',
				a: 'Non, uniquement le matériel (et un abonnement cloud optionnel à 0 € en local). Les prix sont indicatifs — vérifiez la fiche vendeur.',
			},
			{
				q: 'Quel dongle Zigbee pour Home Assistant ?',
				a: `Le ${d} est la référence documentée sur robot-educatif.info, compatible ZHA et Zigbee2MQTT.`,
			},
		],
		en: [
			{
				q: 'Do I need multiple Matter hubs?',
				a: 'No. One Matter controller (Home Assistant, Homey, Apple home hub) is enough. Avoid stacking several proprietary clouds.',
			},
			{
				q: 'Zigbee or Wi-Fi for battery sensors?',
				a: 'Zigbee is far kinder to coin cells and meshes. Use Wi-Fi mostly for powered plugs acting as routers.',
			},
			{
				q: 'Does the calculator include labour?',
				a: 'No — hardware only, plus an optional cloud plan (zero if you stay local). Prices are indicative.',
			},
			{
				q: 'Which Zigbee dongle for Home Assistant?',
				a: `The ${d} is the stick we document on robot-educatif.info for ZHA and Zigbee2MQTT.`,
			},
		],
	};
	const pick = blocks[copy] ?? blocks.en;
	return pick;
}