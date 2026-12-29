import catalog from './robot-finder-catalog.json' with { type: 'json' };
import goByRobot from './robot-finder-go.json' with { type: 'json' };
import { ROBOT_TOOL_PATHS } from '../lib/robotToolPaths.mjs';
import { expandLangPair, findPair } from '../lib/i18n.mjs';
import { BUDGET_LIMITS } from '../lib/robotFinderCore.mjs';
import { requireShellLocales } from '../lib/domotiqueShellI18n.mjs';
import { robotHighlightForLang } from '../lib/robotFinderHighlights.mjs';
import { localizeReadAlsoCard } from '../lib/robotReadAlsoCards.mjs';

export const FINDER_PAGE_PATHS = ROBOT_TOOL_PATHS.robotFinder;

export const FINDER_CATALOG = catalog.robots;

const HUB_PATHS = {
	fr: '/meilleur-robot-programmable-enfant-2026/',
	en: '/en/best-programmable-robot-for-kids/',
	uk: '/uk/best-programmable-robot-for-kids/',
	ca: '/ca/best-programmable-robot-for-kids/',
	de: '/de/bester-programmierbarer-roboter-fuer-kinder/',
	it: '/it/miglior-robot-programmabile-per-bambini/',
	es: '/es/mejor-robot-programable-para-ninos/',
	nl: '/nl/beste-programmeerbare-robot-voor-kinderen/',
};

const guides = {
	fr: {
		age4: '/robot-enfant-4-ans/',
		age8: '/quel-robot-acheter-enfant-8-ans-guide-achat/',
		age10: '/quel-robot-acheter-enfant-10-ans-guide-achat/',
		quiz: '/outil-quel-robot-enfant/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
	en: {
		age4: '/en/best-robot-for-a-4-year-old/',
		age8: '/en/best-robot-for-an-8-year-old/',
		age10: '/en/best-robot-for-a-10-year-old/',
		quiz: '/en/which-educational-robot-by-age/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
	de: {
		age4: '/de/lernroboter-4-jahre/',
		age8: '/de/lernroboter-8-jahre/',
		age10: '/de/lernroboter-10-jahre/',
		quiz: '/en/which-educational-robot-by-age/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
	it: {
		age4: '/it/robot-programmabile-4-anni/',
		age8: '/it/robot-programmabile-6-anni/',
		age10: '/it/robot-programmabile-5-anni/',
		quiz: '/en/which-educational-robot-by-age/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
	es: {
		age4: '/es/mejor-robot-programable-para-ninos/',
		age8: '/es/mejor-robot-programable-para-ninos/',
		age10: '/es/mejor-robot-programable-para-ninos/',
		quiz: '/en/which-educational-robot-by-age/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
	nl: {
		age4: '/nl/educatieve-robots-4-7-jaar/',
		age8: '/nl/educatieve-robots-8-12-jaar/',
		age10: '/nl/educatieve-robots-10-14-jaar/',
		quiz: '/en/which-educational-robot-by-age/',
		class: '/equiper-classe-robots-budget-packs-2026/',
	},
};

function guideLinks(lang) {
	const g = guides[lang] || guides.en;
	return (key) => g[key] || guides.en[key];
}

const PAGE_FR = {
	title: 'Quel robot éducatif choisir ? Comparateur interactif 2026',
	description:
		'Filtrez 35+ robots par âge, budget, écran, langage de code et usage maison ou classe. Résultats triés avec liens vers nos tests et guides d’achat.',
	hubLabel: "Guides d'achat",
	tocFinder: 'Comparateur',
	tocHow: 'Comment lire les résultats',
	tocGuides: 'Guides associés',
	tocFaq: 'FAQ',
	intro:
		'Ce comparateur croise notre catalogue éditorial (prix indicatifs relevés en 2026, fiches détaillées sur le site). Affinez l’âge, le budget, la présence d’un écran, le type de programmation et le contexte (maison ou classe), puis ouvrez la fiche ou le guide d’achat correspondant.',
	howTitle: 'Lire les filtres et le score',
	howBlocks: [
		{
			title: 'Âge et budget',
			body: 'L’âge reste la borne la plus fiable : un robot trop complexe décourage, un robot trop enfantin lasse. Le budget indique une fourchette TTC courante, pas une offre garantie.',
		},
		{
			title: 'Écran ou sans écran',
			body: '« Sans écran » regroupe boutons, cartes et coloriage (Ozobot). « Avec écran » suppose tablette ou PC pour Scratch, mBlock ou Python.',
		},
		{
			title: 'Score relatif',
			body: 'Le tri favorise l’adéquation âge, vos critères actifs et les modèles que nous citons souvent dans nos guides. Comparez toujours deux ou trois fiches avant d’acheter.',
		},
	],
	guidesTitle: 'Aller plus loin',
	guidesIntro: 'Le comparateur oriente ; ces pages détaillent montage, logiciels et prix du jour.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Robot dès 4 ans' },
			{ href: gl('age8'), label: 'Guide 8 ans (Scratch)' },
			{ href: gl('age10'), label: 'Guide 10 ans (Python)' },
			{ href: gl('quiz'), label: 'Quiz rapide par âge' },
			{ href: gl('class'), label: 'Équiper une classe' },
		];
	},
	faq: [
		{
			question: 'Les prix sont-ils à jour ?',
			answer:
				'Nous affichons des ordres de grandeur issus de nos relevés 2026. Vérifiez le prix du jour sur la fiche produit ou Amazon avant commande.',
		},
		{
			question: 'Scratch ou Python en premier ?',
			answer:
				'Scratch (blocs) dès 7–8 ans avec un adulte ; Python texte plutôt à partir de 10–11 ans, ou plus tôt si l’enfant maîtrise déjà les blocs.',
		},
		{
			question: 'Ce comparateur remplace-t-il le quiz par âge ?',
			answer:
				'Non : le quiz en trois questions va plus vite. Utilisez le comparateur pour affiner budget, langage de code ou usage en classe.',
		},
		{
			question: 'Pourquoi certains robots n’apparaissent pas ?',
			answer:
				'Seuls les modèles documentés sur Robot Éducatif sont listés. Élargissez les filtres ou consultez le panorama 2026.',
		},
	],
};

const PAGE_EN = {
	title: 'Educational robot finder: filter by age, budget and coding',
	description:
		'Interactive picker across 35+ documented robots: filter by age, budget, screen use, coding style and home vs classroom, then open our buying guides.',
	hubLabel: 'Buying guides',
	tocFinder: 'Finder',
	tocHow: 'How scoring works',
	tocGuides: 'Related guides',
	tocFaq: 'FAQ',
	intro:
		'This tool ranks robots from our editorial catalog (indicative 2026 prices, detailed pages on the site). Set age, budget, screen preference, coding style and context, then open the matching guide.',
	howTitle: 'Understanding the filters',
	howBlocks: [
		{
			title: 'Age and budget',
			body: 'Age is the strongest signal. Budget bands are typical street prices in euros or converted ballparks — always confirm today’s listing.',
		},
		{
			title: 'Screen-free vs screen',
			body: 'Screen-free covers buttons, cards and markers. Screen-based robots expect a tablet or PC for Scratch, mBlock or Python.',
		},
		{
			title: 'Relative score',
			body: 'Sorting boosts age fit, your active filters and models we often recommend in long-form guides. Shortlist two or three before buying.',
		},
	],
	guidesTitle: 'Next steps',
	guidesIntro: 'Use the finder to shortlist; these guides cover setup, software and real pricing.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Age 4' },
			{ href: gl('age8'), label: 'Age 8 (Scratch)' },
			{ href: gl('age10'), label: 'Age 10 (Python)' },
			{ href: gl('quiz'), label: 'Quick age quiz' },
			{ href: gl('class'), label: 'Classroom packs' },
		];
	},
	faq: [
		{
			question: 'Are prices live?',
			answer: 'No — they are indicative 2026 figures from our research. Check the product page or retailer before you buy.',
		},
		{
			question: 'Scratch or Python first?',
			answer: 'Scratch-style blocks from about age 8; text Python from 10–11 once blocks feel easy.',
		},
		{
			question: 'Finder vs age quiz?',
			answer: 'The quiz is faster (three questions). Use the finder when budget, coding language or classroom use matters.',
		},
		{
			question: 'Missing robot?',
			answer: 'Only models we document appear here. Widen filters or read the 2026 roundup on the French hub.',
		},
	],
};

const PAGE_DE = {
	...PAGE_EN,
	title: 'Lernroboter finden: Filter nach Alter, Budget und Programmierung',
	description:
		'Interaktiver Vergleich mit 35+ dokumentierten Robotern: Alter, Budget, Bildschirm, Programmiersprache und Zuhause vs. Klasse.',
	hubLabel: 'Kaufberater',
	tocFinder: 'Finder',
	tocHow: 'Filter verstehen',
	tocGuides: 'Weitere Ratgeber',
	tocFaq: 'FAQ',
	intro:
		'Dieses Tool sortiert Roboter aus unserem Redaktionskatalog (Richtpreise 2026). Alter, Budget, Bildschirm, Programmierung und Einsatzort filtern — dann den passenden Ratgeber öffnen.',
	howTitle: 'Die Filter lesen',
	howBlocks: PAGE_EN.howBlocks.map((b, i) =>
		i === 0
			? { title: 'Alter und Budget', body: 'Das Alter ist der wichtigste Faktor. Budget = typische Straßenpreise, immer live prüfen.' }
			: i === 1
				? {
						title: 'Mit oder ohne Bildschirm',
						body: 'Ohne Bildschirm: Tasten, Karten, Marker. Mit Bildschirm: Tablet/PC für Scratch, mBlock oder Python.',
					}
				: {
						title: 'Relativer Score',
						body: 'Sortierung bevorzugt Passung zum Alter, aktive Filter und oft empfohlene Modelle. Kurzliste aus 2–3 Karten.',
					},
	),
	guidesTitle: 'Weiterlesen',
	guidesIntro: 'Zum Auswählen der Shortlist; die Ratgeber erklären Aufbau, Software und Preise.',
	guideLinks: PAGE_EN.guideLinks,
	faq: [
		{
			question: 'Sind die Preise live?',
			answer: 'Nein — Richtwerte aus 2026. Vor dem Kauf beim Händler prüfen.',
		},
		{
			question: 'Scratch oder Python?',
			answer: 'Scratch-Blöcke ab ca. 8 Jahren; Python-Text ab 10–11 Jahren.',
		},
		{
			question: 'Finder vs. Quiz?',
			answer: 'Quiz = schnell. Finder für Budget, Sprache oder Schulbetrieb.',
		},
		{
			question: 'Fehlt ein Roboter?',
			answer:
				'Hier erscheinen nur Modelle, die wir dokumentieren. Erweitere die Filter oder öffne den Überblick 2026.',
		},
	],
};

const PAGE_ES = {
	...PAGE_EN,
	title: 'Buscador de robot educativo: edad, presupuesto y programación',
	description:
		'Comparador interactivo con más de 35 robots documentados: filtra por edad, presupuesto, pantalla, código y uso en casa o clase.',
	hubLabel: 'Guías de compra',
	tocFinder: 'Buscador',
	tocHow: 'Cómo leer el resultado',
	tocGuides: 'Guías relacionadas',
	tocFaq: 'FAQ',
	intro:
		'Herramienta que ordena robots de nuestro catálogo editorial (precios orientativos 2026). Ajusta edad, presupuesto, pantalla, lenguaje y contexto; luego abre la guía.',
	howTitle: 'Interpretar los filtros',
	howBlocks: [
		{ title: 'Edad y presupuesto', body: 'La edad es la señal principal. Las bandas de precio son orientativas — confirma el precio del día.' },
		{
			title: 'Con o sin pantalla',
			body: 'Sin pantalla: botones, cartas, marcadores. Con pantalla: tablet u ordenador para Scratch, mBlock o Python.',
		},
		{ title: 'Puntuación relativa', body: 'Prioriza encaje de edad, filtros activos y modelos que recomendamos a menudo.' },
	],
	guidesTitle: 'Seguir leyendo',
	guidesIntro: 'El buscador preselecciona; las guías detallan montaje, software y precios.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Desde 4 años' },
			{ href: gl('age8'), label: 'Guía 8 años' },
			{ href: gl('age10'), label: 'Guía 10 años' },
			{ href: gl('quiz'), label: 'Quiz rápido' },
			{ href: gl('class'), label: 'Equipar una clase' },
		];
	},
	faq: [
		{
			question: '¿Los precios son en tiempo real?',
			answer: 'No — son cifras orientativas de 2026. Comprueba el precio del día en la ficha o en la tienda.',
		},
		{
			question: '¿Scratch o Python primero?',
			answer: 'Bloques tipo Scratch desde unos 8 años; Python en texto a partir de 10–11 años.',
		},
		{
			question: '¿Buscador o quiz por edad?',
			answer: 'El quiz es más rápido (tres preguntas). Usa el buscador para presupuesto, lenguaje o uso en clase.',
		},
		{
			question: '¿Falta algún robot?',
			answer: 'Solo aparecen los modelos que documentamos. Amplía los filtros o consulta el panorama 2026.',
		},
	],
};

const PAGE_IT = {
	...PAGE_EN,
	title: 'Trova il robot educativo: filtri per età, budget e coding',
	description:
		'Comparatore interattivo su 35+ robot documentati: età, budget, schermo, linguaggio e uso a casa o in classe.',
	hubLabel: 'Guide acquisto',
	tocFinder: 'Comparatore',
	tocHow: 'Come leggere il punteggio',
	tocGuides: 'Guide correlate',
	tocFaq: 'FAQ',
	intro:
		'Classifica i robot del nostro catalogo editoriale (prezzi indicativi 2026). Imposta età, budget, schermo, linguaggio e contesto; poi apri la scheda.',
	howTitle: 'Leggere i filtri',
	howBlocks: [
		{ title: 'Età e budget', body: "L'età resta il criterio principale. Le fasce di prezzo sono indicative." },
		{ title: 'Con o senza schermo', body: 'Senza schermo: pulsanti, carte. Con schermo: tablet/PC per Scratch, mBlock o Python.' },
		{ title: 'Punteggio relativo', body: 'Favorisce aderenza all’età, i filtri attivi e i modelli citati spesso nelle guide.' },
	],
	guidesTitle: 'Approfondimenti',
	guidesIntro: 'Il comparatore restringe la scelta; le guide spiegano montaggio e software.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Da 4 anni' },
			{ href: gl('age8'), label: 'Guida 8 anni' },
			{ href: gl('age10'), label: 'Guida 10 anni' },
			{ href: gl('quiz'), label: 'Quiz rapido' },
			{ href: gl('class'), label: 'Classe scolastica' },
		];
	},
	faq: [
		{
			question: 'I prezzi sono aggiornati in tempo reale?',
			answer: 'No — sono ordini di grandezza 2026. Controlla il prezzo del giorno prima dell’acquisto.',
		},
		{
			question: 'Scratch o Python per primo?',
			answer: 'Blocchi Scratch verso gli 8 anni; Python testuale dai 10–11 anni.',
		},
		{
			question: 'Comparatore o quiz per età?',
			answer: 'Il quiz è più veloce. Usa il comparatore per budget, linguaggio o uso in classe.',
		},
		{
			question: 'Manca un robot?',
			answer: 'Elenco limitato ai modelli documentati sul sito. Allarga i filtri o apri la guida 2026.',
		},
	],
};

const PAGE_NL = {
	...PAGE_EN,
	title: 'Educatieve robot kiezen: filter op leeftijd, budget en code',
	description:
		'Interactieve keuzehulp met 35+ gedocumenteerde robots: leeftijd, budget, scherm, programmeertaal en thuis vs. klas.',
	hubLabel: 'Koopgidsen',
	tocFinder: 'Zoekhulp',
	tocHow: 'Filters uitleg',
	tocGuides: 'Gerelateerde gidsen',
	tocFaq: 'FAQ',
	intro:
		'Rankt robots uit onze redactionele catalogus (indicatieve prijzen 2026). Stel leeftijd, budget, scherm, code en context in en open de gids.',
	howTitle: 'Filters lezen',
	howBlocks: [
		{
			title: 'Leeftijd en budget',
			body: 'Leeftijd is het belangrijkste criterium. Budget = typische straatprijzen — controleer altijd de actuele prijs.',
		},
		{
			title: 'Met of zonder scherm',
			body: 'Zonder scherm: knoppen, kaarten, markers. Met scherm: tablet of pc voor Scratch, mBlock of Python.',
		},
		{
			title: 'Relatieve score',
			body: 'Sortering bevoordeelt leeftijdspassing, actieve filters en vaak aanbevolen modellen. Vergelijk twee of drie kandidaten.',
		},
	],
	guidesTitle: 'Verder lezen',
	guidesIntro: 'De zoekhulp maakt een shortlist; de gidsen behandelen montage en software.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Robot vanaf 4 jaar' },
			{ href: gl('age8'), label: 'Gids 8 jaar' },
			{ href: gl('age10'), label: 'Gids 10 jaar' },
			{ href: gl('quiz'), label: 'Snelle leeftijdsquiz' },
			{ href: gl('class'), label: 'Klas uitrusten' },
		];
	},
	faq: [
		{
			question: 'Zijn de prijzen live?',
			answer: 'Nee — indicatieve bedragen uit 2026. Controleer de prijs bij de verkoper vóór aankoop.',
		},
		{
			question: 'Scratch of Python eerst?',
			answer: 'Scratch-blokken vanaf ongeveer 8 jaar; Python-tekst vanaf 10–11 jaar.',
		},
		{
			question: 'Zoekhulp vs. leeftijdsquiz?',
			answer: 'De quiz is sneller (drie vragen). Gebruik de zoekhulp voor budget, taal of klasgebruik.',
		},
		{
			question: 'Ontbreekt een robot?',
			answer: 'Alleen gedocumenteerde modellen staan in de lijst. Verbreed filters of open de gids 2026.',
		},
	],
};

export const FINDER_PAGE = {
	fr: PAGE_FR,
	en: PAGE_EN,
	uk: PAGE_EN,
	ca: PAGE_EN,
	de: PAGE_DE,
	es: PAGE_ES,
	it: PAGE_IT,
	nl: PAGE_NL,
};

export function finderHubPath(lang) {
	return HUB_PATHS[lang] || HUB_PATHS.fr;
}

export const FINDER_UI = {
	fr: {
		age: 'Âge de l’enfant',
		agePlaceholder: 'Ex. 8',
		budget: 'Budget (TTC indicatif)',
		budgetAny: 'Tous budgets',
		budgetLt80: 'Moins de 80 €',
		budget80150: '80 à 150 €',
		budget150250: '150 à 250 €',
		budget250500: '250 à 500 €',
		budget500: '500 € et +',
		screen: 'Écran',
		screenAny: 'Peu importe',
		screenNo: 'Sans écran de préférence',
		screenOk: 'Tablette / PC OK',
		screenRequired: 'Écran obligatoire',
		coding: 'Programmation',
		codingAny: 'Tous langages',
		codingButtons: 'Boutons / cartes',
		codingNoCode: 'Débutant sans code',
		codingScratch: 'Scratch / blocs',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Usage',
		contextAny: 'Maison et classe',
		contextHome: 'Maison',
		contextSchool: 'Classe / club',
		build: 'Montage',
		buildAny: 'Tous',
		buildReady: 'Prêt à l’emploi',
		buildKit: 'Kit à monter',
		search: 'Rechercher un nom',
		apply: 'Actualiser',
		reset: 'Réinitialiser',
		results: 'résultats',
		noResults: 'Aucun robot ne correspond — élargissez les filtres.',
		score: 'Score',
		ages: 'Âge',
		price: 'Budget indicatif',
		priceAsOf: 'au',
		codingLabel: 'Code',
		screenLabel: 'Écran',
		seeGuide: 'Fiche sur le site',
		amazon: 'Amazon',
		partner: 'Boutique',
		top3Title: 'Top 3 personnalisé',
		compareTitle: 'Comparer les 3 sélectionnés',
		compat: 'Compatibilité',
		longevity: 'Évolutivité ~',
		copyLink: 'Copier le lien de ma sélection',
		copyOk: 'Lien copié',
		print: 'Imprimer / PDF',
		modelCol: 'Modèle',
		strengthCol: 'Point fort',
		forWhoCol: 'Pour qui',
		hint: 'Les prix et disponibilités changent : ouvrez toujours la fiche avant d’acheter.',
	},
	en: {
		age: 'Child’s age',
		agePlaceholder: 'e.g. 8',
		budget: 'Budget (indicative)',
		budgetAny: 'Any budget',
		budgetLt80: 'Under €80',
		budget80150: '€80–150',
		budget150250: '€150–250',
		budget250500: '€250–500',
		budget500: '€500+',
		screen: 'Screen',
		screenAny: 'No preference',
		screenNo: 'Prefer screen-free',
		screenOk: 'Tablet / PC fine',
		screenRequired: 'Screen required',
		coding: 'Coding',
		codingAny: 'Any language',
		codingButtons: 'Buttons / cards',
		codingScratch: 'Scratch / blocks',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Use case',
		contextAny: 'Home and classroom',
		contextHome: 'Home',
		contextSchool: 'Class / club',
		build: 'Assembly',
		buildAny: 'Any',
		buildReady: 'Ready to play',
		buildKit: 'Kit to build',
		search: 'Search by name',
		apply: 'Update',
		reset: 'Reset',
		results: 'results',
		noResults: 'No match — try wider filters.',
		score: 'Score',
		ages: 'Age',
		price: 'Indicative price',
		priceAsOf: 'as of',
		codingLabel: 'Coding',
		screenLabel: 'Screen',
		seeGuide: 'Read our guide',
		amazon: 'Amazon',
		partner: 'Store',
		codingNoCode: 'No code yet',
		top3Title: 'Your top 3',
		compareTitle: 'Side-by-side comparison',
		compat: 'Match',
		longevity: '~Years',
		copyLink: 'Copy my selection link',
		copyOk: 'Link copied',
		print: 'Print / PDF',
		modelCol: 'Robot',
		strengthCol: 'Strength',
		forWhoCol: 'Best for',
		hint: 'Prices change — open the guide before buying.',
	},
	de: {
		age: 'Alter des Kindes',
		agePlaceholder: 'z. B. 8',
		budget: 'Budget (Richtwert)',
		budgetAny: 'Beliebig',
		budgetLt80: 'Unter 80 €',
		budget80150: '80–150 €',
		budget150250: '150–250 €',
		budget250500: '250–500 €',
		budget500: '500 €+',
		screen: 'Bildschirm',
		screenAny: 'Egal',
		screenNo: 'Lieber ohne Bildschirm',
		screenOk: 'Tablet / PC OK',
		screenRequired: 'Bildschirm nötig',
		coding: 'Programmierung',
		codingAny: 'Alle',
		codingButtons: 'Tasten / Karten',
		codingScratch: 'Scratch / Blöcke',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Einsatz',
		contextAny: 'Zuhause und Schule',
		contextHome: 'Zuhause',
		contextSchool: 'Klasse / AG',
		build: 'Montage',
		buildAny: 'Alle',
		buildReady: 'Sofort spielbar',
		buildKit: 'Bausatz',
		search: 'Name suchen',
		apply: 'Aktualisieren',
		reset: 'Zurücksetzen',
		results: 'Treffer',
		noResults: 'Kein Treffer — Filter lockern.',
		score: 'Score',
		ages: 'Alter',
		price: 'Richtpreis',
		priceAsOf: 'Stand',
		codingLabel: 'Code',
		screenLabel: 'Bildschirm',
		seeGuide: 'Ratgeber lesen',
		amazon: 'Amazon',
		partner: 'Shop',
		codingNoCode: 'Ohne Code starten',
		top3Title: 'Ihre Top 3',
		compareTitle: 'Direktvergleich',
		compat: 'Passung',
		longevity: '~Jahre',
		copyLink: 'Link zur Auswahl kopieren',
		copyOk: 'Kopiert',
		print: 'Drucken / PDF',
		modelCol: 'Modell',
		strengthCol: 'Stärke',
		forWhoCol: 'Für wen',
		hint: 'Preise ändern sich — Ratgeber vor dem Kauf lesen.',
	},
	es: {
		age: 'Edad',
		agePlaceholder: 'Ej. 8',
		budget: 'Presupuesto (orientativo)',
		budgetAny: 'Cualquiera',
		budgetLt80: 'Menos de 80 €',
		budget80150: '80–150 €',
		budget150250: '150–250 €',
		budget250500: '250–500 €',
		budget500: '500 €+',
		screen: 'Pantalla',
		screenAny: 'Indiferente',
		screenNo: 'Preferible sin pantalla',
		screenOk: 'Tablet / PC OK',
		screenRequired: 'Pantalla necesaria',
		coding: 'Programación',
		codingAny: 'Cualquiera',
		codingButtons: 'Botones / cartas',
		codingScratch: 'Scratch / bloques',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Uso',
		contextAny: 'Casa y clase',
		contextHome: 'Casa',
		contextSchool: 'Clase / club',
		build: 'Montaje',
		buildAny: 'Todos',
		buildReady: 'Listo para usar',
		buildKit: 'Kit',
		search: 'Buscar nombre',
		apply: 'Actualizar',
		reset: 'Reiniciar',
		results: 'resultados',
		noResults: 'Sin resultados — amplía filtros.',
		score: 'Puntuación',
		ages: 'Edad',
		price: 'Precio orientativo',
		priceAsOf: 'a',
		codingLabel: 'Código',
		screenLabel: 'Pantalla',
		seeGuide: 'Guía en el sitio',
		amazon: 'Amazon',
		partner: 'Tienda',
		codingNoCode: 'Sin código al inicio',
		top3Title: 'Tus 3 mejores',
		compareTitle: 'Comparación',
		compat: 'Afinidad',
		longevity: '~Años',
		copyLink: 'Copiar enlace de mi selección',
		copyOk: 'Copiado',
		print: 'Imprimir / PDF',
		modelCol: 'Modelo',
		strengthCol: 'Ventaja',
		forWhoCol: 'Para quién',
		hint: 'Los precios cambian — lee la guía antes de comprar.',
	},
	it: {
		age: 'Età',
		agePlaceholder: 'Es. 8',
		budget: 'Budget (indicativo)',
		budgetAny: 'Qualsiasi',
		budgetLt80: 'Sotto 80 €',
		budget80150: '80–150 €',
		budget150250: '150–250 €',
		budget250500: '250–500 €',
		budget500: '500 €+',
		screen: 'Schermo',
		screenAny: 'Indifferente',
		screenNo: 'Meglio senza schermo',
		screenOk: 'Tablet / PC OK',
		screenRequired: 'Schermo necessario',
		coding: 'Programmazione',
		codingAny: 'Qualsiasi',
		codingButtons: 'Pulsanti / carte',
		codingScratch: 'Scratch / blocchi',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Uso',
		contextAny: 'Casa e classe',
		contextHome: 'Casa',
		contextSchool: 'Classe / club',
		build: 'Montaggio',
		buildAny: 'Tutti',
		buildReady: 'Pronto all’uso',
		buildKit: 'Kit da montare',
		search: 'Cerca nome',
		apply: 'Aggiorna',
		reset: 'Reimposta',
		results: 'risultati',
		noResults: 'Nessun risultato — allarga i filtri.',
		score: 'Punteggio',
		ages: 'Età',
		price: 'Prezzo indicativo',
		priceAsOf: 'al',
		codingLabel: 'Codice',
		screenLabel: 'Schermo',
		seeGuide: 'Guida sul sito',
		amazon: 'Amazon',
		partner: 'Negozio',
		codingNoCode: 'Senza codice',
		top3Title: 'La tua top 3',
		compareTitle: 'Confronto',
		compat: 'Affinità',
		longevity: '~Anni',
		copyLink: 'Copia link della selezione',
		copyOk: 'Copiato',
		print: 'Stampa / PDF',
		modelCol: 'Modello',
		strengthCol: 'Punto di forza',
		forWhoCol: 'Per chi',
		hint: 'I prezzi cambiano — apri la guida prima di acquistare.',
	},
	nl: {
		age: 'Leeftijd',
		agePlaceholder: 'Bijv. 8',
		budget: 'Budget (indicatief)',
		budgetAny: 'Alle',
		budgetLt80: 'Onder €80',
		budget80150: '€80–150',
		budget150250: '€150–250',
		budget250500: '€250–500',
		budget500: '€500+',
		screen: 'Scherm',
		screenAny: 'Geen voorkeur',
		screenNo: 'Liever zonder scherm',
		screenOk: 'Tablet / pc oké',
		screenRequired: 'Scherm vereist',
		coding: 'Programmeren',
		codingAny: 'Alle talen',
		codingButtons: 'Knoppen / kaarten',
		codingScratch: 'Scratch / blokken',
		codingPython: 'Python',
		codingArduino: 'Arduino C',
		context: 'Gebruik',
		contextAny: 'Thuis en klas',
		contextHome: 'Thuis',
		contextSchool: 'Klas / club',
		build: 'Montage',
		buildAny: 'Alle',
		buildReady: 'Klaar voor gebruik',
		buildKit: 'Bouwpakket',
		search: 'Zoek op naam',
		apply: 'Bijwerken',
		reset: 'Reset',
		results: 'resultaten',
		noResults: 'Geen match — versoepel filters.',
		score: 'Score',
		ages: 'Leeftijd',
		price: 'Indicatieve prijs',
		priceAsOf: 'per',
		codingLabel: 'Code',
		screenLabel: 'Scherm',
		seeGuide: 'Gids op de site',
		amazon: 'Amazon',
		partner: 'Winkel',
		codingNoCode: 'Zonder code',
		top3Title: 'Jouw top 3',
		compareTitle: 'Vergelijking',
		compat: 'Match',
		longevity: '~Jaar',
		copyLink: 'Link van mijn selectie kopiëren',
		copyOk: 'Gekopieerd',
		print: 'Afdrukken / PDF',
		modelCol: 'Model',
		strengthCol: 'Sterk punt',
		forWhoCol: 'Voor wie',
		hint: 'Prijzen wijzigen — lees de gids vóór aankoop.',
	},
};

FINDER_UI.uk = FINDER_UI.en;
FINDER_UI.ca = FINDER_UI.en;

const GO_MARKET = {
	fr: 'fr',
	en: 'us',
	uk: 'uk',
	ca: 'ca',
	de: 'de',
	es: 'es',
	it: 'it',
	nl: 'nl',
};

const FX = { gbp: 0.87, usd: 1.08, cad: 1.48 };

/** @param {{ priceEur: number }} r @param {string} lang */
function priceForLang(r, lang) {
	const eur = r.priceEur;
	if (lang === 'uk') return { amount: Math.round(eur * FX.gbp), label: `~${Math.round(eur * FX.gbp)} £` };
	if (lang === 'en') return { amount: Math.round(eur * FX.usd), label: `~$${Math.round(eur * FX.usd)}` };
	if (lang === 'ca') return { amount: Math.round(eur * FX.cad), label: `~${Math.round(eur * FX.cad)} CA$` };
	const sym = BUDGET_LIMITS[lang]?.sym || '€';
	return { amount: eur, label: `~${eur} ${sym}` };
}

function localizeGuideHref(frHref, lang) {
	const pair = expandLangPair(findPair(frHref) || { fr: frHref });
	if (lang === 'uk') return pair.uk || pair.en || frHref;
	if (lang === 'ca') return pair.ca || pair.en || frHref;
	if (lang === 'nl') return pair.nl || pair.en || frHref;
	return pair[lang] || pair.en || frHref;
}

const TOOL_SHELL_LANGS = ['fr', 'en', 'uk', 'ca', 'de', 'it', 'es', 'nl'];

const FINDER_READ_ALSO = {
	fr: [
		{
			href: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
			title: 'Guide 5 ans',
			image: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
		},
		{
			href: '/outil-quel-robot-enfant/',
			title: 'Quiz rapide par âge',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/meilleur-robot-programmable-enfant-2026/',
			title: 'Meilleurs robots 2026',
			image: '/images/models/makeblock-mbot2.webp',
		},
	],
	en: [
		{
			href: '/en/best-robot-for-a-5-year-old/',
			title: 'Guide age 5',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/en/which-educational-robot-by-age/',
			title: 'Quick age quiz',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/en/best-programmable-robot-for-kids/',
			title: 'Best robots 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	uk: [
		{
			href: '/uk/best-robot-for-a-5-year-old/',
			title: 'Guide age 5',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/uk/which-educational-robot-by-age/',
			title: 'Quick age quiz',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/uk/best-programmable-robot-for-kids/',
			title: 'Best robots 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	ca: [
		{
			href: '/ca/best-robot-for-a-5-year-old/',
			title: 'Guide age 5',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/ca/which-educational-robot-by-age/',
			title: 'Quick age quiz',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/ca/best-programmable-robot-for-kids/',
			title: 'Best robots 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	de: [
		{
			href: '/de/lernroboter-5-jahre/',
			title: 'Ratgeber 5 Jahre',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/de/bester-programmierbarer-roboter-fuer-kinder/',
			title: 'Roboter-Vergleich 2026',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/de/lernroboter-8-jahre/',
			title: 'Ratgeber 8 Jahre',
			image: '/images/models/makeblock-mbot2.webp',
		},
	],
	it: [
		{
			href: '/it/robot-programmabile-5-anni/',
			title: 'Guida 5 anni',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/it/miglior-robot-programmabile-per-bambini/',
			title: 'Migliori robot 2026',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/it/robot-programmabile-6-anni/',
			title: 'Guida 6 anni',
			image: '/images/models/makeblock-mbot2.webp',
		},
	],
	es: [
		{
			href: '/es/mejor-robot-programable-para-ninos/',
			title: 'Guía compra robots',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/es/robot-educativo-menos-de-100-euros/',
			title: 'Robots por menos de 100 €',
			image: '/images/blog-thumbnails/robot-moins-de-100-euros.webp',
		},
		{
			href: '/es/robot-programable-8-anos/',
			title: 'Guía 8 años',
			image: '/images/products/mbot2.webp',
		},
	],
	nl: [
		{
			href: '/nl/beste-educatieve-robot-5-jaar/',
			title: 'Gids 5 jaar',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			title: 'Beste robots 2026',
			image: '/images/models/makeblock-mbot2.webp',
		},
		{
			href: '/nl/educatieve-robots-8-12-jaar/',
			title: 'Educatieve robots 8–12 jaar',
			image: '/images/models/makeblock-mbot-mcore.webp',
		},
	],
};


const FINDER_TOOL_SHELL = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Affinez <strong>âge, budget, écran, langage de code</strong> et usage maison ou classe sur 35+ robots documentés. Le score oriente vers nos fiches ; vérifiez toujours le prix du jour avant achat.',
		answerCta: 'Ouvrir le comparateur',
		pointsTitle: 'Lire les filtres',
		points: [
			{ icon: 'ti-target', title: 'Âge', text: 'La borne la plus fiable : un robot trop simple ou trop complexe décourage vite.' },
			{ icon: 'ti-cart', title: 'Budget TTC', text: 'Fourchette indicative 2026, pas une offre garantie.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Tri relatif selon vos critères actifs et nos guides détaillés.' },
		],
		howTitle: 'Comment lire les résultats',
		readAlsoTitle: 'À lire aussi',
		readAlso: FINDER_READ_ALSO.fr,
	},
	en: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Set <strong>age, budget, screen use, coding style</strong> and home vs classroom across 35+ documented robots. Scores rank editorial fit — confirm today’s price before you buy.',
		answerCta: 'Open the finder',
		pointsTitle: 'How to read filters',
		points: [
			{ icon: 'ti-target', title: 'Age', text: 'Strongest signal: too easy or too advanced both frustrate kids.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'Indicative 2026 street prices, not a live guarantee.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Relative ranking from active filters and our long-form guides.' },
		],
		howTitle: 'Understanding the filters',
		readAlsoTitle: 'Further reading',
		readAlso: FINDER_READ_ALSO.en,
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerHtml:
			'<strong>Alter, Budget, Bildschirm, Programmierung</strong> und Zuhause vs. Klasse filtern — 35+ dokumentierte Roboter. Score = redaktionelle Passung; Händlerpreis vor dem Kauf prüfen.',
		answerCta: 'Finder öffnen',
		pointsTitle: 'Filter lesen',
		points: [
			{ icon: 'ti-target', title: 'Alter', text: 'Wichtigster Faktor für Motivation und Sicherheit.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'Richtpreise 2026, kein Live-Angebot.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Relatives Ranking nach aktiven Filtern.' },
		],
		howTitle: 'Die Filter verstehen',
		readAlsoTitle: 'Lesetipp',
		readAlso: FINDER_READ_ALSO.de,
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		answerHtml:
			'Imposta <strong>età, budget, schermo, linguaggio</strong> e contesto casa/classe su 35+ robot documentati. Il punteggio orienta; controlla il prezzo del giorno.',
		answerCta: 'Apri il comparatore',
		pointsTitle: 'Leggere i filtri',
		points: [
			{ icon: 'ti-target', title: 'Età', text: 'Criterio principale per sicurezza e motivazione.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'Prezzi indicativi 2026.' },
			{ icon: 'ti-watch', title: 'Punteggio', text: 'Classifica relativa con i filtri attivi.' },
		],
		howTitle: 'Come leggere il punteggio',
		readAlsoTitle: 'Da leggere anche',
		readAlso: FINDER_READ_ALSO.it,
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		answerHtml:
			'Ajusta <strong>edad, presupuesto, pantalla, código</strong> y uso en casa o clase entre más de 35 robots documentados. La puntuación orienta; confirma el precio del día.',
		answerCta: 'Abrir el buscador',
		pointsTitle: 'Leer los filtros',
		points: [
			{ icon: 'ti-target', title: 'Edad', text: 'Señal principal: evita frustración por nivel incorrecto.' },
			{ icon: 'ti-cart', title: 'Presupuesto', text: 'Precios orientativos 2026.' },
			{ icon: 'ti-watch', title: 'Puntuación', text: 'Orden relativo según filtros activos.' },
		],
		howTitle: 'Interpretar los filtros',
		readAlsoTitle: 'Leer también',
		readAlso: FINDER_READ_ALSO.es,
	},
	nl: {
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'Stel <strong>leeftijd, budget, scherm, code</strong> en thuis vs. klas in voor 35+ gedocumenteerde robots. Score = redactionele match; controleer de actuele prijs.',
		answerCta: 'Zoekhulp openen',
		pointsTitle: 'Filters lezen',
		points: [
			{ icon: 'ti-target', title: 'Leeftijd', text: 'Belangrijkste criterium voor motivatie.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'Indicatieve prijzen 2026.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Relatieve ranking met actieve filters.' },
		],
		howTitle: 'Filters uitleg',
		readAlsoTitle: 'Lees ook',
		readAlso: FINDER_READ_ALSO.nl,
	},
};

FINDER_TOOL_SHELL.uk = { ...FINDER_TOOL_SHELL.en, readAlso: FINDER_READ_ALSO.uk, readAlsoTitle: 'Further reading' };
FINDER_TOOL_SHELL.ca = { ...FINDER_TOOL_SHELL.en, readAlso: FINDER_READ_ALSO.ca, readAlsoTitle: 'Further reading' };

requireShellLocales('FINDER_TOOL_SHELL', FINDER_TOOL_SHELL, TOOL_SHELL_LANGS);
requireShellLocales('FINDER_READ_ALSO', FINDER_READ_ALSO, TOOL_SHELL_LANGS);

/** @param {keyof typeof FINDER_TOOL_SHELL} lang */
export function finderToolShell(lang) {
	if (!FINDER_TOOL_SHELL[lang]) {
		throw new Error(`finderToolShell: langue inconnue « ${lang} »`);
	}
	const shell = FINDER_TOOL_SHELL[lang];
	return {
		...shell,
		readAlso: shell.readAlso.map((card) => localizeReadAlsoCard(card, lang)),
	};
}

/** Payload robots pour le client (sans URL Amazon brutes). */
export function buildFinderRobotsForLang(lang) {
	const market = GO_MARKET[lang] || 'fr';
	const goMap = goByRobot.robots || {};
	return FINDER_CATALOG.map((r) => {
		const price = priceForLang(r, lang);
		const goLinks = [];
		const entry = goMap[r.id];
		if (entry?.[market]) goLinks.push(entry[market]);
		const coding = (r.coding || []).map((c) => (c === 'scratch' ? 'scratch' : c === 'markers' ? 'blocks' : c));
		return {
			id: r.id,
			name: r.name,
			brand: r.brand,
			ageMin: r.ageMin,
			ageMax: r.ageMax,
			priceAmount: price.amount,
			priceLabel: price.label,
			priceDate: catalog.updated || '2026-12-19',
			screen: r.screen,
			coding,
			context: r.context,
			longevityYears: r.longevityYears || 3,
			highlight: robotHighlightForLang(r, lang),
			forWho:
				lang === 'fr'
					? `${r.ageMin}–${r.ageMax} ans`
					: lang === 'de'
						? `${r.ageMin}–${r.ageMax} Jahre`
						: lang === 'es'
							? `${r.ageMin}–${r.ageMax} años`
							: lang === 'it'
								? `${r.ageMin}–${r.ageMax} anni`
								: lang === 'nl'
									? `${r.ageMin}–${r.ageMax} jaar`
									: `Ages ${r.ageMin}–${r.ageMax}`,
			image: r.image || null,
			href: localizeGuideHref(r.href, lang),
			goLinks: goLinks.slice(0, 3),
		};
	});
}