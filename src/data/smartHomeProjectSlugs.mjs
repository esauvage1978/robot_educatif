import {
	BUDGET_TIERS,
	PRODUCTS,
	USE_CASES,
	USE_CASE_CATEGORIES,
	computeBill,
	formatBillAmount,
} from './smartHomeUseCaseConfigurator.mjs';

/** Mapping permanent SEO : id cas d’usage → slug URL `/domotique/projets/<slug>/` */
export const USE_CASE_ID_TO_SLUG = {
	"garage-porte-smartphone": "porte-garage-connectee",
	"portail-electrique": "portail-electrique-connecte",
	"boite-lettres-colis": "boite-aux-lettres-connectee",
	"sonnette-carillon-photo": "sonnette-connectee-notification-photo",
	"volets-roulants-filaires": "volet-roulant-connecte",
	"store-banne-soleil-vent": "store-banne-automatise-vent-soleil",
	"rideaux-switchbot": "motoriser-rideaux-existants",
	"eclairage-sans-neutre": "eclairage-sans-neutre",
	"va-et-vient-domotise": "va-et-vient-connecte",
	"presence-couloir-wc": "eclairage-automatique-presence",
	"dimmer-spots-led": "variateur-led-connecte",
	"radiateurs-robinets": "tetes-thermostatiques-connectees",
	"radiateur-fil-pilote-electric": "radiateur-fil-pilote",
	"chaudiere-contact-sec": "thermostat-connecte-chaudiere-contact-sec",
	"chauffe-eau-heures-creuses": "chauffe-eau-connecte",
	"vmc-humidite-sdb": "vmc-automatisee-humidite",
	"conso-tableau-solaire": "suivi-consommation-electrique",
	"alerte-lave-linge": "alerte-fin-lave-linge",
	"coupure-veilles": "couper-veilles-automatiquement",
	"secours-ups-box": "onduleur-box-internet-home-assistant",
	"alerte-congelateur-cave": "alarme-temperature-congelateur",
	"camera-solaire-exterieure": "camera-exterieure-solaire-sans-fil",
	"box-home-assistant-locale": "installer-home-assistant",
	"portillon-gache-electrique-connectee": "portillon-gache-electrique-nfc-smartphone",
	"serrure-connectee-cylindre-europeen": "serrure-connectee-cylindre-europeen-sans-percer",
	"clavier-code-exterieur-connecte": "clavier-code-exterieur-zigbee-wifi",
	"domotiser-interphone-existant": "domotiser-interphone-filaire-contact-sec",
	"ouverture-portail-approche-voiture": "ouverture-portail-approche-voiture-beacon",
	"eclairage-allee-ouverture-portail": "eclairage-allee-couplage-portail",
	"detecteur-place-parking-garage": "detecteur-place-parking-garage-ultrason",
	"alerte-portillon-jardin-ouvert": "alerte-portillon-jardin-reste-ouvert",
	"verrouillage-nocturne-porte-garage": "verrouillage-nocturne-porte-garage-secours",
	"boite-a-colis-connectee-livraison": "boite-colis-connectee-livraison-location",
	"centraliser-volets-roulants-bouton-unique": "centraliser-volets-roulants-un-bouton",
	"volets-automatiques-canicule-soleil": "volets-fermeture-automatique-canicule-soleil",
	"motoriser-volet-sangle-manivelle": "motoriser-volet-sangle-manivelle-existant",
	"velux-fenetre-toit-pluie-connectee": "velux-fenetre-toit-pluie-automatique",
	"pergola-bioclimatique-connectee": "pergola-bioclimatique-lames-soleil-pluie",
	"store-enrouleur-interieur-motorise": "store-enrouleur-interieur-motorise-zigbee",
	"arrosage-automatique-jardin-meteo": "arrosage-jardin-automatique-meteo-locale",
	"electrovanne-arrosage-multizone-connectee": "electrovanne-arrosage-multizone-24v",
	"sonde-humidite-sol-potager-zigbee": "sonde-humidite-sol-potager-zigbee",
	"serre-jardin-temperature-ouverture": "serre-jardin-aeration-temperature-connectee",
	"porte-poulailler-automatique-connectee": "porte-poulailler-automatique-solaire-connectee",
	"robot-tondeuse-meteo-home-assistant": "robot-tondeuse-inhibition-pluie-gel-home-assistant",
	"domotiser-telerupteur-tableau-electrique": "domotiser-telerupteur-tableau-shelly-pro",
	"ruban-led-cuisine-detection-mouvement": "ruban-led-cuisine-detection-main-mouvement",
	"eclairage-escalier-automatique-nuit": "eclairage-escalier-marche-par-marche-nuit",
	"detecteur-presence-radar-mmwave": "detecteur-presence-radar-mmwave-immobile",
	"projecteur-exterieur-detecteur-connecte": "projecteur-exterieur-detecteur-mouvement-connecte",
	"eclairage-circadien-biologique-home-assistant": "eclairage-circadien-temperature-couleur-ha",
	"interrupteur-mode-decouple-ampoule-zigbee": "interrupteur-mode-decouple-ampoule-zigbee",
	"creer-va-et-vient-sans-fil-zigbee": "va-et-vient-sans-fil-bouton-zigbee",
	"eclairage-automatique-placard-dressing": "eclairage-automatique-placard-dressing-porte",
	"minuterie-cave-couloir-connectee": "minuterie-cave-couloir-extinction-preavis",
	"simulation-presence-eclairage-vacances": "simulation-presence-eclairage-vacances-realiste",
	"eclairage-salle-de-bain-mode-nuit": "eclairage-salle-bain-mode-nuit-anti-eblouissement",
	"eclairage-jardin-basse-tension-connecte": "eclairage-jardin-12v-24v-connecte",
	"piloter-climatisation-pac-air-air": "piloter-climatisation-pac-air-air-ir-wifi",
	"connecter-poele-a-granules": "connecter-poele-granules-contact-sec",
	"plancher-chauffant-hydraulique-connecte": "plancher-chauffant-hydraulique-collecteur-connecte",
	"thermostat-plancher-chauffant-electrique": "thermostat-plancher-chauffant-electrique-ntc",
	"seche-serviettes-connecte-programmation": "seche-serviettes-connecte-programmation-douche",
	"couper-chauffage-fenetre-ouverte": "couper-chauffage-fenetre-ouverte-automatique",
	"circulateur-bouclage-ecs-connecte": "circulateur-bouclage-eau-chaude-sanitaire-connecte",
	"capteur-co2-qualite-air-interieur": "capteur-co2-cov-humidite-qualite-air",
	"deshumidificateur-automatique-cave-buanderie": "deshumidificateur-automatique-cave-hygrometre",
	"ventilateur-automatique-temperature-ete": "ventilateur-plafond-automatique-temperature-ete",
	"chauffage-hors-gel-residence-secondaire": "chauffage-hors-gel-residence-secondaire-distance",
	"chauffage-multizone-sonde-deportee": "chauffage-multizone-sonde-deportee-equilibrage",
	"filtration-piscine-temperature-eau-connectee": "filtration-piscine-temperature-eau-connectee",
	"routeur-solaire-surplus-chauffe-eau": "routeur-solaire-surplus-chauffe-eau",
	"suivre-production-kit-solaire-balcon": "suivre-production-kit-solaire-balcon-plug-play",
	"delestage-electrique-automatique-linky": "delestage-electrique-automatique-linky-abonnement",
	"prise-renforcee-recharge-voiture-heures-creuses": "prise-renforcee-recharge-voiture-heures-creuses",
	"alerte-fin-seche-linge-lave-vaisselle": "alerte-fin-seche-linge-lave-vaisselle-puissance",
	"compteur-eau-connecte-impulsions": "compteur-eau-connecte-impulsions-divisionnaire",
	"niveau-cuve-eau-pluie-ultrason": "niveau-cuve-eau-pluie-fioul-ultrason",
	"automatisation-edf-tempo-jours-rouges": "automatisation-edf-tempo-jours-rouges-blancs",
	"mesurer-consommation-pompe-a-chaleur": "mesurer-consommation-pompe-a-chaleur-tableau",
	"piscine-filtration-surplus-solaire": "piscine-filtration-surplus-solaire-photovoltaique",
	"prise-connectee-exterieure-etanche-jardin": "prise-connectee-exterieure-etanche-ip44-jardin",
	"couper-chargeur-velo-trottinette-fin-charge": "couper-chargeur-velo-trottinette-fin-charge",
	"detecter-talon-consommation-electrique": "detecter-talon-consommation-electrique-derive",
	"detecteur-fuite-eau-zigbee-alerte": "detecteur-fuite-eau-zigbee-alerte",
	"vanne-eau-motorisee-coupure-fuite": "vanne-eau-motorisee-coupure-automatique-fuite",
	"detecteur-fumee-connecte-zigbee": "detecteur-fumee-connecte-zigbee",
	"detecteur-monoxyde-carbone-connecte": "detecteur-monoxyde-carbone-co-connecte",
	"alarme-maison-home-assistant-alarmo": "alarme-maison-diy-home-assistant-alarmo",
	"sirene-connectee-zigbee-alarme": "sirene-connectee-zigbee-alarme",
	"capteur-vibration-bris-vitre-zigbee": "capteur-vibration-bris-vitre-zigbee",
	"sauvegarde-automatique-home-assistant": "sauvegarde-automatique-chiffree-home-assistant",
	"acces-distance-securise-home-assistant": "acces-distance-securise-home-assistant-vpn",
	"tablette-murale-dashboard-home-assistant": "tablette-murale-dashboard-home-assistant",
	"bouton-urgence-senior-maintien-domicile": "bouton-urgence-senior-maintien-domicile",
	"veilleuse-automatique-pied-de-lit": "veilleuse-automatique-pied-de-lit-nuit",
	"detection-presence-famille-ble-home-assistant": "detection-presence-famille-ble-proxy-esphome",
	"buanderie-sechage-linge-humidite-connectee": "buanderie-sechage-linge-humidite-vmc-connectee",
	"redemarrage-automatique-box-internet-watchdog": "redemarrage-automatique-box-internet-watchdog",
	"etendre-portee-reseau-zigbee-routeurs": "etendre-portee-reseau-zigbee-prises-routeurs"
};

/** @type {Record<string, string>} */
export const SLUG_TO_USE_CASE_ID = Object.fromEntries(
	Object.entries(USE_CASE_ID_TO_SLUG).map(([id, slug]) => [slug, id]),
);

export const PROJECT_SLUGS = Object.values(USE_CASE_ID_TO_SLUG);

/** @param {string} useCaseId */
export function slugForUseCase(useCaseId) {
	return USE_CASE_ID_TO_SLUG[useCaseId] ?? useCaseId;
}

/** @param {string} slug */
export function useCaseIdForSlug(slug) {
	return SLUG_TO_USE_CASE_ID[slug] ?? null;
}

/** @param {string} slug */
export function projectPagePath(slug) {
	return `/domotique/projets/${slug}/`;
}

/** Ancres legacy configurateur → slug projet */
export const LEGACY_ANCHOR_TO_SLUG = Object.fromEntries(
	Object.entries(USE_CASE_ID_TO_SLUG).map(([id, slug]) => [`shuc-ref-${id}`, slug]),
);

const CATALOG_UI = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerObjective: 'Objectif',
		answerHardware: 'Matériel principal',
		answerBudget: 'Budget et durée indicatifs',
		answerResult: 'Résultat attendu',
		ctaConfigurator: 'Ouvrir le configurateur matériel',
		ctaTutorial: 'Aller au tutoriel pas à pas',
		pointsTitle: 'Ce qu’il faut clarifier avant d’acheter',
		pointsIntro: 'Ces quatre points évitent les erreurs les plus fréquentes sur ce cas d’usage.',
		faqTitle: 'FAQ sur ce projet',
		readAlsoTitle: 'À lire aussi',
		authorRole: 'Rédacteur spécialisé domotique locale (Home Assistant, Zigbee, Shelly)',
		conclusionTitle: 'Ce qu’il faut retenir',
		conclusionNext: 'Prochaines étapes',
		productsTitle: 'Pièce maîtresse du scénario recommandé',
		productsIntro: 'Référence issue du palier « Recommandé » du configurateur (prix relevés ou estimés).',
		breadcrumbCatalog: 'Projets domotiques',
		breadcrumbDomotique: 'Domotique',
		home: 'Accueil',
	},
	en: {
		answerTitle: 'The 30-second answer',
		answerObjective: 'Goal',
		answerHardware: 'Main hardware',
		answerBudget: 'Typical budget and time',
		answerResult: 'Expected outcome',
		ctaConfigurator: 'Open the parts configurator',
		ctaTutorial: 'Jump to the step-by-step tutorial',
		pointsTitle: 'Clarify these points before you buy',
		pointsIntro: 'These four checks prevent the most common mistakes on this use case.',
		faqTitle: 'FAQ about this project',
		readAlsoTitle: 'Further reading',
		authorRole: 'Smart home editor (Home Assistant, Zigbee, Shelly)',
		conclusionTitle: 'Key takeaways',
		conclusionNext: 'Next steps',
		productsTitle: 'Core device in the recommended setup',
		productsIntro: 'From the configurator’s “Recommended” tier (tracked or estimated prices).',
		breadcrumbCatalog: 'Smart home projects',
		breadcrumbDomotique: 'Smart home',
		home: 'Home',
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerObjective: 'Ziel',
		answerHardware: 'Haupt-Hardware',
		answerBudget: 'Budget und Dauer (Richtwert)',
		answerResult: 'Erwartetes Ergebnis',
		ctaConfigurator: 'Zum Material-Konfigurator',
		ctaTutorial: 'Zum Schritt-für-Schritt-Tutorial',
		pointsTitle: 'Vor dem Kauf klären',
		pointsIntro: 'Diese vier Punkte vermeiden die häufigsten Fehler bei diesem Anwendungsfall.',
		faqTitle: 'FAQ zu diesem Projekt',
		readAlsoTitle: 'Weiterführende Artikel',
		authorRole: 'Smart-Home-Redakteur (Home Assistant, Zigbee, Shelly)',
		conclusionTitle: 'Das Wichtigste',
		conclusionNext: 'Nächste Schritte',
		productsTitle: 'Kernkomponente der empfohlenen Lösung',
		productsIntro: 'Aus der Stufe „Empfohlen“ im Konfigurator (erfasste oder geschätzte Preise).',
		breadcrumbCatalog: 'Smart-Home-Projekte',
		breadcrumbDomotique: 'Smart Home',
		home: 'Start',
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		answerObjective: 'Obiettivo',
		answerHardware: 'Hardware principale',
		answerBudget: 'Budget e tempi indicativi',
		answerResult: 'Risultato atteso',
		ctaConfigurator: 'Apri il configuratore materiali',
		ctaTutorial: 'Vai al tutorial passo passo',
		pointsTitle: 'Da chiarire prima dell’acquisto',
		pointsIntro: 'Questi quattro punti evitano gli errori più frequenti su questo caso d’uso.',
		faqTitle: 'FAQ sul progetto',
		readAlsoTitle: 'Da leggere anche',
		authorRole: 'Redattore domotica (Home Assistant, Zigbee, Shelly)',
		conclusionTitle: 'Cosa tenere a mente',
		conclusionNext: 'Passi successivi',
		productsTitle: 'Componente chiave del setup consigliato',
		productsIntro: 'Dal livello « Consigliato » del configuratore (prezzi rilevati o stimati).',
		breadcrumbCatalog: 'Progetti domotica',
		breadcrumbDomotique: 'Domotica',
		home: 'Home',
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		answerObjective: 'Objetivo',
		answerHardware: 'Material principal',
		answerBudget: 'Presupuesto y tiempo orientativos',
		answerResult: 'Resultado esperado',
		ctaConfigurator: 'Abrir el configurador de material',
		ctaTutorial: 'Ir al tutorial paso a paso',
		pointsTitle: 'Aclarar antes de comprar',
		pointsIntro: 'Estos cuatro puntos evitan los errores más habituales en este caso de uso.',
		faqTitle: 'Preguntas frecuentes del proyecto',
		readAlsoTitle: 'También te puede interesar',
		authorRole: 'Redactor domótica (Home Assistant, Zigbee, Shelly)',
		conclusionTitle: 'Lo esencial',
		conclusionNext: 'Próximos pasos',
		productsTitle: 'Pieza clave del escenario recomendado',
		productsIntro: 'Del nivel « Recomendado » del configurador (precios reales o estimados).',
		breadcrumbCatalog: 'Proyectos domótica',
		breadcrumbDomotique: 'Domótica',
		home: 'Inicio',
	},
};

const READ_ALSO_BY_LANG = {
	fr: [
		{
			title: 'Catalogue des 100 projets',
			href: '/domotique/configurateur-projet-domotique/',
			text: 'Comparer les scénarios, budgets et tutoriels.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Débuter en domotique',
			href: '/domotique/debuter-domotique-par-ou-commencer/',
			text: 'Ordre d’achat réaliste avant le premier module.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Dongle Zigbee pour Home Assistant',
			href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
			text: 'Choisir la clé USB adaptée à votre serveur.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
	],
	en: [
		{
			title: 'Project catalog',
			href: '/en/smart-home/smart-home-project-catalog/',
			text: 'Browse scenarios, budgets and wiring guides.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Getting started',
			href: '/en/smart-home/first-smart-home-automations/',
			text: 'Sensible first purchases before modules.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Zigbee stick for Home Assistant',
			href: '/en/smart-home/best-zigbee-stick-home-assistant/',
			text: 'Pick a USB coordinator that matches your server.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
	],
	de: [
		{
			title: 'Projekt-Katalog',
			href: '/de/smart-home/smart-home-projekt-katalog/',
			text: 'Szenarien, Budgets und Schaltpläne vergleichen.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Einstieg Smart Home',
			href: '/de/smart-home/erste-smart-home-automatisierungen/',
			text: 'Sinnvolle erste Käufe vor dem ersten Modul.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Zigbee-Stick für Home Assistant',
			href: '/de/smart-home/bester-zigbee-stick-home-assistant/',
			text: 'USB-Koordinator passend zum Server wählen.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
	],
	it: [
		{
			title: 'Catalogo progetti',
			href: '/it/domotica/configuratore-progetto-domotica/',
			text: 'Confronta scenari, budget e schemi.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Primi passi in domotica',
			href: '/it/domotica/prime-automazioni-domotica/',
			text: 'Acquisti iniziali sensati prima dei moduli.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Dongle Zigbee per Home Assistant',
			href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/',
			text: 'Scegli il coordinatore USB adatto al server.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
	],
	es: [
		{
			title: 'Catálogo de proyectos',
			href: '/es/domotica/configurador-proyecto-domotica/',
			text: 'Compara escenarios, presupuestos y esquemas.',
			image: '/images/products/home-assistant-green.webp',
		},
		{
			title: 'Primeros pasos en domótica',
			href: '/es/domotica/primeras-automatizaciones-domotica/',
			text: 'Compras iniciales razonables antes de los módulos.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			title: 'Dongle Zigbee para Home Assistant',
			href: '/es/domotica/mejor-dongle-zigbee-home-assistant/',
			text: 'Elige el coordinador USB adecuado al servidor.',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
	],
};

const HUB = {
	fr: { home: '/', hub: '/domotique/', catalog: '/domotique/configurateur-projet-domotique/' },
	en: { home: '/en/', hub: '/en/smart-home/', catalog: '/en/smart-home/smart-home-project-catalog/' },
	de: { home: '/de/', hub: '/de/smart-home/', catalog: '/de/smart-home/smart-home-projekt-katalog/' },
	it: { home: '/it/', hub: '/it/domotica/', catalog: '/it/domotica/configuratore-progetto-domotica/' },
	es: { home: '/es/', hub: '/es/domotica/', catalog: '/es/domotica/configurador-proyecto-domotica/' },
};

const FALLBACK_HERO = {
	src: '/images/products/home-assistant-green.webp',
	srcSmall: '/images/products/home-assistant-green.webp',
	width: 800,
	height: 800,
	alt: 'Serveur Home Assistant Green sur un bureau, symbole d’une domotique locale.',
};

/** @param {string} useCaseId */
function productHeroForUseCase(useCaseId) {
	const uc = USE_CASES.find((u) => u.id === useCaseId);
	if (!uc?.recipes) return { ...FALLBACK_HERO };
	for (const eco of ['ha-zigbee', 'wifi-sans-box', 'maker-esp32']) {
		const recipe = uc.recipes[eco];
		if (!recipe) continue;
		const candidates = [];
		const main = typeof recipe.main === 'function' ? recipe.main({ tech: uc.techOptions?.[0]?.id, eco }) : recipe.main;
		if (main) candidates.push(main);
		for (const acc of recipe.accessories ?? []) candidates.push(acc.productId);
		for (const pid of candidates) {
			const p = PRODUCTS[pid];
			if (p?.image) {
				return {
					src: p.image,
					srcSmall: p.image,
					width: 600,
					height: 600,
					alt: `${p.label} — illustration du matériel pour le projet domotique.`,
				};
			}
		}
	}
	return { ...FALLBACK_HERO };
}

/** @param {string} text */
function esc(text) {
	return String(text ?? '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/**
 * @param {import('./smartHomeUseCases.mjs').USE_CASES[number]} useCase
 * @param {NonNullable<ReturnType<typeof getProjectPageContent>>} content
 * @param {'fr'|'en'|'de'|'it'|'es'} lang
 */
function recommendBill(useCase) {
	const techDefault = useCase.techOptions?.[0]?.id ?? null;
	const tier = BUDGET_TIERS.find((t) => t.id === 'recommande') ?? BUDGET_TIERS[1];
	return computeBill({
		useCaseId: useCase.id,
		ecosystem: tier.ecosystem,
		qtyId: '1',
		techId: techDefault,
	});
}

/**
 * @param {import('./smartHomeUseCases.mjs').USE_CASES[number]} useCase
 * @param {object} content
 * @param {'fr'|'en'|'de'|'it'|'es'} lang
 */
export function buildProjectEditorialSections(useCase, content, lang) {
	const ui = CATALOG_UI[lang] ?? CATALOG_UI.fr;
	const catLabel =
		USE_CASE_CATEGORIES.find((c) => c.id === useCase.category)?.label ?? useCase.category;
	const outcomes = (content.expectedOutcomes ?? []).slice(0, 3).join(' ');
	const limits = (content.limits ?? []).slice(0, 2).join(' ');
	const scenario = content.scenarios?.[0];
	const introWhy = content.introduction?.why ?? content.geoAnswer;

	const deItEsBlock = (langKey) => {
		const t =
			langKey === 'de'
				? {
						s1: 'Warum dieses Smart-Home-Projekt im Alltag hilft',
						s2: 'Material, Budget und realistische Einbauzeit',
						s3: 'Software-Integration und Automationen',
					}
				: langKey === 'it'
					? {
							s1: 'Perché questo progetto domotico serve ogni giorno',
							s2: 'Materiale, budget e tempi di installazione',
							s3: 'Integrazione software e automazioni',
						}
					: {
							s1: 'Por qué este proyecto domótico importa a diario',
							s2: 'Material, presupuesto y tiempo de instalación',
							s3: 'Integración de software y automatizaciones',
						};
		return [
			{
				id: `context-${langKey}`,
				title: t.s1,
				paragraphs: [
					content.geoAnswer,
					`${catLabel}. ${outcomes}`,
					limits || (langKey === 'de' ? 'Cloud ist optional bei lokalem Home Assistant.' : 'Il cloud è opzionale con Home Assistant locale.'),
				],
			},
			{
				id: `budget-${langKey}`,
				title: t.s2,
				paragraphs: [
					scenario ? `${scenario.title} — ${scenario.description}` : useCase.shortDesc,
					`Difficulty ${useCase.meta?.difficulty ?? '?'}/5 — ${useCase.meta?.time ?? ''}`,
					useCase.meta?.tools ?? '',
				],
			},
			{
				id: `software-${langKey}`,
				title: t.s3,
				paragraphs: [
					'ESPHome / Home Assistant / Shelly — siehe Tutorial unten.',
					'Zuerst manuell testen, dann Automationen.',
					'Physische Reservebedienung beibehalten.',
				],
			},
		];
	};

	const sections = {
		fr: [
			{
				id: 'cadrage-projet-domotique',
				title: 'Pourquoi ce projet domotique est utile au quotidien',
				paragraphs: [
					introWhy,
					`Ce scénario est classé dans la rubrique « ${catLabel} ». ${outcomes} Avant d’acheter, vérifiez que votre installation actuelle (câblage, neutre disponible, accès au tableau) correspond bien au schéma proposé dans le configurateur.`,
					`Les limites à connaître : ${limits || 'certaines fonctions cloud ne sont pas obligatoires si vous pilotez tout en local avec Home Assistant.'}`,
				],
			},
			{
				id: 'choix-materiel-budget',
				title: 'Matériel, budget et temps de pose réalistes',
				paragraphs: [
					`Le configurateur ci-dessous propose trois profils : Wi-Fi direct (Shelly), Zigbee + Home Assistant, ou montage maker ESP32. Chaque ligne de budget reste modifiable : quantité de modules, capteurs additionnels, coffret ou alimentation dédiée.`,
					scenario
						? `Exemple de scénario : ${scenario.title} — ${scenario.description}`
						: 'Adaptez la liste de courses à votre logement : une même fonction (éclairage, chauffage, accès) peut se faire avec plusieurs marques compatibles Matter ou Zigbee.',
					`Prévoyez le temps indiqué dans la fiche (difficulté ${useCase.meta?.difficulty ?? '?'}/5, ${useCase.meta?.time ?? 'quelques heures'}) et les outils : ${useCase.meta?.tools ?? 'tournevis, testeur, goulottes'}.`,
				],
			},
			{
				id: 'integration-home-assistant',
				title: 'Intégration logicielle et automatismes',
				paragraphs: [
					`Les tutoriels détaillent le câblage NFC 15-100, le test sans charge et la remontée d’état dans Home Assistant (ou l’application Shelly si vous restez sans box).`,
					`Les automatisations proposées (notifications, couplage avec capteurs, sécurité) sont volontairement modulaires : vous pouvez commencer par un pilotage manuel depuis le téléphone, puis ajouter déclencheurs horaires ou capteurs.`,
					`Conservez les commandes physiques existantes lorsque c’est possible : une bonne domotique laisse toujours une commande locale de secours et documente le retour en mode manuel.`,
				],
			},
		],
		en: [
			{
				id: 'why-this-project',
				title: 'Why this smart home project matters day to day',
				paragraphs: [
					content.geoAnswer,
					`Category: ${catLabel}. ${outcomes} Check that your wiring (neutral, enclosure access, existing switches) matches the diagram in the configurator before ordering parts.`,
					`Known limits: ${limits || 'cloud accounts are optional when everything runs locally on Home Assistant.'}`,
				],
			},
			{
				id: 'hardware-budget-time',
				title: 'Hardware, budget and realistic install time',
				paragraphs: [
					'The configurator shows three paths: direct Wi-Fi (Shelly), Zigbee + Home Assistant, or a maker ESP32 build. Adjust quantities, extra sensors and power supplies to match your home.',
					scenario ? `Sample scenario: ${scenario.title} — ${scenario.description}` : 'The same outcome can be reached with different brands as long as they fit your hub (Matter / Zigbee / Wi-Fi).',
					`Plan for difficulty ${useCase.meta?.difficulty ?? '?'}/5 and about ${useCase.meta?.time ?? 'a few hours'}, with tools such as ${useCase.meta?.tools ?? 'screwdriver, tester, DIN rail'}.`,
				],
			},
			{
				id: 'software-integration',
				title: 'Software integration and automations',
				paragraphs: [
					'Step-by-step sections cover wiring, bench tests and entities in Home Assistant (or the Shelly app if you stay hub-less).',
					'Suggested automations are modular: start with manual control from your phone, then add schedules, sensors or safety interlocks.',
					'Keep existing wall controls whenever possible — good smart home work always leaves a local fallback and documents manual mode.',
				],
			},
		],
		de: deItEsBlock('de'),
		it: deItEsBlock('it'),
		es: deItEsBlock('es'),
	};

	return sections[lang] ?? sections.en;
}

/**
 * @param {import('./smartHomeUseCases.mjs').USE_CASES[number]} useCase
 * @param {object} content
 * @param {'fr'|'en'|'de'|'it'|'es'} lang
 */
export function buildProjectConclusion(useCase, content, lang) {
	const ui = CATALOG_UI[lang] ?? CATALOG_UI.fr;
	const slug = slugForUseCase(useCase.id);
	const hub = HUB[lang] ?? HUB.fr;
	const steps =
		lang === 'fr'
			? [
					`Validez le schéma et la liste matériel dans le configurateur, puis commandez le palier adapté à votre box (Shelly seul ou Zigbee + Home Assistant).`,
					`Suivez les huit étapes du tutoriel : coupure de tension, câblage, tests à vide, puis automatisation minimale (notification ou horaire).`,
					`Documentez les entités Home Assistant et testez la commande manuelle de secours avant d’ajouter des scénarios avancés.`,
				]
			: lang === 'de'
				? [
						'Schema und Materialliste im Konfigurator prüfen, dann die passende Stufe bestellen (Shelly allein oder Zigbee + Home Assistant).',
						'Die acht Tutorial-Schritte abarbeiten: Spannungsfreiheit, Verdrahtung, Leerlauftest, minimale Automatisierung.',
						'Home-Assistant-Entitäten dokumentieren und die manuelle Fallback-Bedienung testen.',
					]
				: lang === 'it'
					? [
							'Verifica schema e lista materiali nel configuratore, poi ordina il livello adatto (solo Shelly o Zigbee + Home Assistant).',
							'Segui le otto fasi: tensione staccata, cablaggio, prova a vuoto, automazione minima.',
							'Documenta le entità in Home Assistant e prova il comando manuale di riserva.',
						]
					: lang === 'es'
						? [
								'Valida esquema y lista en el configurador, luego pide el nivel adecuado (Shelly solo o Zigbee + Home Assistant).',
								'Sigue las ocho fases: corte de tensión, cableado, prueba en vacío, automatización mínima.',
								'Documenta entidades en Home Assistant y prueba el mando manual de reserva.',
							]
						: [
								'Validate wiring and the parts list in the configurator, then order the tier that matches your hub (Shelly-only or Zigbee + Home Assistant).',
								'Work through the eight tutorial steps: isolation, wiring, bench test, then a minimal automation.',
								'Document Home Assistant entities and verify manual fallback control before adding advanced scenes.',
							];
	const summary =
		lang === 'fr'
			? `${content.geoAnswer} Les points critiques et le dépannage restent accessibles dans les sections « matériel », « schéma » et « FAQ » de cette page.`
			: `${content.geoAnswer} Critical checks and troubleshooting stay in the hardware, wiring and FAQ sections on this page.`;
	return { title: ui.conclusionTitle, summary, stepsLabel: ui.conclusionNext, steps };
}

/**
 * @param {string} useCaseId
 * @param {'fr'|'en'|'de'|'it'|'es'} lang
 * @param {{ articlePath?: string, useCase?: typeof USE_CASES[number], content?: object }} [opts]
 */
export function buildSmartHomeProjectGuide(useCaseId, lang, opts = {}) {
	const ui = CATALOG_UI[lang] ?? CATALOG_UI.fr;
	const hub = HUB[lang] ?? HUB.fr;
	const useCase = opts.useCase ?? USE_CASES.find((u) => u.id === useCaseId);
	const content = opts.content;
	if (!useCase || !content) {
		throw new Error(`buildSmartHomeProjectGuide: unknown project ${useCaseId}`);
	}
	const slug = slugForUseCase(useCaseId);
	const articlePath = opts.articlePath ?? (lang === 'fr' ? projectPagePath(slug) : opts.articlePath);
	const bill = recommendBill(useCase);
	const mainLine = bill?.lines?.find((l) => l.role === 'main') ?? bill?.lines?.[0];
	const mainProduct = mainLine?.productId ? PRODUCTS[mainLine.productId] : null;
	const budgetStr = bill ? formatBillAmount(bill.total, bill.exactTotal) : '—';
	const timeStr = useCase.meta?.time ?? '—';
	const hardwareList =
		bill?.lines
			?.slice(0, 4)
			.map((l) => l.label)
			.join(', ') ?? useCase.title;

	const answerHtml = `<ul>
<li><strong>${ui.answerObjective} :</strong> ${esc(content.geoAnswer)}</li>
<li><strong>${ui.answerHardware} :</strong> ${esc(hardwareList)}</li>
<li><strong>${ui.answerBudget} :</strong> ${esc(`${budgetStr} — ${timeStr}`)}</li>
<li><strong>${ui.answerResult} :</strong> ${esc((content.expectedOutcomes ?? []).slice(0, 2).join(' ') || content.geoAnswer)}</li>
</ul>`;

	const lede =
		lang === 'fr'
			? `${content.geoAnswer} Ce guide regroupe configurateur budget, schémas, tutoriel en huit étapes et intégration Home Assistant pour réussir le montage sans survendre de fonctions cloud inutiles.`
			: `${content.geoAnswer} This page bundles the parts configurator, wiring diagrams, an eight-step tutorial and Home Assistant integration — without pushing unnecessary cloud lock-in.`;

	const prerequisites = content.prerequisites ?? [];
	const points = (prerequisites.length >= 4
		? prerequisites.slice(0, 4)
		: [
				...(prerequisites.length ? prerequisites : []),
				{ label: 'Compatibilité', detail: content.prePurchaseChecks?.[0]?.detail ?? useCase.shortDesc },
				{ label: 'Sécurité', detail: content.safetyNote ?? 'Coupez le courant au tableau avant toute intervention sur le 230 V.' },
				{ label: 'Outils', detail: useCase.meta?.tools ?? 'Tournevis, testeur, repères de câbles.' },
			].slice(0, 4)
	).map((p, i) => ({
		icon: /** @type {const} */ (['shield', 'learn', 'clock', 'puzzle'][i] ?? 'shield'),
		title: p.label ?? p.title ?? `Point ${i + 1}`,
		text: p.detail ?? p.text ?? '',
	}));

	const faqItems = (content.faq ?? []).slice(0, 5).map((f) => ({
		question: f.question,
		answerHtml: `<p>${esc(f.answer)}</p>`,
	}));

	const products = [];
	if (mainProduct?.image) {
		products.push({
			id: mainProduct.id,
			name: mainProduct.label,
			kicker: lang === 'fr' ? 'Palier recommandé' : 'Recommended tier',
			image: mainProduct.image,
			imageAlt: mainProduct.label,
			imageWidth: 600,
			imageHeight: 600,
			forWho: useCase.shortDesc,
			strengths: mainLine?.note ?? content.geoAnswer,
			toKnow: lang === 'fr' ? 'Vérifiez le prix du jour via le configurateur avant commande.' : 'Check live pricing in the configurator before ordering.',
		});
	}

	return {
		breadcrumb: [
			{ label: ui.home, href: hub.home },
			{ label: ui.breadcrumbDomotique, href: hub.hub },
			{ label: ui.breadcrumbCatalog, href: hub.catalog },
			{ label: content.h1 },
		],
		h1: content.h1,
		lede,
		authorRole: ui.authorRole,
		illustration: productHeroForUseCase(useCaseId),
		answer: {
			title: ui.answerTitle,
			html: answerHtml,
			ctaLabel: ui.ctaConfigurator,
			ctaHref: '#section-configurateur',
		},
		pointsTitle: ui.pointsTitle,
		pointsIntro: ui.pointsIntro,
		points,
		productsTitle: ui.productsTitle,
		productsIntro: ui.productsIntro,
		products,
		hidePartnerShopsInPriceBlocks: true,
		faqTitle: ui.faqTitle,
		faq: faqItems,
		readAlsoTitle: ui.readAlsoTitle,
		readAlso: READ_ALSO_BY_LANG[lang] ?? READ_ALSO_BY_LANG.fr,
	};
}

/**
 * Gabarit catalogue pour fiches ESP32 (routes DE/IT/ES projeckte/proyectos/progetti).
 * @param {{ title: string, description: string, h1: string, faq?: {question:string, answer:string}[], image?: string }} loc
 * @param {'de'|'it'|'es'|'en'} lang
 * @param {string} articlePath
 */
export function buildEsp32CatalogGuide(loc, lang, articlePath) {
	const ui = CATALOG_UI[lang] ?? CATALOG_UI.en;
	const hub = HUB[lang] ?? HUB.en;
	const hero = loc.image
		? { src: loc.image, srcSmall: loc.image, width: 1200, height: 675, alt: loc.h1 }
		: {
				src: '/images/products/esp32-c6-devkitc.webp',
				srcSmall: '/images/products/esp32-c6-devkitc.webp',
				width: 800,
				height: 800,
				alt: loc.h1,
			};
	const answerHtml = `<ul>
<li><strong>${ui.answerObjective} :</strong> ${esc(loc.description)}</li>
<li><strong>${ui.answerHardware} :</strong> ESP32, capteurs indiqués dans la page, alimentation USB ou 5 V.</li>
<li><strong>${ui.answerBudget} :</strong> ${lang === 'de' ? 'ca. 15–60 € — 1–3 h' : lang === 'es' ? 'unos 15–60 € — 1–3 h' : 'circa 15–60 € — 1–3 ore'}</li>
<li><strong>${ui.answerResult} :</strong> ${esc(loc.description)}</li>
</ul>`;
	const faq = (loc.faq ?? []).slice(0, 4).map((f) => ({
		question: f.question,
		answerHtml: `<p>${esc(f.answer)}</p>`,
	}));
	return {
		breadcrumb: [
			{ label: ui.home, href: hub.home },
			{ label: ui.breadcrumbDomotique, href: hub.hub },
			{ label: 'ESP32', href: READ_ALSO_BY_LANG[lang]?.[0]?.href ?? hub.hub },
			{ label: loc.h1 },
		],
		h1: loc.h1,
		lede:
			loc.description.length >= 60
				? loc.description
				: `${loc.description} ESPHome wiring, GPIO basics and Home Assistant integration step by step.`,
		authorRole: ui.authorRole,
		illustration: hero,
		answer: {
			title: ui.answerTitle,
			html: answerHtml,
			ctaLabel: ui.ctaTutorial,
			ctaHref: '#installation',
		},
		pointsTitle: ui.pointsTitle,
		pointsIntro: ui.pointsIntro,
		points: [
			{ icon: 'shield', title: 'Security', text: 'Low voltage only on GPIO; mains work by a qualified electrician.' },
			{ icon: 'learn', title: 'ESPHome', text: 'Flash via USB first, then OTA once Wi-Fi is stable.' },
			{ icon: 'clock', title: 'Time', text: 'Plan one quiet hour for wiring and first boot logs.' },
			{ icon: 'puzzle', title: 'HA entity', text: 'Rename entities clearly before building automations.' },
		],
		productsTitle: ui.productsTitle,
		productsIntro: ui.productsIntro,
		products: [],
		hidePartnerShopsInPriceBlocks: true,
		faqTitle: ui.faqTitle,
		faq,
		readAlsoTitle: ui.readAlsoTitle,
		readAlso: READ_ALSO_BY_LANG[lang] ?? READ_ALSO_BY_LANG.en,
	};
}

/**
 * Guide minimal pour ProjectGuidePage (ex. portail électrique traduit).
 * @param {NonNullable<ReturnType<typeof import('../data/projectGuides/registry.mjs').getProjectGuideBySlug>>} pack
 * @param {'en'|'de'|'it'|'es'} lang
 */
export function buildTranslatedProjectGuide(pack, lang) {
	const guide = pack[lang];
	const ui = CATALOG_UI[lang] ?? CATALOG_UI.en;
	const hub = HUB[lang] ?? HUB.en;
	return {
		breadcrumb: [
			{ label: ui.home, href: hub.home },
			{ label: ui.breadcrumbDomotique, href: hub.hub },
			{ label: guide.title },
		],
		h1: guide.title,
		lede:
			guide.description.length >= 60
				? guide.description
				: `${guide.description} Step-by-step wiring, parts list and Home Assistant chapter included below.`,
		authorRole: ui.authorRole,
		illustration: productHeroForUseCase(pack.id),
		answer: {
			title: ui.answerTitle,
			html: `<ul><li><strong>${ui.answerObjective}:</strong> ${esc(guide.howToDescription)}</li><li><strong>${ui.answerResult}:</strong> ${esc(guide.articleDescription)}</li></ul>`,
			ctaLabel: ui.ctaTutorial,
			ctaHref: '#step-1',
		},
		pointsTitle: ui.pointsTitle,
		pointsIntro: ui.pointsIntro,
		points: [
			{ icon: 'shield', title: 'Safety', text: 'Turn off power at the consumer unit before opening outdoor enclosures.' },
			{ icon: 'learn', title: 'Dry contact', text: 'Use a dry-contact relay that mirrors the existing push button only.' },
			{ icon: 'clock', title: 'Time', text: 'Allow a full afternoon for wiring, tests and automation.' },
			{ icon: 'puzzle', title: 'Fallback', text: 'Keep the original wall button working in parallel.' },
		],
		productsTitle: ui.productsTitle,
		productsIntro: ui.productsIntro,
		products: [],
		hidePartnerShopsInPriceBlocks: true,
		faqTitle: ui.faqTitle,
		faq: (guide.faq ?? []).slice(0, 4).map((f) => ({
			question: f.question,
			answerHtml: `<p>${esc(f.answer)}</p>`,
		})),
		readAlsoTitle: ui.readAlsoTitle,
		readAlso: READ_ALSO_BY_LANG[lang] ?? READ_ALSO_BY_LANG.en,
	};
}