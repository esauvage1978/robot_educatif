import { COMPAT_AFFILIATE } from './smartHomeCompat.mjs';
import { SMART_HOME_TOOL_PATHS } from '../lib/smartHomeToolPaths.mjs';
import { requireShellLocales } from '../lib/domotiqueShellI18n.mjs';

const TOOL_SHELL_LANGS = ['fr', 'en', 'uk', 'ca', 'de', 'it', 'es', 'nl'];

export const COVERAGE_PAGE_PATHS = {
	fr: '/domotique/simulateur-couverture-zigbee/',
	en: '/en/smart-home/zigbee-coverage-simulator/',
	uk: '/uk/smart-home/zigbee-coverage-simulator/',
	ca: '/ca/smart-home/zigbee-coverage-simulator/',
	de: '/de/smart-home/zigbee-reichweiten-simulator/',
	es: '/es/domotica/simulador-cobertura-zigbee/',
	it: '/it/domotica/simulatore-copertura-zigbee/',
	nl: '/nl/domotica/zigbee-bereik-simulator/',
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
		dongle: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
		plugs: '/nl/smart-home/',
		protocols: '/nl/smart-home/',
		z2m: '/nl/smart-home/',
	},
	uk: {
		dongle: '/uk/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		plugs: '/uk/smart-home/esp32-smart-home-project-ideas/',
		protocols: '/uk/smart-home/',
		z2m: '/uk/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
	},
	ca: {
		dongle: '/ca/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
		plugs: '/ca/smart-home/esp32-smart-home-project-ideas/',
		protocols: '/ca/smart-home/',
		z2m: '/ca/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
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
	title: 'Simulador de cobertura Zigbee, Thread, Wi-Fi y Z-Wave',
	description:
		'Plano interactivo: estima la señal (dBm, LQI), dibuja paredes, coloca el coordinador y los repetidores en red y obtén una sugerencia de emplazamiento.',
	hubLabel: 'Domótica',
	tocSimulator: 'Simulador',
	tocLearn: 'Entender dBm y LQI',
	tocFaq: 'Preguntas frecuentes',
	intro:
		'Esta herramienta estima la señal en interior sobre un plano en 2D según la distancia, los materiales de las paredes y el enrutamiento en malla (Zigbee, Thread, Z-Wave con corriente) o los repetidores Wi-Fi. Los resultados son orientativos: confírmelos con el mapa de red en ZHA, Zigbee2MQTT o la aplicación de su router.',
	learnTitle: 'Cómo leer el mapa',
	learnBlocks: [
		{
			title: 'dBm y LQI',
			body: 'El dBm mide la potencia recibida (cuanto más cerca de 0, más fuerte). En Zigbee, el LQI (0–255) resume la calidad del enlace; por debajo de ~80, los comandos se vuelven poco fiables.',
		},
		{
			title: 'Coordinador, router y dispositivo final',
			body: 'El coordinador (dongle USB o central) inicia la red. Los enchufes y módulos con corriente son routers. Los sensores a pilas son dispositivos finales: no repiten la señal; colóquelos donde ya haya cobertura.',
		},
		{
			title: 'Consejos prácticos',
			body: 'Aleje el dongle Zigbee de los puertos USB 3.0 (use una extensión de 0,5–1 m). En 2,4 GHz, separe canales Wi-Fi y Zigbee/Thread si es posible.',
		},
	],
	productsTitle: 'Material para ampliar la malla',
	productsIntro:
		'Un enchufe Zigbee alimentado de forma permanente actúa como router. Para el coordinador, use una extensión USB.',
	productLinks: () => {
		const g = guides.es;
		const a = aff('es');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Guía de enchufes inteligentes' },
			{ href: g.dongle, label: 'Comparativa de dongles Zigbee' },
		];
	},
	faq: [
		{
			question: '¿Los porcentajes de cobertura son exactos?',
			answer:
				'No. El modelo aplica pérdidas realistas por material, pero no sustituye una medición en su vivienda (mapa Zigbee en ZHA/Z2M, ping Wi-Fi, etc.).',
		},
		{
			question: '¿Por qué mi sensor a pilas no repite la señal?',
			answer:
				'Los dispositivos finales ahorran energía y no enrutan paquetes. Solo el coordinador y los aparatos con corriente (routers) amplían la malla.',
		},
		{
			question: '¿El Wi-Fi 5 GHz atraviesa mejor las paredes?',
			answer:
				'No: el 5 GHz se atenúa más. El simulador aplica una pérdida mayor que en 2,4 GHz.',
		},
		{
			question: '¿Z-Wave 868 MHz es mejor que Zigbee en España?',
			answer:
				'En interior, 868 MHz puede propagarse bien, pero el ecosistema y el caudal difieren. Compare protocolos antes de comprar.',
		},
	],
};

const PAGE_IT = {
	title: 'Simulatore di copertura Zigbee, Thread, Wi-Fi e Z-Wave',
	description:
		'Planimetria interattiva: stima del segnale (dBm, LQI), pareti, coordinatore e prese router, con suggerimento per un ripetitore.',
	hubLabel: 'Domotica',
	tocSimulator: 'Simulatore',
	tocLearn: 'Capire dBm e LQI',
	tocFaq: 'Domande frequenti',
	intro:
		'Questo strumento stima il segnale in ambiente chiuso su un piano in 2D usando distanza, materiali delle pareti e instradamento mesh (Zigbee, Thread, Z-Wave su corrente) o ripetitori Wi-Fi. I valori sono solo indicativi: verificate con la mappa reale in ZHA, Zigbee2MQTT o l’app del router.',
	learnTitle: 'Come leggere la mappa',
	learnBlocks: [
		{
			title: 'dBm e LQI',
			body: 'Il dBm è la potenza ricevuta (più vicino a 0 significa più forte). Su Zigbee, il LQI (0–255) riassume la qualità del collegamento; sotto ~80 i comandi diventano inaffidabili.',
		},
		{
			title: 'Coordinatore, router, end-device',
			body: 'Il coordinatore (chiavetta USB o hub) avvia la rete. Prese e moduli su corrente sono router. I sensori a batteria sono end-device e non ripetono: posizionateli dove la copertura c’è già.',
		},
		{
			title: 'Consigli pratici',
			body: 'Tenete la chiavetta Zigbee lontano dalle porte USB 3.0 (prolunga 0,5–1 m). Su 2,4 GHz, separate i canali Wi-Fi e Zigbee/Thread quando possibile.',
		},
	],
	productsTitle: 'Hardware per estendere la mesh',
	productsIntro:
		'Una presa Zigbee sempre alimentata funge da router. Per il coordinatore usate una prolunga USB.',
	productLinks: () => {
		const g = guides.it;
		const a = aff('it');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Guida alle prese smart' },
			{ href: g.dongle, label: 'Confronto chiavette Zigbee' },
		];
	},
	faq: [
		{
			question: 'Le percentuali di copertura sono garantite?',
			answer:
				'No. Il modello usa attenueazioni realistiche ma non sostituisce una misura in casa (mappa ZHA/Z2M, ping Wi-Fi, ecc.).',
		},
		{
			question: 'Perché il sensore a batteria non ripete?',
			answer:
				'Gli end-device risparmiano energia e non instradano. Solo coordinatore e router su corrente estendono la mesh.',
		},
		{
			question: 'Il Wi-Fi 5 GHz attraversa meglio le pareti?',
			answer:
				'No, il 5 GHz è più attenuato. Il simulatore applica perdite maggiori rispetto al 2,4 GHz.',
		},
		{
			question: 'Z-Wave è migliore di Zigbee?',
			answer:
				'In interni 868 MHz può propagarsi bene, ma ecosistemi e requisiti differiscono. Confrontate i protocolli prima dell’acquisto.',
		},
	],
};

const PAGE_NL = {
	title: 'Zigbee-bereiksimulator (Thread, Wi-Fi, Z-Wave)',
	description:
		'Interactieve plattegrond: schat signaal (dBm, LQI), teken muren, plaats coördinator en router-stopcontacten en krijg een repeater-suggestie.',
	hubLabel: 'Smart home',
	tocSimulator: 'Simulator',
	tocLearn: 'dBm en LQI begrijpen',
	tocFaq: 'Veelgestelde vragen',
	intro:
		'Deze tool schat binnenshuis het signaal op een 2D-plattegrond op basis van afstand, wandmaterialen en mesh-routing (Zigbee, Thread, Z-Wave op netstroom) of Wi-Fi-repeaters. Resultaten zijn richtlijnen: controleer met uw echte netwerkkaart in ZHA, Zigbee2MQTT of de router-app.',
	learnTitle: 'De kaart lezen',
	learnBlocks: [
		{
			title: 'dBm en LQI',
			body: 'dBm is ontvangen vermogen (dichter bij 0 is sterker). Bij Zigbee vat LQI (0–255) de linkkwaliteit samen; onder ~80 worden commando’s onbetrouwbaar.',
		},
		{
			title: 'Coördinator, router, eindapparaat',
			body: 'De coördinator (USB-stick of hub) start het netwerk. Stopcontacten en modules op netstroom zijn routers. Batterijsensoren zijn eindapparaten en herhalen niet: plaats ze waar dekking al aanwezig is.',
		},
		{
			title: 'Praktische tips',
			body: 'Houd de Zigbee-stick weg van USB 3.0-poorten (verlengkabel 0,5–1 m). Schei op 2,4 GHz Wi-Fi- en Zigbee/Thread-kanalen waar mogelijk.',
		},
	],
	productsTitle: 'Materiaal om het mesh te versterken',
	productsIntro:
		'Een permanent gevoed Zigbee-stopcontact werkt als router. Gebruik een USB-verlenging voor de coördinator.',
	productLinks: () => {
		const g = guides.nl;
		const a = aff('nl');
		return [
			{ href: a.go, label: a.label, external: true },
			{ href: g.plugs, label: 'Smart-home-overzicht' },
			{ href: g.dongle, label: 'Zigbee-bereik testen (Homey, ESP32-C6)' },
		];
	},
	faq: [
		{
			question: 'Zijn de dekkingpercentages exact?',
			answer:
				'Nee. Het model is vereenvoudigd — meet altijd na met uw echte mesh of Wi-Fi-kaart (ZHA, Zigbee2MQTT, router).',
		},
		{
			question: 'Waarom herhaalt mijn batterijsensor niet?',
			answer:
				'Eindapparaten sparen energie en routeren niet. Alleen coördinator en netstroom-routers vergroten het mesh.',
		},
		{
			question: 'Doordringt 5 GHz Wi-Fi muren beter?',
			answer:
				'Nee, 5 GHz wordt sterker gedempt. De simulator rekent hoger wandverlies dan op 2,4 GHz.',
		},
		{
			question: 'Is Z-Wave beter dan Zigbee?',
			answer:
				'868 MHz kan binnen goed reiken, maar ecosystemen verschillen. Vergelijk protocollen vóór u koopt.',
		},
	],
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
		{ href: '/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/', title: 'Protocols guide' },
		{
			href: '/en/smart-home/best-zigbee-dongle-home-assistant/',
			title: 'Best Zigbee dongle',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
			title: 'Compatibility matrix',
		},
	],
	uk: [
		{
			href: '/uk/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
			title: 'Zigbee error codes (Home Assistant, Shelly)',
		},
		{ href: '/uk/smart-home/esp32-smart-home-project-ideas/', title: 'ESP32 smart home project ideas' },
		{ href: '/uk/smart-home/esp32-project-bom-generator/', title: 'ESP32 project BOM generator' },
	],
	ca: [
		{
			href: '/ca/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/',
			title: 'Zigbee error codes (Home Assistant, Shelly)',
		},
		{ href: '/ca/smart-home/esp32-smart-home-project-ideas/', title: 'ESP32 smart home project ideas' },
		{ href: '/ca/smart-home/home-assistant-vs-homey-pro/', title: 'Home Assistant vs Homey Pro' },
	],
	de: [
		{ href: '/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/', title: 'Protokolle im Überblick' },
		{
			href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
			title: 'Zigbee-Stick für Home Assistant',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/',
			title: 'Kompatibilitätsmatrix',
		},
	],
	it: [
		{ href: '/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/', title: 'Protocolli domotici' },
		{
			href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
			title: 'Chiavetta Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/',
			title: 'Matrice di compatibilità',
		},
	],
	es: [
		{ href: '/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/', title: 'Protocolos domóticos' },
		{
			href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
			title: 'Dongle Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/',
			title: 'Matriz de compatibilidad',
		},
	],
	nl: [
		{ href: '/nl/smart-home/', title: 'Smart home overzicht' },
		{
			href: '/nl/smart-home/foutcodes-zigbee-home-assistant-shelly/',
			title: 'Zigbee-foutcodes (Home Assistant, Shelly)',
		},
		{
			href: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
			title: 'Zigbee-bereik testen met Homey Pro en ESP32-C6',
		},
	],
};

export const COVERAGE_TOOL_SHELL = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Tracez un <strong>plan</strong>, placez le coordinateur et les routeurs : ce simulateur estime la couverture <strong>Zigbee, Thread, Wi-Fi et Z-Wave</strong> (dBm, LQI), les murs et une idée d’emplacement pour un répéteur. Les chiffres restent indicatifs.',
		answerCta: 'Ouvrir le simulateur',
		pointsTitle: 'Les points à vérifier',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocole',
				text: 'Zigbee et Thread ne se comportent pas comme le Wi-Fi : prévoyez au moins un routeur sur secteur par zone.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Éloignez le dongle des ports USB 3.0 avec une rallonge de 50 cm à 1 m.',
			},
			{
				icon: 'ti-zigbee',
				title: 'Sur le terrain',
				text: 'Confirmez avec la carte réseau ZHA ou Zigbee2MQTT, ou un test Wi-Fi réel.',
			},
		],
		conclusionTitle: 'Notre conclusion',
		conclusionHtml:
			'Le simulateur aide à placer les répéteurs avant l’achat ; seule une mesure chez vous évite les capteurs hors ligne.',
		readAlsoTitle: 'À lire aussi',
		readAlso: COVERAGE_READ_ALSO.fr,
	},
	en: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Sketch a <strong>floor plan</strong>, place the coordinator and routers: this tool estimates <strong>Zigbee, Thread, Wi-Fi and Z-Wave</strong> coverage (dBm, LQI), wall loss and a likely repeater spot. Figures are indicative only.',
		answerCta: 'Open the simulator',
		pointsTitle: 'What to check',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocol',
				text: 'Zigbee and Thread are not Wi-Fi: plan at least one mains-powered router per area.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Keep the stick away from USB 3.0 ports with a 0.5–1 m extension cable.',
			},
			{
				icon: 'ti-zigbee',
				title: 'On site',
				text: 'Confirm with your ZHA or Zigbee2MQTT map, or a real Wi-Fi check.',
			},
		],
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'The simulator helps you place repeaters before buying hardware; only a measurement at home keeps sensors online.',
		readAlsoTitle: 'Read also',
		readAlso: COVERAGE_READ_ALSO.en,
	},
	uk: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Sketch a <strong>floor plan</strong>, place the coordinator and routers: this tool estimates <strong>Zigbee, Thread, Wi-Fi and Z-Wave</strong> coverage (dBm, LQI), wall loss and a likely repeater spot. Figures are indicative only.',
		answerCta: 'Open the simulator',
		pointsTitle: 'What to check',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocol',
				text: 'Zigbee and Thread are not Wi-Fi: plan at least one mains-powered router per area.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Keep the stick away from USB 3.0 ports with a 0.5–1 m extension cable.',
			},
			{
				icon: 'ti-zigbee',
				title: 'On site',
				text: 'Confirm with your ZHA or Zigbee2MQTT map, or a real Wi-Fi check.',
			},
		],
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'The simulator helps you place repeaters before buying hardware; only a measurement at home keeps sensors online.',
		readAlsoTitle: 'Read also',
		readAlso: COVERAGE_READ_ALSO.uk,
	},
	ca: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Sketch a <strong>floor plan</strong>, place the coordinator and routers: this tool estimates <strong>Zigbee, Thread, Wi-Fi and Z-Wave</strong> coverage (dBm, LQI), wall loss and a likely repeater spot. Figures are indicative only.',
		answerCta: 'Open the simulator',
		pointsTitle: 'What to check',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocol',
				text: 'Zigbee and Thread are not Wi-Fi: plan at least one mains-powered router per area.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Keep the stick away from USB 3.0 ports with a 0.5–1 m extension cable.',
			},
			{
				icon: 'ti-zigbee',
				title: 'On site',
				text: 'Confirm with your ZHA or Zigbee2MQTT map, or a real Wi-Fi check.',
			},
		],
		conclusionTitle: 'Our conclusion',
		conclusionHtml:
			'The simulator helps you place repeaters before buying hardware; only a measurement at home keeps sensors online.',
		readAlsoTitle: 'Read also',
		readAlso: COVERAGE_READ_ALSO.ca,
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerHtml:
			'Zeichnen Sie einen <strong>Grundriss</strong>, setzen Sie Koordinator und Router: Das Tool schätzt <strong>Zigbee-, Thread-, Wi-Fi- und Z-Wave</strong>-Abdeckung (dBm, LQI), Wanddämpfung und einen sinnvollen Repeater-Platz. Werte sind nur Richtwerte.',
		answerCta: 'Simulator öffnen',
		pointsTitle: 'Checkliste',
		points: [
			{
				icon: 'ti-target',
				title: 'Protokoll',
				text: 'Zigbee und Thread sind kein Wi-Fi: pro Bereich mindestens ein netzbetriebenes Router-Gerät einplanen.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Stick per 0,5–1 m Verlängerung von blauen USB-3.0-Ports weghalten.',
			},
			{
				icon: 'ti-zigbee',
				title: 'Vor Ort',
				text: 'Mit ZHA- oder Zigbee2MQTT-Karte bzw. echtem Wi-Fi-Test abgleichen.',
			},
		],
		conclusionTitle: 'Unser Fazit',
		conclusionHtml:
			'Der Simulator hilft beim Planen von Repeatern; nur eine Messung zu Hause verhindert offline gehende Sensoren.',
		readAlsoTitle: 'Weiterlesen',
		readAlso: COVERAGE_READ_ALSO.de,
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		answerHtml:
			'Disegnate una <strong>pianta</strong>, posizionate coordinatore e router: lo strumento stima la copertura <strong>Zigbee, Thread, Wi-Fi e Z-Wave</strong> (dBm, LQI), le pareti e un punto repeater plausibile. I valori sono solo indicativi.',
		answerCta: 'Apri il simulatore',
		pointsTitle: 'Punti da controllare',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocollo',
				text: 'Zigbee e Thread non sono Wi-Fi: almeno un router su corrente per area.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Chiavetta su prolunga 0,5–1 m, lontano dalle porte USB 3.0.',
			},
			{
				icon: 'ti-zigbee',
				title: 'Sul posto',
				text: 'Verificate con mappa ZHA o Zigbee2MQTT, o test Wi-Fi reale.',
			},
		],
		conclusionTitle: 'La nostra conclusione',
		conclusionHtml:
			'Il simulatore aiuta a scegliere dove mettere i ripetitori; solo una misura in casa evita sensori offline.',
		readAlsoTitle: 'Da leggere anche',
		readAlso: COVERAGE_READ_ALSO.it,
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		answerHtml:
			'Dibuje un <strong>plano</strong>, coloque coordinador y routers: esta herramienta estima la cobertura <strong>Zigbee, Thread, Wi-Fi y Z-Wave</strong> (dBm, LQI), las paredes y un sitio razonable para un repetidor. Las cifras son orientativas.',
		answerCta: 'Abrir el simulador',
		pointsTitle: 'Qué comprobar',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocolo',
				text: 'Zigbee y Thread no son Wi-Fi: al menos un router con corriente por zona.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Aleje el dongle de los puertos USB 3.0 con una extensión de 0,5–1 m.',
			},
			{
				icon: 'ti-zigbee',
				title: 'En casa',
				text: 'Confirme con el mapa ZHA o Zigbee2MQTT, o una prueba Wi-Fi real.',
			},
		],
		conclusionTitle: 'Nuestra conclusión',
		conclusionHtml:
			'El simulador orienta dónde colocar repetidores; solo una medición en su vivienda evita sensores fuera de línea.',
		readAlsoTitle: 'Leer también',
		readAlso: COVERAGE_READ_ALSO.es,
	},
	nl: {
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'Teken een <strong>plattegrond</strong>, plaats coördinator en routers: deze tool schat <strong>Zigbee-, Thread-, Wi-Fi- en Z-Wave</strong>-dekking (dBm, LQI), wandverlies en een logische plek voor een repeater. Cijfers zijn indicatief.',
		answerCta: 'Simulator openen',
		pointsTitle: 'Controlelijst',
		points: [
			{
				icon: 'ti-target',
				title: 'Protocol',
				text: 'Zigbee en Thread zijn geen Wi-Fi: minstens één router op netstroom per zone.',
			},
			{
				icon: 'ti-home',
				title: 'USB 3.0',
				text: 'Houd de stick weg van USB 3.0 met een verlengkabel van 0,5–1 m.',
			},
			{
				icon: 'ti-zigbee',
				title: 'Ter plaatse',
				text: 'Bevestig met uw ZHA- of Zigbee2MQTT-kaart, of een echte Wi-Fi-test.',
			},
		],
		conclusionTitle: 'Onze conclusie',
		conclusionHtml:
			'De simulator helpt repeaters te plannen; alleen een meting thuis houdt sensoren online.',
		readAlsoTitle: 'Lees ook',
		readAlso: COVERAGE_READ_ALSO.nl,
	},
};

requireShellLocales('COVERAGE_TOOL_SHELL', COVERAGE_TOOL_SHELL, TOOL_SHELL_LANGS);
requireShellLocales('COVERAGE_READ_ALSO', COVERAGE_READ_ALSO, TOOL_SHELL_LANGS);

/** @param {keyof typeof COVERAGE_TOOL_SHELL} lang */
export function coverageToolShell(lang) {
	if (!COVERAGE_TOOL_SHELL[lang]) {
		throw new Error(`coverageToolShell: langue inconnue « ${lang} »`);
	}
	return COVERAGE_TOOL_SHELL[lang];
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

COVERAGE_UI.uk = { ...COVERAGE_UI.en };
COVERAGE_UI.ca = { ...COVERAGE_UI.en };
requireShellLocales('COVERAGE_UI', COVERAGE_UI, TOOL_SHELL_LANGS);

export { SMART_HOME_TOOL_PATHS };