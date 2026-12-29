/**
 * Textes localisés des hubs STEM (piliers — pas de duplication des guides par âge).
 * Langues : fr, en, de, it, es, nl (uk/ca reprennent en).
 */

const ILLUSTRATIONS = {
	'4-7': {
		src: '/images/illustrations/robot-enfant-4-ans.webp',
		srcSmall: '/images/blog-thumbnails/robot-enfant-4-ans.webp',
		width: 1200,
		height: 630,
	},
	'6-9': {
		src: '/images/illustrations/quel-robot-enfant-5-ans-illustration-1200.webp',
		srcSmall: '/images/illustrations/quel-robot-enfant-5-ans-illustration-720.webp',
		width: 1200,
		height: 904,
	},
	'8-12': {
		src: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		srcSmall: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
		width: 1200,
		height: 904,
	},
	'10-14': {
		src: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
		srcSmall: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp',
		width: 1200,
		height: 630,
	},
};

const SHARED_UI = {
	fr: {
		guidesNav: "Guides d'achat",
		guidesHref: '/categorie/guide/',
		hubCrumb: 'Par tranche d’âge',
		methodTitle: 'Comment on a choisi',
		learningDefault: 'Ce que l’enfant apprend vraiment',
		pointsTitle: 'Les 4 repères avant d’acheter',
		answerTitle: 'La réponse en 30 secondes',
		faqTitle: 'FAQ',
		readAlso: 'À lire aussi',
		authorRole: 'Rédacteur spécialisé en éducation et numérique pour les enfants',
		ctaModels: 'Voir les fiches détaillées',
		ctaGuides: 'Ouvrir les guides par âge',
		gscCompareTitle: 'Comparer les modèles du moment',
		gscCompareIntro:
			'Prix relevés sur Amazon le jour de votre visite. Les montants datés dans nos fiches produits ne s’affichent que lorsqu’ils sont enregistrés dans le catalogue du site.',
		productsTitle: 'Nos fiches détaillées',
	},
	en: {
		guidesNav: 'Buying guides',
		guidesHref: '/en/buying-guides/',
		hubCrumb: 'By age band',
		methodTitle: 'How we chose',
		learningDefault: 'What children actually learn',
		pointsTitle: 'Four checks before you buy',
		answerTitle: 'The 30-second answer',
		faqTitle: 'FAQ',
		readAlso: 'Read next',
		authorRole: 'Writer focused on children’s tech and STEM learning',
		ctaModels: 'See detailed product cards',
		ctaGuides: 'Open single-age guides',
		gscCompareTitle: 'Compare today’s picks',
		gscCompareIntro:
			'Prices come from Amazon on the day you visit. We only mention dated amounts when they are stored in our product catalogue.',
		productsTitle: 'Detailed product cards',
	},
	de: {
		guidesNav: 'Kaufberater',
		guidesHref: '/de/kaufberater/',
		hubCrumb: 'Nach Altersgruppe',
		methodTitle: 'So haben wir ausgewählt',
		learningDefault: 'Was Kinder wirklich lernen',
		pointsTitle: 'Vier Punkte, die Sie vor dem Kauf prüfen sollten',
		answerTitle: 'Die Antwort in 30 Sekunden',
		faqTitle: 'Häufige Fragen',
		readAlso: 'Weiterlesen',
		authorRole: 'Redakteur für Lernroboter und digitales Lernen für Kinder',
		ctaModels: 'Modelle im Detail ansehen',
		ctaGuides: 'Ratgeber nach Alter öffnen',
		gscCompareTitle: 'Aktuelle Modelle vergleichen',
		gscCompareIntro:
			'Die Preise stammen von Amazon und gelten am Tag Ihres Besuchs. Preise mit Datum nennen wir nur, wenn sie in unserem Produktkatalog hinterlegt sind.',
		productsTitle: 'Die Modelle im Detail',
	},
	it: {
		guidesNav: "Guide all'acquisto",
		guidesHref: '/it/miglior-robot-programmabile-per-bambini/',
		hubCrumb: 'Per fascia d’età',
		methodTitle: 'Come abbiamo scelto',
		learningDefault: 'Cosa impara davvero il bambino',
		pointsTitle: 'Quattro cose da controllare prima dell’acquisto',
		answerTitle: 'La risposta in 30 secondi',
		faqTitle: 'Domande frequenti',
		readAlso: 'Leggi anche',
		authorRole: 'Redattore specializzato in robot educativi e apprendimento digitale',
		ctaModels: 'Vedi le schede dettagliate',
		ctaGuides: 'Apri le guide per età',
		gscCompareTitle: 'Confronta i modelli del momento',
		gscCompareIntro:
			'I prezzi provengono da Amazon e si riferiscono al giorno della tua visita. Indichiamo prezzi datati solo se sono presenti nel nostro catalogo.',
		productsTitle: 'Schede prodotto dettagliate',
	},
	es: {
		guidesNav: 'Guías de compra',
		guidesHref: '/es/mejor-robot-programable-para-ninos/',
		hubCrumb: 'Por franja de edad',
		methodTitle: 'Cómo elegimos',
		learningDefault: 'Lo que el niño aprende de verdad',
		pointsTitle: 'Cuatro cosas que revisar antes de comprar',
		answerTitle: 'La respuesta en 30 segundos',
		faqTitle: 'Preguntas frecuentes',
		readAlso: 'También te puede interesar',
		authorRole: 'Redactor especializado en robots educativos y aprendizaje digital',
		ctaModels: 'Ver las fichas detalladas',
		ctaGuides: 'Abrir las guías por edad',
		gscCompareTitle: 'Comparar los modelos actuales',
		gscCompareIntro:
			'Los precios proceden de Amazon y corresponden al día de tu visita. Solo indicamos precios con fecha si figuran en nuestro catálogo.',
		productsTitle: 'Fichas de producto detalladas',
	},
	nl: {
		guidesNav: 'Koopgidsen',
		guidesHref: '/nl/beste-programmeerbare-robot-voor-kinderen/',
		hubCrumb: 'Per leeftijdsgroep',
		methodTitle: 'Zo kozen we',
		learningDefault: 'Wat kinderen echt leren',
		pointsTitle: 'Vier aandachtspunten voordat je koopt',
		answerTitle: 'Het antwoord in 30 seconden',
		faqTitle: 'Veelgestelde vragen',
		readAlso: 'Lees ook',
		authorRole: 'Redacteur gespecialiseerd in leerrobots en techniek voor kinderen',
		ctaModels: 'Bekijk de modellen in detail',
		ctaGuides: 'Open de gidsen per leeftijd',
		gscCompareTitle: 'Vergelijk actuele modellen',
		gscCompareIntro:
			'De prijzen komen van Amazon en gelden op de dag van je bezoek. Prijzen met een datum vermelden we alleen als ze in onze catalogus staan.',
		productsTitle: 'De modellen in detail',
	},
};

/** @type {Record<string, Record<string, object>>} */
export const BAND_COPY = {
	'4-7': {
		fr: {
			h1: 'Robots éducatifs pour les 4–7 ans',
			lede: 'Hub pilier : repères par année, trois robots testés et liens vers nos guides 4, 5, 6 et 7 ans sans refaire le même article.',
			metaTitle: 'Robots éducatifs 4–7 ans : hub par tranche (2026)',
			metaDesc:
				'Quel robot entre 4 et 7 ans ? Comparatif Botley 2.0, Code & Go et suites vers nos guides par année. Sans écran, séquences courtes et liens affiliés vérifiés.',
			answerHtml:
				'Entre <strong>4 et 7 ans</strong>, privilégiez un robot <strong>sans écran</strong> que l’enfant programme avec des flèches ou des cartes. <strong>Botley 2.0</strong> tient jusqu’à 7 ans ; la souris <strong>Code &amp; Go</strong> reste l’entrée la plus douce. Ouvrez ensuite le guide de l’âge exact (4, 5, 6 ou 7 ans) pour le détail.',
			methodHtml:
				'Nous testons les robots au sol avec des enfants, vérifions les offres sur Amazon.fr, relevons les prix lorsqu’ils sont disponibles, puis renvoyons vers les guides par année pour éviter de répéter les mêmes conseils.',
			learningHtml:
				'Séquences courtes, gauche/droite, anticipation d’un parcours et correction d’erreur sans jargon. C’est la base de la pensée algorithmique, avant Scratch ou Python.',
			pillarTitle: 'Guides précis par année (4 à 7 ans)',
			points: [
				{ icon: 'age', title: 'Âge réel, pas la boîte', text: 'Un robot « dès 4 ans » doit rester jouable en 10 minutes avec peu de lecture.' },
				{ icon: 'screen', title: 'Écran optionnel', text: 'La tranche 4–7 se joue surtout sur tapis ou carrelage, sans tablette le premier mois.' },
				{ icon: 'shield', title: 'Robustesse', text: 'Chutes fréquentes : boîtier fermé, piles accessibles aux adultes, pièces pas trop petites.' },
				{ icon: 'family', title: 'Temps partagé', text: 'Deux séances accompagnées, puis l’enfant invente ses parcours seul.' },
			],
			faq: [
				{ q: 'Faut-il acheter pour toute la tranche 4–7 ?', a: 'Non : achetez pour l’âge actuel. Ce hub oriente ; le guide 5 ou 6 ans tranche.' },
				{ q: 'Un même robot pour deux enfants ?', a: 'Oui pour Botley ou Code & Go, en prenant des défis adaptés à chacun.' },
				{ q: 'Et le Tale-Bot ?', a: 'Plutôt histoires scénarisées dès 5–6 ans — voir notre test Matatalab lié depuis le guide 5 ans.' },
			],
			readAlsoKeys: ['screenFree', 'hubBest', 'age5'],
			illusAlt: 'Enfants de maternelle avec petits robots éducatifs sur un tapis',
		},
		en: {
			h1: 'Educational robots for ages 4–7',
			lede: 'Pillar hub: year-by-year guides, three tested robots, and links to our age 4, 5, 6 and 7 pages without repeating them.',
			metaTitle: 'Educational robots ages 4–7: band hub (2026)',
			metaDesc:
				'Which robot between 4 and 7? Botley 2.0, Code & Go, and clear links to single-age buying guides. Screen-free sequences and verified affiliate links.',
			answerHtml:
				'Between <strong>4 and 7</strong>, pick a <strong>screen-free</strong> floor robot programmed with arrows or cards. <strong>Botley 2.0</strong> lasts to about 7; <strong>Code &amp; Go</strong> is the gentlest start. Then open the exact-age guide for 4, 5, 6 or 7.',
			methodHtml:
				'We test floor robots with children, verify listings on Amazon, show prices only when we have them on record, and link to single-age guides instead of repeating the same advice.',
			learningHtml:
				'Short sequences, left/right, predicting a path and fixing mistakes—foundations of computational thinking before Scratch or Python.',
			pillarTitle: 'Exact-age guides (4 to 7)',
			points: [
				{ icon: 'age', title: 'Real age, not the box', text: 'A “from 4” robot should work in 10-minute sessions with minimal reading.' },
				{ icon: 'screen', title: 'Screen optional', text: 'Ages 4–7 are mostly mat or floor play before any tablet routine.' },
				{ icon: 'shield', title: 'Tough enough', text: 'Closed body, adult battery changes, no tiny loose parts.' },
				{ icon: 'family', title: 'Shared start', text: 'Two guided sessions, then let the child design their own courses.' },
			],
			faq: [
				{ q: 'Should one robot cover 4–7?', a: 'Buy for today’s age. This hub routes you; the age-5 or age-6 guide decides.' },
				{ q: 'One robot for two siblings?', a: 'Botley or Code & Go work if challenges match each child.' },
				{ q: 'What about Tale-Bot?', a: 'Story-led play from 5–6 — see our Matatalab review linked from the age-5 guide.' },
			],
			readAlsoKeys: ['screenFree', 'hubBest', 'age5'],
			illusAlt: 'Young children with small educational robots on a play mat',
		},
	},
	'6-9': {
		fr: {
			h1: 'Robots éducatifs pour les 6–9 ans',
			lede: 'Du CP aux premiers blocs Scratch : hub 6–9 ans avec sélection Botley, Codey Rocky et budget, plus liens guides 5 à 8 ans.',
			metaTitle: 'Robots éducatifs 6–9 ans : hub et comparatif (2026)',
			metaDesc:
				'Robot programmable 6 à 9 ans : Botley sans écran, Codey Rocky pour Scratch, souris Code & Go budget. Liens vers guides 5, 6, 7 et 8 ans.',
			answerHtml:
				'À <strong>6–9 ans</strong>, gardez un <strong>robot sans écran</strong> si la lecture est fragile (<strong>Botley 2.0</strong>), puis passez à <strong>Codey Rocky</strong> quand les blocs Scratch sont prêts. La souris <strong>Code &amp; Go</strong> reste le petit budget.',
			methodHtml:
				'Nous croisons l’âge scolaire, l’autonomie sans écran et la progression vers Scratch, avec des offres vérifiées et des tests sur le terrain (séances de 15 à 25 minutes).',
			learningHtml:
				'Répétitions, conditions simples, lecture de symboles et premiers projets à l’écran encadrés—sans viser Python trop tôt.',
			pillarTitle: 'Guides par année (5 à 8 ans)',
			points: [
				{ icon: 'learn', title: 'Palier CP–CE2', text: '6–7 ans : flèches ; 8 ans : blocs si l’enfant lit les consignes.' },
				{ icon: 'screen', title: 'Écran progressif', text: 'Commencez sans écran ; ouvrez mBlock ou l’app seulement après deux réussites au sol.' },
				{ icon: 'puzzle', title: 'Montée en gamme', text: 'Codey Rocky avant un mBot à construire si l’enfant n’aime pas le bricolage long.' },
				{ icon: 'clock', title: 'Durée réaliste', text: 'Viser 20 minutes utiles plutôt qu’une heure de tutoriel le jour même.' },
			],
			faq: [
				{ q: 'Botley ou Codey Rocky à 7 ans ?', a: 'Botley si zéro écran ; Codey Rocky si l’enfant aime déjà une tablette courte.' },
				{ q: 'Un mBot à 8 ans ?', a: 'Possible à deux, mais le guide 8 ans détaille montage et patience.' },
				{ q: 'Ce hub remplace les guides par âge ?', a: 'Non : il oriente vers les pages 5, 6, 7 et 8 ans pour le détail.' },
			],
			readAlsoKeys: ['age8', 'screenFree', 'hubBest'],
			illusAlt: 'Enfant du primaire programme un robot éducatif avec télécommande',
		},
		en: {
			h1: 'Educational robots for ages 6–9',
			lede: 'From early primary to first Scratch blocks: 6–9 hub with Botley, Codey Rocky and budget picks plus links to age 5–8 guides.',
			metaTitle: 'Educational robots ages 6–9: hub and picks (2026)',
			metaDesc:
				'Programmable robot for 6–9: Botley screen-free, Codey Rocky for blocks, Code & Go on a budget. Links to ages 5, 6, 7 and 8 guides.',
			answerHtml:
				'At <strong>6–9</strong>, keep a <strong>screen-free</strong> robot if reading is still shaky (<strong>Botley 2.0</strong>), then move to <strong>Codey Rocky</strong> when block coding fits. <strong>Code &amp; Go</strong> stays the budget floor mouse.',
			methodHtml:
				'We match school stage, screen-free stamina and the path to Scratch, with verified listings and real 15–25 minute play sessions.',
			learningHtml:
				'Loops, simple conditions, symbol reading and short supervised screen projects—without rushing Python.',
			pillarTitle: 'Single-age guides (5 to 8)',
			points: [
				{ icon: 'learn', title: 'Primary steps', text: '6–7: arrows; 8: blocks when the child reads instructions.' },
				{ icon: 'screen', title: 'Screen when ready', text: 'Start on the floor; add the app only after two unplugged wins.' },
				{ icon: 'puzzle', title: 'Upgrade path', text: 'Codey Rocky before a build-heavy mBot if DIY patience is low.' },
				{ icon: 'clock', title: 'Realistic sessions', text: 'Aim for 20 focused minutes, not a one-hour setup day.' },
			],
			faq: [
				{ q: 'Botley or Codey Rocky at 7?', a: 'Botley for zero screen; Codey Rocky if short tablet time already works.' },
				{ q: 'An mBot at 8?', a: 'Possible with help—the age-8 guide covers assembly time.' },
				{ q: 'Does this hub replace age guides?', a: 'No—it routes to ages 5, 6, 7 and 8 for depth.' },
			],
			readAlsoKeys: ['age8', 'screenFree', 'hubBest'],
			illusAlt: 'Primary-school child programming an educational robot',
		},
	},
	'8-12': {
		fr: {
			h1: 'Robots éducatifs pour les 8–12 ans',
			lede: 'Scratch, capteurs et kits à monter : hub 8–12 ans vers guides 7, 8, 10 et 12 ans, test mBot et comparatif des prix du jour.',
			metaTitle: 'Robots éducatifs 8–12 ans : hub Scratch et kits (2026)',
			metaDesc:
				'Robot 8 à 12 ans : mBot à construire, Codey Rocky tout-en-un, budget ELEGOO Penguin. Liens guides 7, 8, 10 et 12 ans et avis mBot.',
			answerHtml:
				'Entre <strong>8 et 12 ans</strong>, le <strong>mBot</strong> classique est le choix sûr à monter à deux ; <strong>Codey Rocky</strong> convient si vous voulez Scratch sans vis. En budget avancé, <strong>ELEGOO Penguin</strong> prépare Arduino avec un adulte.',
			methodHtml:
				'Nous évaluons le temps de montage, la stabilité de mBlock, l’utilité des capteurs en classe et les prix Amazon relevés dans notre catalogue, notamment pour le mBot, testé pendant plusieurs semaines.',
			learningHtml:
				'Capteurs ultrason, boucles, variables simples et passage progressif du bloc au texte sur les modèles prévus pour le collège.',
			pillarTitle: 'Guides par année (7 à 12 ans)',
			points: [
				{ icon: 'puzzle', title: 'Montage', text: 'Prévoir 45–90 minutes la première fois ; un adulte pour les câbles.' },
				{ icon: 'learn', title: 'Scratch puis texte', text: '8–10 ans : blocs ; 12 ans : Python ou C selon le kit.' },
				{ icon: 'battery', title: 'Entretien', text: 'Piles rechargeables ou USB : vérifier ce qui est inclus.' },
				{ icon: 'shield', title: 'Sécurité', text: 'Éviter les kits bricolés sans boîtier si le robot circule au sol.' },
			],
			faq: [
				{ q: 'mBot ou mBot2 dans cette tranche ?', a: 'mBot classique pour 8–11 ; mBot2 plutôt dès 10–12 — voir le hub 10–14 ans.' },
				{ q: 'Faut-il un PC ?', a: 'Oui pour mBlock sur mBot ; Codey Rocky peut commencer sur tablette.' },
				{ q: 'Où lire l’avis long sur le mBot ?', a: 'Notre test mBot dédié est lié ci-dessous et depuis le guide 8 ans.' },
			],
			readAlsoKeys: ['mbotReview', 'age10', 'hubBest'],
			illusAlt: 'Préadolescent assemble un mBot sur une table',
		},
		en: {
			h1: 'Educational robots for ages 8–12',
			lede: 'Scratch, sensors and build kits: 8–12 hub linking guides 7, 8, 10 and 12, mBot review and live price comparison.',
			metaTitle: 'Educational robots ages 8–12: Scratch and kits hub (2026)',
			metaDesc:
				'Robot for 8–12: buildable mBot, all-in-one Codey Rocky, ELEGOO Penguin budget. Links to ages 7, 8, 10 and 12 guides and mBot review.',
			answerHtml:
				'Between <strong>8 and 12</strong>, the classic <strong>mBot</strong> is the safe build-together pick; <strong>Codey Rocky</strong> if you want Scratch without screws. On a tighter budget, <strong>ELEGOO Penguin</strong> introduces Arduino with an adult.',
			methodHtml:
				'We weigh build time, mBlock stability, classroom-ready sensors and the Amazon prices in our catalogue, drawing in particular on several weeks of mBot testing.',
			learningHtml:
				'Ultrasonic sensors, loops, simple variables and a gentle move from blocks toward text on college-ready kits.',
			pillarTitle: 'Single-age guides (7 to 12)',
			points: [
				{ icon: 'puzzle', title: 'Assembly', text: 'Plan 45–90 minutes first time; an adult for wiring.' },
				{ icon: 'learn', title: 'Blocks then text', text: '8–10: blocks; 12: Python or C depending on kit.' },
				{ icon: 'battery', title: 'Upkeep', text: 'Check whether rechargeable cells or USB power are included.' },
				{ icon: 'shield', title: 'Safety', text: 'Skip bare-breadboard rovers if it runs on the floor at home.' },
			],
			faq: [
				{ q: 'mBot or mBot2 here?', a: 'Classic mBot for 8–11; mBot2 from about 10–12—see the 10–14 hub.' },
				{ q: 'Do we need a PC?', a: 'Yes for mBlock on mBot; Codey Rocky can start on a tablet.' },
				{ q: 'Where is the long mBot review?', a: 'Linked below and from the age-8 guide.' },
			],
			readAlsoKeys: ['mbotReview', 'age10', 'hubBest'],
			illusAlt: 'Tween assembling an mBot on a table',
		},
	},
	'10-14': {
		fr: {
			h1: 'Robots éducatifs pour les 10–14 ans',
			lede: 'Collège et lycée : hub 10–14 ans avec mBot2, voiture ELEGOO et CyberPi, liens guides 10, 12, 14 ans et comparatif mBot2.',
			metaTitle: 'Robots éducatifs 10–14 ans : hub collège (2026)',
			metaDesc:
				'Robot 10 à 14 ans : mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Guides 10, 12 et 14 ans, comparatif mBot vs mBot2, liens affiliés vérifiés.',
			answerHtml:
				'Pour <strong>10–14 ans</strong>, <strong>mBot2</strong> reste le pivot Scratch puis Python. <strong>ELEGOO Robot Car</strong> convient aux ados qui veulent Arduino ; <strong>CyberPi</strong> ou un <strong>mBot</strong> classique restent des rampes plus douces.',
			methodHtml:
				'Nous privilégions la durée de vie logicielle (mBlock 5), des capteurs IoT utiles et des kits réalistes pour un atelier à la maison, avec des offres contrôlées et le respect des limites d’âge fixées par le fabricant.',
			learningHtml:
				'Python structuré, capteurs multiples, données en direct et mini-projets type ligne suivie ou station météo.',
			pillarTitle: 'Guides par année (10 à 14 ans)',
			points: [
				{ icon: 'learn', title: 'Langage', text: 'Blocs encore OK à 10 ; viser Python ou Arduino vers 12–14.' },
				{ icon: 'puzzle', title: 'Complexité', text: 'Choisir un kit finissable en un week-end avant un projet voiture complète.' },
				{ icon: 'screen', title: 'Écran utile', text: 'L’écran devient atout (debugger, graphes), pas distraction.' },
				{ icon: 'family', title: 'Adulte ponctuel', text: 'Soudure ou câblage : intervention brève, pas prise en main totale.' },
			],
			faq: [
				{ q: 'mBot2 ou ELEGOO à 12 ans ?', a: 'mBot2 si Scratch/Python ; ELEGOO si l’ado veut des moteurs et C sur Arduino.' },
				{ q: 'CyberPi sans mBot2 ?', a: 'Oui comme carte polyvalente ; mBot2 reste plus guidé pour un premier achat.' },
				{ q: 'Comparatif mBot / mBot2 ?', a: 'Notre page comparatif dédiée est liée depuis ce hub et le guide 10 ans.' },
			],
			readAlsoKeys: ['mbotVsMbot2', 'age14', 'hubBest'],
			illusAlt: 'Adolescent programme un mBot2 sur un ordinateur portable',
		},
		en: {
			h1: 'Educational robots for ages 10–14',
			lede: 'Secondary school: 10–14 hub with mBot2, ELEGOO car and CyberPi, links to guides 10, 12 and 14 plus mBot vs mBot2.',
			metaTitle: 'Educational robots ages 10–14: secondary hub (2026)',
			metaDesc:
				'Robot for 10–14: mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Guides for ages 10, 12 and 14, mBot vs mBot2 compare, verified links.',
			answerHtml:
				'For <strong>10–14</strong>, <strong>mBot2</strong> is the Scratch-to-Python hub. <strong>ELEGOO Robot Car</strong> suits teens who want Arduino; <strong>CyberPi</strong> or classic <strong>mBot</strong> are gentler on-ramps.',
			methodHtml:
				'We prioritise software longevity (mBlock 5), useful IoT sensors and kits that can be finished in a home workshop, with checked listings and the maker’s age labels.',
			learningHtml:
				'Structured Python, multiple sensors, live data and weekend projects such as line follow or a weather station.',
			pillarTitle: 'Single-age guides (10 to 14)',
			points: [
				{ icon: 'learn', title: 'Language path', text: 'Blocks still fine at 10; aim for Python or Arduino by 12–14.' },
				{ icon: 'puzzle', title: 'Complexity', text: 'Pick a kit that finishes in one weekend before a full car build.' },
				{ icon: 'screen', title: 'Screen as tool', text: 'Debugging and graphs become assets, not distractions.' },
				{ icon: 'family', title: 'Spot-check adult', text: 'Wiring help briefly—not full takeover.' },
			],
			faq: [
				{ q: 'mBot2 or ELEGOO at 12?', a: 'mBot2 for Scratch/Python; ELEGOO if motors and Arduino C appeal.' },
				{ q: 'CyberPi without mBot2?', a: 'Yes as a versatile board; mBot2 stays more guided for a first buy.' },
				{ q: 'mBot vs mBot2 compare?', a: 'Linked from this hub and the age-10 guide.' },
			],
			readAlsoKeys: ['mbotVsMbot2', 'age14', 'hubBest'],
			illusAlt: 'Teen programming an mBot2 on a laptop',
		},
	},
};

export function copyFor(band, lang) {
	const contentLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	const ui = SHARED_UI[contentLang];
	const rows = BAND_COPY[band];
	if (!ui || !rows) throw new Error(`Missing copy ${band}/${contentLang}`);
	// de, it, es, nl : les textes viennent d’EXTRA_LOCALE (buildStemAgeHubGuide.mjs).
	const row = rows[contentLang] || { readAlsoKeys: rows.en.readAlsoKeys };
	const illus = ILLUSTRATIONS[band];
	return { ...ui, ...row, illustration: illus };
}

export { ILLUSTRATIONS, SHARED_UI };