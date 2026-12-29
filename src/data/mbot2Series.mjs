/**
 * Série « Programmes mBot2 » : source unique des slugs, de l'ordre, des fichiers et des libellés.
 * Aucun import : ce module est lu par src/lib/i18n.mjs et src/lib/monetizationExclude.mjs.
 * N'ajouter ici que des programmes publiés.
 */

export const MBOT2_SERIES_LANGS = ["fr","en","de","es","it","nl"];

export const MBOT2_SERIES_HUB = {
	"fr": "programmes-mbot2-mblock",
	"en": "mbot2-programs-mblock",
	"de": "mbot2-programme-mblock",
	"es": "programas-mbot2-mblock",
	"it": "programmi-mbot2-mblock",
	"nl": "mbot2-programmas-mblock"
};

/** Programmes dans l'ordre de lecture. */
export const MBOT2_SERIES_PROGRAMS = [
	{
		"id": "hello",
		"pages": {
			"fr": {
				"slug": "premier-programme-mbot2-bonjour",
				"title": "Premier programme : dire bonjour",
				"summary": "Enchaîner des actions dans l'ordre avec l'écran, le son et les LED."
			},
			"en": {
				"slug": "first-mbot2-program-hello",
				"title": "First program: say hello",
				"summary": "Run actions in order using the screen, sound and LEDs."
			},
			"de": {
				"slug": "erstes-mbot2-programm-hallo",
				"title": "Erstes Programm: Hallo sagen",
				"summary": "Aktionen mit Bildschirm, Ton und LEDs nacheinander ausführen."
			},
			"es": {
				"slug": "primer-programa-mbot2-hola",
				"title": "Primer programa: saludar",
				"summary": "Encadenar acciones en orden con pantalla, sonido y LED."
			},
			"it": {
				"slug": "primo-programma-mbot2-ciao",
				"title": "Primo programma: salutare",
				"summary": "Mettere in sequenza azioni con schermo, suono e LED."
			},
			"nl": {
				"slug": "eerste-mbot2-programma-hallo",
				"title": "Eerste programma: hallo zeggen",
				"summary": "Acties met scherm, geluid en leds op volgorde uitvoeren."
			}
		}
	},
	{
		"id": "buttons",
		"pages": {
			"fr": {
				"slug": "programme-mbot2-boutons-a-b-cyberpi",
				"title": "Réagir aux boutons A et B",
				"summary": "Déclencher deux scripts séparés avec les boutons."
			},
			"en": {
				"slug": "mbot2-cyberpi-buttons-a-b",
				"title": "React to buttons A and B",
				"summary": "Trigger two separate scripts with the buttons."
			},
			"de": {
				"slug": "mbot2-cyberpi-tasten-a-b",
				"title": "Auf die Tasten A und B reagieren",
				"summary": "Zwei getrennte Skripte per Tastendruck starten."
			},
			"es": {
				"slug": "mbot2-botones-a-b-cyberpi",
				"title": "Reaccionar a los botones A y B",
				"summary": "Lanzar dos scripts separados con los botones."
			},
			"it": {
				"slug": "mbot2-pulsanti-a-b-cyberpi",
				"title": "Reagire ai pulsanti A e B",
				"summary": "Avviare due script separati con i pulsanti."
			},
			"nl": {
				"slug": "mbot2-cyberpi-knoppen-a-b",
				"title": "Reageren op knop A en B",
				"summary": "Twee aparte scripts starten met de knoppen."
			}
		}
	},
	{
		"id": "joystick",
		"extension": {
			"key": "mbot2-shield",
			"name": "mBot2 shield"
		},
		"pages": {
			"fr": {
				"slug": "joystick-mbot2-piloter-cyberpi",
				"title": "Piloter avec le joystick",
				"summary": "Associer une condition à chaque direction du joystick."
			},
			"en": {
				"slug": "mbot2-joystick-control-cyberpi",
				"title": "Drive with the joystick",
				"summary": "Give each joystick direction its own condition."
			},
			"de": {
				"slug": "mbot2-joystick-steuern-cyberpi",
				"title": "Mit dem Joystick steuern",
				"summary": "Jeder Joystick-Richtung eine Bedingung zuordnen."
			},
			"es": {
				"slug": "joystick-mbot2-conducir-cyberpi",
				"title": "Conducir con el joystick",
				"summary": "Asociar una condición a cada dirección del joystick."
			},
			"it": {
				"slug": "joystick-mbot2-guidare-cyberpi",
				"title": "Guidare con il joystick",
				"summary": "Associare una condizione a ogni direzione del joystick."
			},
			"nl": {
				"slug": "mbot2-joystick-besturen-cyberpi",
				"title": "Besturen met de joystick",
				"summary": "Aan elke joystickrichting een voorwaarde koppelen."
			}
		}
	},
	{
		"id": "distance",
		"extension": {
			"key": "ultrasonic-sensor-2",
			"name": "Ultrasonic Sensor 2"
		},
		"pages": {
			"fr": {
				"slug": "programme-mbot2-afficher-distance-ultrason",
				"title": "Afficher la distance à l'écran",
				"summary": "Lire un capteur en continu dans une boucle sans fin."
			},
			"en": {
				"slug": "mbot2-ultrasonic-sensor-distance",
				"title": "Show the distance on screen",
				"summary": "Read a sensor continuously in an endless loop."
			},
			"de": {
				"slug": "mbot2-ultraschallsensor-abstand",
				"title": "Abstand auf dem Bildschirm",
				"summary": "Einen Sensor in einer Endlosschleife laufend auslesen."
			},
			"es": {
				"slug": "mbot2-sensor-ultrasonidos-distancia",
				"title": "Mostrar la distancia en pantalla",
				"summary": "Leer un sensor sin parar en un bucle infinito."
			},
			"it": {
				"slug": "mbot2-sensore-ultrasuoni-distanza",
				"title": "Mostrare la distanza sullo schermo",
				"summary": "Leggere di continuo un sensore in un ciclo infinito."
			},
			"nl": {
				"slug": "mbot2-ultrasone-sensor-afstand",
				"title": "Afstand op het scherm tonen",
				"summary": "Een sensor doorlopend uitlezen in een eindeloze lus."
			}
		}
	},
	{
		"id": "dice",
		"pages": {
			"fr": {
				"slug": "programme-mbot2-de-cyberpi-secouer",
				"title": "Un dé à secouer",
				"summary": "Stocker un nombre tiré au hasard dans une variable."
			},
			"en": {
				"slug": "mbot2-cyberpi-shake-dice",
				"title": "Shake-to-roll dice",
				"summary": "Store a random number in a variable."
			},
			"de": {
				"slug": "mbot2-cyberpi-wuerfel-schuetteln",
				"title": "Würfeln durch Schütteln",
				"summary": "Eine Zufallszahl in einer Variablen speichern."
			},
			"es": {
				"slug": "mbot2-dado-cyberpi-agitar",
				"title": "Un dado que se agita",
				"summary": "Guardar un número aleatorio en una variable."
			},
			"it": {
				"slug": "mbot2-dado-cyberpi-scuotere",
				"title": "Un dado da scuotere",
				"summary": "Memorizzare un numero casuale in una variabile."
			},
			"nl": {
				"slug": "mbot2-cyberpi-dobbelsteen-schudden",
				"title": "Een dobbelsteen om te schudden",
				"summary": "Een willekeurig getal bewaren in een variabele."
			}
		}
	},
	{
		"id": "light",
		"pages": {
			"fr": {
				"slug": "programme-mbot2-veilleuse-capteur-lumiere",
				"title": "Veilleuse automatique",
				"summary": "Choisir entre deux actions selon un seuil."
			},
			"en": {
				"slug": "mbot2-cyberpi-light-sensor-night-light",
				"title": "Automatic night light",
				"summary": "Choose between two actions using a threshold."
			},
			"de": {
				"slug": "mbot2-cyberpi-lichtsensor-nachtlicht",
				"title": "Automatisches Nachtlicht",
				"summary": "Mit einem Schwellwert zwischen zwei Aktionen wählen."
			},
			"es": {
				"slug": "mbot2-sensor-luz-cyberpi-lampara",
				"title": "Luz nocturna automática",
				"summary": "Elegir entre dos acciones según un umbral."
			},
			"it": {
				"slug": "mbot2-sensore-luce-cyberpi-luce-notturna",
				"title": "Luce notturna automatica",
				"summary": "Scegliere tra due azioni in base a una soglia."
			},
			"nl": {
				"slug": "mbot2-cyberpi-lichtsensor-nachtlampje",
				"title": "Automatisch nachtlampje",
				"summary": "Met een drempel kiezen tussen twee acties."
			}
		}
	},
	{
		"id": "tilt",
		"pages": {
			"fr": {
				"slug": "programme-mbot2-inclinaison-couleur-led",
				"title": "Couleurs selon l'inclinaison",
				"summary": "Imbriquer des conditions pour traiter plusieurs cas."
			},
			"en": {
				"slug": "mbot2-gyroscope-tilt-led-colors",
				"title": "Colors that follow the tilt",
				"summary": "Nest conditions to handle several cases."
			},
			"de": {
				"slug": "mbot2-gyroskop-neigung-led-farbe",
				"title": "Farben je nach Neigung",
				"summary": "Bedingungen verschachteln, um mehrere Fälle zu behandeln."
			},
			"es": {
				"slug": "mbot2-giroscopio-inclinacion-led",
				"title": "Colores según la inclinación",
				"summary": "Anidar condiciones para tratar varios casos."
			},
			"it": {
				"slug": "mbot2-giroscopio-inclinazione-led",
				"title": "Colori secondo l'inclinazione",
				"summary": "Annidare condizioni per gestire più casi."
			},
			"nl": {
				"slug": "mbot2-gyroscoop-kantelen-led",
				"title": "Kleuren bij kantelen",
				"summary": "Voorwaarden nesten om meerdere gevallen af te handelen."
			}
		}
	},
	{
		"id": "melody",
		"pages": {
			"fr": {
				"slug": "programme-mbot2-melodie-animation-led",
				"title": "Mélodie et animation LED",
				"summary": "Composer une suite de notes et enchaîner une animation."
			},
			"en": {
				"slug": "mbot2-led-melody-animation",
				"title": "Melody and LED animation",
				"summary": "Build a sequence of notes and follow it with an animation."
			},
			"de": {
				"slug": "mbot2-led-melodie-animation",
				"title": "Melodie und LED-Animation",
				"summary": "Eine Tonfolge bauen und eine Animation anschließen."
			},
			"es": {
				"slug": "mbot2-led-melodia-animacion",
				"title": "Melodía y animación LED",
				"summary": "Componer una serie de notas y enlazar una animación."
			},
			"it": {
				"slug": "mbot2-led-melodia-animazione",
				"title": "Melodia e animazione LED",
				"summary": "Comporre una sequenza di note e collegare un'animazione."
			},
			"nl": {
				"slug": "mbot2-led-melodie-animatie",
				"title": "Melodie en ledanimatie",
				"summary": "Een reeks noten maken en er een animatie aan koppelen."
			}
		}
	},
	{
		"id": "square",
		"extension": {
			"key": "mbot2-shield",
			"name": "mBot2 shield"
		},
		"pages": {
			"fr": {
				"slug": "programme-mbot2-faire-un-carre",
				"title": "Parcourir un carré",
				"summary": "Répéter un motif un nombre fixe de fois."
			},
			"en": {
				"slug": "mbot2-drive-a-square",
				"title": "Drive a square",
				"summary": "Repeat a pattern a fixed number of times."
			},
			"de": {
				"slug": "mbot2-quadrat-fahren",
				"title": "Ein Quadrat fahren",
				"summary": "Ein Muster eine feste Anzahl von Malen wiederholen."
			},
			"es": {
				"slug": "mbot2-hacer-un-cuadrado",
				"title": "Recorrer un cuadrado",
				"summary": "Repetir un patrón un número fijo de veces."
			},
			"it": {
				"slug": "mbot2-fare-un-quadrato",
				"title": "Percorrere un quadrato",
				"summary": "Ripetere uno schema un numero fisso di volte."
			},
			"nl": {
				"slug": "mbot2-vierkant-rijden",
				"title": "Een vierkant rijden",
				"summary": "Een patroon een vast aantal keer herhalen."
			}
		}
	},
	{
		"id": "line",
		"extension": {
			"key": "quad-rgb-sensor",
			"name": "Quad RGB Sensor(beta)"
		},
		"pages": {
			"fr": {
				"slug": "programme-mbot2-lire-capteur-quad-rgb",
				"title": "Lire le capteur de ligne",
				"summary": "Combiner deux conditions avec « et »."
			},
			"en": {
				"slug": "mbot2-quad-rgb-sensor-read-line",
				"title": "Read the line sensor",
				"summary": "Combine two conditions with and."
			},
			"de": {
				"slug": "mbot2-quad-rgb-sensor-linie-lesen",
				"title": "Den Liniensensor auslesen",
				"summary": "Zwei Bedingungen mit und verknüpfen."
			},
			"es": {
				"slug": "mbot2-sensor-quad-rgb-leer-linea",
				"title": "Leer el sensor de línea",
				"summary": "Combinar dos condiciones con «y»."
			},
			"it": {
				"slug": "mbot2-sensore-quad-rgb-leggere-linea",
				"title": "Leggere il sensore di linea",
				"summary": "Combinare due condizioni con «e»."
			},
			"nl": {
				"slug": "mbot2-quad-rgb-sensor-lijn-lezen",
				"title": "De lijnsensor uitlezen",
				"summary": "Twee voorwaarden combineren met en."
			}
		}
	}
];

export const MBOT2_SERIES_UI = {
	"fr": {
		"answer": "En bref",
		"ctaFile": "Télécharger le fichier",
		"ctaList": "Voir les programmes",
		"listTitle": "Les dix programmes pour débuter",
		"shotAlt": "Blocs mBlock du programme « %s »",
		"shotCap": "Le programme complet dans mBlock 5. Cliquez pour agrandir.",
		"extAlt": "Carte de l'extension %s dans mBlock",
		"extCap": "L'extension %s, une fois ajoutée.",
		"fileTitle": "Fichier mBlock et code Python",
		"fileHint": "À ouvrir dans mBlock 5 via Fichier, puis Ouvrir à partir de votre ordinateur.",
		"product": "Le robot utilisé",
		"navAria": "Navigation dans la série mBot2",
		"prev": "Programme précédent",
		"next": "Programme suivant",
		"all": "Tous les programmes mBot2",
		"step": "Programme %n sur %t"
	},
	"en": {
		"answer": "In short",
		"ctaFile": "Download the file",
		"ctaList": "See the programs",
		"listTitle": "Ten beginner programs",
		"shotAlt": "mBlock blocks for the program “%s”",
		"shotCap": "The complete program in mBlock 5. Click to enlarge.",
		"extAlt": "%s extension card in mBlock",
		"extCap": "The %s extension once added.",
		"fileTitle": "mBlock file and Python code",
		"fileHint": "Open it in mBlock 5 with File, then Open from your computer.",
		"product": "The robot used here",
		"navAria": "mBot2 series navigation",
		"prev": "Previous program",
		"next": "Next program",
		"all": "All mBot2 programs",
		"step": "Program %n of %t"
	},
	"de": {
		"answer": "Kurz gesagt",
		"ctaFile": "Datei herunterladen",
		"ctaList": "Zu den Programmen",
		"listTitle": "Zehn Programme für Einsteiger",
		"shotAlt": "mBlock-Blöcke des Programms „%s“",
		"shotCap": "Das vollständige Programm in mBlock 5. Zum Vergrößern anklicken.",
		"extAlt": "Karte der Erweiterung %s in mBlock",
		"extCap": "Die Erweiterung %s nach dem Hinzufügen.",
		"fileTitle": "mBlock-Datei und Python-Code",
		"fileHint": "In mBlock 5 über Datei und dann Datei vom Computer öffnen laden.",
		"product": "Der verwendete Roboter",
		"navAria": "Navigation in der mBot2-Reihe",
		"prev": "Vorheriges Programm",
		"next": "Nächstes Programm",
		"all": "Alle mBot2-Programme",
		"step": "Programm %n von %t"
	},
	"es": {
		"answer": "En resumen",
		"ctaFile": "Descargar el archivo",
		"ctaList": "Ver los programas",
		"listTitle": "Diez programas para principiantes",
		"shotAlt": "Bloques de mBlock del programa «%s»",
		"shotCap": "El programa completo en mBlock 5. Pulsa para ampliar.",
		"extAlt": "Tarjeta de la extensión %s en mBlock",
		"extCap": "La extensión %s una vez añadida.",
		"fileTitle": "Archivo mBlock y código Python",
		"fileHint": "Ábrelo en mBlock 5 con Archivo y después Importar desde tu ordenador.",
		"product": "El robot utilizado",
		"navAria": "Navegación de la serie mBot2",
		"prev": "Programa anterior",
		"next": "Programa siguiente",
		"all": "Todos los programas mBot2",
		"step": "Programa %n de %t"
	},
	"it": {
		"answer": "In breve",
		"ctaFile": "Scarica il file",
		"ctaList": "Vedi i programmi",
		"listTitle": "Dieci programmi per principianti",
		"shotAlt": "Blocchi mBlock del programma «%s»",
		"shotCap": "Il programma completo in mBlock 5. Fai clic per ingrandire.",
		"extAlt": "Scheda dell'estensione %s in mBlock",
		"extCap": "L'estensione %s dopo l'aggiunta.",
		"fileTitle": "File mBlock e codice Python",
		"fileHint": "Aprilo in mBlock 5 con File e poi Importa dal tuo computer.",
		"product": "Il robot utilizzato",
		"navAria": "Navigazione nella serie mBot2",
		"prev": "Programma precedente",
		"next": "Programma successivo",
		"all": "Tutti i programmi mBot2",
		"step": "Programma %n di %t"
	},
	"nl": {
		"answer": "In het kort",
		"ctaFile": "Download het bestand",
		"ctaList": "Bekijk de programma's",
		"listTitle": "Tien programma's voor beginners",
		"shotAlt": "mBlock-blokken van het programma ‘%s’",
		"shotCap": "Het volledige programma in mBlock 5. Klik om te vergroten.",
		"extAlt": "Kaart van de extensie %s in mBlock",
		"extCap": "De toegevoegde extensie %s.",
		"fileTitle": "mBlock-bestand en Python-code",
		"fileHint": "Open het in mBlock 5 via Bestand en dan Openen vanaf uw computer.",
		"product": "De gebruikte robot",
		"navAria": "Navigatie in de mBot2-reeks",
		"prev": "Vorig programma",
		"next": "Volgend programma",
		"all": "Alle mBot2-programma's",
		"step": "Programma %n van %t"
	}
};

const pagePath = (lang, slug) => (lang === 'fr' ? `/${slug}/` : `/${lang}/${slug}/`);

export const mbot2HubPath = (lang) => pagePath(lang, MBOT2_SERIES_HUB[lang]);
export const mbot2ProgramPath = (program, lang) => pagePath(lang, program.pages[lang].slug);
export const mbot2ProgramFile = (program) => `mbot2-${program.id}.mblock`;
export const mbot2ProgramFileHref = (program) => `/programmes/${mbot2ProgramFile(program)}`;

const pairOf = (toPath) => Object.fromEntries(MBOT2_SERIES_LANGS.map((lang) => [lang, toPath(lang)]));

/** Paires hreflang ; uk, ca et fr-ca sont dérivés par expandLangPair. */
export const MBOT2_SERIES_LANG_PAIRS = [
	pairOf(mbot2HubPath),
	...MBOT2_SERIES_PROGRAMS.map((program) => pairOf((lang) => mbot2ProgramPath(program, lang))),
];

export const MBOT2_SERIES_PATHS = MBOT2_SERIES_LANG_PAIRS.flatMap((pair) => Object.values(pair));

const BY_PATH = new Map();
for (const lang of MBOT2_SERIES_LANGS) {
	BY_PATH.set(mbot2HubPath(lang), { lang, index: -1 });
	MBOT2_SERIES_PROGRAMS.forEach((program, index) => BY_PATH.set(mbot2ProgramPath(program, lang), { lang, index }));
}

const MIRROR_LANG = { uk: 'en', ca: 'en', 'fr-ca': 'fr' };

/** Retrouve la page de la série à partir d'un chemin, avec ou sans préfixe de base. */
export function findMbot2SeriesPage(pathname) {
	const parts = String(pathname || '').replace(/index\.html$/, '').split('/').filter(Boolean);
	const slug = parts.at(-1);
	if (!slug) return undefined;
	const rawLang = parts.length > 1 ? parts.at(-2) : 'fr';
	const lang = MIRROR_LANG[rawLang] ?? rawLang;
	if (!MBOT2_SERIES_LANGS.includes(lang)) return undefined;
	return BY_PATH.get(lang === 'fr' ? `/${slug}/` : `/${lang}/${slug}/`);
}
