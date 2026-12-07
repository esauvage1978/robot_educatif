/**
 * Données réalistes pour le catalogue /styleguide/blocs/ (pas de prix inventés : exemples indicatifs).
 */

export const SAMPLE_AUTHOR = {
	name: 'Emmanuel Sauvage',
	role: 'Éditeur de ROBOT éducatif',
	href: '/about/',
	photo: '/images/authors/emmanuel-sauvage.webp',
	updatedLabel: 'Mis à jour le 7 novembre 2026',
};

export const SAMPLE_OFFER_HOMEY = {
	name: 'Homey Pro',
	image: '/images/domotique/homey/homey-pro-appareil-dans-boite.webp',
	href: '/go/homey-pro/',
	price: '410,28 €',
	priceLabel: 'sur Amazon.fr · Relevé le 07/11/2026',
	cta: 'Voir sur Amazon',
	sponsored: true,
	trust: ['Produit de ce test', 'Prix relevé le 07/11/2026', 'Lien affilié'],
};

export const SAMPLE_CHECKPOINTS = [
	{ icon: 'age', title: 'Un usage adapté à 5 ans', text: 'Gros boutons et flèches plutôt que du texte.' },
	{ icon: 'learn', title: 'Des apprentissages concrets', text: 'Séquences, gauche/droite, sans jargon.' },
	{ icon: 'shield', title: 'Robuste et sûr', text: 'Boîtier fermé, peu de petites pièces.' },
	{ icon: 'family', title: 'Un temps de jeu partagé', text: '10 à 20 minutes par séance à 5 ans.' },
];

export const SAMPLE_QUICK_PICKS = [
	{ kind: 'best', image: '/images/products/cutouts/botley-2.webp', imageAlt: 'Botley 2.0', text: '<strong>Botley 2.0</strong> — défis dès 5 ans.' },
	{ kind: 'budget', image: '/images/products/cutouts/code-and-go-souris.webp', imageAlt: 'Code & Go', text: '<strong>Code &amp; Go</strong> — entrée douce dès 4 ans.' },
	{ kind: 'further', text: 'Guide <a href="/quel-robot-acheter-enfant-6-ans-guide-achat/">6 ans</a> pour aller plus loin.' },
];

export const SAMPLE_PROTOCOLS = ['Zigbee', 'Matter', 'Thread', 'Z-Wave', 'Wi-Fi', 'Bluetooth', '433 MHz', 'IR'];

export const SAMPLE_STEPS = [
	{
		title: 'Brancher le boîtier',
		image: '/images/domotique/homey/homey-pro-contenu-adaptateur-ethernet.webp',
		imageAlt: 'Homey Pro branché',
		text: 'Brancher l’adaptateur Ethernet, le câble réseau et l’alimentation.',
		checks: ['Adaptateur vendu à part', 'Wi-Fi possible pour démarrer'],
	},
	{
		title: "Lancer l'appli Homey",
		image: '/images/domotique/homey/homey-app-tout-est-pret.webp',
		imageAlt: 'Écran de configuration',
		text: 'Ouvrir l’application et suivre l’assistant.',
	},
	{
		title: 'Connecter le réseau',
		text: 'Choisir Wi-Fi ou Ethernet selon votre installation.',
	},
	{
		title: 'Configurer la maison',
		text: 'Créer les pièces et étages dans l’application.',
	},
];

export const SAMPLE_CAROUSEL = [
	{
		name: 'Makeblock mBot2',
		badge: 'Notre choix 8-12 ans',
		image: '/images/products/cutouts/mbot2.webp',
		summary: 'Robot éducatif modulaire, Scratch et Python.',
		price: '≈ 179,99 €',
		priceDate: '06/12/2026',
		href: '/go/mbot2/',
		rating: 5,
	},
	{
		name: 'Botley 2.0',
		badge: 'Dès 5 ans',
		image: '/images/products/cutouts/botley-2.webp',
		summary: 'Programmation sans écran, défis et obstacles.',
		price: '≈ 103,20 €',
		priceDate: '06/12/2026',
		href: '/go/botley-2/',
		rating: 5,
	},
	{
		name: 'Home Assistant Green',
		badge: 'Domotique',
		image: '/images/products/home-assistant-green.webp',
		summary: 'Box prête pour Home Assistant.',
		price: 'Voir fiche',
		priceDate: '',
		href: '/go/home-assistant-green/',
		rating: 4,
	},
];

export const SAMPLE_CATEGORY_TILES = [
	{ title: 'Robotique éducative', text: 'Robots, kits et guides par âge', href: '/categorie/guide/', theme: 'yellow', icon: 'robot' },
	{ title: 'Programmation', text: 'Scratch, mBlock, Python…', href: '/programmation/', theme: 'violet', icon: 'code' },
	{ title: 'Domotique', text: 'Home Assistant, Zigbee, Matter…', href: '/domotique/', theme: 'mint', icon: 'home' },
	{ title: 'Maker / ESP32', text: 'ESP32, Arduino, Raspberry Pi', href: '/domotique/rubrique/esp32/', theme: 'orange', icon: 'chip' },
];

export const SAMPLE_EXPLORE = [
	{ kicker: 'Âge', title: 'Guides par âge', text: 'Le bon robot selon l’âge.', href: '/quel-robot-acheter-enfant-5-ans-guide-achat/', img: 'age-5-7', icon: 'robot' },
	{ kicker: 'Comparer', title: 'Comparatifs robots', text: 'Choisir avant d’acheter.', href: '/meilleur-robot-programmable-enfant-2026/', img: 'projet-mbot', icon: 'code' },
	{ kicker: 'Maison', title: 'Projets domotique', text: 'Capteurs et automatisations.', href: '/domotique/', img: 'domotique', icon: 'home', edRatio: '4/3' },
	{ kicker: 'ESP32', title: 'Tutoriels ESP32', text: 'ESPHome et DIY.', href: '/domotique/rubrique/esp32/', img: '/images/products/esp32-c6-devkitc.webp', icon: 'chip', productImg: true },
];

export const SAMPLE_TRUST = [
	{ icon: 'book', title: 'Pédagogique', text: 'Des contenus clairs pour apprendre en pratique.' },
	{ icon: 'shield', title: 'Fiable', text: 'Sélections indépendantes.' },
	{ icon: 'cart', title: 'Pratique', text: 'Liens vers les produits cités.' },
	{ icon: 'users', title: 'Pour tous', text: 'Enfants, parents, enseignants.' },
];

export const SAMPLE_COMPARE_TABLE = {
	columns: [
		{ key: 'a', label: 'Botley 2.0' },
		{ key: 'b', label: 'Code & Go' },
		{ key: 'c', label: 'mBot2' },
	],
	rows: [
		{ label: 'Âge', cells: { a: '5–7 ans', b: '4–6 ans', c: '8+ ans' } },
		{ label: 'Écran', cells: { a: 'Non', b: 'Non', c: 'Oui (app)' } },
		{ label: 'Prix indicatif', cells: { a: '<strong>≈ 103 €</strong>', b: '≈ 45 €', c: '≈ 150 €' }, highlight: 'a' },
	],
};

export const SAMPLE_GALLERY_HOMEY = [
	{ src: '/images/domotique/homey/homey-pro-boite.webp', alt: 'Boîte Homey Pro', caption: 'Carton produit.' },
	{ src: '/images/domotique/homey/homey-pro-guide-demarrage.webp', alt: 'Guide démarrage', caption: 'Quick start.' },
	{ src: '/images/domotique/homey/homey-pro-appareil-dans-boite.webp', alt: 'Boîtier dans la boîte', caption: 'Mousse de calage.' },
];

export const SAMPLE_SEARCH_DEMO = {
	query: 'robot enfant 5 ans',
	filters: [
		{ id: 'all', label: 'Tout', active: true },
		{ id: 'guide', label: 'Guides' },
		{ id: 'domo', label: 'Domotique' },
		{ id: 'maker', label: 'Maker' },
	],
	results: [
		{ kicker: 'Guide d’achat', title: 'Quel robot à 5 ans ?', href: '/quel-robot-acheter-enfant-5-ans-guide-achat/', snippet: 'Botley, Code & Go, critères pédagogiques…', featured: true },
		{ kicker: 'Comparatif', title: 'Meilleurs robots 2026', href: '/meilleur-robot-programmable-enfant-2026/', snippet: 'Tableau multi-âges.' },
	],
};

export const SAMPLE_ERROR_CODES = [
	{ code: 'E201', title: 'Communication Zigbee interrompue', brand: 'Tuya' },
	{ code: 'RED_RING', title: 'Anneau rouge Homey', brand: 'Athom' },
	{ code: 'F28', title: 'Perte de flamme chaudière', brand: 'Vaillant' },
];