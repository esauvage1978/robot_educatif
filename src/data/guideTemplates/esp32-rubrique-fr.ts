import type { GuideTemplate } from './types';

/** Rubrique éditoriale ESP32 — gabarit guide (aligné sur la page en ligne, déc. 2026). */
export const esp32RubriqueFrGuide: GuideTemplate = {
	breadcrumb: [
		{ label: 'Accueil', href: '/' },
		{ label: 'Domotique', href: '/domotique/' },
		{ label: 'Projets ESP32' },
	],
	h1: 'Projets ESP32 avec ESPHome : cartes, capteurs, idées',
	lede:
		'Projets ESP32 et ESPHome : quelle carte choisir (ESP32, S3, C3, C6, H2), un capteur de température, une porte de garage pilotée au smartphone et 10 idées de projets.',
	authorRole: 'Éditeur de ROBOT éducatif',
	illustration: {
		src: '/images/domotique/esp32-rubrique/hero-esp32-devkit-720.webp',
		srcSmall: '/images/domotique/esp32-rubrique/hero-esp32-devkit-480.webp',
		width: 960,
		height: 540,
		alt: 'Projets ESP32 avec ESPHome : cartes, capteurs, idées',
	},
	answer: {
		title: 'La réponse en 30 secondes',
		html:
			'Commencez par <strong>choisir une carte ESP32</strong>, réalisez un <strong>capteur de température</strong>, puis un <strong>projet complet</strong> (garage, idées). ESPHome relie la carte à Home Assistant.',
		ctaLabel: 'Réaliser mon premier capteur',
		ctaHref: '/domotique/esp32-esphome-capteur-temperature/',
		ctaProductLabel: 'Choisir ma carte ESP32',
		ctaProductHref: '/domotique/quelle-carte-esp32-choisir-domotique/',
	},
	pointsTitle: 'Les points à vérifier',
	pointsIntro: 'Parcours conseillé sur cette rubrique :',
	points: [
		{
			icon: 'puzzle',
			title: 'Carte DevKit',
			text: 'Comparer ESP32, S3, C6, H2 avant achat.',
		},
		{
			icon: 'shield',
			title: 'Capteur température',
			text: 'Premier montage ESPHome avec YAML fourni.',
		},
		{
			icon: 'family',
			title: 'Projet garage',
			text: 'Relais en contact sec + capteur d’ouverture.',
		},
		{
			icon: 'learn',
			title: 'Hub projets',
			text: 'Onze fiches détaillées sur l’index projets ESP32.',
		},
	],
	productsTitle: '',
	productsIntro: '',
	products: [],
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Par quelle carte ESP32 commencer ?',
			answerHtml:
				'Une DevKit clairement identifiée (ESP32 classique ou ESP32-C6) est plus simple qu’une carte minuscule aux boutons cachés. Notre <a href="/domotique/quelle-carte-esp32-choisir-domotique/">guide des cartes</a> détaille les différences.',
		},
		{
			question: 'Faut-il savoir souder pour un premier projet ?',
			answerHtml:
				'Non, pour un capteur de température ou un premier nœud sur plaque d’essai. Les installations définitives se font ensuite avec des borniers ou des headers.',
		},
		{
			question: 'ESPHome ou Tasmota ?',
			answerHtml:
				'ESPHome s’intègre nativement à Home Assistant et correspond à nos tutoriels. Tasmota reste pertinent si vous êtes déjà entièrement sur MQTT.',
		},
		{
			question: 'Peut-on l’utiliser en appartement locataire ?',
			answerHtml:
				'Oui : les capteurs sur batterie et les nœuds alimentés en USB ne demandent pas de saignées. Privilégiez des relais sur prise si vous ne pouvez pas toucher l’installation fixe.',
		},
		{
			question: 'Le premier flash se fait-il en USB ?',
			answerHtml:
				'Oui. Le <a href="/domotique/flasher-code-esp32-esphome/">premier flash se fait en USB</a>. Ensuite, une fois l’appareil adopté, les <a href="/domotique/mises-a-jour-ota-esphome/">mises à jour peuvent passer en OTA</a>, sans câble.',
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [],
};