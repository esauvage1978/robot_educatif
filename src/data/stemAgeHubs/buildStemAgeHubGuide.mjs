import { marketFromPathname } from '../../lib/amazonMarket.mjs';
import { copyFor } from './copy.mjs';
import {
	ageGuideHref,
	BAND_AGE_GUIDES,
	BAND_PRODUCT_IDS,
	reviewHref,
} from './ageGuideLinks.mjs';
import { stemHubPath } from './paths.mjs';

const PUB = new Date('2026-12-01T00:00:00.000Z');
const UPDATED = new Date('2026-12-19T00:00:00.000Z');

/** Textes DE / IT / ES / NL (uk/ca = en). */
const EXTRA_LOCALE = {
	de: {
		'4-7': {
			h1: 'Lernroboter für 4–7 Jahre',
			lede: 'Pfeiler-Hub: Jahresratgeber, drei getestete Roboter und Links zu den Guides für 4, 5, 6 und 7 Jahre—ohne Doppelungen.',
			metaTitle: 'Lernroboter 4–7 Jahre: Hub (2026)',
			metaDesc: 'Welcher Roboter zwischen 4 und 7? Botley 2.0, Code & Go, Links zu den Einzelalters-Guides. Ohne Bildschirm, geprüfte Modellreferenzen.',
			answerHtml:
				'Zwischen <strong>4 und 7 Jahren</strong> zuerst einen <strong>bildschirmfreien</strong> Bodenroboter mit Pfeiltasten oder Karten. <strong>Botley 2.0</strong> reicht bis etwa 7; <strong>Code &amp; Go</strong> ist der sanfte Einstieg. Danach den exakten Altersguide öffnen.',
			methodHtml:
				'Wir testen mit Kindern, prüfen die Angebote auf Amazon.de und zeigen nur Preise an, die wir erfasst haben. Die Ratgeber für einzelne Altersstufen gehen in die Tiefe, diese Übersicht dient nur der Orientierung.',
			learningHtml: 'Kurze Sequenzen, links/rechts, Fehler korrigieren—Grundlage für Algorithmik vor Scratch oder Python.',
			pillarTitle: 'Guides pro Jahr (4 bis 7)',
			faq: [
				{ q: 'Ein Roboter für die ganze Spanne?', a: 'Nein—für das aktuelle Alter kaufen. Dieser Hub leitet weiter.' },
				{ q: 'Zwei Kinder?', a: 'Botley oder Code & Go teilen, wenn die Aufgaben passen.' },
				{ q: 'Tale-Bot?', a: 'Geschichten ab 5–6—siehe Matatalab-Test im 5-Jahre-Guide.' },
			],
			illusAlt: 'Kinder mit kleinen Lernrobotern auf einer Matte',
		},
		'6-9': {
			h1: 'Lernroboter für 6–9 Jahre',
			lede: 'Von der Grundschule zu Scratch-Blöcken: Hub 6–9 mit Botley, Codey Rocky und Budget-Tipp plus Links zu 5–8 Jahren.',
			metaTitle: 'Lernroboter 6–9 Jahre: Hub (2026)',
			metaDesc: 'Programmierbarer Roboter 6–9: Botley ohne Bildschirm, Codey Rocky für Blöcke, Code & Go günstig. Links zu den Guides 5–8.',
			answerHtml:
				'Mit <strong>6–9 Jahren</strong> <strong>Botley 2.0</strong> ohne Bildschirm, sobald <strong>Codey Rocky</strong> für Blöcke passt. <strong>Code &amp; Go</strong> bleibt der Budget-Tipp.',
			methodHtml: 'Wir gleichen Schulstufe, Bildschirmzeit und den Weg zu Scratch mit geprüften Angeboten und Tests von 15–25 Minuten ab.',
			learningHtml: 'Schleifen, einfache Bedingungen, Symbole lesen—ohne Python zu erzwingen.',
			pillarTitle: 'Guides pro Jahr (5 bis 8)',
			faq: [
				{ q: 'Botley oder Codey mit 7?', a: 'Botley ohne Bildschirm; Codey bei kurzer Tablet-Zeit.' },
				{ q: 'mBot mit 8?', a: 'Mit Hilfe möglich—8-Jahre-Guide für Montagezeit.' },
				{ q: 'Ersetzt der Hub die Altersguides?', a: 'Nein—nur Wegweiser zu 5, 6, 7 und 8.' },
			],
			illusAlt: 'Grundschulkind programmiert einen Lernroboter',
		},
		'8-12': {
			h1: 'Lernroboter für 8–12 Jahre',
			lede: 'Scratch, Sensoren und Bausätze: Hub 8–12 mit mBot, Codey Rocky und Budget, Links zu 7, 8, 10 und 12 Jahren.',
			metaTitle: 'Lernroboter 8–12 Jahre: Hub Scratch & Kits (2026)',
			metaDesc: 'Roboter 8–12: mBot zum Bauen, Codey Rocky, ELEGOO Penguin. Links zu Guides 7–12 und mBot-Test.',
			answerHtml:
				'Zwischen <strong>8 und 12</strong> ist der klassische <strong>mBot</strong> der sichere Bau-Tipp; <strong>Codey Rocky</strong> ohne Schrauben. <strong>ELEGOO Penguin</strong> mit Erwachsenen für Arduino.',
			methodHtml: 'Wir bewerten Montagezeit, mBlock-Stabilität und Katalogpreise, unter anderem anhand eines mehrwöchigen mBot-Tests.',
			learningHtml: 'Ultraschall, Schleifen, einfache Variablen—Schritt zu Textcode.',
			pillarTitle: 'Guides pro Jahr (7 bis 12)',
			faq: [
				{ q: 'mBot oder mBot2?', a: 'mBot für 8–11; mBot2 ab ca. 10–12—siehe Hub 10–14.' },
				{ q: 'PC nötig?', a: 'Für mBlock am mBot ja; Codey Rocky auch am Tablet startbar.' },
				{ q: 'Langer mBot-Test?', a: 'Unten verlinkt und im 8-Jahre-Guide.' },
			],
			illusAlt: 'Kind baut einen mBot',
		},
		'10-14': {
			h1: 'Lernroboter für 10–14 Jahre',
			lede: 'Sekundarstufe: Hub 10–14 mit mBot2, ELEGOO Auto und CyberPi, Links zu 10, 12, 14 und mBot-Vergleich.',
			metaTitle: 'Lernroboter 10–14 Jahre: Hub (2026)',
			metaDesc: 'Roboter 10–14: mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Guides 10/12/14, mBot vs mBot2.',
			answerHtml:
				'Für <strong>10–14</strong> ist <strong>mBot2</strong> die Scratch-Python-Drehscheibe. <strong>ELEGOO Robot Car</strong> für Arduino; <strong>CyberPi</strong> oder <strong>mBot</strong> als sanftere Einstieg.',
			methodHtml: 'Wir achten auf die Lebensdauer der Software (mBlock 5), IoT-Sensoren, realistische Wochenendprojekte und geprüfte Angebote.',
			learningHtml: 'Python, Live-Daten, Linienfolger oder Wetterstation—Projekte mit Sinn.',
			pillarTitle: 'Guides pro Jahr (10 bis 14)',
			faq: [
				{ q: 'mBot2 oder ELEGOO mit 12?', a: 'mBot2 für Blöcke/Python; ELEGOO für Motoren und Arduino C.' },
				{ q: 'CyberPi ohne mBot2?', a: 'Ja als Board—mBot2 bleibt geführter Erstkauf.' },
				{ q: 'mBot vs mBot2?', a: 'Vergleichsseite unten verlinkt.' },
			],
			illusAlt: 'Jugendlicher programmiert mBot2 am Laptop',
		},
	},
	it: {
		'4-7': {
			h1: 'Robot educativi per 4–7 anni',
			lede: 'Hub pilastro: guide per anno, tre robot testati e link alle pagine 4, 5, 6 e 7 anni senza ripetere gli articoli.',
			metaTitle: 'Robot educativi 4–7 anni: hub (2026)',
			metaDesc: 'Quale robot tra 4 e 7 anni? Botley 2.0, Code & Go, link alle guide per età. Senza schermo, link affiliati verificati.',
			answerHtml:
				'Tra <strong>4 e 7 anni</strong> scegli un robot <strong>senza schermo</strong> con frecce o carte. <strong>Botley 2.0</strong> fino a ~7 anni; <strong>Code &amp; Go</strong> è l’ingresso più dolce. Poi apri la guida dell’età esatta.',
			methodHtml:
				'Facciamo test con i bambini, verifichiamo le offerte su Amazon.it e mostriamo solo i prezzi che abbiamo rilevato. Le guide per età entrano nel dettaglio.',
			learningHtml: 'Sequenze brevi, sinistra/destra, correggere errori—base del pensiero computazionale.',
			pillarTitle: 'Guide per anno (4–7)',
			faq: [
				{ q: 'Un robot per tutta la fascia?', a: 'No—acquista per l’età attuale. Questo hub orienta.' },
				{ q: 'Due fratelli?', a: 'Botley o Code & Go con sfide adatte a ciascuno.' },
				{ q: 'Tale-Bot?', a: 'Storie guidate da 5–6 anni—recensione Matatalab nella guida 5 anni.' },
			],
			illusAlt: 'Bambini con piccoli robot educativi su un tappeto',
		},
		'6-9': {
			h1: 'Robot educativi per 6–9 anni',
			lede: 'Dalla primaria ai primi blocchi Scratch: hub 6–9 con Botley, Codey Rocky e budget, link alle guide 5–8 anni.',
			metaTitle: 'Robot educativi 6–9 anni: hub (2026)',
			metaDesc: 'Robot 6–9 anni: Botley senza schermo, Codey Rocky, Code & Go economico. Link guide 5, 6, 7 e 8 anni.',
			answerHtml:
				'A <strong>6–9 anni</strong> <strong>Botley 2.0</strong> senza schermo, poi <strong>Codey Rocky</strong> quando i blocchi sono pronti. <strong>Code &amp; Go</strong> resta il budget.',
			methodHtml: 'Valutiamo età scolastica, tempo senza schermo e percorso verso Scratch, con offerte verificate.',
			learningHtml: 'Cicli, condizioni semplici, simboli—senza correre verso Python.',
			pillarTitle: 'Guide per anno (5–8)',
			faq: [
				{ q: 'Botley o Codey a 7 anni?', a: 'Botley zero schermo; Codey con brevi sessioni tablet.' },
				{ q: 'mBot a 8 anni?', a: 'Possibile in due—guida 8 anni per il montaggio.' },
				{ q: 'Sostituisce le guide per età?', a: 'No—collega alle pagine 5, 6, 7 e 8.' },
			],
			illusAlt: 'Bambino della primaria programma un robot',
		},
		'8-12': {
			h1: 'Robot educativi per 8–12 anni',
			lede: 'Scratch, sensori e kit da costruire: hub 8–12 con mBot, Codey Rocky e budget, link a 7, 8, 10 e 12 anni.',
			metaTitle: 'Robot educativi 8–12 anni: hub (2026)',
			metaDesc: 'Robot 8–12: mBot da montare, Codey Rocky, ELEGOO Penguin. Guide 7–12 e recensione mBot.',
			answerHtml:
				'Tra <strong>8 e 12</strong> il <strong>mBot</strong> classico è la scelta sicura; <strong>Codey Rocky</strong> senza viti. <strong>ELEGOO Penguin</strong> con adulto per Arduino.',
			methodHtml: 'Valutiamo tempo di montaggio, mBlock e prezzi di catalogo, anche sulla base di un test del mBot durato più settimane.',
			learningHtml: 'Ultrasuoni, cicli, variabili semplici—verso il testo gradualmente.',
			pillarTitle: 'Guide per anno (7–12)',
			faq: [
				{ q: 'mBot o mBot2?', a: 'mBot 8–11; mBot2 da 10–12—hub 10–14.' },
				{ q: 'Serve un PC?', a: 'Sì per mBot; Codey Rocky può iniziare su tablet.' },
				{ q: 'Recensione lunga mBot?', a: 'Linkata sotto e nella guida 8 anni.' },
			],
			illusAlt: 'Preadolescente monta un mBot',
		},
		'10-14': {
			h1: 'Robot educativi per 10–14 anni',
			lede: 'Secondaria: hub 10–14 con mBot2, auto ELEGOO e CyberPi, link a 10, 12, 14 e confronto mBot.',
			metaTitle: 'Robot educativi 10–14 anni: hub (2026)',
			metaDesc: 'Robot 10–14: mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Guide 10/12/14, mBot vs mBot2.',
			answerHtml:
				'Per <strong>10–14</strong> <strong>mBot2</strong> è il perno Scratch/Python. <strong>ELEGOO Robot Car</strong> per Arduino; <strong>CyberPi</strong> o <strong>mBot</strong> come rampa dolce.',
			methodHtml: 'Valutiamo longevità del software, sensori IoT e kit da completare in un fine settimana, con offerte controllate.',
			learningHtml: 'Python strutturato, dati live, progetti tipo line follower.',
			pillarTitle: 'Guide per anno (10–14)',
			faq: [
				{ q: 'mBot2 o ELEGOO a 12?', a: 'mBot2 per blocchi/Python; ELEGOO per motori e C.' },
				{ q: 'CyberPi senza mBot2?', a: 'Sì come scheda—mBot2 resta più guidato.' },
				{ q: 'Confronto mBot / mBot2?', a: 'Pagina dedicata linkata qui.' },
			],
			illusAlt: 'Adolescente programma mBot2 al portatile',
		},
	},
	es: {
		'4-7': {
			h1: 'Robots educativos de 4 a 7 años',
			lede: 'Hub pilar: guías por año, tres robots probados y enlaces a 4, 5, 6 y 7 años sin repetir contenido.',
			metaTitle: 'Robots educativos 4–7 años: hub (2026)',
			metaDesc: '¿Qué robot entre 4 y 7? Botley 2.0, Code & Go y enlaces a guías por edad. Sin pantalla, enlaces verificados.',
			answerHtml:
				'Entre <strong>4 y 7 años</strong> elige un robot <strong>sin pantalla</strong> con flechas o cartas. <strong>Botley 2.0</strong> hasta ~7; <strong>Code &amp; Go</strong> es la entrada más suave.',
			methodHtml: 'Hacemos pruebas con niños, revisamos las ofertas en Amazon.es y solo mostramos los precios que hemos registrado. Las guías por edad dan más detalles.',
			learningHtml: 'Secuencias cortas, izquierda/derecha, corregir fallos—base del pensamiento computacional.',
			pillarTitle: 'Guías por año (4–7)',
			faq: [
				{ q: '¿Un robot para toda la franja?', a: 'No—compra para la edad actual. Este hub orienta.' },
				{ q: '¿Dos hermanos?', a: 'Botley o Code & Go con retos adaptados.' },
				{ q: '¿Tale-Bot?', a: 'Historias desde 5–6—reseña Matatalab en la guía de 5 años.' },
			],
			illusAlt: 'Niños con pequeños robots educativos en una alfombra',
		},
		'6-9': {
			h1: 'Robots educativos de 6 a 9 años',
			lede: 'De primaria a bloques Scratch: hub 6–9 con Botley, Codey Rocky y presupuesto, enlaces 5–8 años.',
			metaTitle: 'Robots educativos 6–9 años: hub (2026)',
			metaDesc: 'Robot 6–9: Botley sin pantalla, Codey Rocky, Code & Go económico. Guías 5, 6, 7 y 8 años.',
			answerHtml:
				'A <strong>6–9</strong> <strong>Botley 2.0</strong> sin pantalla; <strong>Codey Rocky</strong> cuando encajen los bloques. <strong>Code &amp; Go</strong> sigue siendo el presupuesto.',
			methodHtml: 'Valoramos la etapa escolar, el tiempo sin pantalla y el camino hacia Scratch, con ofertas verificadas.',
			learningHtml: 'Bucles, condiciones simples, símbolos—sin forzar Python.',
			pillarTitle: 'Guías por año (5–8)',
			faq: [
				{ q: '¿Botley o Codey a los 7?', a: 'Botley sin pantalla; Codey con tabletas breves.' },
				{ q: '¿mBot a los 8?', a: 'Posible en pareja—guía de 8 años para montaje.' },
				{ q: '¿Sustituye las guías?', a: 'No—enlaza a 5, 6, 7 y 8 años.' },
			],
			illusAlt: 'Niño de primaria programa un robot',
		},
		'8-12': {
			h1: 'Robots educativos de 8 a 12 años',
			lede: 'Scratch, sensores y kits: hub 8–12 con mBot, Codey Rocky y presupuesto, guías 7, 8, 10 y 12.',
			metaTitle: 'Robots educativos 8–12 años: hub (2026)',
			metaDesc: 'Robot 8–12: mBot para montar, Codey Rocky, ELEGOO Penguin. Guías y reseña mBot.',
			answerHtml:
				'Entre <strong>8 y 12</strong> el <strong>mBot</strong> clásico es seguro; <strong>Codey Rocky</strong> sin tornillos. <strong>ELEGOO Penguin</strong> con adulto para Arduino.',
			methodHtml: 'Valoramos el tiempo de montaje, mBlock y los precios de catálogo, con una prueba del mBot de varias semanas.',
			learningHtml: 'Ultrasonido, bucles, variables simples—hacia texto gradualmente.',
			pillarTitle: 'Guías por año (7–12)',
			faq: [
				{ q: '¿mBot o mBot2?', a: 'mBot 8–11; mBot2 desde 10–12—hub 10–14.' },
				{ q: '¿Hace falta PC?', a: 'Sí para mBot; Codey Rocky puede empezar en tablet.' },
				{ q: '¿Reseña larga mBot?', a: 'Enlazada abajo y en guía 8 años.' },
			],
			illusAlt: 'Preadolescente monta un mBot',
		},
		'10-14': {
			h1: 'Robots educativos de 10 a 14 años',
			lede: 'Secundaria: hub 10–14 con mBot2, coche ELEGOO y CyberPi, guías 10, 12, 14 y mBot vs mBot2.',
			metaTitle: 'Robots educativos 10–14 años: hub (2026)',
			metaDesc: 'Robot 10–14: mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Guías y comparativa mBot.',
			answerHtml:
				'Para <strong>10–14</strong> <strong>mBot2</strong> es el eje Scratch/Python. <strong>ELEGOO Robot Car</strong> para Arduino; <strong>CyberPi</strong> o <strong>mBot</strong> como rampa suave.',
			methodHtml: 'Valoramos la longevidad del software, los sensores IoT y los kits para un fin de semana, con ofertas comprobadas.',
			learningHtml: 'Python estructurado, datos en vivo, proyectos tipo seguidor de línea.',
			pillarTitle: 'Guías por año (10–14)',
			faq: [
				{ q: '¿mBot2 o ELEGOO a los 12?', a: 'mBot2 para bloques/Python; ELEGOO para motores y C.' },
				{ q: '¿CyberPi sin mBot2?', a: 'Sí como placa—mBot2 más guiado para primera compra.' },
				{ q: '¿Comparativa mBot / mBot2?', a: 'Página dedicada enlazada aquí.' },
			],
			illusAlt: 'Adolescente programa mBot2 en portátil',
		},
	},
	nl: {
		'4-7': {
			h1: 'Educatieve robots voor 4–7 jaar',
			lede: 'Pijler-hub: gidsen per jaar, drie geteste robots en links naar 4, 5, 6 en 7 jaar zonder dubbele inhoud.',
			metaTitle: 'Educatieve robots 4–7 jaar: hub (2026)',
			metaDesc: 'Welke robot tussen 4 en 7? Botley 2.0, Code & Go, links naar leeftijdsgidsen. Zonder scherm, geverifieerde links.',
			answerHtml:
				'Tussen <strong>4 en 7</strong> kies een <strong>schermvrije</strong> robot met pijlen of kaarten. <strong>Botley 2.0</strong> tot ~7 jaar; <strong>Code &amp; Go</strong> is de zachtste start.',
			methodHtml: 'We testen met kinderen, controleren het aanbod op Amazon.nl en tonen alleen prijzen die we hebben vastgelegd. De gidsen per leeftijd geven meer details.',
			learningHtml: 'Korte reeksen, links/rechts, fouten herstellen—basis van computational thinking.',
			pillarTitle: 'Gidsen per jaar (4–7)',
			faq: [
				{ q: 'Eén robot voor 4–7?', a: 'Nee—koop voor de huidige leeftijd. Deze hub wijst de weg.' },
				{ q: 'Twee kinderen?', a: 'Botley of Code & Go met passende opdrachten.' },
				{ q: 'Tale-Bot?', a: 'Verhaalspel vanaf 5–6—Matatalab-review in gids 5 jaar (EN).' },
			],
			illusAlt: 'Kleuters met educatieve robots op een mat',
		},
		'6-9': {
			h1: 'Educatieve robots voor 6–9 jaar',
			lede: 'Van basisschool naar Scratch-blokken: hub 6–9 met Botley, Codey Rocky en budget, links 5–8 jaar.',
			metaTitle: 'Educatieve robots 6–9 jaar: hub (2026)',
			metaDesc: 'Robot 6–9: Botley zonder scherm, Codey Rocky, goedkope Code & Go. Links naar gidsen 5–8.',
			answerHtml:
				'Met <strong>6–9</strong> eerst <strong>Botley 2.0</strong> zonder scherm; daarna <strong>Codey Rocky</strong> als blokken passen. <strong>Code &amp; Go</strong> blijft budget.',
			methodHtml: 'We kijken naar schoolleeftijd, schermvrije sessies en het pad naar Scratch, met gecontroleerd aanbod.',
			learningHtml: 'Lussen, simpele voorwaarden, symbolen—zonder Python te forceren.',
			pillarTitle: 'Gidsen per jaar (5–8)',
			faq: [
				{ q: 'Botley of Codey op 7?', a: 'Botley zonder scherm; Codey met korte tablet.' },
				{ q: 'mBot op 8?', a: 'Mogelijk met hulp—gids 8 jaar voor montage.' },
				{ q: 'Vervangt dit de leeftijdsgidsen?', a: 'Nee—linkt naar 5, 6, 7 en 8.' },
			],
			illusAlt: 'Basisschoolkind programmeert een robot',
		},
		'8-12': {
			h1: 'Educatieve robots voor 8–12 jaar',
			lede: 'Scratch, sensoren en bouwpakketten: hub 8–12 met mBot, Codey Rocky en budget, gidsen 7, 8, 10 en 12.',
			metaTitle: 'Educatieve robots 8–12 jaar: hub (2026)',
			metaDesc: 'Robot 8–12: mBot om te bouwen, Codey Rocky, ELEGOO Penguin. Gidsen en mBot-review.',
			answerHtml:
				'Tussen <strong>8 en 12</strong> is de klassieke <strong>mBot</strong> veilig; <strong>Codey Rocky</strong> zonder schroeven. <strong>ELEGOO Penguin</strong> met volwassene voor Arduino.',
			methodHtml: 'We beoordelen bouwtijd, mBlock en catalogusprijzen, onder meer op basis van een mBot-test van meerdere weken.',
			learningHtml: 'Ultrasoon, lussen, simpele variabelen—richting tekstcode.',
			pillarTitle: 'Gidsen per jaar (7–12)',
			faq: [
				{ q: 'mBot of mBot2?', a: 'mBot 8–11; mBot2 vanaf 10–12—hub 10–14.' },
				{ q: 'PC nodig?', a: 'Ja voor mBot; Codey Rocky kan op tablet starten.' },
				{ q: 'Lange mBot-review?', a: 'Hieronder gelinkt (EN waar nodig).' },
			],
			illusAlt: 'Tieners bouwt een mBot',
		},
		'10-14': {
			h1: 'Educatieve robots voor 10–14 jaar',
			lede: 'Middelbare school: hub 10–14 met mBot2, ELEGOO-auto en CyberPi, gidsen 10, 12, 14 en mBot-vergelijking.',
			metaTitle: 'Educatieve robots 10–14 jaar: hub (2026)',
			metaDesc: 'Robot 10–14: mBot2 Scratch/Python, ELEGOO Robot Car, CyberPi. Gidsen en mBot vs mBot2.',
			answerHtml:
				'Voor <strong>10–14</strong> is <strong>mBot2</strong> de Scratch-Python-as. <strong>ELEGOO Robot Car</strong> voor Arduino; <strong>CyberPi</strong> of <strong>mBot</strong> als zachtere instap.',
			methodHtml: 'We kijken naar de levensduur van de software, IoT-sensoren en weekendprojecten, met gecontroleerd aanbod.',
			learningHtml: 'Gestructureerd Python, live data, lijnvolger-projecten.',
			pillarTitle: 'Gidsen per jaar (10–14)',
			faq: [
				{ q: 'mBot2 of ELEGOO op 12?', a: 'mBot2 voor blokken/Python; ELEGOO voor motoren en C.' },
				{ q: 'CyberPi zonder mBot2?', a: 'Ja als board—mBot2 blijft begeleider voor eerste koop.' },
				{ q: 'mBot vs mBot2?', a: 'Vergelijkingspagina hier gelinkt.' },
			],
			illusAlt: 'Tiener programmeert mBot2 op laptop',
		},
	},
};

const READ_ALSO = {
	screenFree: {
		fr: { title: 'Robots sans écran', href: 'screenFree', text: 'Jouer la logique sans tablette.' },
		en: { title: 'Screen-free robots', href: 'screenFree', text: 'Logic play without a tablet.' },
		de: { title: 'Roboter ohne Bildschirm', href: 'screenFree', text: 'Logik spielen ohne Tablet.' },
		it: { title: 'Robot senza schermo', href: 'screenFree', text: 'Logica senza tablet.' },
		es: { title: 'Robots sin pantalla', href: 'screenFree', text: 'Lógica sin pantalla.' },
		nl: { title: 'Robots zonder scherm', href: 'screenFree', text: 'Logica zonder tablet.' },
	},
	hubBest: {
		fr: { title: 'Comparatif 5–14 ans', href: 'hubBest', text: 'Vue d’ensemble des robots testés.' },
		en: { title: 'Compare ages 5–14', href: 'hubBest', text: 'Overview of tested robots.' },
		de: { title: 'Vergleich 5–14 Jahre', href: 'hubBest', text: 'Überblick über getestete Roboter.' },
		it: { title: 'Confronto 5–14 anni', href: 'hubBest', text: 'Panoramica dei robot testati.' },
		es: { title: 'Comparativa 5–14 años', href: 'hubBest', text: 'Panorama de robots probados.' },
		nl: { title: 'Vergelijk 5–14 jaar', href: 'hubBest', text: 'Overzicht geteste robots.' },
	},
	age5: { age: 5 },
	age8: { age: 8 },
	age10: { age: 10 },
	age14: { age: 14 },
	mbotReview: {
		fr: { title: 'Avis mBot', href: 'mbotReview', text: 'Test long pour 8–12 ans.' },
		en: { title: 'mBot review', href: 'mbotReview', text: 'In-depth test for ages 8–12.' },
		de: { title: 'mBot Test', href: 'mbotReview', text: 'Ausführlicher Test für 8–12 Jahre.' },
		it: { title: 'Recensione mBot', href: 'mbotReview', text: 'Prova approfondita 8–12 anni.' },
		es: { title: 'Opinión mBot', href: 'mbotReview', text: 'Prueba en profundidad 8–12 años.' },
		nl: { title: 'mBot-review', href: 'mbotReview', text: 'Uitgebreide test 8–12 jaar.' },
	},
	mbotVsMbot2: {
		fr: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Quand passer au CyberPi.' },
		en: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'When to step up to CyberPi.' },
		de: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Wann zum CyberPi wechseln.' },
		it: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Quando passare a CyberPi.' },
		es: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Cuándo pasar a CyberPi.' },
		nl: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Wanneer CyberPi.' },
	},
};

const AGE_LABEL = {
	fr: (n) => `Guide ${n} ans`,
	en: (n) => `Age ${n} guide`,
	de: (n) => `Ratgeber ${n} Jahre`,
	it: (n) => `Guida ${n} anni`,
	es: (n) => `Guía ${n} años`,
	nl: (n) => `Gids ${n} jaar`,
};

const THUMB = {
	4: '/images/blog-thumbnails/robot-enfant-4-ans.webp',
	5: '/images/blog-thumbnails/quel-robot-acheter-enfant-5-ans-guide-achat.webp',
	6: '/images/blog-thumbnails/quel-robot-acheter-enfant-6-ans-guide-achat.webp',
	7: '/images/blog-thumbnails/quel-robot-acheter-enfant-7-ans-guide-achat.webp',
	8: '/images/blog-thumbnails/quel-robot-acheter-enfant-8-ans-guide-achat.webp',
	10: '/images/blog-thumbnails/quel-robot-acheter-enfant-10-ans-guide-achat.webp',
	12: '/images/blog-thumbnails/quel-robot-acheter-enfant-12-ans-guide-achat.webp',
	14: '/images/blog-thumbnails/robot-programmable-14-ans-ado.webp',
};

function resolveCopy(band, lang) {
	const contentLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	const base = copyFor(band, contentLang);
	const extra = EXTRA_LOCALE[contentLang]?.[band];
	return extra ? { ...base, ...extra } : base;
}

function pillarHtml(band, lang, title, copyLang) {
	const ages = BAND_AGE_GUIDES[band];
	const labels = AGE_LABEL[copyLang] || AGE_LABEL.en;
	const items = ages
		.map((a) => {
			const href = ageGuideHref(a, lang);
			return `<li><a href="${href}">${labels(a)}</a></li>`;
		})
		.join('');
	let extra = '';
	if (band === '4-7') {
		extra = `<li><a href="${reviewHref('taleBot', lang)}">${copyLang === 'fr' ? 'Test Tale-Bot Matatalab' : 'Matatalab Tale-Bot review'}</a></li>`;
	}
	if (band === '8-12') {
		extra += `<li><a href="${reviewHref('mbotReview', lang)}">${copyLang === 'fr' ? 'Avis mBot (test long)' : 'mBot review'}</a></li>`;
	}
	if (band === '10-14') {
		extra += `<li><a href="${reviewHref('mbotVsMbot2', lang)}">mBot vs mBot2</a></li>`;
	}
	return `<p>${title}</p><ul class="stem-hub-age-links">${items}${extra}</ul>`;
}

function readAlsoItems(keys, lang) {
	const copyLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	return keys.map((key) => {
		const ref = READ_ALSO[key];
		if (!ref) return null;
		if (ref.age) {
			const n = ref.age;
			return {
				title: (AGE_LABEL[copyLang] || AGE_LABEL.en)(n),
				href: ageGuideHref(n, lang),
				text: '',
				image: THUMB[n],
			};
		}
		const loc = ref[copyLang] || ref.en;
		const hrefKey = loc.href;
		return {
			title: loc.title,
			href: reviewHref(hrefKey, lang),
			text: loc.text,
			image: hrefKey === 'hubBest' ? '/images/blog-thumbnails/meilleur-robot-programmable-enfant-2026.webp' : undefined,
		};
	}).filter(Boolean);
}

function faqHtml(faq, band, lang, copyLang) {
	return faq.map((f) => {
		let a = f.a;
		if (copyLang === 'fr' && band === '4-7' && f.q.includes('Tale')) {
			a += ` <a href="${reviewHref('taleBot', lang)}">Tale-Bot</a>.`;
		}
		return { question: f.q, answerHtml: `<p>${a}</p>` };
	});
}

/**
 * @param {string} band
 * @param {string} lang
 */
export function buildStemAgeHubPage(band, lang) {
	const contentLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	const copy = resolveCopy(band, lang);
	const articlePath = stemHubPath(band, lang);
	const market = marketFromPathname(articlePath);
	const slug = articlePath.replace(/^\/|\/$/g, '').replace(/\//g, '-');
	const homeHref =
		lang === 'fr' ? '/' : lang === 'uk' ? '/uk/' : lang === 'ca' ? '/ca/' : lang === 'nl' ? '/nl/' : `/${contentLang}/`;
	const htmlLang =
		lang === 'uk' ? 'en-GB' : lang === 'ca' ? 'en-CA' : lang === 'fr' ? 'fr-FR' : undefined;

	if (!copy.points) copy.points = copyFor(band, 'en').points;
	const homeLabels = { fr: 'Accueil', en: 'Home', de: 'Startseite', it: 'Home', es: 'Inicio', nl: 'Home' };
	const points = copy.points.map((p) => ({
		icon: p.icon,
		title: p.title,
		text: p.text,
	}));

	const guide = {
		breadcrumb: [
			{ label: homeLabels[contentLang] || 'Home', href: homeHref },
			{ label: copy.guidesNav, href: copy.guidesHref },
			{ label: copy.hubCrumb, href: copy.guidesHref },
			{ label: copy.h1 },
		],
		h1: copy.h1,
		lede: copy.lede,
		authorRole: copy.authorRole,
		illustration: {
			src: copy.illustration.src,
			srcSmall: copy.illustration.srcSmall,
			width: copy.illustration.width,
			height: copy.illustration.height,
			alt: copy.illusAlt || copy.h1,
		},
		answer: {
			title: copy.answerTitle,
			html: copy.answerHtml,
			ctaLabel: copy.ctaGuides,
			ctaHref: '#guides-age',
			ctaProductLabel: copy.ctaModels,
			ctaProductHref: '#fiches-produits',
		},
		pointsTitle: copy.pointsTitle,
		pointsIntro: copy.pointsIntro,
		points,
		productsTitle: '',
		productsIntro: '',
		products: [],
		faqTitle: copy.faqTitle,
		faq: faqHtml(copy.faq, band, lang, contentLang),
		readAlsoTitle: copy.readAlso,
		readAlso: readAlsoItems(copy.readAlsoKeys || ['hubBest'], lang),
		hidePartnerShopsInPriceBlocks: true,
	};

	const extras = {
		methodologyTitle: copy.methodTitle,
		methodologyHtml: copy.methodHtml,
		learningTitle: copy.learningDefault,
		learningHtml: copy.learningHtml,
		pillarTitle: copy.pillarTitle,
		pillarHtml: pillarHtml(band, lang, copy.pillarTitle, contentLang),
		productCardsTitle: copy.productsTitle,
		productCardIds: [...new Set(BAND_PRODUCT_IDS[band])],
		gscCompareTitle: copy.gscCompareTitle,
		gscCompareIntro: copy.gscCompareIntro,
	};

	return {
		guide,
		extras,
		title: copy.metaTitle,
		description: copy.metaDesc,
		pubDate: PUB,
		updatedDate: UPDATED,
		articleSlug: slug,
		articlePath,
		lang: contentLang,
		htmlLang,
		market,
		homeHref,
		minutes: 9,
		categories: [copy.guidesNav, 'Robot éducatif', 'Guide'],
	};
}