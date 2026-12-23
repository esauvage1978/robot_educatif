import type { GuideTemplate } from '../types';

/**
 * Installer Home Assistant sur Raspberry Pi 5 (gabarit RXM catalogue, modèle article 5 ans).
 * ASIN vérifiés Amazon.fr ; prix à relever sur la fiche du jour.
 */
export const homeAssistantPi5Fr: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Domotique', href: '/domotique/' },
		{ label: 'Installer Home Assistant sur Raspberry Pi 5' },
	],
	h1: 'Installer Home Assistant sur Raspberry Pi 5 : guide complet 2026',
	lede:
		'Home Assistant OS sur Raspberry Pi 5 : image officielle, carte SD ou SSD NVMe, premier démarrage sur homeassistant.local:8123, puis clé Zigbee ou nœuds ESPHome.',
	authorRole: 'Teste la domotique à la maison, en famille',
	illustration: {
		src: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
		srcSmall: '/images/blog-thumbnails/home-assistant-raspberry-pi-5-installation.webp',
		width: 1200,
		height: 900,
		alt: 'Raspberry Pi 5 avec écran Home Assistant et carte microSD',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			'Flashez <strong>Home Assistant OS</strong> pour <strong>Raspberry Pi 5</strong> (SD ou NVMe), terminez l’onboarding, puis ajoutez une clé <strong>Zigbee</strong> (ZHA ou <strong>Zigbee2MQTT</strong>) ou des nœuds <strong>ESPHome</strong>. Matériel : Pi 5, alimentation 27&nbsp;W, stockage fiable. Budget indicatif ~100–150&nbsp;€. <strong>Verdict</strong> : meilleure voie open source locale sur Pi 5.',
		ctaLabel: 'Voir le matériel recommandé',
		ctaHref: '#modeles',
	},
	pointsTitle: 'Les points clés à retenir',
	pointsIntro: 'Avant de flasher l’image, ces quatre points évitent les blocages les plus fréquents sur Pi 5.',
	points: [
		{
			icon: 'shield',
			title: 'Alimentation officielle 27 W',
			text:
				'Le Pi 5 consomme jusqu’à 12 W sous charge : une alim 15 W provoque des freeze. Utilisez le bloc USB-C rouge Raspberry Pi 27 W.',
		},
		{
			icon: 'puzzle',
			title: 'Stockage fiable (A2 ou NVMe)',
			text:
				'Carte microSD classe A2 (SanDisk Extreme) ou SSD NVMe via le HAT M.2 : la base HA écrit souvent ; évitez les cartes no-name.',
		},
		{
			icon: 'learn',
			title: 'Ethernet plutôt que Wi-Fi',
			text:
				'Branchez le Pi en RJ45 : latence plus basse et moins d’interférences avec Zigbee 2,4 GHz sur la même antenne.',
		},
		{
			icon: 'clock',
			title: 'Sauvegardes Supervisor',
			text:
				'Créez une sauvegarde complète avant add-on Zigbee, gros changements YAML ou migration SD → NVMe.',
		},
	],
	productsTitle: 'Matériel recommandé pour ce guide',
	productsIntro:
		'Le Pi 5 4 Go suffit pour la plupart des foyers ; ajoutez un dongle Zigbee si vous visez capteurs et prises mesh. Pour une alternative mini PC x86 silencieux (SSD NVMe, Frigate), voir le GEEKOM Mini Air12 N150 ci-dessous. Prix du jour via nos liens /go/.',
	products: [
		{
			id: 'raspberry-pi-5-4gb',
			name: 'Raspberry Pi 5 4 Go',
			kicker: 'Raspberry Pi · carte + kit alim / boîtier selon offre',
			asin: 'B0CK3L9WD3',
			image: '/images/products/raspberry-pi-5-4gb.webp',
			imageAlt: 'Carte Raspberry Pi 5 4 Go vue de dessus',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Installation Home Assistant seule ou avec une vingtaine d’appareils, sans Frigate lourd ni NAS sur le même Pi.',
			strengths:
				'Performances nettes vs Pi 4, PCIe pour NVMe, GPIO pour projets ESPHome en local.',
			toKnow:
				'Prévoir alimentation 27 W, boîtier et stockage en plus de la carte nue. Pour Frigate multi-cam, voir la version 8 Go.',
		},
		{
			id: 'sonoff-zbdongle-e',
			name: 'SONOFF ZBDongle-E',
			kicker: 'SONOFF · coordinateur Zigbee USB',
			asin: 'B0B6P22YJC',
			image: '/images/products/sonoff-zbdongle-e.webp',
			imageAlt: 'Clé USB Zigbee SONOFF ZBDongle-E avec antenne',
			imageWidth: 600,
			imageHeight: 600,
			forWho:
				'Ceux qui ajoutent capteurs, prises et ampoules Zigbee à Home Assistant (ZHA ou Zigbee2MQTT).',
			strengths:
				'Antenne SMA, firmware modifiable, compatible ZHA et Zigbee2MQTT, bon rapport qualité-prix.',
			toKnow:
				'Brancher sur un port USB du Pi (éviter hub non alimenté). Comparatif : <a href="/domotique/meilleur-dongle-zigbee-home-assistant/">meilleur dongle Zigbee</a>.',
		},
		{
			id: 'geekom-mini-air12-n150',
			name: 'GEEKOM Mini Air12 N150 (16 Go / 512 Go)',
			kicker: 'GEEKOM · mini PC x86 pour Home Assistant',
			asin: 'B0CNSYWHLR',
			image: 'https://m.media-amazon.com/images/I/61Y+o0YqJZL._SL500_.jpg',
			imageAlt: 'GEEKOM Mini Air12 N150',
			imageWidth: 500,
			imageHeight: 500,
			forWho:
				'Ceux qui préfèrent un N150 silencieux avec SSD NVMe pour Home Assistant OS (bare metal) ou une VM, sans microSD et avec plus de marge CPU pour Frigate.',
			strengths:
				'Intel Twin Lake N150, 16 Go DDR5, NVMe 512 Go, Gigabit Ethernet et Wi‑Fi 6 — format bureau discret, dongle Zigbee USB en façade comme sur un Pi.',
			toKnow:
				'Comparer au Pi 5 sur le long format : <a href="/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/">test GMKtec M6 Ultra</a>. Prix à vérifier chez le vendeur.',
			partners: [
				{
					label: 'Geekom FR',
					url: '/go/aw-97677-2760761fd5/',
					mid: '97677',
				},
			],
		},
	],
	faqTitle: 'FAQ, questions fréquentes',
	faq: [
		{
			question: 'homeassistant.local ne répond pas ?',
			answerHtml:
				'Vérifiez que le PC est sur le même LAN que le Pi, puis essayez l’IP affichée dans la box (app Fing ou interface Freebox/Livebox). Sur Windows, installez Bonjour si le .local échoue. Détail dans le corps du guide (étape 2).',
		},
		{
			question: 'Le premier boot est très long ?',
			answerHtml:
				'Normal : 10 à 20 minutes la première fois (téléchargement des conteneurs Docker). Les démarrages suivants prennent 30 à 50 s en SD, moins en NVMe.',
		},
		{
			question: 'Quand ajouter le Zigbee ?',
			answerHtml:
				'Après l’onboarding HA et les mises à jour Supervisor. Branchez le dongle directement sur le Pi, puis installez ZHA ou l’add-on Zigbee2MQTT. Guide : <a href="/domotique/home-assistant-zigbee2mqtt-ou-zha/">Zigbee2MQTT ou ZHA</a>.',
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			title: 'Home Assistant Green vs Raspberry Pi 5',
			href: '/domotique/home-assistant-green-vs-raspberry-pi-5/',
			text: 'Box toute faite ou Pi 5 monté soi-même : le bon choix selon votre profil.',
			image: '/images/blog-thumbnails/home-assistant-green-vs-raspberry-pi-5.webp',
		},
		{
			title: 'Meilleur dongle Zigbee pour Home Assistant',
			href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
			text: 'ZBDongle-E, ConBee, ZBT-2 : comparatif et prix du jour.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Débuter en domotique : par où commencer ?',
			href: '/domotique/debuter-domotique-par-ou-commencer/',
			text: 'Hub, protocoles et premiers achats sans mauvaise surprise.',
			image: '/images/blog-thumbnails/debuter-domotique-par-ou-commencer.webp',
		},
	],
};