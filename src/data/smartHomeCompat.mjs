import { requireShellLocales } from '../lib/domotiqueShellI18n.mjs';

export const HUBS = [
	{ id: 'zha', label: { fr: 'Home Assistant ZHA', en: 'Home Assistant ZHA', de: 'Home Assistant ZHA', it: 'Home Assistant ZHA', es: 'Home Assistant ZHA' } },
	{ id: 'z2m', label: { fr: 'Zigbee2MQTT', en: 'Zigbee2MQTT', de: 'Zigbee2MQTT', it: 'Zigbee2MQTT', es: 'Zigbee2MQTT' } },
	{ id: 'homey', label: { fr: 'Homey Pro / Mini', en: 'Homey Pro / Mini', de: 'Homey Pro / Mini', it: 'Homey Pro / Mini', es: 'Homey Pro / Mini' } },
	{ id: 'jeedom', label: { fr: 'Jeedom', en: 'Jeedom', de: 'Jeedom', it: 'Jeedom', es: 'Jeedom' } },
	{ id: 'voice', label: { fr: 'Alexa / Apple Home', en: 'Alexa / Apple Home', de: 'Alexa / Apple Home', it: 'Alexa / Apple Home', es: 'Alexa / Apple Home' } },
];

/** status: native | plugin | no */
export const COMPAT_ROWS = [
	{
		id: 'shelly-1-mini-gen3',
		name: 'Shelly 1 Mini Gen3',
		protocol: 'wifi',
		powerW: '0,4 W veille',
		hubs: { zha: 'no', z2m: 'no', homey: 'native', jeedom: 'plugin', voice: 'plugin' },
		notes: {
			fr: 'Wi-Fi local Shelly ; intégration HA native. Alexa/Home via cloud Shelly.',
			en: 'Wi-Fi Shelly local API; HA native integration. Alexa/Home via Shelly cloud.',
		},
	},
	{
		id: 'shelly-plus-2pm',
		name: 'Shelly Plus 2PM',
		protocol: 'wifi',
		powerW: '0,5 W veille',
		hubs: { zha: 'no', z2m: 'no', homey: 'native', jeedom: 'plugin', voice: 'plugin' },
		notes: { fr: 'Mesure conso ; couverture roller shutter.', en: 'Power metering; shutter mode.' },
	},
	{
		id: 'sonoff-zbmini-l2',
		name: 'Sonoff ZBMini-L2 (sans neutre)',
		protocol: 'zigbee',
		powerW: '< 1 W',
		hubs: { zha: 'native', z2m: 'native', homey: 'native', jeedom: 'plugin', voice: 'plugin' },
		notes: {
			fr: 'Zigbee 3.0 ; routeur si alimenté. Vérifiez charge minimale ampoule.',
			en: 'Zigbee 3.0 router when powered. Check minimum load.',
		},
	},
	{
		id: 'sonoff-snzb-02d',
		name: 'SONOFF SNZB-02D',
		protocol: 'zigbee',
		powerW: 'Pile CR2450 ~1 an',
		hubs: { zha: 'native', z2m: 'native', homey: 'native', jeedom: 'plugin', voice: 'plugin' },
		notes: { fr: 'Capteur température/humidité ; pas routeur.', en: 'Temp/humidity sensor; not a router.' },
	},
	{
		id: 'aqara-fp2',
		name: 'Aqara FP2',
		protocol: 'wifi',
		powerW: '5 W USB',
		hubs: { zha: 'no', z2m: 'no', homey: 'plugin', jeedom: 'plugin', voice: 'native' },
		notes: {
			fr: 'mmWave Wi-Fi ; intégration HA via HomeKit Controller ou cloud Aqara selon config.',
			en: 'mmWave Wi-Fi; HA via HomeKit Controller or Aqara cloud.',
		},
	},
	{
		id: 'tuya-zigbee',
		name: 'Prise / capteur Tuya Zigbee (générique)',
		protocol: 'zigbee',
		powerW: 'Variable',
		hubs: { zha: 'plugin', z2m: 'native', homey: 'plugin', jeedom: 'plugin', voice: 'plugin' },
		notes: {
			fr: 'Souvent OK en Z2M ; ZHA peut nécessiter un quirk. Évitez passerelle Tuya cloud si objectif local.',
			en: 'Often fine on Z2M; ZHA may need a quirk. Skip Tuya cloud gateway for local control.',
		},
	},
];

export const COMPAT_UI = {
	fr: {
		title: 'Matrice compatibilité domotique',
		tableScrollLabel: 'Tableau de compatibilité (défilement horizontal)',
		mobileCardsLabel: 'Équipements et compatibilité par box',
		filterHub: 'Filtrer par box',
		filterProto: 'Protocole',
		all: 'Toutes',
		equipment: 'Équipement',
		consumption: 'Conso typique',
		status: 'Statut',
		native: '✅ Natif',
		plugin: '⚠️ Plugin / dongle',
		no: '❌ Non supporté',
		proto: { wifi: 'Wi-Fi', zigbee: 'Zigbee', matter: 'Matter' },
	},
	en: {
		title: 'Smart home compatibility matrix',
		filterHub: 'Filter by hub',
		filterProto: 'Protocol',
		all: 'All',
		equipment: 'Device',
		consumption: 'Typical draw',
		status: 'Status',
		native: '✅ Native',
		plugin: '⚠️ Plugin / dongle',
		no: '❌ Not supported',
		proto: { wifi: 'Wi-Fi', zigbee: 'Zigbee', matter: 'Matter' },
	},
	de: {
		title: 'Smart-Home-Kompatibilitätsmatrix',
		filterHub: 'Nach Zentrale filtern',
		filterProto: 'Protokoll',
		all: 'Alle',
		equipment: 'Gerät',
		consumption: 'Typ. Verbrauch',
		status: 'Status',
		native: '✅ Nativ',
		plugin: '⚠️ Plugin / Stick',
		no: '❌ Nicht unterstützt',
		proto: { wifi: 'WLAN', zigbee: 'Zigbee', matter: 'Matter' },
	},
	it: {
		title: 'Matrice compatibilità domotica',
		filterHub: 'Filtra per hub',
		filterProto: 'Protocollo',
		all: 'Tutti',
		equipment: 'Dispositivo',
		consumption: 'Consumo tipico',
		status: 'Stato',
		native: '✅ Nativo',
		plugin: '⚠️ Plugin / dongle',
		no: '❌ Non supportato',
		proto: { wifi: 'Wi-Fi', zigbee: 'Zigbee', matter: 'Matter' },
	},
	es: {
		title: 'Matriz compatibilidad domótica',
		filterHub: 'Filtrar por central',
		filterProto: 'Protocolo',
		all: 'Todos',
		equipment: 'Equipo',
		consumption: 'Consumo típico',
		status: 'Estado',
		native: '✅ Nativo',
		plugin: '⚠️ Plugin / dongle',
		no: '❌ No compatible',
		proto: { wifi: 'Wi-Fi', zigbee: 'Zigbee', matter: 'Matter' },
	},
};

export const COMPAT_PAGE_META = {
	fr: {
		title: 'Matrice compatibilité domotique : HA, Homey, Zigbee, Matter',
		description:
			'Grille interactive Protocole × Box × Module : Shelly, Sonoff, Aqara, Tuya. Statuts natif, plugin ou non supporté, avec consommation indicative.',
		intro:
			'Filtrez par box (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa/Apple Home) et par protocole. Les statuts reflètent une utilisation locale courante en octobre 2026 — vérifiez toujours la fiche fabricant avant achat.',
	},
	en: {
		title: 'Smart home compatibility matrix: Home Assistant, Homey, Zigbee, Matter',
		description:
			'Interactive grid: protocol × hub × device for Shelly, Sonoff, Aqara, Tuya with native, plugin or unsupported status.',
		intro:
			'Filter by hub and protocol. Status reflects typical local setups in October 2026 — confirm on the vendor page before buying.',
	},
	de: {
		title: 'Kompatibilitätsmatrix Smart Home: Home Assistant, Homey, Zigbee, Matter',
		description:
			'Interaktive Tabelle Protokoll × Zentrale × Gerät mit Status und typischem Verbrauch.',
		intro:
			'Nach Zentrale und Protokoll filtern. Stand Oktober 2026 — Herstellerseite vor dem Kauf prüfen.',
	},
	it: {
		title: 'Matrice compatibilità: Home Assistant, Homey, Zigbee, Matter',
		description:
			'Griglia interattiva protocollo × hub × modulo con stati e consumo indicativo.',
		intro:
			'Filtrate per hub e protocollo. Riferimento ottobre 2026 — verificate la scheda produttore.',
	},
	es: {
		title: 'Matriz compatibilidad: Home Assistant, Homey, Zigbee, Matter',
		description:
			'Antes de comprar: cruza protocolo Zigbee, Matter o Wi-Fi con Home Assistant, Homey o Jeedom. Tabla Shelly, Sonoff, Aqara con estados y dongle Zigbee de referencia.',
		intro:
			'Filtrad por central y protocolo. Referencia noviembre 2026 — comprobad la ficha del fabricante antes de encajar un sensor o enchufe en vuestra instalación.',
	},
};

export const COMPAT_FAQ = {
	fr: [
		{
			question: 'Un appareil « Matter » fonctionne-t-il partout ?',
			answer:
				'Matter facilite l’interopérabilité, mais l’intégration dépend encore de la box (Home Assistant, Homey, etc.) et parfois d’un border router Thread. Croisez la ligne du tableau et la doc fabricant.',
		},
		{
			question: 'Faut-il un dongle Zigbee avec Home Assistant ?',
			answer:
				'Oui pour les capteurs Zigbee sans passerelle propriétaire : un coordinateur USB (par ex. SONOFF ZBDongle-E) est l’option la plus documentée sur ce site.',
		},
	],
	en: [
		{
			question: 'Does a “Matter” device work on every hub?',
			answer:
				'Matter helps interoperability, but integration still depends on your hub and sometimes a Thread border router. Match the table row with the vendor page.',
		},
		{
			question: 'Do I need a Zigbee dongle with Home Assistant?',
			answer:
				'Yes for Zigbee sensors without a proprietary gateway: a USB coordinator such as the SONOFF ZBDongle-E is the usual path documented here.',
		},
	],
	de: [
		{
			question: 'Funktioniert Matter auf jeder Zentrale?',
			answer: 'Matter erleichtert die Verbindung, aber die Integration hängt von der Zentrale und ggf. Thread ab.',
		},
		{
			question: 'Brauche ich einen Zigbee-Stick für Home Assistant?',
			answer: 'Für Zigbee-Sensoren ohne Hersteller-Gateway ja — z. B. SONOFF ZBDongle-E.',
		},
	],
	it: [
		{
			question: 'Un dispositivo Matter funziona ovunque?',
			answer: 'Matter aiuta, ma l’integrazione dipende dall’hub e a volte da Thread.',
		},
		{
			question: 'Serve una chiavetta Zigbee con Home Assistant?',
			answer: 'Sì per sensori Zigbee senza gateway di marca — es. SONOFF ZBDongle-E.',
		},
	],
	es: [
		{
			question: '¿Un dispositivo Matter vale para cualquier central?',
			answer:
				'Matter facilita la interoperabilidad, pero la integración depende de Home Assistant, Homey u otra central y a veces de un border router Thread. Compruebe la fila en la tabla y la ficha del fabricante.',
		},
		{
			question: '¿Hace falta un dongle Zigbee con Home Assistant?',
			answer:
				'Sí para sensores Zigbee sin puerta de enlace del fabricante: un coordinador USB como el SONOFF ZBDongle-E es la referencia habitual en esta web.',
		},
	],
};

/** Liens partenaires ZBDongle-E (ASIN B0B6P22YJC) — pas de repli vers un autre marché. */
export const COMPAT_AFFILIATE = {
	fr: { go: '/go/az-fr-06647672a3/', label: 'SONOFF ZBDongle-E sur Amazon.fr' },
	en: { go: '/go/az-us-bc91ba396f/', label: 'SONOFF ZBDongle-E on Amazon.com' },
	uk: { go: '/go/az-gb-0c0a7400a2/', label: 'SONOFF ZBDongle-E on Amazon.co.uk' },
	ca: { go: '/go/az-ca-1f4136447c/', label: 'SONOFF ZBDongle-E on Amazon.ca' },
	de: { go: '/go/az-de-cb0f773ca9/', label: 'SONOFF ZBDongle-E bei Amazon.de' },
	it: { go: '/go/az-it-93c0ac1f3b/', label: 'SONOFF ZBDongle-E su Amazon.it' },
	es: { go: '/go/az-es-a772e10f6e/', label: 'SONOFF ZBDongle-E en Amazon.es' },
	nl: { go: '/go/az-nl-7843b72a21/', label: 'SONOFF ZBDongle-E op Amazon.nl' },
};

/** @param {string} lang */
export function compatMarketAffiliate(lang) {
	const key =
		lang === 'uk'
			? 'uk'
			: lang === 'ca'
				? 'ca'
				: lang === 'fr'
					? 'fr'
					: lang === 'de'
						? 'de'
						: lang === 'it'
							? 'it'
							: lang === 'es'
								? 'es'
								: lang === 'nl'
									? 'nl'
									: lang === 'en'
										? 'en'
										: null;
	if (!key || !COMPAT_AFFILIATE[key]) return null;
	return COMPAT_AFFILIATE[key];
}

export const COMPAT_TOOL_SHELL = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Cette <strong>matrice interactive</strong> indique, pour chaque module Shelly, Sonoff, Aqara ou Tuya, s’il fonctionne en <strong>natif</strong>, via une <strong>extension</strong> ou <strong>pas du tout</strong>, selon le protocole (Zigbee, Wi-Fi, Matter) et la box que vous utilisez déjà (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa ou Apple Home).',
		answerCta: 'Aller au tableau',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Avant d’acheter, filtrez la matrice avec votre box actuelle et vérifiez la fiche constructeur : un module Shelly en Wi-Fi ne rejoint pas un réseau Zigbee.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'À lire aussi',
		faqExtra: {
			question: 'Un module Shelly Wi-Fi utilise-t-il le Zigbee ?',
			answer:
				'Non : les Shelly Gen3/Plus sont en Wi-Fi local ; le Zigbee concerne surtout Sonoff, Aqara et capteurs compatibles ZHA ou Zigbee2MQTT.',
		},
		readAlso: [
			{
				href: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
				title: 'Codes erreurs Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
				title: 'Meilleur dongle Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/domotique/debuter-domotique-par-ou-commencer/',
				title: 'Débuter en domotique',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
		],
	},
	en: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'This <strong>interactive matrix</strong> shows, for each Shelly, Sonoff, Aqara or Tuya device, whether it works <strong>natively</strong>, needs a <strong>plugin or dongle</strong>, or is <strong>not supported</strong>, for your protocol (Zigbee, Wi-Fi, Matter) and the hub you already run (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa or Apple Home).',
		answerCta: 'Open the table',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'Filter the table by your current hub and read the vendor page before you buy: a Wi-Fi Shelly module does not join a Zigbee mesh.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Read also',
		faqExtra: {
			question: 'Does a Wi-Fi Shelly module use Zigbee?',
			answer:
				'No — Shelly Gen3/Plus run on local Wi-Fi; Zigbee applies to Sonoff, Aqara and sensors on ZHA or Zigbee2MQTT.',
		},
		readAlso: [
			{
				href: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
				title: 'Zigbee error codes',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
				title: 'Best Zigbee dongle',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/en/smart-home/getting-started/',
				title: 'Getting started',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
		],
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerHtml:
			'Diese <strong>interaktive Matrix</strong> zeigt für Shelly, Sonoff, Aqara und Tuya, ob ein Gerät <strong>nativ</strong>, per <strong>Plugin oder Stick</strong> oder <strong>gar nicht</strong> mit Ihrem Protokoll (Zigbee, Wi-Fi, Matter) und Ihrer Zentrale (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa oder Apple Home) zusammenarbeitet.',
		answerCta: 'Zur Tabelle',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Unser Fazit',
		conclusionHtml:
			'Filtern Sie nach Ihrer Zentrale und lesen Sie die Herstellerseite, bevor Sie bestellen: ein Shelly-Modul über Wi-Fi wird kein Zigbee-Router im Mesh.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Lesetipp',
		faqExtra: {
			question: 'Nutzt ein Wi-Fi-Shelly-Modul Zigbee?',
			answer: 'Nein — Shelly Gen3/Plus laufen per Wi-Fi; Zigbee betrifft Sonoff, Aqara und ZHA-/Z2M-Sensoren.',
		},
		readAlso: [
			{
				href: '/de/smart-home/fehlercodes-stoerungen-zigbee-home-assistant-shelly/',
				title: 'Zigbee-Fehlercodes',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
				title: 'Zigbee-Stick',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/de/smart-home/einstieg/',
				title: 'Einstieg Smart Home',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
		],
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		answerHtml:
			'Questa <strong>matrice interattiva</strong> indica, per ogni dispositivo Shelly, Sonoff, Aqara o Tuya, se è supportato <strong>in modo nativo</strong>, tramite <strong>plugin o dongle</strong> o <strong>non è compatibile</strong>, in base al protocollo (Zigbee, Wi-Fi, Matter) e all’hub che usate (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa o Apple Home).',
		answerCta: 'Vai alla tabella',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'La nostra conclusione',
		conclusionHtml:
			'Filtrate per il vostro hub e leggete la scheda produttore prima dell’acquisto: un modulo Shelly Wi-Fi non estende una rete Zigbee.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Da leggere anche',
		faqExtra: {
			question: 'Un modulo Shelly Wi-Fi usa Zigbee?',
			answer: 'No — Shelly Gen3/Plus sono Wi-Fi; Zigbee riguarda Sonoff, Aqara e sensori ZHA/Z2M.',
		},
		readAlso: [
			{
				href: '/it/domotica/codici-errore-risoluzione-zigbee-home-assistant-shelly/',
				title: 'Codici errore Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
				title: 'Chiavetta Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/it/domotica/come-iniziare/',
				title: 'Iniziare domotica',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
		],
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		answerHtml:
			'Esta <strong>matriz interactiva</strong> muestra, para cada Shelly, Sonoff, Aqara o Tuya, si funciona de forma <strong>nativa</strong>, con un <strong>complemento o dongle</strong> o <strong>no es compatible</strong>, según el protocolo (Zigbee, Wi-Fi, Matter) y la central que ya utiliza (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa o Apple Home).',
		answerCta: 'Ir a la tabla',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Nuestra conclusión',
		conclusionHtml:
			'Filtrad por vuestra central y consultad la ficha del fabricante antes de comprar: un módulo Shelly Wi-Fi no actúa como router Zigbee en la malla.',
		faqTitle: 'Preguntas frecuentes',
		readAlsoTitle: 'Leer también',
		faqExtra: {
			question: '¿Un módulo Shelly Wi-Fi usa Zigbee?',
			answer:
				'No: Shelly Gen3/Plus van por Wi-Fi local; Zigbee aplica a Sonoff, Aqara y sensores en ZHA o Zigbee2MQTT.',
		},
		readAlso: [
			{
				href: '/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/',
				title: 'Códigos error Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
				title: 'Mejor dongle Zigbee',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/es/domotica/como-empezar/',
				title: 'Empezar domótica',
				image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
			},
		],
	},
	uk: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'This <strong>interactive matrix</strong> shows, for each Shelly, Sonoff, Aqara or Tuya device, whether it works <strong>natively</strong>, needs a <strong>plugin or dongle</strong>, or is <strong>not supported</strong>, for your protocol (Zigbee, Wi-Fi, Matter) and the hub you already run (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa or Apple Home).',
		answerCta: 'Open the table',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'Filter the table by your current hub and read the vendor page before you buy: a Wi-Fi Shelly module does not join a Zigbee mesh.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Read also',
		faqExtra: {
			question: 'Does a Wi-Fi Shelly module use Zigbee?',
			answer:
				'No — Shelly Gen3/Plus run on local Wi-Fi; Zigbee applies to Sonoff, Aqara and sensors on ZHA or Zigbee2MQTT.',
		},
		readAlso: [
			{
				href: '/uk/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
				title: 'Zigbee error codes',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/uk/smart-home/esp32-smart-home-project-ideas/',
				title: 'ESP32 project ideas',
			},
			{
				href: '/uk/smart-home/zigbee-coverage-simulator/',
				title: 'Zigbee coverage simulator',
			},
		],
	},
	ca: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'This <strong>interactive matrix</strong> shows, for each Shelly, Sonoff, Aqara or Tuya device, whether it works <strong>natively</strong>, needs a <strong>plugin or dongle</strong>, or is <strong>not supported</strong>, for your protocol (Zigbee, Wi-Fi, Matter) and the hub you already run (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa or Apple Home).',
		answerCta: 'Open the table',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'Filter the table by your current hub and read the vendor page before you buy: a Wi-Fi Shelly module does not join a Zigbee mesh.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Read also',
		faqExtra: {
			question: 'Does a Wi-Fi Shelly module use Zigbee?',
			answer:
				'No — Shelly Gen3/Plus run on local Wi-Fi; Zigbee applies to Sonoff, Aqara and sensors on ZHA or Zigbee2MQTT.',
		},
		readAlso: [
			{
				href: '/ca/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
				title: 'Zigbee error codes',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/ca/smart-home/home-assistant-vs-homey-pro/',
				title: 'Home Assistant vs Homey Pro',
			},
			{
				href: '/ca/smart-home/zigbee-coverage-simulator/',
				title: 'Zigbee coverage simulator',
			},
		],
	},
	nl: {
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'Deze <strong>interactieve matrix</strong> laat per Shelly-, Sonoff-, Aqara- of Tuya-apparaat zien of het <strong>native</strong>, via een <strong>plugin of stick</strong> of <strong>helemaal niet</strong> werkt met uw protocol (Zigbee, Wi-Fi, Matter) en hub (ZHA, Zigbee2MQTT, Homey, Jeedom, Alexa of Apple Home).',
		answerCta: 'Open de tabel',
		answerCtaHash: '#cmx-matrice',
		conclusionTitle: 'Onze conclusie',
		conclusionHtml:
			'Filter op uw hub en lees de fabrikantpagina vóór u bestelt: een Shelly-module over Wi-Fi wordt geen Zigbee-router in het mesh.',
		faqTitle: 'FAQ',
		readAlsoTitle: 'Lees ook',
		faqExtra: {
			question: 'Gebruikt een Wi-Fi Shelly-module Zigbee?',
			answer: 'Nee — Shelly Gen3/Plus draaien op lokaal Wi-Fi; Zigbee gaat over Sonoff, Aqara en ZHA-/Z2M-sensoren.',
		},
		readAlso: [
			{
				href: '/nl/smart-home/foutcodes-zigbee-home-assistant-shelly/',
				title: 'Zigbee-foutcodes',
				image: '/images/products/sonoff-zbdongle-e.webp',
			},
			{
				href: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
				title: 'Zigbee-bereik testen',
			},
			{
				href: '/nl/smart-home/',
				title: 'Smart home overzicht',
			},
		],
	},
};

requireShellLocales('COMPAT_TOOL_SHELL', COMPAT_TOOL_SHELL, ['fr', 'en', 'uk', 'ca', 'de', 'it', 'es', 'nl']);
