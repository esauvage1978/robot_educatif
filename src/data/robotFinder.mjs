import catalog from './robot-finder-catalog.json' with { type: 'json' };
import goByRobot from './robot-finder-go.json' with { type: 'json' };
import { ROBOT_TOOL_PATHS } from '../lib/robotToolPaths.mjs';
import { expandLangPair, findPair } from '../lib/i18n.mjs';
import { BUDGET_LIMITS } from '../lib/robotFinderCore.mjs';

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
		age4: '/en/best-robot-for-a-4-year-old/',
		age8: '/en/best-robot-for-an-8-year-old/',
		age10: '/en/best-robot-for-a-10-year-old/',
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
	faq: PAGE_EN.faq.map((f, i) =>
		i === 0
			? { question: 'Sind die Preise live?', answer: 'Nein — Richtwerte aus 2026. Vor dem Kauf beim Händler prüfen.' }
			: i === 1
				? { question: 'Scratch oder Python?', answer: 'Scratch-Blöcke ab ca. 8 Jahren; Python-Text ab 10–11 Jahren.' }
				: i === 2
					? { question: 'Finder vs. Quiz?', answer: 'Quiz = schnell. Finder für Budget, Sprache oder Schulbetrieb.' }
					: f,
	),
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
	guideLinks: PAGE_EN.guideLinks,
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
	guideLinks: PAGE_EN.guideLinks,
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
	howBlocks: PAGE_EN.howBlocks,
	guidesTitle: 'Verder lezen',
	guidesIntro: 'De zoekhulp maakt een shortlist; de gidsen behandelen montage en software.',
	guideLinks: PAGE_EN.guideLinks,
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
			highlight: r.highlightFr || r.tags?.[0] || '',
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