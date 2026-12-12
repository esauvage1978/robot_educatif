/** Config CTA conversion GSC (pick, tableau, conclusion) par clé logique de page. */

const PICK_UI = {
	fr: { title: 'Notre choix', tableTitle: 'Comparatif rapide avec offres', conclusionTitle: 'Notre conclusion' },
	en: { title: 'Our pick', tableTitle: 'Quick comparison', conclusionTitle: 'Bottom line' },
	de: { title: 'Unsere Wahl', tableTitle: 'Kurzvergleich mit Angeboten', conclusionTitle: 'Fazit' },
	it: { title: 'La nostra scelta', tableTitle: 'Confronto rapido con offerte', conclusionTitle: 'In sintesi' },
	es: { title: 'Nuestra elección', tableTitle: 'Comparativa rápida', conclusionTitle: 'Conclusión' },
	nl: { title: 'Onze keuze', tableTitle: 'Snelle vergelijking', conclusionTitle: 'Conclusie' },
};

export { PICK_UI };

/** @typedef {{ locale: string, market: string, pick: {id:string,badge?:string}[], table: {id:string,badge?:string}[], conclusion: {id:string,badge?:string}, skipInjectTable?: boolean }} GscIntentConfig */

/** @type {Record<string, GscIntentConfig>} */
export const GSC_INTENT_KEYS = {
	'guide-10': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Notre choix n°1' },
			{ id: 'elegoo-robot-car', badge: 'Budget intermédiaire' },
		],
		table: [
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'elegoo-robot-car', badge: 'Ado avec adulte' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre recommandation 10 ans' },
	},
	'guide-5': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Sans écran' },
			{ id: 'codey-rocky', badge: 'Dès 6 ans' },
		],
		table: [
			{ id: 'botley-2', badge: '4–7 ans' },
			{ id: 'code-and-go-souris', badge: 'Montessori' },
			{ id: 'codey-rocky', badge: '6–9 ans' },
		],
		conclusion: { id: 'botley-2', badge: 'Cadeau 5 ans' },
	},
	'guide-12': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Scratch puis Python' },
			{ id: 'elegoo-robot-car', badge: 'Arduino' },
		],
		table: [
			{ id: 'mbot2', badge: 'Collège' },
			{ id: 'elegoo-robot-car', badge: '13+ avec adulte' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Projet Linux' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix 12 ans' },
	},
	'guide-8': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: 'Choix sûr 8 ans' },
			{ id: 'codey-rocky', badge: 'Tout-en-un' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'mbot2', badge: 'Si budget large' },
		],
		conclusion: { id: 'mbot', badge: 'Notre recommandation 8 ans' },
	},
	'guide-6': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: "Pour aller jusqu'à Scratch" },
		],
		table: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: "Pour aller jusqu'à Scratch" },
			{ id: 'code-and-go-souris', badge: 'Petit budget' },
		],
		conclusion: { id: 'botley-2', badge: 'Notre choix 6 ans' },
	},
	'guide-7': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: 'Meilleur premier robot Scratch' },
		],
		table: [
			{ id: 'botley-2', badge: 'Sans écran' },
			{ id: 'code-and-go-souris', badge: 'Petit budget' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'mbot', badge: 'À construire, à deux' },
		],
		conclusion: { id: 'codey-rocky', badge: 'Si prêt pour les blocs' },
	},
	'guide-14': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'elegoo-robot-car', badge: 'Meilleur choix Arduino' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Projets avancés' },
		],
		table: [
			{ id: 'elegoo-robot-car', badge: 'Arduino' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Linux' },
			{ id: 'cyberpi', badge: 'Python accessible' },
		],
		conclusion: { id: 'elegoo-robot-car', badge: 'Si les moteurs attirent' },
	},
	'hub-best-robot': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'botley-2', badge: '5–7 ans' },
		],
		table: [
			{ id: 'botley-2', badge: '5–7 ans' },
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'elegoo-robot-car', badge: 'Ado' },
		],
		conclusion: { id: 'mbot', badge: 'Hub — premier achat' },
	},
	'raspberry-compare': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'raspberry-pi-5-8gb', badge: 'Usage maker / IA' },
			{ id: 'raspberry-pi-5-4gb', badge: 'Premier Pi 5' },
		],
		table: [
			{ id: 'raspberry-pi-5-4gb', badge: '4 Go' },
			{ id: 'raspberry-pi-5-8gb', badge: '8 Go' },
		],
		conclusion: { id: 'raspberry-pi-5-8gb', badge: 'Choix long terme' },
	},
	'robot-4': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'code-and-go-souris', badge: 'Sans écran' },
			{ id: 'botley-2', badge: 'Robustesse' },
		],
		table: [
			{ id: 'code-and-go-souris', badge: '3–5 ans' },
			{ id: 'botley-2', badge: '4–7 ans' },
			{ id: 'tale-bot-pro', badge: 'Matatalab' },
		],
		conclusion: { id: 'code-and-go-souris', badge: 'Notre choix 4 ans' },
	},
	'mbot-review': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: 'Produit du test' },
			{ id: 'mbot2', badge: 'Montée en gamme' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
		],
		conclusion: { id: 'mbot', badge: 'Oui si 8–12 ans' },
	},
	'mbot-review-en': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot', badge: 'Review subject' },
			{ id: 'mbot2', badge: 'Step-up pick' },
		],
		table: [
			{ id: 'mbot', badge: 'Ages 8–12' },
			{ id: 'mbot2', badge: 'Ages 10–14' },
		],
		conclusion: { id: 'mbot', badge: 'Yes if ages 8–12' },
	},
	'mbot-review-de': {
		locale: 'de',
		market: 'de',
		pick: [
			{ id: 'mbot', badge: 'Im Test' },
			{ id: 'mbot2', badge: 'Upgrade' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 Jahre' },
			{ id: 'mbot2', badge: '10–14 Jahre' },
		],
		conclusion: { id: 'mbot', badge: 'Ja bei 8–12 Jahren' },
	},
	'mbot-review-it': {
		locale: 'it',
		market: 'it',
		pick: [
			{ id: 'mbot', badge: 'In prova' },
			{ id: 'mbot2', badge: 'Versione superiore' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 anni' },
			{ id: 'mbot2', badge: '10–14 anni' },
		],
		conclusion: { id: 'mbot', badge: 'Sì se 8–12 anni' },
	},
	'mbot-review-es': {
		locale: 'es',
		market: 'es',
		pick: [
			{ id: 'mbot', badge: 'Producto del análisis' },
			{ id: 'mbot2', badge: 'Gama superior' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 años' },
			{ id: 'mbot2', badge: '10–14 años' },
		],
		conclusion: { id: 'mbot', badge: 'Sí si 8–12 años' },
	},
	'vacuum-nav': {
		locale: 'en',
		market: 'uk',
		pick: [{ id: 'roborock-q7-m5', badge: 'LiDAR budget pick' }],
		table: [{ id: 'roborock-q7-m5', badge: 'LiDAR + HA' }],
		conclusion: { id: 'roborock-q7-m5', badge: 'Best LiDAR value' },
	},
	'mbot2-vs-cyberpi': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix démo' },
		skipInjectTable: false,
		skipInjectConclusion: true,
	},
	'mbot2-vs-cyberpi-en': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'Rolling robot' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		table: [],
		conclusion: { id: 'mbot2', badge: 'Demo pick' },
		skipInjectTable: true,
		skipInjectConclusion: true,
	},
	'sphero-blueprint': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Notre choix classe' },
			{ id: 'mbot-ranger', badge: 'Terrain & extensions' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
			{ id: 'mbot-ranger', badge: 'Tout-terrain' },
		],
		conclusion: { id: 'mbot2', badge: 'Premier robot' },
		skipInjectConclusion: true,
	},
	'sphero-blueprint-en': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'Class pick' },
			{ id: 'mbot-ranger', badge: 'Outdoor build' },
		],
		table: [
			{ id: 'mbot2', badge: 'Rolling robot' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
			{ id: 'mbot-ranger', badge: 'Ranger kit' },
		],
		conclusion: { id: 'mbot2', badge: 'First robot' },
		skipInjectConclusion: true,
	},
	'sphero-blueprint-de': {
		locale: 'de',
		market: 'de',
		pick: [
			{ id: 'mbot2', badge: 'Klassenfavorit' },
			{ id: 'mbot-ranger', badge: 'Outdoor' },
		],
		table: [
			{ id: 'mbot2', badge: 'Lernroboter' },
			{ id: 'cyberpi', badge: 'WLAN-Platine' },
			{ id: 'mbot-ranger', badge: 'Gelände' },
		],
		conclusion: { id: 'mbot2', badge: 'Erstkauf' },
		skipInjectConclusion: true,
	},
	'sphero-blueprint-it': {
		locale: 'it',
		market: 'it',
		pick: [
			{ id: 'mbot2', badge: 'Scelta scuola' },
			{ id: 'mbot-ranger', badge: 'Fuoristrada' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Scheda Wi-Fi' },
			{ id: 'mbot-ranger', badge: 'Ranger' },
		],
		conclusion: { id: 'mbot2', badge: 'Primo robot' },
		skipInjectConclusion: true,
	},
	'sphero-blueprint-es': {
		locale: 'es',
		market: 'es',
		pick: [
			{ id: 'mbot2', badge: 'Opción clase' },
			{ id: 'mbot-ranger', badge: 'Todo terreno' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot móvil' },
			{ id: 'cyberpi', badge: 'Placa Wi-Fi' },
			{ id: 'mbot-ranger', badge: 'Ranger' },
		],
		conclusion: { id: 'mbot2', badge: 'Primer robot' },
		skipInjectConclusion: true,
	},
	'cyberpi-overview': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix démo' },
		skipInjectConclusion: true,
	},
	'cyberpi-overview-en': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'Rolling robot' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		table: [
			{ id: 'mbot2', badge: 'Rolling robot' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		conclusion: { id: 'mbot2', badge: 'Demo pick' },
		skipInjectConclusion: true,
	},
	'cyberpi-overview-de': {
		locale: 'de',
		market: 'de',
		pick: [
			{ id: 'mbot2', badge: 'Fahrender Robot' },
			{ id: 'cyberpi', badge: 'WLAN-Platine' },
		],
		table: [
			{ id: 'mbot2', badge: 'Fahrender Robot' },
			{ id: 'cyberpi', badge: 'WLAN-Platine' },
		],
		conclusion: { id: 'mbot2', badge: 'Demo-Empfehlung' },
		skipInjectConclusion: true,
	},
	'cyberpi-overview-it': {
		locale: 'it',
		market: 'it',
		pick: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Scheda Wi-Fi' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Scheda Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Scelta demo' },
		skipInjectConclusion: true,
	},
	'mbot-scroll-it': {
		locale: 'it',
		market: 'it',
		pick: [
			{ id: 'mbot', badge: 'Attività matrice' },
			{ id: 'mbot2', badge: 'Python dopo' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 anni' },
			{ id: 'mbot2', badge: '10–14 anni' },
			{ id: 'cyberpi', badge: 'Solo scheda' },
		],
		conclusion: { id: 'mbot', badge: 'Per LED matrix' },
		skipInjectConclusion: true,
	},
	'matatalab-tale-es': {
		locale: 'es',
		market: 'es',
		pick: [
			{ id: 'botley-2', badge: 'Sin pantalla' },
			{ id: 'mbot', badge: 'Siguiente paso' },
		],
		table: [
			{ id: 'botley-2', badge: '4–7 años' },
			{ id: 'mbot', badge: '8–12 años' },
			{ id: 'mbot2', badge: '10–14 años' },
		],
		conclusion: { id: 'botley-2', badge: '5–7 años sin pantalla' },
		skipInjectConclusion: true,
	},
};

/** Chemins (slash final) → clé logique. */
export const GSC_INTENT_PATHS = {
	'/quel-robot-acheter-enfant-10-ans-guide-achat/': 'guide-10',
	'/de/lernroboter-10-jahre/': 'guide-10',
	'/it/robot-programmabile-10-anni/': 'guide-10',
	'/es/robot-programable-10-anos/': 'guide-10',
	'/en/best-robot-for-a-10-year-old/': 'guide-10',
	'/quel-robot-acheter-enfant-5-ans-guide-achat/': 'guide-5',
	'/de/lernroboter-5-jahre/': 'guide-5',
	'/it/robot-programmabile-5-anni/': 'guide-5',
	'/es/robot-programable-5-anos/': 'guide-5',
	'/en/best-robot-for-a-5-year-old/': 'guide-5',
	'/quel-robot-acheter-enfant-12-ans-guide-achat/': 'guide-12',
	'/de/lernroboter-12-jahre/': 'guide-12',
	'/it/robot-programmabile-12-anni/': 'guide-12',
	'/es/robot-programable-12-anos/': 'guide-12',
	'/en/best-robot-for-a-12-year-old/': 'guide-12',
	'/quel-robot-acheter-enfant-8-ans-guide-achat/': 'guide-8',
	'/de/lernroboter-8-jahre/': 'guide-8',
	'/it/robot-programmabile-8-anni/': 'guide-8',
	'/es/robot-programable-8-anos/': 'guide-8',
	'/en/best-robot-for-an-8-year-old/': 'guide-8',
	'/quel-robot-acheter-enfant-6-ans-guide-achat/': 'guide-6',
	'/quel-robot-acheter-enfant-7-ans-guide-achat/': 'guide-7',
	'/robot-programmable-14-ans-ado/': 'guide-14',
	'/meilleur-robot-programmable-enfant-2026/': 'hub-best-robot',
	'/de/bester-programmierbarer-roboter-fuer-kinder/': 'hub-best-robot',
	'/it/miglior-robot-programmabile-per-bambini/': 'hub-best-robot',
	'/es/mejor-robot-programable-para-ninos/': 'hub-best-robot',
	'/en/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/uk/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/ca/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/raspberry-pi-3-vs-4-vs-5-comparatif-2026/': 'raspberry-compare',
	'/de/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/it/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/es/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/en/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/uk/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/ca/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/robot-enfant-4-ans/': 'robot-4',
	'/de/lernroboter-4-jahre/': 'robot-4',
	'/it/robot-programmabile-4-anni/': 'robot-4',
	'/es/robot-programable-4-anos/': 'robot-4',
	'/en/best-robot-for-a-4-year-old/': 'robot-4',
	'/mbot-avis-faut-il-acheter-pour-un-enfant/': 'mbot-review',
	'/de/mbot-test-kaufen/': 'mbot-review-de',
	'/it/mbot-recensione-vale-la-pena/': 'mbot-review-it',
	'/en/mbot-review-worth-buying/': 'mbot-review-en',
	'/uk/mbot-review-worth-buying/': 'mbot-review-en',
	'/ca/mbot-review-worth-buying/': 'mbot-review-en',
	'/domotique/robot-aspirateur-navigation-lidar-camera-gyroscope/': 'vacuum-nav',
	'/en/smart-home/robot-vacuum-navigation-lidar-camera-gyro/': 'vacuum-nav',
	'/mbot2-vs-cyberpi-comparatif/': 'mbot2-vs-cyberpi',
	'/en/mbot2-vs-cyberpi/': 'mbot2-vs-cyberpi-en',
	'/sphero-blueprint-robotics-presentation-avis-robot-modulaire/': 'sphero-blueprint',
	'/en/sphero-blueprint-robotics-review-modular-robot/': 'sphero-blueprint-en',
	'/uk/sphero-blueprint-robotics-review-modular-robot/': 'sphero-blueprint-en',
	'/ca/sphero-blueprint-robotics-review-modular-robot/': 'sphero-blueprint-en',
	'/de/sphero-blueprint-robotics-test-modularer-roboter/': 'sphero-blueprint-de',
	'/it/sphero-blueprint-robotics-recensione-robot-modulare/': 'sphero-blueprint-it',
	'/es/sphero-blueprint-robotics-opinion-robot-modular/': 'sphero-blueprint-es',
	'/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/': 'cyberpi-overview',
	'/en/makeblock-cyberpi-overview/': 'cyberpi-overview-en',
	'/uk/makeblock-cyberpi-overview/': 'cyberpi-overview-en',
	'/ca/makeblock-cyberpi-overview/': 'cyberpi-overview-en',
	'/de/makeblock-cyberpi-ueberblick/': 'cyberpi-overview-de',
	'/it/makeblock-cyberpi-panoramica/': 'cyberpi-overview-it',
	'/it/attivita-mbot-far-scorrere-testo/': 'mbot-scroll-it',
	'/es/matatalab-tale-bot-robot-educativo/': 'matatalab-tale-es',
	'/es/mbot-opinion-vale-la-pena/': 'mbot-review-es',
};