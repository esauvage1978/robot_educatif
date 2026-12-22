/** Paths and copy for the 2027 flagship educational robots guide (all site locales). */

export const FLAGSHIP_ROBOTS_2027_PATHS = {
	fr: '/meilleur-robot-programmable-enfant-2027/',
	en: '/en/best-programmable-robot-for-kids-2027/',
	uk: '/uk/best-programmable-robot-for-kids-2027/',
	ca: '/ca/best-programmable-robot-for-kids-2027/',
	de: '/de/bester-programmierbarer-roboter-fuer-kinder-2027/',
	it: '/it/miglior-robot-programmabile-per-bambini-2027/',
	es: '/es/mejor-robot-programable-para-ninos-2027/',
	nl: '/nl/beste-programmeerbare-robot-voor-kinderen-2027/',
};

/** Verified /go/ product keys (see robot-finder-go.json + productGoByMarket.mjs). */
export const FLAGSHIP_PRODUCT_GO_IDS = {
	taleBotPro: 'tale-bot',
	botley2: 'botley-2',
	spheroIndiNote: null,
	vincibot: null,
	edison: null,
	vincibotAlt: 'tale-bot',
	thymio: null,
	ozobotEvo: 'ozobot-evo',
	mbot2: 'mbot2',
	mbotNeo: 'mbot-neo',
	microbit: null,
	spheroBolt: 'sphero-bolt',
	elegooCar: 'elegoo-car',
	picarX: 'sunfounder-picar',
	bittle: null,
};

const LEGACY_2026 = {
	fr: '/meilleur-robot-programmable-enfant-2026/',
	en: '/en/best-programmable-robot-for-kids/',
	uk: '/uk/best-programmable-robot-for-kids/',
	ca: '/ca/best-programmable-robot-for-kids/',
	de: '/de/bester-programmierbarer-roboter-fuer-kinder/',
	it: '/it/miglior-robot-programmabile-per-bambini/',
	es: '/es/mejor-robot-programable-para-ninos/',
	nl: '/nl/beste-programmeerbare-robot-voor-kinderen/',
};

/** Master comparison table budget cells (8 rows), by currency. */
const MASTER_BUDGET = {
	eur: [
		'~100–130 €',
		'~90–110 €',
		'~150–220 €',
		'~40–80 €',
		'~150–190 €',
		'~80–150 €',
		'~70–90 €',
		'~90 € + Pi 5',
	],
	usd: [
		'~$110–$140',
		'~$100–$120',
		'~$165–$240',
		'~$45–$90',
		'~$165–$210',
		'~$90–$165',
		'~$75–$100',
		'~$95 + Pi 5',
	],
	gbp: [
		'~£90–£115',
		'~£80–£95',
		'~£130–£190',
		'~£35–£70',
		'~£130–£165',
		'~£70–£130',
		'~£60–£80',
		'~£75 + Pi 5',
	],
	cad: [
		'~CA$140–180',
		'~CA$125–155',
		'~CA$210–310',
		'~CA$55–110',
		'~CA$210–265',
		'~CA$115–215',
		'~CA$100–125',
		'~CA$125 + Pi 5',
	],
};

function masterBudgetKey(loc) {
	if (loc === 'uk') return 'gbp';
	if (loc === 'ca') return 'cad';
	if (loc === 'en') return 'usd';
	return 'eur';
}

const EN_SHIFTS = [
	'<strong>LEGO Education SPIKE Essential &amp; SPIKE Prime</strong>: direct sales ended <strong>30 June 2026</strong> (spare parts to 2028; app maintained without new features until <strong>30 June 2031</strong>). Successor: <a href="/en/lego-education-computer-science-ai-2026-spike-prime-alternatives/">LEGO Education Computer Science &amp; AI</a>.',
	'<strong>Makeblock mBot v1</strong> is end-of-line for new buyers — choose <strong>mBot2</strong> or <strong>mBot Neo</strong> (CyberPi, Wi-Fi, mBlock + Python).',
	'<strong>Traps in 2027</strong>: cloud-subscription AI companion toys (Vector 2.0, Miko 3…) — shallow coding depth. Voice chat is not a programming language.',
	'<strong>Retailers</strong>: we do not add new Lextronic links after their late-2026 closure; older URLs stay for history only.',
];

export function flagshipCopy(locale) {
	const loc = locale === 'en-gb' ? 'uk' : locale === 'en-ca' ? 'ca' : locale === 'en-us' ? 'en' : locale || 'fr';
	const base = COPY[loc] || COPY.fr;
	return {
		...base,
		budgetRows: MASTER_BUDGET[masterBudgetKey(loc)],
	};
}

const COPY = {
	fr: {
		market: 'fr',
		htmlLang: 'fr',
		title: 'Meilleur robot programmable enfant 2027 : comparatif par âge (4–14 ans+)',
		description:
			'Guide 2027 : SPIKE arrêté, mBot2 Neo, Tale-Bot Pro, VinciBot, Edison V3, Python et Arduino. Tableau par âge, pièges IA cloud, prix Amazon.fr indicatifs.',
		updated: '22 décembre 2026',
		legacyLabel: 'Édition 2026',
		legacyHref: LEGACY_2026.fr,
		breadcrumb: ['Accueil', 'Guides', 'Comparatifs', 'Robots programmables 2027'],
		answerTitle: 'La réponse en 30 secondes',
		answerHtml:
			'<strong>4–6 ans</strong> : <a href="{go.taleBot}">Tale-Bot Pro</a> (histoires sans écran), <a href="{go.botley}">Botley 2.0</a> (budget), Sphero indi (cartes couleur). <strong>6–8 ans</strong> : Matatalab <strong>VinciBot</strong> (blocs + capteurs), <strong>Edison V3</strong> (USB-C, école), <a href="/thymio-3-nouveautes-prix-avis-comparatif-mbot2/">Thymio II/III</a> ou Ozobot Evo. <strong>8–12 ans</strong> : <a href="{go.mbot2}">mBot2</a> (top), micro:bit V2 + châssis Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14 ans+</strong> : <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">SunFounder PiCar-X</a> (Pi 5), Petoi Bittle X. Relevé indicatif <strong>19 décembre 2026</strong>. Toujours le <a href="{legacy}">comparatif 2026</a> en archive.',
		shiftsTitle: 'Ce qui change en 2027 (à lire avant le panier)',
		shifts: [
			'<strong>LEGO Education SPIKE Essential & SPIKE Prime</strong> : ventes directes arrêtées le <strong>30 juin 2026</strong> (pièces détachées jusqu’en 2028, appli maintenue sans nouvelles fonctions jusqu’au <strong>30 juin 2031</strong>). Remplacement officiel : gamme <a href="/lego-education-computer-science-ai-2026-alternatives-spike-prime/">LEGO Education Computer Science &amp; AI</a>.',
			'<strong>Makeblock mBot v1 (mCore)</strong> : fin de cycle grand public — pour un kit neuf en 2027, visez le <strong>mBot2</strong> ou le <strong>mBot Neo</strong> (CyberPi, Wi-Fi, mBlock + Python).',
			'<strong>Pièges 2027</strong> : robots « compagnons IA » avec abonnement cloud (Vector 2.0, Miko 3…) — amusement court, peu de code exportable. Ne confondez pas chat vocal et robot programmable.',
			'<strong>Distributeurs</strong> : Lextronic a cessé fin 2026 — on ne crée pas de nouveaux liens Lextronic ; les anciennes URL restent pour l’historique seulement.',
		],
		tableTitle: 'Tableau maître 2027 (âge, langages, budget, force clé)',
		masterTableNote: 'Prix : fourchettes indicatives Amazon / fabricant (décembre 2026). Ouvrez la fiche du jour avant paiement.',
		ageSectionsTitle: 'Sélection détaillée par tranche d’âge',
		trapsTitle: 'Pièges à éviter en 2027',
		faqTitle: 'FAQ robot éducatif 2027',
		comparatifTitle: 'Comparatif rapide (fiches vérifiées)',
		conclusionTitle: 'Notre conclusion 2027',
		conclusionText:
			'En 2027, partez de l’<strong>âge réel</strong>, du <strong>temps adulte</strong> pour le logiciel et du fait de rester en <strong>blocs</strong> ou d’aller vers <strong>Python / Arduino</strong>. SPIKE et mBot v1 ne sont plus les références « neuf » : Tale-Bot / VinciBot pour les petits, mBot2 pour le collège, ELEGOO ou PiCar-X pour les makers. Installez mBlock ou l’app avant le déballage.',
	},
	en: {
		market: 'us',
		htmlLang: 'en',
		title: 'Best programmable robot for kids 2027: compare by age (4–14+)',
		description:
			'2027 flagship guide: SPIKE end-of-sale, mBot2 Neo, Tale-Bot Pro, VinciBot, Edison V3, Python & Arduino. Age table, cloud-AI traps, Amazon.com price checks.',
		updated: '22 December 2026',
		legacyLabel: '2026 edition',
		legacyHref: LEGACY_2026.en,
		breadcrumb: ['Home', 'Guides', 'Compare', 'Programmable robots 2027'],
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'<strong>Ages 4–6</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>, Sphero indi (colour tiles). <strong>6–8</strong>: Matatalab <strong>VinciBot</strong>, <strong>Edison V3</strong> (USB-C), <a href="/en/thymio-3-review-price-vs-mbot2/">Thymio</a> or Ozobot Evo. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen chassis, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">SunFounder PiCar-X</a> (Pi 5), Petoi Bittle X. Snapshot <strong>19 Dec 2026</strong>. See also our <a href="{legacy}">2026 hub</a>.',
		shiftsTitle: 'What changes in 2027 (read before checkout)',
		shifts: EN_SHIFTS,
		tableTitle: 'Master table 2027 (age, languages, budget, strength)',
		masterTableNote: 'Prices are indicative (Dec 2026). Confirm today’s listing before you pay.',
		ageSectionsTitle: 'Detailed picks by age band',
		trapsTitle: 'Traps to avoid in 2027',
		faqTitle: 'FAQ — educational robots 2027',
		comparatifTitle: 'Quick comparison (verified listings)',
		conclusionTitle: 'Our 2027 conclusion',
		conclusionText:
			'Match <strong>real age</strong>, <strong>setup time</strong>, and <strong>blocks vs Python/Arduino</strong>. New SPIKE and classic mBot are no longer the default new-kit path: Tale-Bot / VinciBot for young learners, mBot2 for middle grades, ELEGOO or PiCar-X for teen makers. Install software before unboxing day.',
	},
	uk: {
		market: 'uk',
		htmlLang: 'en-GB',
		title: 'Best programmable robot for kids 2027 (UK): ages 4–14+',
		description:
			'2027 UK guide: SPIKE withdrawn, mBot2, Tale-Bot Pro, VinciBot, Edison V3. Age table, cloud-AI traps, Amazon.co.uk affiliate links.',
		updated: '22 December 2026',
		legacyLabel: '2026 edition',
		legacyHref: LEGACY_2026.uk,
		breadcrumb: ['Home', 'Guides', 'Compare', 'Robots 2027'],
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'<strong>Ages 4–6</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>, <a href="/uk/thymio-3-review-price-vs-mbot2/">Thymio</a>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>, Petoi Bittle X. <a href="{legacy}">2026 hub</a> still online.',
		shiftsTitle: 'What changes in 2027',
		shifts: EN_SHIFTS,
		tableTitle: 'Master table 2027 (age, languages, budget, strength)',
		masterTableNote: 'Prices are indicative (Dec 2026). Confirm today’s listing before you pay.',
		ageSectionsTitle: 'Detailed picks by age band',
		trapsTitle: 'Traps to avoid in 2027',
		faqTitle: 'FAQ — educational robots 2027',
		comparatifTitle: 'Quick comparison (verified listings)',
		conclusionTitle: 'Our 2027 conclusion',
		conclusionText:
			'Match <strong>real age</strong>, <strong>setup time</strong>, and <strong>blocks vs Python/Arduino</strong>. New SPIKE and classic mBot are no longer the default new-kit path: Tale-Bot / VinciBot for young learners, mBot2 for middle grades, ELEGOO or PiCar-X for teen makers. Install software before unboxing day.',
	},
	ca: {
		market: 'ca',
		htmlLang: 'en-CA',
		title: 'Best programmable robot for kids 2027 (Canada)',
		description:
			'2027 Canada guide: mBot2, Tale-Bot Pro, VinciBot, Edison V3, ELEGOO & PiCar-X. Age table and Amazon.ca links.',
		updated: '22 December 2026',
		legacyLabel: '2026 edition',
		legacyHref: LEGACY_2026.ca,
		breadcrumb: ['Home', 'Guides', 'Compare', 'Programmable robots 2027'],
		answerTitle: 'The answer in 30 seconds',
		answerHtml:
			'<strong>Ages 4–6</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>. <a href="{legacy}">2026 hub</a>.',
		shiftsTitle: 'What changes in 2027',
		shifts: EN_SHIFTS,
		tableTitle: 'Master table 2027 (age, languages, budget, strength)',
		masterTableNote: 'Prices are indicative (Dec 2026). Confirm today’s listing before you pay.',
		ageSectionsTitle: 'Detailed picks by age band',
		trapsTitle: 'Traps to avoid in 2027',
		faqTitle: 'FAQ — educational robots 2027',
		comparatifTitle: 'Quick comparison (verified listings)',
		conclusionTitle: 'Our 2027 conclusion',
		conclusionText:
			'Match <strong>real age</strong>, <strong>setup time</strong>, and <strong>blocks vs Python/Arduino</strong>. Tale-Bot / VinciBot, mBot2, ELEGOO or PiCar-X for new kits in 2027. Install software before unboxing day.',
	},
	de: {
		market: 'de',
		htmlLang: 'de',
		title: 'Bester programmierbarer Roboter für Kinder 2027 (4–14+ Jahre)',
		description:
			'Kaufberater 2027: SPIKE-Auslauf, mBot2 Neo, Tale-Bot Pro, VinciBot, Edison V3, Python & Arduino. Alterstabelle und Amazon.de-Preise.',
		updated: '22. Dezember 2026',
		legacyLabel: 'Ausgabe 2026',
		legacyHref: LEGACY_2026.de,
		breadcrumb: ['Start', 'Ratgeber', 'Vergleich', 'Lernroboter 2027'],
		answerTitle: 'Die Antwort in 30 Sekunden',
		answerHtml:
			'<strong>4–6 Jahre</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>, <a href="/de/thymio-3-test-preis-vs-mbot2/">Thymio</a>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>. <a href="{legacy}">Hub 2026</a>.',
		shiftsTitle: 'Was sich 2027 ändert',
		shifts: [
			'<strong>LEGO Education SPIKE Essential &amp; Prime</strong>: Direktverkauf endete am <strong>30. Juni 2026</strong>; Nachfolger <a href="/de/lego-education-computer-science-ai-2026-spike-prime-alternativen/">Computer Science &amp; AI</a>.',
			'<strong>mBot v1</strong>: ausgelaufen — <strong>mBot2</strong> / <strong>mBot Neo</strong> mit CyberPi wählen.',
			'<strong>Falle 2027</strong>: Cloud-KI-Spielzeug (Vector, Miko …) mit wenig echtem Code.',
			'Keine neuen Lextronic-Links nach Geschäftsschluss Ende 2026.',
		],
		tableTitle: 'Master-Tabelle 2027',
		masterTableNote: 'Preise indikativ (Dez. 2026).',
		ageSectionsTitle: 'Empfehlungen nach Alter',
		trapsTitle: 'Typische Fehler 2027',
		faqTitle: 'FAQ Lernroboter 2027',
		comparatifTitle: 'Kurzvergleich',
		conclusionTitle: 'Fazit 2027',
		conclusionText:
			'Alter, Einrichtungszeit und Blöcke vs. Python entscheiden. SPIKE und mBot v1 sind für Neuanschaffungen 2027 durch mBot2, Tale-Bot/VinciBot oder ELEGOO ersetzt. Software vor dem Auspacken installieren.',
	},
	it: {
		market: 'it',
		htmlLang: 'it',
		title: 'Miglior robot programmabile per bambini 2027 (4–14+ anni)',
		description:
			'Guida 2027: fine SPIKE, mBot2, Tale-Bot Pro, VinciBot, Edison V3, Python e Arduino. Tabella per età e link Amazon.it.',
		updated: '22 dicembre 2026',
		legacyLabel: 'Edizione 2026',
		legacyHref: LEGACY_2026.it,
		breadcrumb: ['Home', 'Guide', 'Confronti', 'Robot 2027'],
		answerTitle: 'La risposta in 30 secondi',
		answerHtml:
			'<strong>4–6 anni</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>, <a href="/it/thymio-3-recensione-prezzo-vs-mbot2/">Thymio</a>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>. <a href="{legacy}">Hub 2026</a>.',
		shiftsTitle: 'Cosa cambia nel 2027',
		shifts: [
			'<strong>LEGO SPIKE Essential &amp; Prime</strong>: vendite dirette terminate il <strong>30 giugno 2026</strong>; successore <a href="/it/lego-education-computer-science-ai-2026-alternative-spike-prime/">Computer Science &amp; AI</a>.',
			'<strong>mBot v1</strong> fuori ciclo — preferite <strong>mBot2</strong> o <strong>mBot Neo</strong>.',
			'<strong>Trappole</strong>: giocattoli IA in abbonamento cloud con poco codice reale.',
			'Nessun nuovo link Lextronic dopo la chiusura fine 2026.',
		],
		tableTitle: 'Tabella master 2027',
		masterTableNote: 'Prezzi indicativi (dic. 2026).',
		ageSectionsTitle: 'Scelte per fascia d’età',
		trapsTitle: 'Errori da evitare',
		faqTitle: 'FAQ robot educativi 2027',
		comparatifTitle: 'Confronto rapido',
		conclusionTitle: 'Conclusione 2027',
		conclusionText:
			'Età reale, tempo per il software e blocco vs Python. Per kit nuovi nel 2027: Tale-Bot/VinciBot, mBot2, ELEGOO o PiCar-X. Installate mBlock prima del regalo.',
	},
	es: {
		market: 'es',
		htmlLang: 'es',
		title: 'Mejor robot programable para niños 2027 (4–14+ años)',
		description:
			'Guía 2027: fin de SPIKE, mBot2, Tale-Bot Pro, VinciBot, Edison V3, Python y Arduino. Tabla por edad y Amazon.es.',
		updated: '22 de diciembre de 2026',
		legacyLabel: 'Edición 2026',
		legacyHref: LEGACY_2026.es,
		breadcrumb: ['Inicio', 'Guías', 'Comparativas', 'Robots 2027'],
		answerTitle: 'La respuesta en 30 segundos',
		answerHtml:
			'<strong>4–6 años</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>, <a href="/es/thymio-3-opinion-precio-vs-mbot2/">Thymio</a>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>. <a href="{legacy}">Hub 2026</a>.',
		shiftsTitle: 'Qué cambia en 2027',
		shifts: [
			'<strong>LEGO SPIKE</strong>: venta directa finalizada el <strong>30 de junio de 2026</strong>; sucesor <a href="/es/lego-education-computer-science-ai-2026-alternativas-spike-prime/">Computer Science &amp; AI</a>.',
			'<strong>mBot v1</strong> fuera de ciclo — elija <strong>mBot2</strong> o <strong>mBot Neo</strong>.',
			'<strong>Trampas</strong>: juguetes IA con suscripción cloud y poca profundidad de código.',
			'Sin nuevos enlaces Lextronic tras el cierre a finales de 2026.',
		],
		tableTitle: 'Tabla maestra 2027',
		masterTableNote: 'Precios orientativos (dic. 2026).',
		ageSectionsTitle: 'Selección por edad',
		trapsTitle: 'Errores frecuentes',
		faqTitle: 'FAQ robots educativos 2027',
		comparatifTitle: 'Comparativa rápida',
		conclusionTitle: 'Conclusión 2027',
		conclusionText:
			'Edad real, tiempo de configuración y bloques frente a Python. SPIKE y mBot v1 ya no son la referencia « nuevo »: Tale-Bot/VinciBot, mBot2, ELEGOO o PiCar-X. Instale el software antes de abrir la caja.',
	},
	nl: {
		market: 'nl',
		htmlLang: 'nl',
		title: 'Beste programmeerbare robot voor kinderen 2027 (4–14+ jaar)',
		description:
			'Gids 2027: einde SPIKE, mBot2, Tale-Bot Pro, VinciBot, Edison V3. Leeftijdstabel en Amazon.nl-links.',
		updated: '22 december 2026',
		legacyLabel: 'Editie 2026',
		legacyHref: LEGACY_2026.nl,
		breadcrumb: ['Home', 'Gidsen', 'Vergelijk', 'Robots 2027'],
		answerTitle: 'Het antwoord in 30 seconden',
		answerHtml:
			'<strong>4–6 jaar</strong>: <a href="{go.taleBot}">Tale-Bot Pro</a>, <a href="{go.botley}">Botley 2.0</a>. <strong>6–8</strong>: <strong>VinciBot</strong>, <strong>Edison V3</strong>, <a href="/en/thymio-3-review-price-vs-mbot2/">Thymio (EN)</a>. <strong>8–12</strong>: <a href="{go.mbot2}">mBot2</a>, micro:bit V2 + Maqueen, <a href="{go.spheroBolt}">Sphero BOLT+</a>. <strong>12–14+</strong>: <a href="{go.elegoo}">ELEGOO V4.0</a>, <a href="{go.picar}">PiCar-X</a>. <a href="{legacy}">Hub 2026</a>.',
		shiftsTitle: 'Wat verandert in 2027',
		shifts: EN_SHIFTS,
		tableTitle: 'Master­tabel 2027',
		masterTableNote: 'Prices are indicative (Dec 2026). Confirm today’s listing before you pay.',
		ageSectionsTitle: 'Keuzes per leeftijd',
		trapsTitle: 'Valkuilen',
		faqTitle: 'FAQ 2027',
		comparatifTitle: 'Snelle vergelijking',
		conclusionTitle: 'Conclusie 2027',
		conclusionText:
			'Leeftijd, setup-tijd en blokken vs Python. Voor nieuwe aankopen in 2027: mBot2, Tale-Bot/VinciBot of ELEGOO/PiCar-X. Software eerst installeren.',
	},
};

export function flagshipFaq(locale) {
	const loc = locale === 'uk' || locale === 'ca' ? 'en' : locale || 'fr';
	const faqs = {
		fr: [
			{
				question: 'Faut-il encore acheter un SPIKE Prime neuf en 2027 ?',
				answer:
					'Non en direct chez LEGO Education depuis juin 2026. Cherchez du stock revendeur ou passez à Computer Science & AI, mBot2 ou Thymio selon l’école.',
			},
			{
				question: 'mBot, mBot Neo ou mBot2 pour un enfant de 9 ans ?',
				answer:
					'Évitez le mBot v1 neuf : préférez mBot2 pour Python/CyberPi ou mBot Neo si le pack correspond au catalogue Makeblock 2027.',
			},
			{
				question: 'Quel robot sans écran pour 5 ans ?',
				answer: 'Tale-Bot Pro (histoires), Botley 2.0 (budget) ou Sphero indi (tuiles) — séances courtes avec adulte.',
			},
			{
				question: 'Robot IA cloud ou vrai apprentissage du code ?',
				answer:
					'Les compagnons type Vector/Miko amusent mais n’enseignent pas Scratch/Python. Choisissez mBlock, micro:bit ou Arduino pour un parcours durable.',
			},
			{
				question: 'Où voir le guide 2026 encore ?',
				answer: 'L’édition 2026 reste en ligne sur /meilleur-robot-programmable-enfant-2026/ pour comparer l’historique des prix.',
			},
		],
		en: [
			{
				question: 'Should I still buy new SPIKE Prime in 2027?',
				answer:
					'Not from LEGO Education direct since June 2026. Use reseller stock or switch to CS & AI, mBot2 or Thymio.',
			},
			{
				question: 'mBot, mBot Neo or mBot2 for a 9-year-old?',
				answer: 'Skip new mBot v1 — pick mBot2 for Python/CyberPi or mBot Neo when that is the current Makeblock entry kit.',
			},
			{
				question: 'Best screen-free robot for age 5?',
				answer: 'Tale-Bot Pro, Botley 2.0 or Sphero indi — short sessions with an adult.',
			},
			{
				question: 'Cloud AI toy or real coding?',
				answer: 'Subscription companions (Vector, Miko) are not a substitute for mBlock, micro:bit or Arduino learning paths.',
			},
			{
				question: 'Where is the 2026 guide?',
				answer: 'Still at /en/best-programmable-robot-for-kids/ for year-on-year comparison.',
			},
		],
	};
	if (loc === 'fr') return faqs.fr;
	return faqs.en;
}