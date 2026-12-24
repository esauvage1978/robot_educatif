import type { GuideTemplate } from './types';

type RubriqueCategory = 'debuter' | 'home-assistant' | 'esp32' | 'guides-achat';
type RubriqueLang = 'fr' | 'en';

const shells: Record<RubriqueLang, Record<RubriqueCategory, Pick<GuideTemplate, 'breadcrumb' | 'answer' | 'pointsTitle' | 'pointsIntro' | 'points' | 'illustration'>>> = {
	fr: {
		debuter: {
			breadcrumb: [
				{ label: 'Accueil', href: '/' },
				{ label: 'Domotique', href: '/domotique/' },
				{ label: 'Débuter' },
			],
			illustration: {
				src: '/images/models/home-assistant-green.webp',
				width: 960,
				height: 540,
				alt: 'Home Assistant Green pour débuter en domotique',
			},
			answer: {
				title: 'La réponse en 30 secondes',
				html:
					'Débuter : <strong>Home Assistant</strong> (Green ou Pi 5), une <strong>clé Zigbee</strong>, puis capteurs et prises — tout en local. Cette rubrique indexe les guides pour protocole, système et équipement en location.',
				ctaLabel: 'Guide complet débuter',
				ctaHref: '/domotique/debuter-domotique-par-ou-commencer/',
			},
			pointsTitle: 'Les points à vérifier',
			pointsIntro: 'Avant d’acheter :',
			points: [
				{ icon: 'shield', title: 'Objectif', text: 'Sécurité, confort ou énergie : le parcours change.' },
				{ icon: 'puzzle', title: 'Box locale', text: 'Home Assistant évite le cloud obligatoire.' },
				{ icon: 'learn', title: 'Protocole', text: 'Zigbee pour capteurs — comparer sur la matrice compatibilité.' },
			],
		},
		'home-assistant': {
			breadcrumb: [
				{ label: 'Accueil', href: '/' },
				{ label: 'Domotique', href: '/domotique/' },
				{ label: 'Home Assistant' },
			],
			illustration: {
				src: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				width: 960,
				height: 540,
				alt: 'Installation Home Assistant sur Raspberry Pi 5',
			},
			answer: {
				title: 'La réponse en 30 secondes',
				html:
					'Cette rubrique regroupe <strong>tout pour installer et faire vivre Home Assistant</strong> : matériel (Green ou Pi 5), radio Zigbee, secours électrique et projets capteurs avec code prêt à copier.',
				ctaLabel: 'Installer HA sur Pi 5',
				ctaHref: '/domotique/home-assistant-raspberry-pi-5-installation/',
			},
			pointsTitle: 'Les points à vérifier',
			pointsIntro: '',
			points: [
				{ icon: 'puzzle', title: 'Matériel', text: 'Green prêt à l’emploi ou Pi 5 si vous bricolez déjà.' },
				{ icon: 'shield', title: 'Zigbee', text: 'ZHA ou Zigbee2MQTT — les deux conviennent selon la clé USB.' },
				{ icon: 'learn', title: 'Projets Pi', text: 'GPIO/I2C sur le Pi pour capteurs filaires documentés ici.' },
			],
		},
		esp32: {
			breadcrumb: [
				{ label: 'Accueil', href: '/' },
				{ label: 'Domotique', href: '/domotique/' },
				{ label: 'Projets ESP32' },
			],
			illustration: {
				src: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
				srcSmall: '/images/domotique/esp32-rubrique/hero-esp32-devkit-480.webp',
				width: 960,
				height: 540,
				alt: 'Projets ESP32 avec ESPHome',
			},
			answer: {
				title: 'La réponse en 30 secondes',
				html:
					'Commencez par <strong>choisir une carte ESP32</strong>, réalisez un <strong>capteur de température ESPHome</strong>, puis un projet complet. ESPHome relie la carte à Home Assistant.',
				ctaLabel: 'Créer mon capteur',
				ctaHref: '/domotique/esp32-esphome-capteur-temperature/',
				ctaProductLabel: 'Comparer les cartes',
				ctaProductHref: '/domotique/quelle-carte-esp32-choisir-domotique/',
			},
			pointsTitle: 'Les points à vérifier',
			pointsIntro: 'Parcours conseillé :',
			points: [
				{ icon: 'puzzle', title: 'Carte DevKit', text: 'Comparer ESP32, S3, C6 et H2 avant achat.' },
				{ icon: 'shield', title: 'Premier capteur', text: 'Tutoriel température avec YAML fourni.' },
				{ icon: 'family', title: 'Projet garage', text: 'Relais en contact sec + capteur d’ouverture.' },
			],
		},
		'guides-achat': {
			breadcrumb: [
				{ label: 'Accueil', href: '/' },
				{ label: 'Domotique', href: '/domotique/' },
				{ label: "Guides d'achat" },
			],
			illustration: {
				src: '/images/blog-thumbnails/domotique-hub.png',
				width: 960,
				height: 540,
				alt: 'Guides d’achat domotique',
			},
			answer: {
				title: 'La réponse en 30 secondes',
				html:
					'Les <strong>guides d’achat domotique</strong> comparent dongles Zigbee, prises, hubs et aspirateurs avec prix du jour et compatibilité Home Assistant — choisissez la fiche qui correspond à votre liste.',
				ctaLabel: 'Meilleur dongle Zigbee',
				ctaHref: '/domotique/meilleur-dongle-zigbee-home-assistant/',
			},
			pointsTitle: 'Les points à vérifier',
			pointsIntro: '',
			points: [
				{ icon: 'puzzle', title: 'Budget', text: 'Fixer un plafond avant le comparatif détaillé.' },
				{ icon: 'shield', title: 'Intégration HA', text: 'Vérifier l’intégration officielle ou locale.' },
				{ icon: 'learn', title: 'Protocole', text: 'Zigbee, Wi-Fi ou Thread selon l’usage capteur / actuateur.' },
			],
		},
	},
	en: {
		debuter: {
			breadcrumb: [
				{ label: 'Home', href: '/en/' },
				{ label: 'Smart home', href: '/en/smart-home/' },
				{ label: 'Getting started' },
			],
			illustration: {
				src: '/images/models/home-assistant-green.webp',
				width: 960,
				height: 540,
				alt: 'Home Assistant Green smart home hub',
			},
			answer: {
				title: 'The answer in 30 seconds',
				html:
					'Start with a <strong>local Home Assistant</strong> hub (Green or Pi 5), a <strong>Zigbee USB stick</strong>, then battery sensors and smart plugs — this hub links the beginner walkthroughs.',
				ctaLabel: 'Full beginner guide',
				ctaHref: '/en/smart-home/getting-started/',
			},
			pointsTitle: 'Key points',
			pointsIntro: 'Before you buy:',
			points: [
				{ icon: 'shield', title: 'Goal', text: 'Security, comfort or energy — the shopping list changes.' },
				{ icon: 'puzzle', title: 'Local hub', text: 'Home Assistant keeps automations off mandatory clouds.' },
				{ icon: 'learn', title: 'Radio', text: 'Zigbee for sensors; compare on the compatibility matrix.' },
			],
		},
		'home-assistant': {
			breadcrumb: [
				{ label: 'Home', href: '/en/' },
				{ label: 'Smart home', href: '/en/smart-home/' },
				{ label: 'Home Assistant' },
			],
			illustration: {
				src: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
				width: 960,
				height: 540,
				alt: 'Home Assistant on Raspberry Pi 5',
			},
			answer: {
				title: 'The answer in 30 seconds',
				html:
					'This hub lists <strong>everything to install and run Home Assistant</strong>: hardware (Green or Pi 5), Zigbee radios, backup power and Raspberry Pi sensor builds with copy-paste code.',
				ctaLabel: 'Install HA on Pi 5',
				ctaHref: '/en/smart-home/install-home-assistant-raspberry-pi-5/',
			},
			pointsTitle: 'Key points',
			pointsIntro: '',
			points: [
				{ icon: 'puzzle', title: 'Hardware', text: 'Green is plug-and-play; Pi 5 if you already tinker.' },
				{ icon: 'shield', title: 'Zigbee', text: 'ZHA or Zigbee2MQTT — pick from your USB stick and brands.' },
				{ icon: 'learn', title: 'GPIO projects', text: 'Wired sensors on the Pi are documented here.' },
			],
		},
		esp32: {
			breadcrumb: [
				{ label: 'Home', href: '/en/' },
				{ label: 'Smart home', href: '/en/smart-home/' },
				{ label: 'ESP32 projects' },
			],
			illustration: {
				src: '/images/domotique/esp32/esp32-c6-devkitc.webp',
				width: 960,
				height: 540,
				alt: 'ESP32 DevKit for ESPHome',
			},
			answer: {
				title: 'The answer in 30 seconds',
				html:
					'Pick a <strong>DevKit ESP32</strong>, flash one <strong>ESPHome</strong> sensor, adopt it in <strong>Home Assistant</strong>, then browse the step-by-step builds below.',
				ctaLabel: 'Temperature sensor tutorial',
				ctaHref: '/en/smart-home/esp32-esphome-temperature-sensor/',
				ctaProductLabel: 'Compare ESP32 boards',
				ctaProductHref: '/en/smart-home/which-esp32-board-for-smart-home/',
			},
			pointsTitle: 'Key points',
			pointsIntro: '',
			points: [
				{ icon: 'puzzle', title: 'ESPHome YAML', text: 'No full-time C++ for most sensors.' },
				{ icon: 'shield', title: 'USB first flash', text: 'Then OTA over Wi-Fi once adopted.' },
				{ icon: 'learn', title: 'DevKit classic', text: 'Best-documented board for a first sensor.' },
			],
		},
		'guides-achat': {
			breadcrumb: [
				{ label: 'Home', href: '/en/' },
				{ label: 'Smart home', href: '/en/smart-home/' },
				{ label: 'Buying guides' },
			],
			illustration: {
				src: '/images/blog-thumbnails/domotique-hub.png',
				width: 960,
				height: 540,
				alt: 'Smart home buying guides',
			},
			answer: {
				title: 'The answer in 30 seconds',
				html:
					'<strong>Buying guides</strong> compare Zigbee sticks, plugs, hubs and robot vacuums with today’s prices and Home Assistant integration — open the card that matches your list.',
				ctaLabel: 'Best Zigbee dongle',
				ctaHref: '/en/smart-home/best-zigbee-dongle-home-assistant/',
			},
			pointsTitle: 'Key points',
			pointsIntro: '',
			points: [
				{ icon: 'puzzle', title: 'Budget', text: 'Set a ceiling before the detailed tables.' },
				{ icon: 'shield', title: 'HA integration', text: 'Prefer official or local integrations.' },
				{ icon: 'learn', title: 'Protocol', text: 'Zigbee, Wi-Fi or Thread depending on device role.' },
			],
		},
	},
};

export function domotiqueRubriqueGuide(
	category: RubriqueCategory,
	lang: RubriqueLang,
	opts: {
		title: string;
		description: string;
		faqSchema?: { question: string; answer: string }[];
	},
): GuideTemplate {
	const shell = shells[lang][category];
	return {
		...shell,
		h1: opts.title,
		lede: opts.description,
		authorRole: lang === 'fr' ? 'Éditeur de ROBOT éducatif' : 'ROBOT éducatif editor',
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: lang === 'fr' ? 'FAQ' : 'FAQ',
		faq: (opts.faqSchema ?? []).map((f) => ({
			question: f.question,
			answerHtml: `<p>${f.answer}</p>`,
		})),
		readAlsoTitle: '',
		readAlso: [],
	};
}