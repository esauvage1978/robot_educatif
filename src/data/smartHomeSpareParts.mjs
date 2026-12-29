import { amazonSearchUrl, shellyUrl } from '../lib/amazonAffiliate.mjs';

/** @param {'fr'|'en'|'de'|'it'|'es'} lang */
export function sparePartsRows(lang) {
	return [
		{
			category: {
				fr: 'Alimentation Raspberry Pi 5 (27 W)',
				en: 'Raspberry Pi 5 PSU (27 W)',
				de: 'Raspberry Pi 5 Netzteil (27 W)',
				it: 'Alimentatore Raspberry Pi 5 (27 W)',
				es: 'Fuente Raspberry Pi 5 (27 W)',
			},
			official: { fr: 'Officielle 27 W USB-C (~15 €)', en: 'Official 27 W USB-C (~£15)', de: 'Offiziell 27 W USB-C (~15 €)', it: 'Ufficiale 27 W USB-C (~15 €)', es: 'Oficial 27 W USB-C (~15 €)' },
			compat: { fr: 'USB-C PD 5 V/5 A certifiée (~9–12 €)', en: 'Certified 5 V/5 A USB-C PD (~£9–12)', de: 'USB-C PD 5 V/5 A (~9–12 €)', it: 'USB-C PD 5 V/5 A (~9–12 €)', es: 'USB-C PD 5 V/5 A (~9–12 €)' },
			note: {
				fr: 'Évitez les chargeurs téléphone 18 W : sous-alimentation = reboots.',
				en: 'Skip 18 W phone chargers — undervoltage causes reboots.',
				de: 'Keine 18-W-Handyladegeräte — Unterspannung.',
				it: 'Evitate caricabatterie da 18 W.',
				es: 'Evitad cargadores de 18 W.',
			},
			links: [
				{ label: { fr: 'Recherche alim 27 W Pi 5', en: 'Pi 5 27 W PSU search', de: 'Netzteil Pi 5', it: 'Alimentatore Pi 5', es: 'Fuente Pi 5' }, url: amazonSearchUrl(lang, 'Raspberry Pi 5 power supply 27W') },
			],
		},
		{
			category: {
				fr: 'Dongle Zigbee USB',
				en: 'Zigbee USB coordinator',
				de: 'Zigbee USB Coordinator',
				it: 'Coordinatore Zigbee USB',
				es: 'Coordinador Zigbee USB',
			},
			official: { fr: 'Home Assistant Connect ZBT-2 (~55 €)', en: 'Home Assistant Connect ZBT-2 (~£55)', de: 'Connect ZBT-2 (~55 €)', it: 'Connect ZBT-2 (~55 €)', es: 'Connect ZBT-2 (~55 €)' },
			compat: { fr: 'SONOFF ZBDongle-E (~25 €)', en: 'SONOFF ZBDongle-E (~£25)', de: 'SONOFF ZBDongle-E (~25 €)', it: 'SONOFF ZBDongle-E (~25 €)', es: 'SONOFF ZBDongle-E (~25 €)' },
			note: {
				fr: 'Même puce Silicon Labs sur beaucoup de modèles ; flashez le firmware adapté (Ember / zStack).',
				en: 'Flash Ember or zStack firmware per stick model.',
				de: 'Firmware Ember oder zStack je nach Modell.',
				it: 'Firmware Ember o zStack secondo modello.',
				es: 'Firmware Ember o zStack según modelo.',
			},
			links: [
				{ label: { fr: 'SONOFF ZBDongle-E', en: 'SONOFF ZBDongle-E', de: 'SONOFF ZBDongle-E', it: 'SONOFF ZBDongle-E', es: 'SONOFF ZBDongle-E' }, url: amazonSearchUrl(lang, 'SONOFF ZBDongle-E') },
			],
		},
		{
			category: {
				fr: 'Sonde température DS18B20 / BME280',
				en: 'DS18B20 / BME280 sensors',
				de: 'DS18B20 / BME280 Sensoren',
				it: 'Sensori DS18B20 / BME280',
				es: 'Sensores DS18B20 / BME280',
			},
			official: { fr: 'Module Adafruit / Pimoroni (~8–15 €)', en: 'Adafruit / Pimoroni module (~£8–15)', de: 'Adafruit Modul (~8–15 €)', it: 'Modulo Adafruit (~8–15 €)', es: 'Módulo Adafruit (~8–15 €)' },
			compat: { fr: 'Lot 5× DS18B20 étanches (~12 €)', en: 'Pack of 5 waterproof DS18B20 (~£12)', de: '5× DS18B20 wasserdicht (~12 €)', it: 'Pack 5 DS18B20 (~12 €)', es: 'Pack 5 DS18B20 (~12 €)' },
			note: {
				fr: 'Vérifiez résistance pull-up 4,7 kΩ sur bus 1-Wire.',
				en: 'Use 4.7 kΩ pull-up on 1-Wire bus.',
				de: '4,7-kΩ-Pull-up am 1-Wire-Bus.',
				it: 'Pull-up 4,7 kΩ sul bus 1-Wire.',
				es: 'Pull-up 4,7 kΩ en bus 1-Wire.',
			},
			links: [
				{ label: { fr: 'BME280 module', en: 'BME280 module', de: 'BME280 Modul', it: 'Modulo BME280', es: 'Módulo BME280' }, url: amazonSearchUrl(lang, 'BME280 module I2C') },
				{ label: { fr: 'DS18B20', en: 'DS18B20', de: 'DS18B20', it: 'DS18B20', es: 'DS18B20' }, url: amazonSearchUrl(lang, 'DS18B20 waterproof') },
			],
		},
		{
			category: {
				fr: 'Câbles Dupont / RJ25 mBot',
				en: 'Dupont / mBot RJ25 cables',
				de: 'Dupont- / mBot-RJ25-Kabel',
				it: 'Cavi Dupont / RJ25 mBot',
				es: 'Cables Dupont / RJ25 mBot',
			},
			official: { fr: 'Pack Makeblock RJ25 (~12 €)', en: 'Makeblock RJ25 pack (~£12)', de: 'Makeblock RJ25 (~12 €)', it: 'Pack Makeblock RJ25 (~12 €)', es: 'Pack Makeblock RJ25 (~12 €)' },
			compat: { fr: 'Fils Dupont M-M 20 cm (~4 €)', en: 'Dupont M-M 20 cm (~£4)', de: 'Dupont M-M (~4 €)', it: 'Dupont M-M (~4 €)', es: 'Dupont M-M (~4 €)' },
			note: {
				fr: 'RJ25 Makeblock = broches réordonnées : ne pas brancher un capteur Arduino brut sans adaptateur.',
				en: 'Makeblock RJ25 pinout differs — don’t plug raw Arduino sensors without adapter.',
				de: 'RJ25-Pinbelegung beachten.',
				it: 'Pinout RJ25 Makeblock specifico.',
				es: 'Pinout RJ25 específico de Makeblock.',
			},
			links: [
				{ label: { fr: 'Câbles RJ25 Makeblock', en: 'Makeblock RJ25 cables', de: 'Makeblock RJ25', it: 'Cavi RJ25 Makeblock', es: 'Cables RJ25 Makeblock' }, url: amazonSearchUrl(lang, 'Makeblock RJ25 cable') },
				{ label: { fr: 'Servomoteur micro SG90', en: 'SG90 micro servo', de: 'SG90 Servo', it: 'Servo SG90', es: 'Servo SG90' }, url: amazonSearchUrl(lang, 'SG90 micro servo') },
			],
		},
		{
			category: {
				fr: 'Relais / modules Shelly',
				en: 'Shelly relays',
				de: 'Shelly Relais',
				it: 'Relè Shelly',
				es: 'Relés Shelly',
			},
			official: { fr: 'Shelly 1 Mini Gen3 (~15 €)', en: 'Shelly 1 Mini Gen3 (~£15)', de: 'Shelly 1 Mini Gen3 (~15 €)', it: 'Shelly 1 Mini Gen3 (~15 €)', es: 'Shelly 1 Mini Gen3 (~15 €)' },
			compat: { fr: 'Sonoff MINIR4 Wi-Fi (~9 €) — autre écosystème', en: 'Sonoff MINIR4 Wi-Fi (~£9) — different stack', de: 'Sonoff MINIR4 (~9 €)', it: 'Sonoff MINIR4 (~9 €)', es: 'Sonoff MINIR4 (~9 €)' },
			note: {
				fr: 'Shelly : API locale et intégration HA native. Lien vers la boutique officielle Shelly.',
				en: 'Shelly: local API and native HA. Link to the official Shelly store.',
				de: 'Shelly: lokale API.',
				it: 'Shelly: API locale.',
				es: 'Shelly: API local.',
			},
			links: [{ label: { fr: 'Shelly FR', en: 'Shelly store', de: 'Shelly Shop', it: 'Shelly shop', es: 'Shelly tienda' }, url: shellyUrl('/products/shelly-1-mini-gen3') }],
		},
		{
			category: {
				fr: 'Batteries / piles mBot & Arduino',
				en: 'mBot & Arduino batteries',
				de: 'mBot & Arduino Batterien',
				it: 'Batterie mBot & Arduino',
				es: 'Pilas mBot & Arduino',
			},
			official: { fr: 'Pack piles Makeblock (~8 €)', en: 'Makeblock battery pack (~£8)', de: 'Makeblock Akku (~8 €)', it: 'Batteria Makeblock (~8 €)', es: 'Batería Makeblock (~8 €)' },
			compat: { fr: '4× AA rechargeables Eneloop (~12 €)', en: '4× Eneloop AA (~£12)', de: '4× Eneloop AA (~12 €)', it: '4× Eneloop AA (~12 €)', es: '4× Eneloop AA (~12 €)' },
			note: {
				fr: 'Pour mBot classique : 4× AA ; évitez alcalines bon marché (chute de tension = resets).',
				en: 'Classic mBot uses 4× AA; avoid cheap alkalines (voltage sag).',
				de: '4× AA, gute NiMH verwenden.',
				it: '4× AA NiMH di qualità.',
				es: '4× AA NiMH de calidad.',
			},
			links: [
				{ label: { fr: 'Elegoo kit Arduino', en: 'Elegoo Arduino kit', de: 'Elegoo Arduino Kit', it: 'Kit Elegoo Arduino', es: 'Kit Elegoo Arduino' }, url: amazonSearchUrl(lang, 'Elegoo Arduino kit') },
				{ label: { fr: 'Makeblock mBot', en: 'Makeblock mBot', de: 'Makeblock mBot', it: 'Makeblock mBot', es: 'Makeblock mBot' }, url: amazonSearchUrl(lang, 'Makeblock mBot') },
			],
		},
	];
}

export const SPARE_PARTS_META = {
	fr: {
		title: 'Pièces détachées & capteurs domotique / robotique : officiel vs compatible',
		description:
			'Où trouver alimentations Pi 5 27 W, dongles Zigbee, DS18B20, BME280, câbles RJ25 mBot, relais Shelly/Sonoff : prix constructeur vs alternatives fiables et liens affiliés.',
		intro:
			'Nous comparons le prix constructeur (ou officiel) à des équivalents compatibles testés par la communauté — sans sacrifier la sécurité électrique. Liens vers des revendeurs partenaires ; prix indicatifs octobre 2026.',
		table: { cat: 'Catégorie', official: 'Prix constructeur', compat: 'Compatible vérifié', note: 'Note fiabilité' },
	},
	en: {
		title: 'Spare parts & sensors: official vs budget-compatible (smart home & robotics)',
		description:
			'Pi 5 27 W PSU, Zigbee dongles, DS18B20, BME280, mBot RJ25 cables, Shelly relays — official vs verified compatible prices and affiliate links.',
		intro:
			'We compare official pricing with community-trusted alternatives. Amazon affiliate tags per locale; indicative prices October 2026.',
		table: { cat: 'Category', official: 'Official price', compat: 'Verified compatible', note: 'Reliability note' },
	},
	de: {
		title: 'Ersatzteile & Sensoren: Original vs günstige kompatible Alternativen',
		description:
			'Pi-5-Netzteil, Zigbee-Stick, DS18B20, BME280, mBot-Kabel, Shelly — Preisvergleich mit Affiliate-Links.',
		intro:
			'Vergleich Herstellerpreis vs bewährte Alternativen. Preise Oktober 2026, Affiliate-Links.',
		table: { cat: 'Kategorie', official: 'Hersteller', compat: 'Kompatible Alternative', note: 'Hinweis' },
	},
	it: {
		title: 'Ricambi e sensori: originale vs compatibile economico',
		description:
			'Alimentatore Pi 5, dongle Zigbee, DS18B20, BME280, cavi mBot, Shelly — confronto prezzi e link affiliati.',
		intro:
			'Prezzi indicativi ottobre 2026. Link Amazon.it affiliati.',
		table: { cat: 'Categoria', official: 'Prezzo ufficiale', compat: 'Compatibile verificato', note: 'Nota' },
	},
	es: {
		title: 'Repuestos y sensores: oficial vs compatible económico',
		description:
			'Fuente Pi 5, dongle Zigbee, DS18B20, BME280, cables mBot, Shelly — comparativa de precios y enlaces afiliados.',
		intro:
			'Precios orientativos octubre 2026. Enlaces Amazon.es afiliados.',
		table: { cat: 'Categoría', official: 'Precio oficial', compat: 'Compatible verificado', note: 'Nota' },
	},
};

/** Textes UI du composant SparePartsContent (hors intro/table déjà dans SPARE_PARTS_META). */
export const SPARE_PARTS_UI = {
	fr: {
		tocTitle: 'Sommaire',
		tocTable: 'Tableau comparatif',
		tocTips: 'Conseils d’achat',
		tocLinks: 'Guides liés',
		altDongle: 'Clé USB Zigbee SONOFF ZBDongle-E',
		altPi: 'Raspberry Pi 5 et alimentation USB-C 27 W',
		readTime: '5 min (lecture)',
		tools: 'Navigateur',
		hTable: 'Officiel vs compatible : tableau',
		hTips: 'Comment choisir sans se tromper de référence',
		tip1:
			'Vérifiez la tension (230 V), la présence du neutre et la compatibilité firmware avant d’acheter un relais ou une alimentation. Pour les clés Zigbee, le firmware doit correspondre au modèle (Ember / zStack) : voir le',
		tip1Link: 'comparatif des dongles',
		tip2: 'Pour croiser Home Assistant, Homey et Matter :',
		tip2Link: 'matrice de compatibilité',
		hLinks: 'Guides liés',
		linkErrors: 'Codes erreurs & dépannage',
		linkDongle: 'Meilleur dongle Zigbee',
		linkDiag: 'Diagnostic par symptôme',
		roboticsLead: 'Robotique : pour les erreurs de téléversement mBlock / Arduino, voir aussi',
		roboticsLink: 'dépannage mBlock & mBot',
	},
	en: {
		tocTitle: 'On this page',
		tocTable: 'Comparison table',
		tocTips: 'Buying tips',
		tocLinks: 'Related guides',
		altDongle: 'SONOFF ZBDongle-E Zigbee USB coordinator',
		altPi: 'Raspberry Pi 5 board with USB-C power supply',
		readTime: '5 min read',
		tools: 'Web browser',
		hTable: 'Official vs budget-compatible',
		hTips: 'How to avoid ordering the wrong part',
		tip1:
			'Match mains voltage, plug type and firmware before buying relays or PSUs. For Zigbee coordinators, flash the right firmware — see our',
		tip1Link: 'Zigbee dongle comparison',
		tip2: 'Cross-check Home Assistant, Homey and Matter with our',
		tip2Link: 'compatibility matrix',
		hLinks: 'Related guides',
		linkErrors: 'Error codes & troubleshooting',
		linkDongle: 'Best Zigbee dongle',
		linkDiag: null,
		roboticsLead: 'Robotics: for mBlock / Arduino upload errors, see',
		roboticsLink: 'mBlock & mBot troubleshooting',
	},
	de: {
		tocTitle: 'Inhalt',
		tocTable: 'Vergleichstabelle',
		tocTips: 'Kauftipps',
		tocLinks: 'Weiterführende Guides',
		altDongle: 'SONOFF ZBDongle-E Zigbee-USB-Stick',
		altPi: 'Raspberry Pi 5 mit USB-C-Netzteil',
		readTime: '5 Min. Lesezeit',
		tools: 'Browser',
		hTable: 'Original vs günstig: Übersicht',
		hTips: 'Worauf Sie bei Ersatzteilen achten sollten',
		tip1:
			'Prüfen Sie Spannung (230 V in DE/AT/CH), Stecker und Firmware-Kompatibilität, bevor Sie ein Relais oder Netzteil tauschen. Bei Zigbee-Sticks gilt: Ember- oder zStack-Firmware zum Modell passend flashen — siehe unseren',
		tip1Link: 'Zigbee-Stick-Vergleich',
		tip2: 'Für Home Assistant, Homey oder Matter: unsere',
		tip2Link: 'Kompatibilitätsmatrix',
		hLinks: 'Weiterführende Guides',
		linkErrors: 'Fehlercodes & Störungen (Zigbee, Shelly, HA)',
		linkDongle: 'Bester Zigbee-Stick für Home Assistant',
		linkDiag: null,
		roboticsLead: null,
		roboticsLink: null,
	},
	it: {
		tocTitle: 'Sommario',
		tocTable: 'Tabella comparativa',
		tocTips: 'Consigli d’acquisto',
		tocLinks: 'Guide correlate',
		altDongle: 'Chiavetta USB Zigbee SONOFF ZBDongle-E',
		altPi: 'Raspberry Pi 5 con alimentatore USB-C 27 W',
		readTime: '5 min di lettura',
		tools: 'Browser',
		hTable: 'Originale vs compatibile: tabella',
		hTips: 'Come evitare di ordinare il ricambio sbagliato',
		tip1:
			'Verificate tensione (230 V), presa e compatibilità firmware prima di comprare relè o alimentatori. Per le chiavette Zigbee, il firmware deve corrispondere al modello (Ember / zStack): vedi il',
		tip1Link: 'confronto chiavette Zigbee',
		tip2: 'Per incrociare Home Assistant, Homey e Matter:',
		tip2Link: 'matrice di compatibilità',
		hLinks: 'Guide correlate',
		linkErrors: 'Codici errore e risoluzione (Zigbee, Shelly, HA)',
		linkDongle: 'Miglior chiavetta Zigbee per Home Assistant',
		linkDiag: null,
		roboticsLead: null,
		roboticsLink: null,
	},
	es: {
		tocTitle: 'Índice',
		tocTable: 'Tabla comparativa',
		tocTips: 'Consejos de compra',
		tocLinks: 'Guías relacionadas',
		altDongle: 'Coordinador USB Zigbee SONOFF ZBDongle-E',
		altPi: 'Raspberry Pi 5 con fuente USB-C 27 W',
		readTime: '5 min de lectura',
		tools: 'Navegador',
		hTable: 'Oficial vs compatible: tabla',
		hTips: 'Cómo no pedir la pieza equivocada',
		tip1:
			'Comprueba tensión (230 V), tipo de enchufe y firmware antes de comprar relés o fuentes. En coordinadores Zigbee, flashea el firmware correcto (Ember / zStack): mira la',
		tip1Link: 'comparativa de dongles Zigbee',
		tip2: 'Para cruzar Home Assistant, Homey y Matter:',
		tip2Link: 'matriz de compatibilidad',
		hLinks: 'Guías relacionadas',
		linkErrors: 'Códigos de error y solución (Zigbee, Shelly, HA)',
		linkDongle: 'Mejor dongle Zigbee para Home Assistant',
		linkDiag: null,
		roboticsLead: null,
		roboticsLink: null,
	},
};

export const SPARE_PARTS_MBLOCK_HREF = {
	fr: '/mblock-depannage-codes-erreurs-mbot-arduino/',
	en: '/en/mblock-arduino-upload-errors/',
};

const SPARE_READ_ALSO = {
	fr: [
		{
			href: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
			title: 'Matrice compatibilité',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
			title: 'Meilleur dongle Zigbee',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			href: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
			title: 'Codes erreurs HA',
			image: '/images/products/tapo-p110.webp',
		},
	],
	en: [
		{
			href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
			title: 'Compatibility matrix',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
			title: 'Best Zigbee dongle',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			href: '/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
			title: 'Error codes',
			image: '/images/products/tapo-p110.webp',
		},
	],
	de: [
		{
			href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/',
			title: 'Kompatibilitätsmatrix',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
			title: 'Zigbee-Stick',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/de/smart-home/fehlercodes-stoerungen-zigbee-home-assistant-shelly/',
			title: 'Fehlercodes',
			image: '/images/products/tapo-p110.webp',
		},
	],
	it: [
		{
			href: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/',
			title: 'Matrice compatibilità',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
			title: 'Chiavetta Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/it/domotica/codici-errore-risoluzione-zigbee-home-assistant-shelly/',
			title: 'Codici errore',
			image: '/images/products/tapo-p110.webp',
		},
	],
	es: [
		{
			href: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/',
			title: 'Matriz de compatibilidad',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
			title: 'Dongle Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/',
			title: 'Códigos de error',
			image: '/images/products/tapo-p110.webp',
		},
	],
};

/** @param {'fr'|'en'|'de'|'it'|'es'} lang */
export function sparePartsToolShell(lang) {
	const fr = lang === 'fr';
	const matrix =
		lang === 'fr'
			? '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/'
			: lang === 'de'
				? '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/'
				: lang === 'it'
					? '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/'
					: lang === 'es'
						? '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/'
						: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/';
	return {
		answerTitle: fr ? 'La réponse en 30 secondes' : 'The answer in 30 seconds',
		answerHtml: fr
			? `Pour une <strong>maison connectée économique</strong>, privilégiez pièces <strong>compatibles</strong> (dongle SONOFF, alim Pi 27 W, capteurs I2C) plutôt que références surfacturées. Croisez avec la <a href="${matrix}">matrice de compatibilité</a> avant achat.`
			: `Use <strong>compatible</strong> Zigbee dongles, Pi 27 W PSUs and I2C sensors to save money — check the <a href="${matrix}">compatibility matrix</a> first.`,
		answerCta: '#sp-table',
		pointsTitle: fr ? 'Les points à vérifier avant d’acheter' : 'Points to check',
		pointsIntro: fr ? 'Pièces détachées : trois risques fréquents.' : 'Three spare-part pitfalls.',
		points: [
			{
				icon: 'ti-target',
				title: fr ? 'Alimentation' : 'Power',
				text: fr ? 'Pi 5 = 27 W ; dongle USB loin du Wi-Fi 2,4 GHz.' : 'Pi 5 needs 27 W; keep dongle off USB 3.0 noise.',
			},
			{
				icon: 'ti-zigbee',
				title: fr ? 'Firmware radio' : 'Radio',
				text: fr ? 'Un dongle = un stack (ZHA ou Zigbee2MQTT).' : 'One coordinator per home (ZHA or Zigbee2MQTT).',
			},
			{
				icon: 'ti-home',
				title: fr ? 'Matrice' : 'Matrix',
				text: `<a href="${matrix}">${fr ? 'Compatibilité HA / Homey' : 'Compatibility matrix'}</a>`,
			},
		],
		conclusionTitle: fr ? 'Notre conclusion' : 'Conclusion',
		conclusionHtml: fr
			? 'Les pièces compatibles tiennent une installation Home Assistant si vous respectez l’alimentation, un seul dongle Zigbee et la matrice de compatibilité. Le tableau ci-dessous reprend officiel vs alternatives.'
			: 'Compatible parts work if power, one dongle and the matrix are respected. See the table below for official vs alternatives.',
		faqTitle: fr ? 'Questions fréquentes' : 'FAQ',
		readAlsoTitle: fr ? 'À lire aussi' : 'Read also',
		readAlso: SPARE_READ_ALSO[lang] || SPARE_READ_ALSO.en,
	};
}
