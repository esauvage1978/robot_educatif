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
			question: 'Werden die Preise in Echtzeit aktualisiert?',
			answer: 'Nein, es handelt sich um Richtwerte aus dem Jahr 2026. Prüfen Sie den aktuellen Preis vor dem Kauf beim Händler.',
		},
		{
			question: 'Sollte man mit Scratch oder mit Python anfangen?',
			answer: 'Mit den Blöcken von Scratch können Kinder ab etwa 8 Jahren beginnen. Für Python als Textsprache eignet sich ein Einstieg ab 10 bis 11 Jahren.',
		},
		{
			question: 'Was unterscheidet den Finder vom Quiz?',
			answer: 'Das Quiz liefert schneller ein Ergebnis. Nutzen Sie den Finder, wenn Sie nach Budget, Programmiersprache oder Einsatz in der Schule auswählen möchten.',
		},
		{
			question: 'Warum fehlt ein bestimmter Roboter?',
			answer:
				'Hier erscheinen nur Modelle, die wir dokumentiert haben. Lockern Sie die Filter oder lesen Sie unseren Überblick für 2026.',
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
			{ href: gl('age4'), label: 'Robots desde los 4 años' },
			{ href: gl('age8'), label: 'Guía para niños de 8 años' },
			{ href: gl('age10'), label: 'Guía para niños de 10 años' },
			{ href: gl('quiz'), label: 'Quiz rápido por edad' },
			{ href: gl('class'), label: 'Equipar una clase' },
		];
	},
	faq: [
		{
			question: '¿Los precios se actualizan en tiempo real?',
			answer: 'No, son cifras orientativas de 2026. Comprueba el precio del día en la ficha del producto o en la tienda.',
		},
		{
			question: '¿Conviene empezar por Scratch o por Python?',
			answer: 'Los niños pueden empezar con bloques como los de Scratch hacia los 8 años. Python, que se escribe en texto, es más adecuado a partir de los 10 u 11 años.',
		},
		{
			question: '¿Qué diferencia hay entre el buscador y el quiz por edad?',
			answer: 'El quiz es más rápido, porque solo tiene tres preguntas. Usa el buscador si quieres elegir según el presupuesto, el lenguaje de programación o el uso en clase.',
		},
		{
			question: '¿Por qué no aparece algún robot?',
			answer: 'Aquí solo aparecen los modelos que hemos documentado. Amplía los filtros o consulta nuestra comparativa de 2026.',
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
	howTitle: 'Cosa sapere sui filtri',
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
			{ href: gl('age4'), label: 'Robot dai 4 anni' },
			{ href: gl('age8'), label: 'Guida per bambini di 8 anni' },
			{ href: gl('age10'), label: 'Guida per bambini di 10 anni' },
			{ href: gl('quiz'), label: 'Quiz rapido' },
			{ href: gl('class'), label: 'Attrezzare una classe' },
		];
	},
	faq: [
		{
			question: 'I prezzi sono aggiornati in tempo reale?',
			answer: 'No, sono cifre indicative del 2026. Controlla il prezzo del giorno prima di acquistare.',
		},
		{
			question: 'È meglio iniziare con Scratch o con Python?',
			answer: 'Si può iniziare con i blocchi di Scratch verso gli 8 anni. Python, che si scrive in forma testuale, è più adatto a partire dai 10 o 11 anni.',
		},
		{
			question: 'Che differenza c’è tra il comparatore e il quiz per età?',
			answer: 'Il quiz è più veloce. Usa il comparatore se vuoi scegliere in base al budget, al linguaggio di programmazione o all’uso in classe.',
		},
		{
			question: 'Perché manca un robot?',
			answer: 'L’elenco comprende solo i modelli documentati sul sito. Allarga i filtri oppure consulta la guida del 2026.',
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
	howTitle: 'Wat je moet weten over de filters',
	howBlocks: [
		{
			title: 'Leeftijd en budget',
			body: 'Leeftijd is het belangrijkste criterium. De bedragen zijn gangbare winkelprijzen, dus controleer altijd de actuele prijs.',
		},
		{
			title: 'Met of zonder scherm',
			body: 'Robots zonder scherm bedien je met knoppen, kaarten of stiften. Voor robots met scherm heb je een tablet of pc nodig om met Scratch, mBlock of Python te werken.',
		},
		{
			title: 'Relatieve score',
			body: 'De sortering geeft voorrang aan robots die bij de leeftijd en je actieve filters passen, en aan modellen die we vaak aanbevelen. Vergelijk twee of drie kandidaten.',
		},
	],
	guidesTitle: 'Verder lezen',
	guidesIntro: 'De zoekhulp maakt een shortlist; de gidsen behandelen montage en software.',
	guideLinks: (lang) => {
		const gl = guideLinks(lang);
		return [
			{ href: gl('age4'), label: 'Robots vanaf 4 jaar' },
			{ href: gl('age8'), label: 'Gids voor kinderen van 8 jaar' },
			{ href: gl('age10'), label: 'Gids voor kinderen van 10 jaar' },
			{ href: gl('quiz'), label: 'Snelle leeftijdsquiz' },
			{ href: gl('class'), label: 'Een klas uitrusten' },
		];
	},
	faq: [
		{
			question: 'Worden de prijzen live bijgewerkt?',
			answer: 'Nee, het zijn indicatieve bedragen uit 2026. Controleer de prijs bij de verkoper voordat je iets koopt.',
		},
		{
			question: 'Kun je beter met Scratch of met Python beginnen?',
			answer: 'Kinderen kunnen vanaf ongeveer 8 jaar met de blokken van Scratch beginnen. Python, een tekstuele programmeertaal, past beter vanaf 10 of 11 jaar.',
		},
		{
			question: 'Wat is het verschil tussen de zoekhulp en de leeftijdsquiz?',
			answer: 'De quiz is sneller, want die bestaat uit drie vragen. Gebruik de zoekhulp als je wilt kiezen op budget, programmeertaal of gebruik in de klas.',
		},
		{
			question: 'Waarom ontbreekt er een robot?',
			answer: 'Alleen gedocumenteerde modellen staan in de lijst. Maak de filters ruimer of bekijk onze gids voor 2026.',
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
			title: 'Quel robot acheter pour un enfant de 5 ans ?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/outil-quel-robot-enfant/',
			title: 'Le quiz rapide pour choisir selon l’âge',
			image: '/images/products/codey-rocky.webp',
		},
		{
			href: '/meilleur-robot-programmable-enfant-2026/',
			title: 'Les meilleurs robots programmables de 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	en: [
		{
			href: '/en/best-robot-for-a-5-year-old/',
			title: 'Which robot should you buy for a 5-year-old?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/en/which-educational-robot-by-age/',
			title: 'Take the quick quiz to choose by age',
			image: '/images/products/codey-rocky.webp',
		},
		{
			href: '/en/best-programmable-robot-for-kids/',
			title: 'The best programmable robots of 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	uk: [
		{
			href: '/uk/best-robot-for-a-5-year-old/',
			title: 'Which robot should you buy for a 5-year-old?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/uk/which-educational-robot-by-age/',
			title: 'Take the quick quiz to choose by age',
			image: '/images/products/codey-rocky.webp',
		},
		{
			href: '/uk/best-programmable-robot-for-kids/',
			title: 'The best programmable robots of 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	ca: [
		{
			href: '/ca/best-robot-for-a-5-year-old/',
			title: 'Which robot should you buy for a 5-year-old?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/ca/which-educational-robot-by-age/',
			title: 'Take the quick quiz to choose by age',
			image: '/images/products/codey-rocky.webp',
		},
		{
			href: '/ca/best-programmable-robot-for-kids/',
			title: 'The best programmable robots of 2026',
			image: '/images/products/mbot2.webp',
		},
	],
	de: [
		{
			href: '/de/lernroboter-5-jahre/',
			title: 'Welcher Lernroboter passt für 5-Jährige?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/de/bester-programmierbarer-roboter-fuer-kinder/',
			title: 'Programmierbare Roboter im Vergleich 2026',
			image: '/images/products/mbot2.webp',
		},
		{
			href: '/de/lernroboter-8-jahre/',
			title: 'Welcher Lernroboter passt für 8-Jährige?',
			image: '/images/products/mbot.webp',
		},
	],
	it: [
		{
			href: '/it/robot-programmabile-5-anni/',
			title: 'Quale robot scegliere a 5 anni?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/it/miglior-robot-programmabile-per-bambini/',
			title: 'I migliori robot programmabili del 2026',
			image: '/images/products/mbot2.webp',
		},
		{
			href: '/it/robot-programmabile-6-anni/',
			title: 'Quale robot scegliere a 6 anni?',
			image: '/images/products/codey-rocky.webp',
		},
	],
	es: [
		{
			href: '/es/mejor-robot-programable-para-ninos/',
			title: 'Guía para comprar un robot programable',
			image: '/images/products/mbot2.webp',
		},
		{
			href: '/es/robot-educativo-menos-de-100-euros/',
			title: 'Robots educativos por menos de 100 €',
			image: '/images/products/elegoo-penguin.webp',
		},
		{
			href: '/es/robot-programable-8-anos/',
			title: '¿Qué robot elegir para un niño de 8 años?',
			image: '/images/products/mbot.webp',
		},
	],
	nl: [
		{
			href: '/nl/beste-educatieve-robot-5-jaar/',
			title: 'Welke robot kies je voor een kind van 5 jaar?',
			image: '/images/products/botley-2.webp',
		},
		{
			href: '/nl/beste-programmeerbare-robot-voor-kinderen/',
			title: 'De beste programmeerbare robots van 2026',
			image: '/images/products/mbot2.webp',
		},
		{
			href: '/nl/educatieve-robots-8-12-jaar/',
			title: 'Educatieve robots voor kinderen van 8 tot 12 jaar',
			image: '/images/products/mbot.webp',
		},
	],
};


const FINDER_TOOL_SHELL = {
	fr: {
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'Choisissez <strong>l’âge, le budget, l’usage d’un écran et le langage de programmation</strong>, puis précisez si le robot servira à la maison ou en classe. Le comparateur filtre plus de 35 robots documentés et son score vous oriente vers nos fiches. Vérifiez toujours le prix du jour avant d’acheter.',
		answerCta: 'Ouvrir le comparateur',
		pointsTitle: 'Ce qu’il faut savoir sur les filtres',
		points: [
			{ icon: 'ti-target', title: 'Âge', text: 'C’est le repère le plus fiable, car un robot trop simple ou trop complexe décourage vite.' },
			{ icon: 'ti-cart', title: 'Budget TTC', text: 'Les fourchettes de prix sont indicatives pour 2026 et ne constituent pas une offre garantie.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Il classe les robots les uns par rapport aux autres selon vos critères actifs et nos guides détaillés.' },
		],
		howTitle: 'Comment lire les résultats',
		readAlsoTitle: 'À lire aussi',
		readAlso: FINDER_READ_ALSO.fr,
	},
	en: {
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'Choose the <strong>age, budget, screen use and coding style</strong>, and say whether the robot is for home or the classroom. The finder searches more than 35 documented robots, and each score shows how well a model fits in our editors’ view. Check today’s price before you buy.',
		answerCta: 'Open the finder',
		pointsTitle: 'What to know about the filters',
		points: [
			{ icon: 'ti-target', title: 'Age', text: 'Age is the most reliable guide, because a robot that is too easy or too advanced will frustrate a child.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'These are typical 2026 prices for guidance only, not guaranteed live offers.' },
			{ icon: 'ti-watch', title: 'Score', text: 'The score ranks robots against each other using your active filters and our in-depth guides.' },
		],
		howTitle: 'Understanding the filters',
		readAlsoTitle: 'Further reading',
		readAlso: FINDER_READ_ALSO.en,
	},
	de: {
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerHtml:
			'Wählen Sie <strong>Alter, Budget, Bildschirmnutzung und Art der Programmierung</strong> und geben Sie an, ob der Roboter zu Hause oder im Unterricht eingesetzt wird. Der Finder durchsucht mehr als 35 dokumentierte Roboter. Der Score zeigt, wie gut ein Modell aus Sicht unserer Redaktion passt. Prüfen Sie vor dem Kauf den Preis beim Händler.',
		answerCta: 'Finder öffnen',
		pointsTitle: 'Was Sie über die Filter wissen sollten',
		points: [
			{ icon: 'ti-target', title: 'Alter', text: 'Das Alter ist der wichtigste Faktor für Motivation und Sicherheit.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'Die Angaben sind Richtpreise für 2026 und keine aktuellen Angebote.' },
			{ icon: 'ti-watch', title: 'Score', text: 'Der Score ordnet die Roboter anhand Ihrer aktiven Filter im Verhältnis zueinander ein.' },
		],
		howTitle: 'So funktionieren die Filter',
		readAlsoTitle: 'Das könnte Sie auch interessieren',
		readAlso: FINDER_READ_ALSO.de,
	},
	it: {
		answerTitle: 'La risposta in 30 secondi',
		answerHtml:
			'Scegli <strong>età, budget, uso dello schermo e linguaggio di programmazione</strong> e indica se il robot servirà a casa o in classe. Il comparatore filtra più di 35 robot documentati e il punteggio ti aiuta a orientarti. Controlla sempre il prezzo del giorno.',
		answerCta: 'Apri il comparatore',
		pointsTitle: 'Cosa sapere sui filtri',
		points: [
			{ icon: 'ti-target', title: 'Età', text: 'È il criterio principale per la sicurezza e la motivazione.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'I prezzi mostrati sono indicativi e si riferiscono al 2026.' },
			{ icon: 'ti-watch', title: 'Punteggio', text: 'Ordina i robot l’uno rispetto all’altro in base ai filtri attivi.' },
		],
		howTitle: 'Come leggere il punteggio',
		readAlsoTitle: 'Leggi anche',
		readAlso: FINDER_READ_ALSO.it,
	},
	es: {
		answerTitle: 'La respuesta en 30 segundos',
		answerHtml:
			'Elige <strong>la edad, el presupuesto, el uso de pantalla y el lenguaje de programación</strong>, e indica si el robot se usará en casa o en clase. El buscador filtra más de 35 robots documentados y la puntuación te sirve de orientación. Confirma siempre el precio del día.',
		answerCta: 'Abrir el buscador',
		pointsTitle: 'Lo que debes saber sobre los filtros',
		points: [
			{ icon: 'ti-target', title: 'Edad', text: 'Es el criterio principal, porque un nivel adecuado evita que el niño se frustre.' },
			{ icon: 'ti-cart', title: 'Presupuesto', text: 'Los precios que mostramos son orientativos y corresponden a 2026.' },
			{ icon: 'ti-watch', title: 'Puntuación', text: 'Ordena los robots unos respecto a otros según los filtros activos.' },
		],
		howTitle: 'Cómo interpretar los filtros',
		readAlsoTitle: 'También te puede interesar',
		readAlso: FINDER_READ_ALSO.es,
	},
	nl: {
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'Kies <strong>de leeftijd, het budget, het gebruik van een scherm en de programmeertaal</strong> en geef aan of de robot thuis of in de klas wordt gebruikt. De zoekhulp filtert meer dan 35 gedocumenteerde robots. De score laat zien hoe goed een model volgens onze redactie past. Controleer altijd de actuele prijs.',
		answerCta: 'Zoekhulp openen',
		pointsTitle: 'Wat je moet weten over de filters',
		points: [
			{ icon: 'ti-target', title: 'Leeftijd', text: 'Leeftijd is het belangrijkste criterium om een kind gemotiveerd te houden.' },
			{ icon: 'ti-cart', title: 'Budget', text: 'De getoonde prijzen zijn indicatief en gelden voor 2026.' },
			{ icon: 'ti-watch', title: 'Score', text: 'De score rangschikt de robots ten opzichte van elkaar op basis van je actieve filters.' },
		],
		howTitle: 'Zo werken de filters',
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
		readAlso: shell.readAlso.map((card) => localizeReadAlsoCard(card, lang, { productOnly: true })),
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