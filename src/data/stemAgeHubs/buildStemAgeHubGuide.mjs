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
			lede: 'Drei getestete Roboter im Überblick und Links zu unseren Ratgebern für 4, 5, 6 und 7 Jahre, in denen Sie alle Einzelheiten finden.',
			metaTitle: 'Lernroboter für 4–7 Jahre im Überblick (2026)',
			metaDesc: 'Welcher Roboter passt für Kinder von 4 bis 7 Jahren? Botley 2.0 und Code & Go ohne Bildschirm, dazu Ratgeber für jedes Alter und geprüfte Modelle.',
			answerHtml: 'Wählen Sie zwischen <strong>4 und 7 Jahren</strong> zunächst einen Bodenroboter <strong>ohne Bildschirm</strong>, der mit Pfeiltasten oder Karten gesteuert wird. <strong>Botley 2.0</strong> passt bis etwa 7 Jahre, <strong>Code &amp; Go</strong> ist der sanfteste Einstieg. Öffnen Sie danach den Ratgeber für das genaue Alter Ihres Kindes.',
			methodHtml: 'Wir testen mit Kindern, prüfen die Angebote auf Amazon.de und zeigen nur Preise an, die wir erfasst haben. Die Ratgeber für einzelne Altersstufen gehen in die Tiefe, diese Übersicht dient nur der Orientierung.',
			learningHtml: 'Kinder lernen kurze Abfolgen, unterscheiden links und rechts und korrigieren ihre Fehler. Das legt die Grundlage für algorithmisches Denken, noch vor Scratch oder Python.',
			pillarTitle: 'Ratgeber nach Alter (4 bis 7 Jahre)',
			points: [
				{ icon: 'age', title: 'Das tatsächliche Alter zählt', text: 'Ein Roboter „ab 4 Jahren“ sollte sich in Einheiten von 10 Minuten und mit möglichst wenig Lesen nutzen lassen.' },
				{ icon: 'screen', title: 'Bildschirm nur bei Bedarf', text: 'In diesem Alter wird vor allem auf der Matte oder dem Boden gespielt, bevor ein Tablet dazukommt.' },
				{ icon: 'shield', title: 'Robust genug', text: 'Achten Sie auf ein geschlossenes Gehäuse, ein Batteriefach, das nur Erwachsene öffnen, und keine losen Kleinteile.' },
				{ icon: 'family', title: 'Gemeinsam anfangen', text: 'Begleiten Sie Ihr Kind bei zwei Spieleinheiten und lassen Sie es danach eigene Strecken erfinden.' },
			],
			faq: [
				{ q: 'Reicht ein Roboter für die ganze Altersspanne?', a: 'Nein. Kaufen Sie für das aktuelle Alter Ihres Kindes. Diese Übersicht zeigt Ihnen den Weg zum passenden Ratgeber.' },
				{ q: 'Können sich zwei Kinder einen Roboter teilen?', a: 'Ja, mit Botley oder Code & Go klappt das, wenn die Aufgaben zu jedem Kind passen.' },
				{ q: 'Was ist mit dem Tale-Bot?', a: 'Er eignet sich ab 5–6 Jahren für Spiele rund um Geschichten. Unseren Matatalab-Test finden Sie im Ratgeber für 5 Jahre.' },
			],
			illusAlt: 'Kinder mit kleinen Lernrobotern auf einer Spielmatte',
		},
		'6-9': {
			h1: 'Lernroboter für 6–9 Jahre',
			lede: 'Von den ersten Schuljahren bis zu den ersten Scratch-Blöcken: Botley, Codey Rocky und eine günstige Alternative, dazu Links zu den Ratgebern für 5 bis 8 Jahre.',
			metaTitle: 'Lernroboter für 6–9 Jahre im Überblick (2026)',
			metaDesc: 'Programmierbare Roboter für 6–9 Jahre: Botley ohne Bildschirm, Codey Rocky für Blöcke und Code & Go zum kleinen Preis. Mit Ratgebern für 5–8 Jahre.',
			answerHtml: 'Beginnen Sie mit <strong>6–9 Jahren</strong> mit <strong>Botley 2.0</strong> ohne Bildschirm und wechseln Sie zu <strong>Codey Rocky</strong>, sobald Ihr Kind für die Programmierung mit Blöcken bereit ist. <strong>Code &amp; Go</strong> bleibt die günstige Wahl.',
			methodHtml: 'Wir gleichen Schulstufe, Bildschirmzeit und den Weg zu Scratch mit geprüften Angeboten und Tests von 15–25 Minuten ab.',
			learningHtml: 'Kinder lernen Schleifen und einfache Bedingungen kennen und lesen Symbole, ohne zu früh mit Python anfangen zu müssen.',
			pillarTitle: 'Ratgeber nach Alter (5 bis 8 Jahre)',
			points: [
				{ icon: 'learn', title: 'Schritt für Schritt in der Grundschule', text: 'Mit 6–7 Jahren eignen sich Pfeile, mit 8 Jahren Blöcke, sofern das Kind die Anweisungen lesen kann.' },
				{ icon: 'screen', title: 'Der Bildschirm kommt später', text: 'Beginnen Sie auf dem Boden und nehmen Sie die App erst nach zwei Erfolgen ohne Bildschirm dazu.' },
				{ icon: 'puzzle', title: 'Der nächste Schritt', text: 'Hat Ihr Kind wenig Geduld beim Basteln, ist Codey Rocky vor einem mBot zum Zusammenbauen die bessere Wahl.' },
				{ icon: 'clock', title: 'Realistische Dauer', text: 'Planen Sie lieber 20 konzentrierte Minuten ein als einen ganzen Tag mit einer Stunde Einrichtung.' },
			],
			faq: [
				{ q: 'Botley oder Codey Rocky mit 7 Jahren?', a: 'Botley, wenn es ganz ohne Bildschirm gehen soll. Codey Rocky, wenn kurze Einheiten am Tablet schon gut funktionieren.' },
				{ q: 'Ist ein mBot mit 8 Jahren sinnvoll?', a: 'Mit Hilfe ist das möglich. Wie lange der Zusammenbau dauert, steht im Ratgeber für 8 Jahre.' },
				{ q: 'Ersetzt diese Übersicht die Ratgeber nach Alter?', a: 'Nein. Sie verweist für alle Einzelheiten auf die Seiten für 5, 6, 7 und 8 Jahre.' },
			],
			illusAlt: 'Ein Grundschulkind programmiert einen Lernroboter',
		},
		'8-12': {
			h1: 'Lernroboter für 8–12 Jahre',
			lede: 'Scratch, Sensoren und Bausätze: mBot, Codey Rocky und eine günstige Alternative, dazu Links zu den Ratgebern für 7, 8, 10 und 12 Jahre.',
			metaTitle: 'Lernroboter für 8–12 Jahre: Scratch und Bausätze (2026)',
			metaDesc: 'Roboter für 8–12 Jahre: mBot zum Zusammenbauen, Codey Rocky und ELEGOO Penguin. Mit Ratgebern für 7–12 Jahre und unserem mBot-Test.',
			answerHtml: 'Zwischen <strong>8 und 12 Jahren</strong> ist der klassische <strong>mBot</strong> die sichere Wahl zum Zusammenbauen. <strong>Codey Rocky</strong> kommt ohne Schrauben aus. Mit dem <strong>ELEGOO Penguin</strong> gelingt zusammen mit einem Erwachsenen der Einstieg in Arduino.',
			methodHtml: 'Wir bewerten Montagezeit, mBlock-Stabilität und Katalogpreise, unter anderem anhand eines mehrwöchigen mBot-Tests.',
			learningHtml: 'Kinder arbeiten mit Ultraschallsensoren, Schleifen und einfachen Variablen und nähern sich so dem Programmieren mit Text.',
			pillarTitle: 'Ratgeber nach Alter (7 bis 12 Jahre)',
			points: [
				{ icon: 'puzzle', title: 'Zusammenbau', text: 'Planen Sie beim ersten Mal 45–90 Minuten ein. Bei der Verkabelung sollte ein Erwachsener helfen.' },
				{ icon: 'learn', title: 'Erst Blöcke, dann Text', text: 'Mit 8–10 Jahren eignen sich Blöcke, mit 12 Jahren je nach Bausatz Python oder C.' },
				{ icon: 'battery', title: 'Stromversorgung', text: 'Prüfen Sie, ob Akkus oder eine Stromversorgung über USB enthalten sind.' },
				{ icon: 'shield', title: 'Sicherheit', text: 'Verzichten Sie auf Roboter mit offenem Steckbrett, wenn sie zu Hause auf dem Boden fahren.' },
			],
			faq: [
				{ q: 'mBot oder mBot2?', a: 'Der mBot passt für 8–11 Jahre, der mBot2 eher ab etwa 10–12 Jahren. Mehr dazu in unserer Übersicht für 10–14 Jahre.' },
				{ q: 'Braucht man einen PC?', a: 'Für mBlock mit dem mBot ja. Mit Codey Rocky kann man auch am Tablet anfangen.' },
				{ q: 'Wo finde ich den ausführlichen mBot-Test?', a: 'Er ist weiter unten und im Ratgeber für 8 Jahre verlinkt.' },
			],
			illusAlt: 'Ein Kind baut einen mBot zusammen',
		},
		'10-14': {
			h1: 'Lernroboter für 10–14 Jahre',
			lede: 'Für die weiterführende Schule: mBot2, das Roboterauto von ELEGOO und CyberPi, dazu Links zu den Ratgebern für 10, 12 und 14 Jahre und zum mBot-Vergleich.',
			metaTitle: 'Lernroboter für 10–14 Jahre im Überblick (2026)',
			metaDesc: 'Roboter für 10–14 Jahre: mBot2 für Scratch und Python, ELEGOO Robot Car und CyberPi. Mit Ratgebern für 10, 12 und 14 Jahre und dem Vergleich mBot oder mBot2.',
			answerHtml: 'Für <strong>10–14 Jahre</strong> bildet der <strong>mBot2</strong> die Brücke von Scratch zu Python. Das <strong>ELEGOO Robot Car</strong> eignet sich für Arduino. <strong>CyberPi</strong> oder der klassische <strong>mBot</strong> bieten einen sanfteren Einstieg.',
			methodHtml: 'Wir achten auf die Lebensdauer der Software (mBlock 5), IoT-Sensoren, realistische Wochenendprojekte und geprüfte Angebote.',
			learningHtml: 'Jugendliche lernen Python, arbeiten mit Live-Daten und setzen sinnvolle Projekte wie einen Linienfolger oder eine Wetterstation um.',
			pillarTitle: 'Ratgeber nach Alter (10 bis 14 Jahre)',
			points: [
				{ icon: 'learn', title: 'Die passende Programmiersprache', text: 'Mit 10 Jahren sind Blöcke noch völlig in Ordnung. Bis 12–14 Jahre sollten Python oder Arduino das Ziel sein.' },
				{ icon: 'puzzle', title: 'Schwierigkeitsgrad', text: 'Wählen Sie einen Bausatz, der an einem Wochenende fertig wird, bevor ein komplettes Auto an der Reihe ist.' },
				{ icon: 'screen', title: 'Der Bildschirm als Werkzeug', text: 'Fehlersuche und Diagramme werden zum Vorteil statt zur Ablenkung.' },
				{ icon: 'family', title: 'Nur punktuell helfen', text: 'Helfen Sie kurz bei der Verkabelung, aber übernehmen Sie nicht das ganze Projekt.' },
			],
			faq: [
				{ q: 'mBot2 oder ELEGOO mit 12 Jahren?', a: 'Der mBot2 eignet sich für Blöcke und Python, ELEGOO für Motoren und Arduino mit C.' },
				{ q: 'Lohnt sich CyberPi ohne mBot2?', a: 'Ja, als eigenständige Platine. Für den ersten Kauf bietet der mBot2 aber mehr Anleitung.' },
				{ q: 'Wo finde ich den Vergleich zwischen mBot und mBot2?', a: 'Die Vergleichsseite ist weiter unten verlinkt.' },
			],
			illusAlt: 'Ein Jugendlicher programmiert einen mBot2 am Laptop',
		},
	},
	it: {
		'4-7': {
			h1: 'Robot educativi dai 4 ai 7 anni',
			lede: 'Tre robot provati e i collegamenti alle nostre guide per i 4, 5, 6 e 7 anni, dove trovi tutti i dettagli.',
			metaTitle: 'Robot educativi dai 4 ai 7 anni: guida (2026)',
			metaDesc: 'Quale robot scegliere tra i 4 e i 7 anni? Botley 2.0 e Code & Go senza schermo, guide per ogni età e link di affiliazione verificati.',
			answerHtml: 'Tra i <strong>4 e i 7 anni</strong> scegli un robot <strong>senza schermo</strong> che si programma con frecce o tessere. <strong>Botley 2.0</strong> va bene fino a circa 7 anni, mentre <strong>Code &amp; Go</strong> è il modo più semplice per iniziare. Poi apri la guida dedicata all’età di tuo figlio.',
			methodHtml: 'Facciamo test con i bambini, verifichiamo le offerte su Amazon.it e mostriamo solo i prezzi che abbiamo rilevato. Le guide per età entrano nel dettaglio.',
			learningHtml: 'I bambini imparano a creare brevi sequenze, a distinguere destra e sinistra e a correggere gli errori: sono le basi del pensiero computazionale.',
			pillarTitle: 'Guide per età (dai 4 ai 7 anni)',
			points: [
				{ icon: 'age', title: 'L’età reale, non quella sulla scatola', text: 'Un robot «dai 4 anni» dovrebbe funzionare in sessioni di 10 minuti e richiedere pochissima lettura.' },
				{ icon: 'screen', title: 'Schermo facoltativo', text: 'Tra i 4 e i 7 anni si gioca soprattutto sul tappeto o sul pavimento, prima di passare al tablet.' },
				{ icon: 'shield', title: 'Abbastanza robusto', text: 'Cerca una scocca chiusa, un vano batterie riservato agli adulti e nessun pezzo piccolo staccabile.' },
				{ icon: 'family', title: 'Si comincia insieme', text: 'Accompagna il bambino per due sessioni, poi lascialo inventare i suoi percorsi.' },
			],
			faq: [
				{ q: 'Un solo robot basta per tutta la fascia d’età?', a: 'No, compra pensando all’età attuale. Questa pagina serve a orientarti.' },
				{ q: 'Due fratelli possono usare lo stesso robot?', a: 'Sì, con Botley o Code & Go, se le sfide sono adatte a ciascuno.' },
				{ q: 'E il Tale-Bot?', a: 'È adatto a giochi basati su storie dai 5–6 anni. Trovi la recensione di Matatalab nella guida per i 5 anni.' },
			],
			illusAlt: 'Bambini con piccoli robot educativi su un tappeto',
		},
		'6-9': {
			h1: 'Robot educativi dai 6 ai 9 anni',
			lede: 'Dai primi anni della primaria ai primi blocchi di Scratch: Botley, Codey Rocky e un’alternativa economica, con i collegamenti alle guide dai 5 agli 8 anni.',
			metaTitle: 'Robot educativi dai 6 ai 9 anni: guida (2026)',
			metaDesc: 'Robot dai 6 ai 9 anni: Botley senza schermo, Codey Rocky e l’economico Code & Go. Con le guide per i 5, 6, 7 e 8 anni.',
			answerHtml: 'Tra i <strong>6 e i 9 anni</strong> parti da <strong>Botley 2.0</strong>, senza schermo, e passa a <strong>Codey Rocky</strong> quando il bambino è pronto per i blocchi. <strong>Code &amp; Go</strong> resta la scelta più economica.',
			methodHtml: 'Valutiamo età scolastica, tempo senza schermo e percorso verso Scratch, con offerte verificate.',
			learningHtml: 'I bambini scoprono i cicli, le condizioni semplici e la lettura dei simboli, senza correre verso Python.',
			pillarTitle: 'Guide per età (dai 5 agli 8 anni)',
			points: [
				{ icon: 'learn', title: 'Un passo alla volta', text: 'A 6–7 anni vanno bene le frecce, a 8 i blocchi, se il bambino sa leggere le istruzioni.' },
				{ icon: 'screen', title: 'Lo schermo al momento giusto', text: 'Comincia sul pavimento e aggiungi l’app solo dopo due successi senza schermo.' },
				{ icon: 'puzzle', title: 'Il passo successivo', text: 'Se il bambino ha poca pazienza per il montaggio, scegli Codey Rocky prima di un mBot da costruire.' },
				{ icon: 'clock', title: 'Sessioni realistiche', text: 'Punta a 20 minuti di attenzione invece di un’ora di configurazione iniziale.' },
			],
			faq: [
				{ q: 'Botley o Codey Rocky a 7 anni?', a: 'Botley se vuoi evitare del tutto lo schermo, Codey Rocky se brevi sessioni al tablet funzionano già.' },
				{ q: 'Un mBot a 8 anni?', a: 'È possibile con l’aiuto di un adulto. La guida per gli 8 anni spiega i tempi di montaggio.' },
				{ q: 'Questa pagina sostituisce le guide per età?', a: 'No, rimanda alle guide per i 5, 6, 7 e 8 anni.' },
			],
			illusAlt: 'Un bambino della scuola primaria programma un robot',
		},
		'8-12': {
			h1: 'Robot educativi dagli 8 ai 12 anni',
			lede: 'Scratch, sensori e kit da costruire: mBot, Codey Rocky e un’alternativa economica, con i collegamenti alle guide per i 7, 8, 10 e 12 anni.',
			metaTitle: 'Robot educativi dagli 8 ai 12 anni: guida (2026)',
			metaDesc: 'Robot dagli 8 ai 12 anni: mBot da montare, Codey Rocky ed ELEGOO Penguin. Con le guide dai 7 ai 12 anni e la recensione dell’mBot.',
			answerHtml: 'Tra gli <strong>8 e i 12 anni</strong> l’<strong>mBot</strong> classico è la scelta sicura, mentre <strong>Codey Rocky</strong> non richiede viti. <strong>ELEGOO Penguin</strong> avvicina ad Arduino con l’aiuto di un adulto.',
			methodHtml: 'Valutiamo tempo di montaggio, mBlock e prezzi di catalogo, anche sulla base di un test dell’mBot durato più settimane.',
			learningHtml: 'I ragazzi lavorano con sensori a ultrasuoni, cicli e variabili semplici, avvicinandosi gradualmente al codice scritto.',
			pillarTitle: 'Guide per età (dai 7 ai 12 anni)',
			points: [
				{ icon: 'puzzle', title: 'Montaggio', text: 'La prima volta calcola 45–90 minuti, con un adulto per i collegamenti.' },
				{ icon: 'learn', title: 'Prima i blocchi, poi il codice', text: 'Dagli 8 ai 10 anni i blocchi, a 12 Python o C a seconda del kit.' },
				{ icon: 'battery', title: 'Alimentazione', text: 'Controlla se sono incluse batterie ricaricabili o l’alimentazione USB.' },
				{ icon: 'shield', title: 'Sicurezza', text: 'Evita i robot con basetta sperimentale scoperta se devono muoversi sul pavimento di casa.' },
			],
			faq: [
				{ q: 'mBot o mBot2?', a: 'L’mBot è adatto dagli 8 agli 11 anni, l’mBot2 dai 10–12. Vedi la nostra guida per i 10–14 anni.' },
				{ q: 'Serve un computer?', a: 'Sì per l’mBot. Con Codey Rocky si può iniziare dal tablet.' },
				{ q: 'Dove trovo la recensione completa dell’mBot?', a: 'È collegata qui sotto e nella guida per gli 8 anni.' },
			],
			illusAlt: 'Un ragazzo monta un mBot',
		},
		'10-14': {
			h1: 'Robot educativi dai 10 ai 14 anni',
			lede: 'Verso la scuola secondaria: mBot2, l’auto robot di ELEGOO e CyberPi, con i collegamenti alle guide per i 10, 12 e 14 anni e al confronto tra mBot e mBot2.',
			metaTitle: 'Robot educativi dai 10 ai 14 anni: guida (2026)',
			metaDesc: 'Robot dai 10 ai 14 anni: mBot2 per Scratch e Python, ELEGOO Robot Car e CyberPi. Guide per i 10, 12 e 14 anni e confronto tra mBot e mBot2.',
			answerHtml: 'Tra i <strong>10 e i 14 anni</strong> l’<strong>mBot2</strong> è il punto di passaggio da Scratch a Python. <strong>ELEGOO Robot Car</strong> è indicato per Arduino, mentre <strong>CyberPi</strong> o l’<strong>mBot</strong> offrono un avvio più graduale.',
			methodHtml: 'Valutiamo longevità del software, sensori IoT e kit da completare in un fine settimana, con offerte controllate.',
			learningHtml: 'I ragazzi imparano a scrivere codice Python strutturato, usano dati in tempo reale e realizzano progetti come un robot inseguitore di linea.',
			pillarTitle: 'Guide per età (dai 10 ai 14 anni)',
			points: [
				{ icon: 'learn', title: 'Il linguaggio giusto', text: 'A 10 anni i blocchi vanno ancora bene; verso i 12–14 punta a Python o Arduino.' },
				{ icon: 'puzzle', title: 'Complessità', text: 'Scegli un kit da finire in un fine settimana prima di affrontare un’auto completa.' },
				{ icon: 'screen', title: 'Lo schermo come strumento', text: 'La correzione degli errori e i grafici diventano un vantaggio, non una distrazione.' },
				{ icon: 'family', title: 'Un adulto solo quando serve', text: 'Dai una mano breve con i cavi, senza prendere in mano tutto il progetto.' },
			],
			faq: [
				{ q: 'mBot2 o ELEGOO a 12 anni?', a: 'mBot2 per i blocchi e Python, ELEGOO per i motori e il linguaggio C.' },
				{ q: 'CyberPi ha senso senza mBot2?', a: 'Sì, come scheda autonoma, ma l’mBot2 offre un percorso più guidato.' },
				{ q: 'Dove trovo il confronto tra mBot e mBot2?', a: 'La pagina dedicata è collegata qui.' },
			],
			illusAlt: 'Un adolescente programma un mBot2 al portatile',
		},
	},
	es: {
		'4-7': {
			h1: 'Robots educativos de 4 a 7 años',
			lede: 'Tres robots probados y enlaces a nuestras guías para niños de 4, 5, 6 y 7 años, donde encontrarás todos los detalles.',
			metaTitle: 'Robots educativos de 4 a 7 años: guía (2026)',
			metaDesc: '¿Qué robot elegir entre los 4 y los 7 años? Botley 2.0 y Code & Go sin pantalla, guías por edad y enlaces verificados.',
			answerHtml: 'Entre los <strong>4 y los 7 años</strong>, elige un robot <strong>sin pantalla</strong> que se programe con flechas o tarjetas. <strong>Botley 2.0</strong> sirve hasta los 7 años aproximadamente y <strong>Code &amp; Go</strong> es la forma más sencilla de empezar.',
			methodHtml: 'Hacemos pruebas con niños, revisamos las ofertas en Amazon.es y solo mostramos los precios que hemos registrado. Las guías por edad dan más detalles.',
			learningHtml: 'Los niños aprenden a crear secuencias cortas, a distinguir izquierda y derecha y a corregir errores: la base del pensamiento computacional.',
			pillarTitle: 'Guías por edad (de 4 a 7 años)',
			points: [
				{ icon: 'age', title: 'La edad real, no la de la caja', text: 'Un robot «a partir de 4 años» debería funcionar en sesiones de 10 minutos y exigir muy poca lectura.' },
				{ icon: 'screen', title: 'Pantalla opcional', text: 'De los 4 a los 7 años se juega sobre todo en la alfombra o en el suelo, antes de pasar a la tableta.' },
				{ icon: 'shield', title: 'Suficientemente resistente', text: 'Busca una carcasa cerrada, pilas que solo cambie un adulto y ninguna pieza pequeña suelta.' },
				{ icon: 'family', title: 'Empezar juntos', text: 'Acompaña al niño durante dos sesiones y después déjale inventar sus propios recorridos.' },
			],
			faq: [
				{ q: '¿Sirve un solo robot para toda la franja de edad?', a: 'No. Compra pensando en la edad actual del niño; esta página solo sirve para orientarte.' },
				{ q: '¿Pueden compartir robot dos hermanos?', a: 'Sí, con Botley o Code & Go, si los retos se adaptan a cada uno.' },
				{ q: '¿Y el Tale-Bot?', a: 'Es adecuado para juegos con historias a partir de los 5–6 años. Encontrarás la reseña de Matatalab en la guía de 5 años.' },
			],
			illusAlt: 'Niños con pequeños robots educativos sobre una alfombra',
		},
		'6-9': {
			h1: 'Robots educativos de 6 a 9 años',
			lede: 'De los primeros cursos de primaria a los primeros bloques de Scratch: Botley, Codey Rocky y una opción económica, con enlaces a las guías de 5 a 8 años.',
			metaTitle: 'Robots educativos de 6 a 9 años: guía (2026)',
			metaDesc: 'Robots de 6 a 9 años: Botley sin pantalla, Codey Rocky y el económico Code & Go. Con guías para 5, 6, 7 y 8 años.',
			answerHtml: 'Entre los <strong>6 y los 9 años</strong>, empieza con <strong>Botley 2.0</strong>, sin pantalla, y pasa a <strong>Codey Rocky</strong> cuando el niño esté preparado para los bloques. <strong>Code &amp; Go</strong> sigue siendo la opción económica.',
			methodHtml: 'Valoramos la etapa escolar, el tiempo sin pantalla y el camino hacia Scratch, con ofertas verificadas.',
			learningHtml: 'Los niños descubren los bucles, las condiciones sencillas y la lectura de símbolos, sin adelantarse a Python.',
			pillarTitle: 'Guías por edad (de 5 a 8 años)',
			points: [
				{ icon: 'learn', title: 'Paso a paso en primaria', text: 'A los 6–7 años, flechas; a los 8, bloques si el niño sabe leer las instrucciones.' },
				{ icon: 'screen', title: 'La pantalla, a su debido tiempo', text: 'Empieza en el suelo y añade la aplicación solo después de dos logros sin pantalla.' },
				{ icon: 'puzzle', title: 'El siguiente paso', text: 'Si el niño tiene poca paciencia para montar, elige Codey Rocky antes que un mBot para construir.' },
				{ icon: 'clock', title: 'Sesiones realistas', text: 'Busca 20 minutos de atención en lugar de una hora de puesta en marcha.' },
			],
			faq: [
				{ q: '¿Botley o Codey Rocky a los 7 años?', a: 'Botley si no quieres pantalla; Codey Rocky si las sesiones cortas con tableta ya funcionan.' },
				{ q: '¿Un mBot a los 8 años?', a: 'Es posible con ayuda de un adulto. La guía de 8 años explica el tiempo de montaje.' },
				{ q: '¿Sustituye esta página a las guías por edad?', a: 'No, enlaza a las guías de 5, 6, 7 y 8 años.' },
			],
			illusAlt: 'Un niño de primaria programa un robot',
		},
		'8-12': {
			h1: 'Robots educativos de 8 a 12 años',
			lede: 'Scratch, sensores y kits para montar: mBot, Codey Rocky y una opción económica, con enlaces a las guías de 7, 8, 10 y 12 años.',
			metaTitle: 'Robots educativos de 8 a 12 años: guía (2026)',
			metaDesc: 'Robots de 8 a 12 años: mBot para montar, Codey Rocky y ELEGOO Penguin. Con guías por edad y nuestra reseña del mBot.',
			answerHtml: 'Entre los <strong>8 y los 12 años</strong>, el <strong>mBot</strong> clásico es la apuesta segura y <strong>Codey Rocky</strong> no necesita tornillos. <strong>ELEGOO Penguin</strong> permite iniciarse en Arduino con la ayuda de un adulto.',
			methodHtml: 'Valoramos el tiempo de montaje, mBlock y los precios de catálogo, con una prueba del mBot de varias semanas.',
			learningHtml: 'Los niños trabajan con sensores de ultrasonidos, bucles y variables sencillas, y se acercan poco a poco al código escrito.',
			pillarTitle: 'Guías por edad (de 7 a 12 años)',
			points: [
				{ icon: 'puzzle', title: 'Montaje', text: 'Calcula entre 45 y 90 minutos la primera vez, con un adulto para el cableado.' },
				{ icon: 'learn', title: 'Primero bloques, luego texto', text: 'De 8 a 10 años, bloques; a los 12, Python o C según el kit.' },
				{ icon: 'battery', title: 'Alimentación', text: 'Comprueba si incluye pilas recargables o alimentación por USB.' },
				{ icon: 'shield', title: 'Seguridad', text: 'Evita los robots con la placa de pruebas al descubierto si van a circular por el suelo de casa.' },
			],
			faq: [
				{ q: '¿mBot o mBot2?', a: 'El mBot es adecuado de 8 a 11 años y el mBot2 a partir de los 10–12. Consulta nuestra guía de 10 a 14 años.' },
				{ q: '¿Hace falta un ordenador?', a: 'Sí para el mBot. Con Codey Rocky se puede empezar en una tableta.' },
				{ q: '¿Dónde está la reseña completa del mBot?', a: 'Está enlazada más abajo y en la guía de 8 años.' },
			],
			illusAlt: 'Un preadolescente monta un mBot',
		},
		'10-14': {
			h1: 'Robots educativos de 10 a 14 años',
			lede: 'De cara a secundaria: mBot2, el coche robot de ELEGOO y CyberPi, con enlaces a las guías de 10, 12 y 14 años y a la comparativa entre mBot y mBot2.',
			metaTitle: 'Robots educativos de 10 a 14 años: guía (2026)',
			metaDesc: 'Robots de 10 a 14 años: mBot2 para Scratch y Python, ELEGOO Robot Car y CyberPi. Con guías por edad y la comparativa entre mBot y mBot2.',
			answerHtml: 'Entre los <strong>10 y los 14 años</strong>, el <strong>mBot2</strong> es el puente de Scratch a Python. <strong>ELEGOO Robot Car</strong> es ideal para Arduino, y <strong>CyberPi</strong> o el <strong>mBot</strong> ofrecen un comienzo más suave.',
			methodHtml: 'Valoramos la longevidad del software, los sensores IoT y los kits para un fin de semana, con ofertas comprobadas.',
			learningHtml: 'Los adolescentes aprenden Python estructurado, trabajan con datos en tiempo real y crean proyectos como un robot seguidor de línea.',
			pillarTitle: 'Guías por edad (de 10 a 14 años)',
			points: [
				{ icon: 'learn', title: 'El lenguaje adecuado', text: 'A los 10 años los bloques siguen siendo válidos; hacia los 12–14, apunta a Python o Arduino.' },
				{ icon: 'puzzle', title: 'Complejidad', text: 'Elige un kit que se termine en un fin de semana antes de lanzarte a montar un coche completo.' },
				{ icon: 'screen', title: 'La pantalla como herramienta', text: 'Depurar errores y consultar gráficos se convierte en una ventaja, no en una distracción.' },
				{ icon: 'family', title: 'Ayuda puntual de un adulto', text: 'Echa una mano brevemente con el cableado, sin hacerte cargo de todo el proyecto.' },
			],
			faq: [
				{ q: '¿mBot2 o ELEGOO a los 12 años?', a: 'mBot2 para bloques y Python; ELEGOO para motores y lenguaje C.' },
				{ q: '¿Merece la pena CyberPi sin mBot2?', a: 'Sí, como placa independiente, aunque el mBot2 es una primera compra más guiada.' },
				{ q: '¿Dónde está la comparativa entre mBot y mBot2?', a: 'La página dedicada está enlazada aquí.' },
			],
			illusAlt: 'Un adolescente programa un mBot2 en un portátil',
		},
	},
	nl: {
		'4-7': {
			h1: 'Educatieve robots voor 4 tot 7 jaar',
			lede: 'Drie geteste robots en links naar onze gidsen voor 4, 5, 6 en 7 jaar, waar je alle details vindt.',
			metaTitle: 'Educatieve robots voor 4–7 jaar: overzicht (2026)',
			metaDesc: 'Welke robot kies je tussen 4 en 7 jaar? Botley 2.0 en Code & Go zonder scherm, gidsen per leeftijd en gecontroleerde links.',
			answerHtml: 'Kies tussen <strong>4 en 7 jaar</strong> een robot <strong>zonder scherm</strong> die je met pijlen of kaarten programmeert. <strong>Botley 2.0</strong> gaat mee tot ongeveer 7 jaar en <strong>Code &amp; Go</strong> is de makkelijkste instap.',
			methodHtml: 'We testen met kinderen, controleren het aanbod op Amazon.nl en tonen alleen prijzen die we hebben vastgelegd. De gidsen per leeftijd geven meer details.',
			learningHtml: 'Kinderen leren korte reeksen maken, links en rechts onderscheiden en fouten herstellen. Dat is de basis van computationeel denken.',
			pillarTitle: 'Gidsen per leeftijd (4 tot 7 jaar)',
			points: [
				{ icon: 'age', title: 'De echte leeftijd, niet die op de doos', text: 'Een robot ‘vanaf 4 jaar’ moet werken in sessies van 10 minuten en zo weinig mogelijk lezen vragen.' },
				{ icon: 'screen', title: 'Scherm is optioneel', text: 'Tussen 4 en 7 jaar speel je vooral op de mat of de vloer, voordat een tablet erbij komt.' },
				{ icon: 'shield', title: 'Stevig genoeg', text: 'Kies een gesloten behuizing, batterijen die alleen een volwassene vervangt en geen losse kleine onderdelen.' },
				{ icon: 'family', title: 'Samen beginnen', text: 'Begeleid je kind twee sessies en laat het daarna zelf parcoursen bedenken.' },
			],
			faq: [
				{ q: 'Is één robot genoeg voor 4 tot 7 jaar?', a: 'Nee, koop voor de huidige leeftijd. Dit overzicht wijst je de weg.' },
				{ q: 'Kunnen twee kinderen één robot delen?', a: 'Ja, met Botley of Code & Go, als de opdrachten bij elk kind passen.' },
				{ q: 'En de Tale-Bot?', a: 'Die is vanaf 5–6 jaar geschikt voor spel rond verhalen. Onze Matatalab-review vind je in de gids voor 5 jaar (Engelstalig).' },
			],
			illusAlt: 'Kleuters met educatieve robots op een speelmat',
		},
		'6-9': {
			h1: 'Educatieve robots voor 6 tot 9 jaar',
			lede: 'Van de eerste jaren op de basisschool tot de eerste Scratch-blokken: Botley, Codey Rocky en een voordelig alternatief, met links naar de gidsen voor 5 tot 8 jaar.',
			metaTitle: 'Educatieve robots voor 6–9 jaar: overzicht (2026)',
			metaDesc: 'Robots voor 6–9 jaar: Botley zonder scherm, Codey Rocky en de voordelige Code & Go. Met gidsen voor 5 tot 8 jaar.',
			answerHtml: 'Begin tussen <strong>6 en 9 jaar</strong> met <strong>Botley 2.0</strong> zonder scherm en stap over op <strong>Codey Rocky</strong> zodra je kind klaar is voor blokken. <strong>Code &amp; Go</strong> blijft de voordelige keuze.',
			methodHtml: 'We kijken naar schoolleeftijd, schermvrije sessies en het pad naar Scratch, met gecontroleerd aanbod.',
			learningHtml: 'Kinderen ontdekken lussen, eenvoudige voorwaarden en het lezen van symbolen, zonder te vroeg aan Python te beginnen.',
			pillarTitle: 'Gidsen per leeftijd (5 tot 8 jaar)',
			points: [
				{ icon: 'learn', title: 'Stap voor stap', text: 'Op 6–7 jaar pijlen, op 8 jaar blokken als je kind de instructies kan lezen.' },
				{ icon: 'screen', title: 'Een scherm op het juiste moment', text: 'Begin op de vloer en voeg de app pas toe na twee successen zonder scherm.' },
				{ icon: 'puzzle', title: 'De volgende stap', text: 'Heeft je kind weinig geduld om te bouwen, kies dan eerst Codey Rocky in plaats van een mBot.' },
				{ icon: 'clock', title: 'Haalbare sessies', text: 'Mik op 20 minuten aandacht in plaats van een uur installeren.' },
			],
			faq: [
				{ q: 'Botley of Codey Rocky op 7 jaar?', a: 'Botley als je geen scherm wilt, Codey Rocky als korte sessies op de tablet al goed gaan.' },
				{ q: 'Een mBot op 8 jaar?', a: 'Dat kan met hulp. In de gids voor 8 jaar lees je hoe lang het bouwen duurt.' },
				{ q: 'Vervangt dit overzicht de gidsen per leeftijd?', a: 'Nee, het verwijst naar de gidsen voor 5, 6, 7 en 8 jaar.' },
			],
			illusAlt: 'Een basisschoolkind programmeert een robot',
		},
		'8-12': {
			h1: 'Educatieve robots voor 8 tot 12 jaar',
			lede: 'Scratch, sensoren en bouwpakketten: mBot, Codey Rocky en een voordelig alternatief, met links naar de gidsen voor 7, 8, 10 en 12 jaar.',
			metaTitle: 'Educatieve robots voor 8–12 jaar: overzicht (2026)',
			metaDesc: 'Robots voor 8–12 jaar: mBot om zelf te bouwen, Codey Rocky en ELEGOO Penguin. Met gidsen per leeftijd en onze mBot-review.',
			answerHtml: 'Tussen <strong>8 en 12 jaar</strong> is de klassieke <strong>mBot</strong> de veilige keuze en werkt <strong>Codey Rocky</strong> zonder schroeven. Met <strong>ELEGOO Penguin</strong> maak je samen met een volwassene kennis met Arduino.',
			methodHtml: 'We beoordelen bouwtijd, mBlock en catalogusprijzen, onder meer op basis van een mBot-test van meerdere weken.',
			learningHtml: 'Kinderen werken met ultrasone sensoren, lussen en eenvoudige variabelen en groeien zo naar programmeren in tekst.',
			pillarTitle: 'Gidsen per leeftijd (7 tot 12 jaar)',
			points: [
				{ icon: 'puzzle', title: 'Bouwen', text: 'Reken de eerste keer op 45–90 minuten, met een volwassene voor de bedrading.' },
				{ icon: 'learn', title: 'Eerst blokken, dan tekst', text: 'Van 8 tot 10 jaar blokken, op 12 jaar Python of C, afhankelijk van het pakket.' },
				{ icon: 'battery', title: 'Voeding', text: 'Controleer of oplaadbare batterijen of voeding via USB zijn inbegrepen.' },
				{ icon: 'shield', title: 'Veiligheid', text: 'Vermijd robots met een open breadboard als ze thuis over de vloer rijden.' },
			],
			faq: [
				{ q: 'mBot of mBot2?', a: 'De mBot past bij 8–11 jaar, de mBot2 vanaf 10–12 jaar. Bekijk ons overzicht voor 10–14 jaar.' },
				{ q: 'Is een computer nodig?', a: 'Ja, voor de mBot. Met Codey Rocky kun je op een tablet beginnen.' },
				{ q: 'Waar vind ik de uitgebreide mBot-review?', a: 'Die staat hieronder gelinkt (Engelstalig waar nodig).' },
			],
			illusAlt: 'Een kind bouwt een mBot',
		},
		'10-14': {
			h1: 'Educatieve robots voor 10 tot 14 jaar',
			lede: 'Richting middelbare school: mBot2, de robotauto van ELEGOO en CyberPi, met links naar de gidsen voor 10, 12 en 14 jaar en de vergelijking tussen mBot en mBot2.',
			metaTitle: 'Educatieve robots voor 10–14 jaar: overzicht (2026)',
			metaDesc: 'Robots voor 10–14 jaar: mBot2 voor Scratch en Python, ELEGOO Robot Car en CyberPi. Met gidsen per leeftijd en de vergelijking mBot of mBot2.',
			answerHtml: 'Tussen <strong>10 en 14 jaar</strong> vormt de <strong>mBot2</strong> de brug van Scratch naar Python. De <strong>ELEGOO Robot Car</strong> is geschikt voor Arduino. <strong>CyberPi</strong> of de <strong>mBot</strong> bieden een rustigere instap.',
			methodHtml: 'We kijken naar de levensduur van de software, IoT-sensoren en weekendprojecten, met gecontroleerd aanbod.',
			learningHtml: 'Tieners leren gestructureerd programmeren in Python, werken met actuele meetgegevens en bouwen projecten zoals een lijnvolger.',
			pillarTitle: 'Gidsen per leeftijd (10 tot 14 jaar)',
			points: [
				{ icon: 'learn', title: 'De juiste programmeertaal', text: 'Op 10 jaar zijn blokken nog prima. Mik rond 12–14 jaar op Python of Arduino.' },
				{ icon: 'puzzle', title: 'Moeilijkheidsgraad', text: 'Kies een pakket dat in één weekend af is voordat je aan een complete auto begint.' },
				{ icon: 'screen', title: 'Het scherm als gereedschap', text: 'Fouten opsporen en grafieken lezen worden een voordeel in plaats van afleiding.' },
				{ icon: 'family', title: 'Alleen even helpen', text: 'Help kort met de bedrading, maar neem het project niet over.' },
			],
			faq: [
				{ q: 'mBot2 of ELEGOO op 12 jaar?', a: 'mBot2 voor blokken en Python, ELEGOO voor motoren en de programmeertaal C.' },
				{ q: 'Is CyberPi zinvol zonder mBot2?', a: 'Ja, als los bord. Als eerste aankoop biedt de mBot2 wel meer begeleiding.' },
				{ q: 'Waar vind ik de vergelijking tussen mBot en mBot2?', a: 'De vergelijkingspagina staat hier gelinkt.' },
			],
			illusAlt: 'Een tiener programmeert een mBot2 op een laptop',
		},
	},
};

const READ_ALSO = {
	screenFree: {
		fr: { title: 'Robots sans écran', href: 'screenFree', text: 'Jouer la logique sans tablette.' },
		en: { title: 'Screen-free robots', href: 'screenFree', text: 'Logic play without a tablet.' },
		de: { title: 'Roboter ohne Bildschirm', href: 'screenFree', text: 'Logik spielerisch lernen, ganz ohne Tablet.' },
		it: { title: 'Robot senza schermo', href: 'screenFree', text: 'Imparare la logica giocando, senza tablet.' },
		es: { title: 'Robots sin pantalla', href: 'screenFree', text: 'Aprender lógica jugando, sin tableta.' },
		nl: { title: 'Robots zonder scherm', href: 'screenFree', text: 'Spelenderwijs logica leren, zonder tablet.' },
	},
	hubBest: {
		fr: { title: 'Comparatif 5–14 ans', href: 'hubBest', text: 'Vue d’ensemble des robots testés.' },
		en: { title: 'Compare ages 5–14', href: 'hubBest', text: 'Overview of tested robots.' },
		de: { title: 'Vergleich für 5–14 Jahre', href: 'hubBest', text: 'Alle getesteten Roboter im Überblick.' },
		it: { title: 'Confronto dai 5 ai 14 anni', href: 'hubBest', text: 'Una panoramica dei robot provati.' },
		es: { title: 'Comparativa de 5 a 14 años', href: 'hubBest', text: 'Una visión general de los robots probados.' },
		nl: { title: 'Vergelijking voor 5–14 jaar', href: 'hubBest', text: 'Een overzicht van de geteste robots.' },
	},
	age5: { age: 5 },
	age8: { age: 8 },
	age10: { age: 10 },
	age14: { age: 14 },
	mbotReview: {
		fr: { title: 'Avis mBot', href: 'mbotReview', text: 'Test long pour 8–12 ans.' },
		en: { title: 'mBot review', href: 'mbotReview', text: 'In-depth test for ages 8–12.' },
		de: { title: 'mBot im Test', href: 'mbotReview', text: 'Ausführlicher Test für Kinder von 8–12 Jahren.' },
		it: { title: 'Recensione dell’mBot', href: 'mbotReview', text: 'Una prova approfondita per gli 8–12 anni.' },
		es: { title: 'Reseña del mBot', href: 'mbotReview', text: 'Una prueba a fondo para niños de 8 a 12 años.' },
		nl: { title: 'mBot-review', href: 'mbotReview', text: 'Uitgebreide test voor kinderen van 8–12 jaar.' },
	},
	mbotVsMbot2: {
		fr: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'Quand passer au CyberPi.' },
		en: { title: 'mBot vs mBot2', href: 'mbotVsMbot2', text: 'When to step up to CyberPi.' },
		de: { title: 'mBot oder mBot2', href: 'mbotVsMbot2', text: 'Wann sich der Umstieg auf CyberPi lohnt.' },
		it: { title: 'mBot o mBot2', href: 'mbotVsMbot2', text: 'Quando conviene passare a CyberPi.' },
		es: { title: 'mBot o mBot2', href: 'mbotVsMbot2', text: 'Cuándo merece la pena pasar a CyberPi.' },
		nl: { title: 'mBot of mBot2', href: 'mbotVsMbot2', text: 'Wanneer overstappen op CyberPi loont.' },
	},
};

const AGE_LABEL = {
	fr: (n) => `Guide ${n} ans`,
	en: (n) => `Age ${n} guide`,
	de: (n) => `Ratgeber für ${n} Jahre`,
	it: (n) => `Guida per ${n === 8 ? 'gli' : 'i'} ${n} anni`,
	es: (n) => `Guía para ${n} años`,
	nl: (n) => `Gids voor ${n} jaar`,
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

const REVIEW_LABEL = {
	taleBot: {
		fr: 'Test Tale-Bot Matatalab',
		en: 'Matatalab Tale-Bot review',
		de: 'Matatalab Tale-Bot im Test',
		it: 'Recensione del Tale-Bot di Matatalab',
		es: 'Reseña del Tale-Bot de Matatalab',
		nl: 'Review van de Matatalab Tale-Bot',
	},
	mbotReview: {
		fr: 'Avis mBot (test long)',
		en: 'mBot review',
		de: 'mBot im Test',
		it: 'Recensione dell’mBot',
		es: 'Reseña del mBot',
		nl: 'Review van de mBot',
	},
	mbotVsMbot2: {
		fr: 'mBot vs mBot2',
		en: 'mBot vs mBot2',
		de: 'mBot oder mBot2',
		it: 'mBot o mBot2',
		es: 'mBot o mBot2',
		nl: 'mBot of mBot2',
	},
};

function requireLocale(table, lang, what) {
	const value = table[lang];
	if (!value) throw new Error(`Missing ${what} for lang ${lang}`);
	return value;
}

function resolveCopy(band, lang) {
	const contentLang = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	const base = copyFor(band, contentLang);
	if (contentLang === 'fr' || contentLang === 'en') return base;
	const extra = EXTRA_LOCALE[contentLang]?.[band];
	if (!extra) throw new Error(`Missing copy ${band}/${contentLang}`);
	// Seules les données non textuelles sont reprises de la version anglaise.
	return { ...base, ...extra };
}

function pillarHtml(band, lang, title, copyLang) {
	const ages = BAND_AGE_GUIDES[band];
	const labels = requireLocale(AGE_LABEL, copyLang, 'age label');
	const items = ages
		.map((a) => {
			const href = ageGuideHref(a, lang);
			return `<li><a href="${href}">${labels(a)}</a></li>`;
		})
		.join('');
	let extra = '';
	if (band === '4-7') {
		extra = `<li><a href="${reviewHref('taleBot', lang)}">${requireLocale(REVIEW_LABEL.taleBot, copyLang, 'taleBot label')}</a></li>`;
	}
	if (band === '8-12') {
		extra += `<li><a href="${reviewHref('mbotReview', lang)}">${requireLocale(REVIEW_LABEL.mbotReview, copyLang, 'mbotReview label')}</a></li>`;
	}
	if (band === '10-14') {
		extra += `<li><a href="${reviewHref('mbotVsMbot2', lang)}">${requireLocale(REVIEW_LABEL.mbotVsMbot2, copyLang, 'mbotVsMbot2 label')}</a></li>`;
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
				title: requireLocale(AGE_LABEL, copyLang, 'age label')(n),
				href: ageGuideHref(n, lang),
				text: '',
				image: THUMB[n],
			};
		}
		const loc = requireLocale(ref, copyLang, `read-also ${key}`);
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

	if (!Array.isArray(copy.points) || !copy.points.length) {
		throw new Error(`Missing points for STEM hub ${band}/${contentLang}`);
	}
	const homeLabels = { fr: 'Accueil', en: 'Home', de: 'Startseite', it: 'Home', es: 'Inicio', nl: 'Home' };
	const points = copy.points.map((p) => ({
		icon: p.icon,
		title: p.title,
		text: p.text,
	}));

	const guide = {
		breadcrumb: [
			{ label: requireLocale(homeLabels, contentLang, 'home label'), href: homeHref },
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