import { COMPAT_AFFILIATE } from './smartHomeCompat.mjs';
import { SMART_HOME_TOOL_PATHS } from '../lib/smartHomeToolPaths.mjs';

export const COVERAGE_PAGE_PATHS = {
	fr: '/domotique/simulateur-couverture-zigbee/',
	en: '/en/smart-home/zigbee-coverage-simulator/',
	uk: '/en/smart-home/zigbee-coverage-simulator/',
	ca: '/en/smart-home/zigbee-coverage-simulator/',
	de: '/de/smart-home/zigbee-reichweiten-simulator/',
	es: '/es/domotica/simulador-cobertura-zigbee/',
	it: '/it/domotica/simulatore-copertura-zigbee/',
	nl: '/en/smart-home/zigbee-coverage-simulator/',
};

const hubFr = '/domotique/';
const guides = {
	fr: {
		dongle: '/domotique/meilleur-dongle-zigbee-home-assistant/',
		plugs: '/domotique/prise-connectee-zigbee-home-assistant/',
		protocols: '/domotique/protocoles-domotique-zigbee-wifi-thread-matter/',
		z2m: '/domotique/home-assistant-zigbee2mqtt-ou-zha/',
	},
	en: {
		dongle: '/en/smart-home/best-zigbee-dongle-home-assistant/',
		plugs: '/en/smart-home/smart-plugs-uk-us/',
		protocols: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/',
		z2m: '/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
	},
	de: {
		dongle: '/de/smart-home/bester-zigbee-stick-home-assistant/',
		plugs: '/de/smart-home/smarte-steckdosen/',
		protocols: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/',
		z2m: '/de/smart-home/home-assistant-zigbee2mqtt-oder-zha/',
	},
	it: {
		dongle: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
		plugs: '/it/domotica/prese-smart/',
		protocols: '/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/',
		z2m: '/it/domotica/home-assistant-zigbee2mqtt-o-zha/',
	},
	es: {
		dongle: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
		plugs: '/es/domotica/enchufes-inteligentes/',
		protocols: '/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/',
		z2m: '/es/domotica/home-assistant-zigbee2mqtt-o-zha/',
	},
	nl: {
		dongle: '/en/smart-home/best-zigbee-dongle-home-assistant/',
		plugs: '/en/smart-home/smart-plugs-uk-us/',
		protocols: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/',
		z2m: '/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/',
	},
};

function aff(lang) {
	return COMPAT_AFFILIATE[lang === 'uk' || lang === 'ca' ? 'en' : lang] || COMPAT_AFFILIATE.en;
}

const PAGE_FR = {
	title: 'Simulateur de couverture Zigbee, Thread, Wi-Fi et Z-Wave',
	description:
		'Plan interactif : cartographiez la couverture radio (dBm, LQI), tracez vos murs, placez coordinateur et prises routeurs, recevez une suggestion d’emplacement pour un répéteur.',
	hubLabel: 'Domotique',
	tocSimulator: 'Simulateur',
	tocLearn: 'Comprendre dBm et LQI',
	tocFaq: 'FAQ',
	intro:
		'Ce simulateur estime la qualité du signal sur un plan en 2D, en tenant compte de la distance, des murs et du maillage Zigbee / Thread / Z-Wave (prises sur secteur) ou des répéteurs Wi-Fi. Les valeurs restent indicatives : mesurez toujours sur le terrain avec la carte réseau ZHA, Zigbee2MQTT ou votre box Wi-Fi.',
	learnTitle: 'Lire les indicateurs',
	learnBlocks: [
		{
			title: 'dBm et LQI',
			body: 'Le dBm mesure la puissance reçue (plus la valeur est proche de 0, plus le signal est fort). Sur Zigbee, le LQI (0–255) résume la qualité du lien ; en dessous de ~80, les commandes deviennent aléatoires.',
		},
		{
			title: 'Coordinateur, routeur, end-device',
			body: 'Le coordinateur (dongle USB ou box) forme le réseau. Les appareils sur secteur (prises, modules) sont des routeurs : ils relaient le signal. Les capteurs sur pile sont des end-devices : ils ne répètent pas — placez-les dans une zone déjà couverte.',
		},
		{
			title: 'Conseils pratiques',
			body: 'Éloignez la clé Zigbee des ports USB 3.0 (rallonge USB 0,5–1 m). Sur le 2,4 GHz, évitez le même canal Wi-Fi que Zigbee/Thread (souvent canaux 15–20 pour Zigbee en Europe).',
		},
	],
	productsTitle: 'Matériel pour étendre le maillage',
	productsIntro:
		'Une prise Zigbee alimentée en permanence agit comme routeur. Pour le coordinateur, privilégiez un dongle sur rallonge.',
	productLinks: (lang) => {
		const g = guides[lang] || guides.fr;
		const a = aff(lang);
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Guide prises connectées Zigbee' },
			{ href: g.dongle, label: 'Comparatif dongles Zigbee' },
		];
	},
	faq: [
		{
			question: 'Les pourcentages de couverture sont-ils garantis ?',
			answer:
				'Non. Le modèle applique une atténuation réaliste par matériau, mais ne remplace pas une mesure dans votre logement (carte Zigbee ZHA/Z2M, ping Wi-Fi, etc.).',
		},
		{
			question: 'Pourquoi mon capteur sur pile ne « relaie » pas ?',
			answer:
				'Les end-devices économisent l’énergie et ne routent pas les paquets. Seuls le coordinateur et les appareils sur secteur (routeurs) étendent le mesh.',
		},
		{
			question: 'Wi-Fi 5 GHz traverse-t-il mieux les murs ?',
			answer:
				'Non, c’est l’inverse : le 5 GHz est plus atténué par les cloisons. Le simulateur applique une perte murale plus forte qu’en 2,4 GHz.',
		},
		{
			question: 'Z-Wave 868 MHz est-il plus performant en France ?',
			answer:
				'En intérieur, la bande 868 MHz se propage souvent mieux à distance égale, mais l’écosystème et le débit sont différents de Zigbee. Comparez les protocoles avant d’acheter.',
		},
	],
};

const PAGE_EN = {
	title: 'Zigbee, Thread, Wi-Fi and Z-Wave coverage simulator',
	description:
		'Interactive floor plan: estimate signal (dBm, LQI), draw walls, place your coordinator and mains-powered routers, get a suggested repeater spot.',
	hubLabel: 'Smart home',
	tocSimulator: 'Simulator',
	tocLearn: 'Understanding dBm and LQI',
	tocFaq: 'FAQ',
	intro:
		'This tool estimates indoor signal on a 2D plan using distance, wall materials and mesh routing (Zigbee, Thread, Z-Wave mains devices) or Wi-Fi repeaters. Treat results as a guide only — confirm with your real network map in ZHA, Zigbee2MQTT or your router app.',
	learnTitle: 'How to read the map',
	learnBlocks: [
		{
			title: 'dBm and LQI',
			body: 'dBm is received power (closer to 0 is stronger). On Zigbee, LQI (0–255) summarises link quality; below ~80, commands become unreliable.',
		},
		{
			title: 'Coordinator, router, end-device',
			body: 'The coordinator (USB stick or hub) starts the network. Mains-powered plugs and modules are routers. Battery sensors are end-devices — they do not repeat; place them where coverage already exists.',
		},
		{
			title: 'Practical tips',
			body: 'Keep the Zigbee stick away from USB 3.0 ports (use a 0.5–1 m extension). On 2.4 GHz, separate Wi-Fi and Zigbee/Thread channels where possible.',
		},
	],
	productsTitle: 'Gear to extend the mesh',
	productsIntro: 'A permanently powered Zigbee plug works as a router. Use a USB extension for the coordinator.',
	productLinks: (lang) => {
		const g = guides[lang] || guides.en;
		const a = aff(lang);
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Smart plug guide' },
			{ href: g.dongle, label: 'Best Zigbee dongles' },
		];
	},
	faq: [
		{
			question: 'Are the coverage percentages exact?',
			answer: 'No. Wall loss values are realistic but simplified. Always validate with your live mesh or Wi-Fi survey.',
		},
		{
			question: 'Why doesn’t my battery sensor relay the signal?',
			answer: 'End-devices save power and do not route traffic. Only mains-powered routers extend the mesh.',
		},
		{
			question: 'Does 5 GHz Wi-Fi penetrate walls better?',
			answer: 'No — 5 GHz is usually weaker through walls. The simulator applies higher wall loss than on 2.4 GHz.',
		},
		{
			question: 'Is Z-Wave better than Zigbee?',
			answer: '868 MHz can propagate well indoors, but ecosystems differ. Compare protocols before buying devices.',
		},
	],
};

const PAGE_DE = {
	...PAGE_EN,
	title: 'Zigbee-, Thread-, WLAN- und Z-Wave-Reichweiten-Simulator',
	description:
		'Interaktiver Grundriss: Signal (dBm, LQI) schätzen, Wände zeichnen, Koordinator und Router-Steckdosen platzieren, Repeater-Vorschlag erhalten.',
	hubLabel: 'Smart Home',
	tocLearn: 'dBm und LQI verstehen',
	intro:
		'Dieses Tool schätzt die Abdeckung in 2D anhand von Distanz, Wandmaterial und Mesh (Zigbee, Thread, Z-Wave mit Netzstrom) oder WLAN-Repeatern. Messen Sie immer mit der echten Netzwerkkarte (ZHA, Zigbee2MQTT, Router-App).',
	learnTitle: 'Karte lesen',
	learnBlocks: [
		{
			title: 'dBm und LQI',
			body: 'dBm ist die empfangene Leistung (näher an 0 = stärker). Bei Zigbee fasst LQI (0–255) die Linkqualität zusammen; unter ~80 werden Befehle unzuverlässig.',
		},
		{
			title: 'Koordinator, Router, Endgerät',
			body: 'Der Koordinator (USB-Stick oder Hub) startet das Netz. Geräte am Netzstrom sind Router. Batterie-Sensoren sind Endgeräte und wiederholen nicht.',
		},
		{
			title: 'Praxis',
			body: 'Zigbee-Stick von USB 3.0 entfernen (Verlängerungskabel). WLAN- und Zigbee-Kanäle auf 2,4 GHz möglichst trennen.',
		},
	],
	productsTitle: 'Hardware für ein stabileres Mesh',
	productsIntro: 'Eine dauerhaft eingeschaltete Zigbee-Steckdose fungiert als Router.',
	productLinks: (lang) => {
		const g = guides.de;
		const a = aff('de');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Smarte Steckdosen' },
			{ href: g.dongle, label: 'Zigbee-Sticks im Vergleich' },
		];
	},
	faq: [
		{
			question: 'Sind die Prozentwerte exakt?',
			answer: 'Nein. Das Modell ist vereinfacht — mit ZHA/Zigbee2MQTT oder WLAN-Tool nachmessen.',
		},
		{
			question: 'Warum wiederholt mein Batteriesensor nicht?',
			answer: 'Endgeräte sparen Energie und routen nicht. Nur netzbetriebene Router erweitern das Mesh.',
		},
		{
			question: 'Durchdringt 5-GHz-WLAN Wände besser?',
			answer: 'Nein, 5 GHz wird stärker gedämpft. Der Simulator rechnet höhere Wandverluste als bei 2,4 GHz.',
		},
		{
			question: 'Ist Z-Wave besser als Zigbee?',
			answer: '868 MHz kann innen gut reichen, Ökosysteme unterscheiden sich. Protokolle vergleichen vor dem Kauf.',
		},
	],
};

const PAGE_ES = {
	...PAGE_EN,
	title: 'Simulador de cobertura Zigbee, Thread, Wi-Fi y Z-Wave',
	description:
		'Plano interactivo: estima señal (dBm, LQI), dibuja paredes, coloca coordinador y repetidores, sugerencia de emplazamiento.',
	hubLabel: 'Domótica',
	tocLearn: 'Entender dBm y LQI',
	intro:
		'Herramienta orientativa para interiores: distancia, materiales y malla (Zigbee, Thread, Z-Wave con corriente) o repetidores Wi-Fi. Confirme con el mapa real en ZHA, Zigbee2MQTT o la app del router.',
	productsTitle: 'Material para ampliar la malla',
	productLinks: (lang) => {
		const g = guides.es;
		const a = aff('es');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Enchufes inteligentes' },
			{ href: g.dongle, label: 'Mejores dongles Zigbee' },
		];
	},
};

const PAGE_IT = {
	...PAGE_EN,
	title: 'Simulatore copertura Zigbee, Thread, Wi-Fi e Z-Wave',
	description:
		'Planimetria interattiva: stima segnale (dBm, LQI), pareti, coordinatore e prese router, suggerimento posizione ripetitore.',
	hubLabel: 'Domotica',
	tocLearn: 'dBm e LQI',
	intro:
		'Stima in 2D con distanza, muri e mesh (Zigbee, Thread, Z-Wave su corrente) o ripetitori Wi-Fi. Verificate sempre con la mappa rete ZHA/Zigbee2MQTT.',
	productsTitle: 'Hardware per estendere la mesh',
	productLinks: () => {
		const g = guides.it;
		const a = aff('it');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Guide prese smart' },
			{ href: g.dongle, label: 'Chiavette Zigbee a confronto' },
		];
	},
};

const PAGE_NL = {
	...PAGE_EN,
	title: 'Zigbee-bereiksimulator (Thread, Wi-Fi, Z-Wave)',
	description:
		'Interactieve plattegrond: signaal (dBm, LQI), muren tekenen, coördinator en router-stopcontacten, suggestie voor een repeater.',
	hubLabel: 'Domotica',
	tocLearn: 'dBm en LQI',
	intro:
		'Indicatieve schatting voor binnen: afstand, wanden en mesh (Zigbee, Thread, Z-Wave op netstroom) of Wi-Fi-repeaters. Controleer met uw echte netwerkkaart.',
	productsTitle: 'Materiaal om het mesh te versterken',
	productLinks: () => {
		const g = guides.nl;
		const a = aff('en');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Slimme stopcontacten' },
			{ href: g.dongle, label: 'Zigbee-dongles' },
		];
	},
};

export const COVERAGE_PAGE = {
	fr: PAGE_FR,
	en: PAGE_EN,
	uk: PAGE_EN,
	ca: PAGE_EN,
	de: PAGE_DE,
	es: PAGE_ES,
	it: PAGE_IT,
	nl: PAGE_NL,
};

const COVERAGE_READ_ALSO = {
	fr: [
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
		{
			href: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
			title: 'Matrice compatibilité',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
	en: [
		{
			href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/',
			title: 'Protocols guide',
			image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
		},
		{
			href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
			title: 'Best Zigbee dongle',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
			title: 'Compatibility matrix',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
	de: [
		{
			href: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/',
			title: 'Protokolle',
			image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
		},
		{
			href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
			title: 'Zigbee-Stick',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/',
			title: 'Kompatibilitätsmatrix',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
	it: [
		{
			href: '/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/',
			title: 'Protocolli',
			image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
		},
		{
			href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
			title: 'Chiavetta Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/',
			title: 'Matrice compatibilità',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
	es: [
		{
			href: '/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/',
			title: 'Protocolos',
			image: '/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp',
		},
		{
			href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
			title: 'Dongle Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/',
			title: 'Matriz de compatibilidad',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
	nl: [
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
			title: 'Compatibiliteitsmatrix',
			image: '/images/blog-thumbnails/domotique-hub.png',
		},
	],
};

/** @param {keyof typeof COVERAGE_PAGE} lang */
export function coverageToolShell(lang) {
	const key = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	const page = COVERAGE_PAGE[lang] || COVERAGE_PAGE.fr;
	const fr = key === 'fr';
	return {
		answerTitle: fr ? 'La réponse en 30 secondes' : key === 'de' ? 'Die Antwort in 30 Sekunden' : key === 'it' ? 'La risposta in 30 secondi' : key === 'es' ? 'La respuesta en 30 segundos' : key === 'nl' ? 'Het antwoord in 30 seconden' : 'The answer in 30 seconds',
		answerHtml: fr
			? 'Tracez un <strong>plan</strong>, placez coordinateur et routeurs : ce simulateur estime la couverture <strong>Zigbee, Thread, Wi-Fi et Z-Wave</strong> (dBm, LQI) avec murs et suggestions de répéteur — valeurs indicatives.'
			: 'Draw a <strong>floor plan</strong>, place coordinator and routers: estimate <strong>Zigbee, Thread, Wi-Fi and Z-Wave</strong> coverage (dBm, LQI) with walls and repeater hints — indicative only.',
		answerCta: '#rcsp-simulator',
		pointsTitle: fr ? 'Les points à vérifier' : key === 'de' ? 'Checkliste' : 'Checklist',
		points: [
			{
				icon: 'ti-target',
				title: fr ? 'Protocole' : 'Protocol',
				text: fr ? 'Zigbee/Thread ≠ Wi-Fi : un routeur sur secteur par zone.' : 'Zigbee/Thread ≠ Wi-Fi: mains-powered router per zone.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: fr
					? 'Rallonge USB pour le dongle, loin des ports bleus.'
					: 'USB extension for the coordinator, away from USB 3.0 ports.',
			},
			{
				icon: 'ti-zigbee',
				title: 'Mesure',
				text: fr
					? 'Validez avec la carte ZHA/Z2M ou un ping Wi-Fi réel.'
					: 'Validate with ZHA/Z2M map or a real Wi-Fi ping.',
			},
		],
		conclusionTitle: fr ? 'Notre conclusion' : 'Conclusion',
		conclusionHtml: fr
			? 'Le simulateur accélère le câblage mental ; seule une mesure sur site évite les capteurs hors ligne.'
			: 'The simulator speeds planning; only on-site measurement avoids offline sensors.',
		readAlsoTitle: fr ? 'À lire aussi' : key === 'de' ? 'Weiterlesen' : key === 'nl' ? 'Lees ook' : 'Read also',
		readAlso: COVERAGE_READ_ALSO[key] || COVERAGE_READ_ALSO.en,
		productCardImage: '/images/products/sonoff-zbdongle-e.webp',
	};
}

/** Chaînes UI du composant interactif (injectées en JSON). */
export const COVERAGE_UI = {
	fr: {
		protocol: 'Protocole',
		preset: 'Plan',
		presetApt: 'Appartement 65 m²',
		presetHouse: 'Maison plain-pied 110 m²',
		presetHouse2: 'Maison à étage 140 m²',
		presetCustom: 'Plan vide',
		floor: 'Étage',
		floor0: 'Rez-de-chaussée',
		floor1: 'Étage',
		width: 'Largeur (m)',
		height: 'Longueur (m)',
		toolWall: 'Tracer un mur',
		toolSelect: 'Sélection',
		toolRepeater: 'Ajouter répéteur',
		wallMaterial: 'Matériau du mur',
		materials: {
			drywall: 'Placo / cloison légère (−3 dB)',
			brick: 'Brique (−6 dB)',
			stone: 'Pierre (−10 dB)',
			concrete: 'Béton armé / porteur (−14 dB)',
			glass: 'Baie vitrée (−2 dB)',
		},
		coord: 'Coordinateur / box',
		repeater: 'Répéteur',
		wall: 'Mur',
		delete: 'Supprimer',
		deleteHint: 'Supprime le mur ou le répéteur sélectionné (touche Suppr)',
		suggest: 'Suggérer où placer un répéteur',
		applySuggest: 'Placer ici',
		statsExcellent: 'Excellent',
		statsGood: 'Bon',
		statsMarginal: 'Limite',
		statsDead: 'Zone morte',
		probeTitle: 'Point sous le curseur',
		probeDistance: 'Distance',
		probeWalls: 'Murs traversés',
		probeDbm: 'Signal estimé',
		probeLqi: 'LQI estimé',
		probeStatus: 'Statut',
		legend: 'Légende',
		statusLabels: {
			excellent: 'Excellent',
			good: 'Bon',
			marginal: 'Limite',
			dead: 'Zone morte',
		},
		hint:
			'Glissez le coordinateur (C). En sélection, cliquez un mur pour le surligner puis Supprimer ou Suppr. Tracez des murs (outil dédié). Répéteurs : outil puis clic sur le plan.',
	},
	en: {
		protocol: 'Protocol',
		preset: 'Floor plan',
		presetApt: 'Flat 65 m²',
		presetHouse: 'Single-storey 110 m²',
		presetHouse2: 'Two-storey 140 m²',
		presetCustom: 'Blank plan',
		floor: 'Floor',
		floor0: 'Ground floor',
		floor1: 'Upper floor',
		width: 'Width (m)',
		height: 'Depth (m)',
		toolWall: 'Draw wall',
		toolSelect: 'Select',
		toolRepeater: 'Add repeater',
		wallMaterial: 'Wall material',
		materials: {
			drywall: 'Stud wall / plasterboard (−3 dB)',
			brick: 'Brick (−6 dB)',
			stone: 'Stone (−10 dB)',
			concrete: 'Reinforced concrete (−14 dB)',
			glass: 'Glazed opening (−2 dB)',
		},
		coord: 'Coordinator / hub',
		repeater: 'Repeater',
		wall: 'Wall',
		delete: 'Remove',
		deleteHint: 'Removes the selected wall or repeater (Delete key)',
		suggest: 'Suggest repeater placement',
		applySuggest: 'Place here',
		statsExcellent: 'Excellent',
		statsGood: 'Good',
		statsMarginal: 'Marginal',
		statsDead: 'Dead zone',
		probeTitle: 'Point under cursor',
		probeDistance: 'Distance',
		probeWalls: 'Walls crossed',
		probeDbm: 'Estimated signal',
		probeLqi: 'Estimated LQI',
		probeStatus: 'Status',
		legend: 'Legend',
		statusLabels: {
			excellent: 'Excellent',
			good: 'Good',
			marginal: 'Marginal',
			dead: 'Dead zone',
		},
		hint:
			'Drag the coordinator (C). In Select mode, click a wall to highlight it, then Remove or press Delete. Draw walls with the wall tool. Repeaters: tool then click the plan.',
	},
	de: {
		protocol: 'Protokoll',
		preset: 'Grundriss',
		presetApt: 'Wohnung 65 m²',
		presetHouse: 'Bungalow 110 m²',
		presetHouse2: 'Haus mit OG 140 m²',
		presetCustom: 'Leerer Plan',
		floor: 'Geschoss',
		floor0: 'Erdgeschoss',
		floor1: 'Obergeschoss',
		width: 'Breite (m)',
		height: 'Tiefe (m)',
		toolWall: 'Wand zeichnen',
		toolSelect: 'Auswahl',
		toolRepeater: 'Repeater setzen',
		wallMaterial: 'Wandmaterial',
		materials: {
			drywall: 'Trockenbau (−3 dB)',
			brick: 'Ziegel (−6 dB)',
			stone: 'Naturstein (−10 dB)',
			concrete: 'Stahlbeton (−14 dB)',
			glass: 'Verglasung (−2 dB)',
		},
		coord: 'Koordinator',
		repeater: 'Repeater',
		wall: 'Wand',
		delete: 'Entfernen',
		deleteHint: 'Ausgewählte Wand oder Repeater löschen (Entf-Taste)',
		suggest: 'Repeater-Position vorschlagen',
		applySuggest: 'Hier platzieren',
		statsExcellent: 'Exzellent',
		statsGood: 'Gut',
		statsMarginal: 'Grenzwertig',
		statsDead: 'Tote Zone',
		probeTitle: 'Punkt unter dem Cursor',
		probeDistance: 'Distanz',
		probeWalls: 'Wände',
		probeDbm: 'Signal',
		probeLqi: 'LQI',
		probeStatus: 'Status',
		legend: 'Legende',
		statusLabels: {
			excellent: 'Exzellent',
			good: 'Gut',
			marginal: 'Grenzwertig',
			dead: 'Tote Zone',
		},
		hint:
			'Koordinator (C) ziehen. Im Auswahlmodus Wand anklicken, dann Entfernen oder Entf. Wände zeichnen mit dem Wand-Werkzeug. Repeater: Werkzeug und Klick.',
	},
	es: {
		protocol: 'Protocolo',
		preset: 'Plano',
		presetApt: 'Piso 65 m²',
		presetHouse: 'Casa 110 m²',
		presetHouse2: 'Casa dos plantas 140 m²',
		presetCustom: 'Plano vacío',
		floor: 'Planta',
		floor0: 'Baja',
		floor1: 'Arriba',
		width: 'Ancho (m)',
		height: 'Largo (m)',
		toolWall: 'Dibujar pared',
		toolSelect: 'Seleccionar',
		toolRepeater: 'Añadir repetidor',
		wallMaterial: 'Material',
		materials: {
			drywall: 'Tabique ligero (−3 dB)',
			brick: 'Ladrillo (−6 dB)',
			stone: 'Piedra (−10 dB)',
			concrete: 'Hormigón (−14 dB)',
			glass: 'Cristal (−2 dB)',
		},
		coord: 'Coordinador',
		repeater: 'Repetidor',
		wall: 'Pared',
		delete: 'Eliminar',
		deleteHint: 'Elimina la pared o repetidor seleccionado (tecla Supr)',
		suggest: 'Sugerir ubicación',
		applySuggest: 'Colocar aquí',
		statsExcellent: 'Excelente',
		statsGood: 'Bueno',
		statsMarginal: 'Límite',
		statsDead: 'Zona muerta',
		probeTitle: 'Punto bajo el cursor',
		probeDistance: 'Distancia',
		probeWalls: 'Paredes',
		probeDbm: 'Señal',
		probeLqi: 'LQI',
		probeStatus: 'Estado',
		legend: 'Leyenda',
		statusLabels: {
			excellent: 'Excelente',
			good: 'Bueno',
			marginal: 'Límite',
			dead: 'Zona muerta',
		},
		hint:
			'Arrastre el coordinador (C). En selección, clic en una pared y luego Eliminar o Supr. Dibuje paredes con la herramienta. Repetidores: herramienta y clic.',
	},
	it: {
		protocol: 'Protocollo',
		preset: 'Planimetria',
		presetApt: 'Appartamento 65 m²',
		presetHouse: 'Casa 110 m²',
		presetHouse2: 'Casa su due piani 140 m²',
		presetCustom: 'Vuoto',
		floor: 'Piano',
		floor0: 'Piano terra',
		floor1: 'Primo piano',
		width: 'Larghezza (m)',
		height: 'Profondità (m)',
		toolWall: 'Disegna parete',
		toolSelect: 'Selezione',
		toolRepeater: 'Aggiungi ripetitore',
		wallMaterial: 'Materiale',
		materials: {
			drywall: 'Cartongesso (−3 dB)',
			brick: 'Mattone (−6 dB)',
			stone: 'Pietra (−10 dB)',
			concrete: 'Cemento armato (−14 dB)',
			glass: 'Vetro (−2 dB)',
		},
		coord: 'Coordinatore',
		repeater: 'Ripetitore',
		wall: 'Parete',
		delete: 'Rimuovi',
		deleteHint: 'Rimuove la parete o il ripetitore selezionato (tasto Canc)',
		suggest: 'Suggerisci posizione',
		applySuggest: 'Posiziona qui',
		statsExcellent: 'Eccellente',
		statsGood: 'Buono',
		statsMarginal: 'Limite',
		statsDead: 'Zona morta',
		probeTitle: 'Punto sotto il cursore',
		probeDistance: 'Distanza',
		probeWalls: 'Pareti',
		probeDbm: 'Segnale',
		probeLqi: 'LQI',
		probeStatus: 'Stato',
		legend: 'Legenda',
		statusLabels: {
			excellent: 'Eccellente',
			good: 'Buono',
			marginal: 'Limite',
			dead: 'Zona morta',
		},
		hint:
			'Trascinate il coordinatore (C). In selezione, clic su una parete poi Rimuovi o Canc. Disegnate pareti con lo strumento. Ripetitori: strumento e clic.',
	},
	nl: {
		protocol: 'Protocol',
		preset: 'Plattegrond',
		presetApt: 'Appartement 65 m²',
		presetHouse: 'Bungalow 110 m²',
		presetHouse2: 'Twee verdiepingen 140 m²',
		presetCustom: 'Leeg',
		floor: 'Verdieping',
		floor0: 'Begane grond',
		floor1: 'Eerste verdieping',
		width: 'Breedte (m)',
		height: 'Diepte (m)',
		toolWall: 'Muur tekenen',
		toolSelect: 'Selecteren',
		toolRepeater: 'Repeater toevoegen',
		wallMaterial: 'Materiaal',
		materials: {
			drywall: 'Gipsplaat (−3 dB)',
			brick: 'Baksteen (−6 dB)',
			stone: 'Natuursteen (−10 dB)',
			concrete: 'Gewapend beton (−14 dB)',
			glass: 'Glas (−2 dB)',
		},
		coord: 'Coördinator',
		repeater: 'Repeater',
		wall: 'Muur',
		delete: 'Verwijderen',
		deleteHint: 'Verwijdert de geselecteerde muur of repeater (Delete-toets)',
		suggest: 'Repeater-locatie voorstellen',
		applySuggest: 'Hier plaatsen',
		statsExcellent: 'Uitstekend',
		statsGood: 'Goed',
		statsMarginal: 'Grensgebied',
		statsDead: 'Dode zone',
		probeTitle: 'Punt onder cursor',
		probeDistance: 'Afstand',
		probeWalls: 'Muren',
		probeDbm: 'Signaal',
		probeLqi: 'LQI',
		probeStatus: 'Status',
		legend: 'Legenda',
		statusLabels: {
			excellent: 'Uitstekend',
			good: 'Goed',
			marginal: 'Grensgebied',
			dead: 'Dode zone',
		},
		hint:
			'Sleep de coördinator (C). In selectiemodus: klik op een muur, dan Verwijderen of Delete. Teken muren met het muur-gereedschap. Repeaters: gereedschap en klik.',
	},
};

COVERAGE_UI.uk = COVERAGE_UI.en;
COVERAGE_UI.ca = COVERAGE_UI.en;

export { SMART_HOME_TOOL_PATHS };