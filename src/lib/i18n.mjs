import { DOMOTIQUE_SLUGS, domotiquePath, frDomotiquePath } from './domotiqueI18n.mjs';
import { buildErrorCatalogLangPairs } from '../data/unifiedErrorCatalog.mjs';
import { SMART_HOME_TOOL_LANG_PAIRS } from './smartHomeToolPaths.mjs';
import { ROBOT_TOOL_LANG_PAIRS } from './robotToolPaths.mjs';
import { PAIRES_PARTENAIRES, PUBLIES, slugsPourLocale } from '../data/partenaires/registre.mjs';
import { redirectsPartenairesVersMarche } from '../data/partenaires/partenairesMarcheRedirects.mjs';

const PARTNER_PATH_REDIRECTS = redirectsPartenairesVersMarche();

function resolvePartnerRedirect(path) {
	if (!path) return path;
	const n = path.endsWith('/') ? path : `${path}/`;
	return PARTNER_PATH_REDIRECTS[n] || n;
}
import { SECTION_INDEX_LANG_PAIRS, SECTION_INDEX_PATHS } from '../data/domotiqueSectionIndexes.mjs';
import { esp32ProjectLangPairs } from '../data/esp32Projects/index.mjs';
import { MBOT2_SERIES_LANG_PAIRS } from '../data/mbot2Series.mjs';

/** en-US pointe vers la même URL que en (/en/) — déclaré dans le head et le sitemap. */
export const OMIT_US_HREFLANG = false;

const DOMOTIQUE_LANG_PAIRS = Object.entries(DOMOTIQUE_SLUGS).map(([frSlug]) => ({
	fr: frDomotiquePath(frSlug),
	en: domotiquePath('en', frSlug),
	de: domotiquePath('de', frSlug),
	it: domotiquePath('it', frSlug),
	es: domotiquePath('es', frSlug),
}));

// Paires FR/EN pour hreflang et sélecteur de langue (chemins sans base).
const STATIC_LANG_PAIRS = [
	{ fr: '/partenariat/', en: '/en/partnership/', uk: '/uk/partnership/', ca: '/ca/partnership/', de: '/de/partnerschaft/', it: '/it/partnership/', es: '/es/colaboracion/', nl: '/nl/partnership/' },
	{ fr: '/annoncer/', en: '/en/advertise/', uk: '/uk/advertise/', ca: '/ca/advertise/', de: '/de/werben/', it: '/it/pubblicita/', es: '/es/anunciar/', nl: '/nl/adverteren/' },
	{ fr: '/', en: '/en/', uk: '/uk/', ca: '/ca/', de: '/de/', it: '/it/', es: '/es/', nl: '/nl/' },
	{ fr: '/belgique/' },
	{ fr: '/suisse/' },
	{ fr: '/luxembourg/' },
	{ fr: '/monaco/' },
	{ fr: '/accessoires/', en: '/en/accessories/', uk: '/uk/accessories/', ca: '/ca/accessories/', de: '/de/zubehoer/', it: '/it/accessori/', es: '/es/accesorios/' },
	{
		fr: '/meilleur-robot-programmable-enfant-2026/',
		en: '/en/best-programmable-robot-for-kids/',
		uk: '/uk/best-programmable-robot-for-kids/',
		ca: '/ca/best-programmable-robot-for-kids/',
		de: '/de/bester-programmierbarer-roboter-fuer-kinder/',
		it: '/it/miglior-robot-programmabile-per-bambini/',
		es: '/es/mejor-robot-programable-para-ninos/',
		nl: '/nl/beste-programmeerbare-robot-voor-kinderen/',
	},
	{
		fr: '/meilleur-robot-programmable-enfant-2027/',
		en: '/en/best-educational-robot-2027/',
		uk: '/uk/best-educational-robot-2027/',
		ca: '/ca/best-educational-robot-2027/',
		de: '/de/bester-lernroboter-2027/',
		it: '/it/miglior-robot-educativo-2027/',
		es: '/es/mejor-robot-educativo-2027/',
		nl: '/nl/beste-educatieve-robot-2027/',
	},
	{
		fr: '/black-friday/',
		en: '/en/black-friday/',
		uk: '/uk/black-friday/',
		ca: '/ca/black-friday/',
		de: '/de/black-friday/',
		it: '/it/black-friday/',
		es: '/es/black-friday/',
	},
	{
		fr: '/codes-promo/soldes-noel-elegoo-2026/',
		en: '/en/deals/elegoo-christmas-sale-2026/',
		uk: '/uk/deals/elegoo-christmas-sale-2026/',
		ca: '/ca/deals/elegoo-christmas-sale-2026/',
		de: '/de/angebote/elegoo-weihnachts-sale-2026/',
		it: '/it/offerte/saldi-natale-elegoo-2026/',
		es: '/es/ofertas/rebajas-navidad-elegoo-2026/',
		nl: '/nl/aanbiedingen/elegoo-kerst-sale-2026/',
	},
	{
		fr: '/codes-promo/promotion-noel-ecovacs-2026/',
		en: '/en/deals/ecovacs-christmas-promotion-2026/',
		uk: '/uk/deals/ecovacs-christmas-promotion-2026/',
		ca: '/ca/deals/ecovacs-christmas-promotion-2026/',
		de: '/de/angebote/ecovacs-weihnachtsaktion-2026/',
		it: '/it/offerte/promozione-natale-ecovacs-2026/',
		es: '/es/ofertas/promocion-navidad-ecovacs-2026/',
		nl: '/nl/aanbiedingen/ecovacs-kerstactie-2026/',
	},
	{
		fr: '/baisses-de-prix/',
		en: '/en/price-drops/',
		uk: '/uk/price-drops/',
		ca: '/ca/price-drops/',
		de: '/de/preissenkungen/',
		it: '/it/ribassi-prezzo/',
		es: '/es/bajadas-de-precio/',
		nl: '/nl/prijsdalingen/',
	},
	{
		fr: '/baisses-de-prix/comment-nous-mesurons/',
		en: '/en/price-drops/how-we-measure/',
		uk: '/uk/price-drops/how-we-measure/',
		ca: '/ca/price-drops/how-we-measure/',
		de: '/de/preissenkungen/wie-wir-messen/',
		it: '/it/ribassi-prezzo/come-misuriamo/',
		es: '/es/bajadas-de-precio/como-medimos/',
		nl: '/nl/prijsdalingen/hoe-we-meten/',
	},
	{
		fr: '/robot-educatif-cadeau-noel-2026/',
		en: '/en/educational-robot-christmas-gifts-2026/',
		uk: '/uk/educational-robot-christmas-gifts-2026/',
		ca: '/ca/educational-robot-christmas-gifts-2026/',
		de: '/de/lernroboter-weihnachtsgeschenke-2026/',
		it: '/it/regalo-natale-robot-educativo-2026/',
		es: '/es/regalo-navidad-robot-educativo-2026/',
		nl: '/nl/kerstcadeau-leerrobot-2026/',
	},
	{
		fr: '/robot-enfant-4-ans/',
		en: '/en/best-robot-for-a-4-year-old/',
		uk: '/uk/best-robot-for-a-4-year-old/',
		ca: '/ca/best-robot-for-a-4-year-old/',
		de: '/de/lernroboter-4-jahre/',
		it: '/it/robot-programmabile-4-anni/',
		es: '/es/robot-programable-4-anos/',
	},
	{
		fr: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
		en: '/en/best-robot-for-a-5-year-old/',
		uk: '/uk/best-robot-for-a-5-year-old/',
		ca: '/ca/best-robot-for-a-5-year-old/',
		de: '/de/lernroboter-5-jahre/',
		it: '/it/robot-programmabile-5-anni/',
		es: '/es/robot-programable-5-anos/',
		nl: '/nl/beste-educatieve-robot-5-jaar/',
	},
	{
		fr: '/robots-educatifs-4-7-ans/',
		en: '/en/educational-robots-ages-4-7/',
		uk: '/uk/educational-robots-ages-4-7/',
		ca: '/ca/educational-robots-ages-4-7/',
		de: '/de/bildungsroboter-4-7-jahre/',
		it: '/it/robot-educativi-4-7-anni/',
		es: '/es/robots-educativos-4-7-anos/',
		nl: '/nl/educatieve-robots-4-7-jaar/',
	},
	{
		fr: '/robots-educatifs-6-9-ans/',
		en: '/en/educational-robots-ages-6-9/',
		uk: '/uk/educational-robots-ages-6-9/',
		ca: '/ca/educational-robots-ages-6-9/',
		de: '/de/bildungsroboter-6-9-jahre/',
		it: '/it/robot-educativi-6-9-anni/',
		es: '/es/robots-educativos-6-9-anos/',
		nl: '/nl/educatieve-robots-6-9-jaar/',
	},
	{
		fr: '/robots-educatifs-8-12-ans/',
		en: '/en/educational-robots-ages-8-12/',
		uk: '/uk/educational-robots-ages-8-12/',
		ca: '/ca/educational-robots-ages-8-12/',
		de: '/de/bildungsroboter-8-12-jahre/',
		it: '/it/robot-educativi-8-12-anni/',
		es: '/es/robots-educativos-8-12-anos/',
		nl: '/nl/educatieve-robots-8-12-jaar/',
	},
	{
		fr: '/robots-educatifs-10-14-ans/',
		en: '/en/educational-robots-ages-10-14/',
		uk: '/uk/educational-robots-ages-10-14/',
		ca: '/ca/educational-robots-ages-10-14/',
		de: '/de/bildungsroboter-10-14-jahre/',
		it: '/it/robot-educativi-10-14-anni/',
		es: '/es/robots-educativos-10-14-anos/',
		nl: '/nl/educatieve-robots-10-14-jaar/',
	},
	{
		fr: '/quel-robot-educatif-entre-200-et-500-euros-guide-2026/',
		en: '/en/educational-robot-200-500-guide/',
		uk: '/uk/educational-robot-200-500-guide/',
		ca: '/ca/educational-robot-200-500-guide/',
		de: '/de/lernroboter-200-500-euro/',
		it: '/it/robot-educativo-200-500-euro/',
		es: '/es/robot-educativo-200-500-euros/',
	},
	{
		fr: '/installer-les-blocs-du-mbot/',
		en: '/en/install-mbot-blocks/',
		uk: '/uk/install-mbot-blocks/',
		ca: '/ca/install-mbot-blocks/',
		de: '/de/mbot-bloecke-installieren/',
		it: '/it/installare-blocchi-mbot/',
		es: '/es/instalar-bloques-mbot/',
	},
	{
		fr: '/10-projets-mbot-gratuits-classe-faciles/',
		en: '/en/10-free-mbot-classroom-projects/',
		de: '/de/10-kostenlose-mbot-klassenprojekte/',
		it: '/it/10-progetti-mbot-gratis-classe/',
		es: '/es/10-proyectos-mbot-gratis-clase/',
	},
	{
		fr: '/installer-mblock-5-sous-windows-10/',
		en: '/en/install-mblock-5-windows/',
		de: '/de/mblock-5-installieren-windows/',
		it: '/it/installare-mblock-5-windows/',
		es: '/es/instalar-mblock-5-windows/',
	},
	{
		fr: '/premier-pas-avec-mblock-5/',
		en: '/en/first-steps-mblock-5/',
		de: '/de/erste-schritte-mblock-5/',
		it: '/it/primi-passi-mblock-5/',
		es: '/es/primeros-pasos-mblock-5/',
	},
	{
		fr: '/activite-scratch-le-carre/',
		en: '/en/scratch-activity-square/',
		de: '/de/scratch-aktivitaet-quadrat/',
		it: '/it/attivita-scratch-il-quadrato/',
		es: '/es/actividad-scratch-el-cuadrado/',
	},
	{
		fr: '/programmation/puissance-4/',
		en: '/en/connect-four-python/',
		de: '/de/vier-gewinnt-python/',
		it: '/it/forza-quattro-python/',
		es: '/es/conecta-4-python/',
	},
	{
		fr: '/python-puissance-4-1-cahier-grille/',
		en: '/en/python-connect-four-1-grid-setup/',
		de: '/de/vier-gewinnt-python-1-raster/',
		it: '/it/forza-quattro-python-1-griglia/',
		es: '/es/conecta-4-python-1-tablero/',
	},
	{
		fr: '/python-puissance-4-2-affichage-gravite/',
		en: '/en/connect-four-python-2-display/',
		de: '/de/vier-gewinnt-python-2-anzeige/',
		it: '/it/forza-quattro-python-2-visualizzazione/',
		es: '/es/conecta-4-python-2-gravedad/',
	},
	{
		fr: '/python-puissance-4-3-coup-alternance/',
		en: '/en/connect-four-python-3-turns/',
		de: '/de/vier-gewinnt-python-3-zuege/',
		it: '/it/forza-quattro-python-3-turni/',
		es: '/es/conecta-4-python-3-turnos/',
	},
	{
		fr: '/python-puissance-4-4-quatre-alignes/',
		en: '/en/connect-four-python-4-four-in-a-row/',
		de: '/de/vier-gewinnt-python-4-vier-in-einer-reihe/',
		it: '/it/forza-quattro-python-4-quattro-in-fila/',
		es: '/es/conecta-4-python-4-cuatro-en-linea/',
	},
	{
		fr: '/python-puissance-4-5-match-nul/',
		en: '/en/connect-four-python-5-draw/',
		de: '/de/vier-gewinnt-python-5-unentschieden/',
		it: '/it/forza-quattro-python-5-pareggio/',
		es: '/es/conecta-4-python-5-tablas/',
	},
	{
		fr: '/python-puissance-4-6-jeu-complet/',
		en: '/en/connect-four-python-6-full-game/',
		de: '/de/vier-gewinnt-python-6-komplettes-spiel/',
		it: '/it/forza-quattro-python-6-partita-completa/',
		es: '/es/conecta-4-python-6-partida-completa/',
	},
	{
		fr: '/accessoires-mbot-par-ou-commencer/',
		en: '/en/mbot-accessories-where-to-start/',
		de: '/de/mbot-zubehoer-einstieg/',
		it: '/it/accessori-mbot-da-dove-iniziare/',
		es: '/es/accesorios-mbot-por-donde-empezar/',
	},
	{
		fr: '/mblock-vs-scratch-lequel-choisir/',
		en: '/en/mblock-vs-scratch/',
		de: '/de/mblock-vs-scratch/',
		it: '/it/mblock-vs-scratch/',
		es: '/es/mblock-vs-scratch/',
	},
	{
		fr: '/idees-projets-mbot-rapides-une-heure/',
		en: '/en/mbot-one-hour-project-ideas/',
		de: '/de/mbot-ein-stunden-projekte/',
		it: '/it/progetti-mbot-un-ora/',
		es: '/es/proyectos-mbot-una-hora/',
	},
	{
		fr: '/scratch-ecole-maison-par-ou-commencer/',
		en: '/en/scratch-school-home-getting-started/',
		uk: '/uk/scratch-school-home-getting-started/',
		ca: '/ca/scratch-school-home-getting-started/',
		de: '/de/scratch-schule-zuhause-einstieg/',
		it: '/it/scratch-scuola-casa-inizio/',
		es: '/es/scratch-escuela-casa-empezar/',
	},
	{ fr: '/raspberry-pi-5-quelle-version-memoire-acheter/', en: '/en/raspberry-pi-5-which-ram/', de: '/de/raspberry-pi-5-welcher-ram/', it: '/it/raspberry-pi-5-quale-ram/', es: '/es/raspberry-pi-5-que-ram/' },
	{ fr: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', en: '/en/raspberry-pi-3-vs-4-vs-5/', de: '/de/raspberry-pi-3-vs-4-vs-5/', it: '/it/raspberry-pi-3-vs-4-vs-5/', es: '/es/raspberry-pi-3-vs-4-vs-5/' },
	{ fr: '/meilleur-robot-educatif-arduino-kit-choisir/', en: '/en/arduino-robot-kit-for-kids/', de: '/de/arduino-roboter-bausatz-fuer-kinder/', it: '/it/kit-robot-arduino-per-bambini/', es: '/es/kit-robot-arduino-para-ninos/' },
	{ fr: '/unboxing-osoyoo-sport-car-v1-arduino/', en: '/en/osoyoo-sport-car-v1-unboxing/', de: '/de/osoyoo-sport-car-v1-auspacken/', it: '/it/unboxing-osoyoo-sport-car-v1/', es: '/es/unboxing-osoyoo-sport-car-v1/' },
	{ fr: '/assemblage-branchement-osoyoo-sport-car-v1-arduino/', en: '/en/osoyoo-sport-car-v1-assembly-wiring/', de: '/de/osoyoo-sport-car-v1-zusammenbau-anschluss/', it: '/it/assemblaggio-collegamento-osoyoo-sport-car-v1/', es: '/es/montaje-conexion-osoyoo-sport-car-v1/' },
	{ fr: '/utilisation-osoyoo-sport-car-v1-arduino/', en: '/en/osoyoo-sport-car-v1-getting-started/', de: '/de/osoyoo-sport-car-v1-inbetriebnahme/', it: '/it/utilizzo-osoyoo-sport-car-v1/', es: '/es/uso-osoyoo-sport-car-v1/' },
	{
		fr: '/unboxing-joy-pi-note-2-raspberry-pi-5/',
		en: '/en/joy-pi-note-2-raspberry-pi-5-unboxing/',
		uk: '/uk/joy-pi-note-2-raspberry-pi-5-unboxing/',
		ca: '/ca/joy-pi-note-2-raspberry-pi-5-unboxing/',
		de: '/de/joy-pi-note-2-raspberry-pi-5-auspacken/',
		it: '/it/unboxing-joy-pi-note-2-raspberry-pi-5/',
		es: '/es/unboxing-joy-pi-note-2-raspberry-pi-5/',
		nl: '/nl/unboxing-joy-pi-note-2-raspberry-pi-5/',
	},
	{
		fr: '/unboxing-monkmakes-plant-monitor/',
		en: '/en/monkmakes-plant-monitor-unboxing/',
		uk: '/uk/monkmakes-plant-monitor-unboxing/',
		ca: '/ca/monkmakes-plant-monitor-unboxing/',
		de: '/de/monkmakes-plant-monitor-auspacken/',
		it: '/it/unboxing-monkmakes-plant-monitor/',
		es: '/es/unboxing-monkmakes-plant-monitor/',
		nl: '/nl/unboxing-monkmakes-plant-monitor/',
	},
	{
		fr: '/capteur-humidite-sol-monkmakes-plant-monitor/',
		en: '/en/monkmakes-plant-monitor-soil-moisture-sensor/',
		uk: '/uk/monkmakes-plant-monitor-soil-moisture-sensor/',
		ca: '/ca/monkmakes-plant-monitor-soil-moisture-sensor/',
		de: '/de/monkmakes-plant-monitor-bodenfeuchtesensor/',
		it: '/it/sensore-umidita-terreno-monkmakes-plant-monitor/',
		es: '/es/sensor-humedad-suelo-monkmakes-plant-monitor/',
		nl: '/nl/monkmakes-plant-monitor-bodemvochtsensor/',
	},
	{
		fr: '/premiers-pas-esp32-esphome-homey-pro/',
		en: '/en/esp32-esphome-homey-pro-getting-started/',
		uk: '/uk/esp32-esphome-homey-pro-getting-started/',
		ca: '/ca/esp32-esphome-homey-pro-getting-started/',
		de: '/de/esp32-esphome-homey-pro-erste-schritte/',
		it: '/it/primi-passi-esp32-esphome-homey-pro/',
		es: '/es/primeros-pasos-esp32-esphome-homey-pro/',
		nl: '/nl/eerste-stappen-esp32-esphome-homey-pro/',
	},
	{
		fr: '/test-avis-sajuworlds-createur-jeux-ia-enfants/',
		en: '/en/sajuworlds-review-ai-game-maker-kids/',
		uk: '/uk/sajuworlds-review-ai-game-maker-kids/',
		ca: '/ca/sajuworlds-review-ai-game-maker-kids/',
		de: '/de/sajuworlds-test-ki-spielemacher-kinder/',
		it: '/it/sajuworlds-recensione-creatore-giochi-ia-bambini/',
		es: '/es/sajuworlds-prueba-creador-juegos-ia-ninos/',
		nl: '/nl/sajuworlds-test-ai-spelmaker-kinderen/',
	},
	{
		fr: '/deballage-arduino-alvik-mise-en-route/',
		en: '/en/arduino-alvik-unboxing-setup/',
		uk: '/uk/arduino-alvik-unboxing-setup/',
		ca: '/ca/arduino-alvik-unboxing-setup/',
		de: '/de/arduino-alvik-auspacken-einrichtung/',
		it: '/it/unboxing-arduino-alvik-messa-in-servizio/',
		es: '/es/unboxing-arduino-alvik-puesta-en-marcha/',
		nl: '/nl/arduino-alvik-uitpakken-opstarten/',
	},
	{
		fr: '/equipement-robotique-locataire/',
		en: '/en/robotics-equipment-for-renters/',
		uk: '/uk/robotics-equipment-for-renters/',
		ca: '/ca/robotics-equipment-for-renters/',
		de: '/de/robotik-ausruestung-fuer-mieter/',
		it: '/it/attrezzatura-robotica-per-inquilini/',
		es: '/es/equipo-robotica-para-inquilinos/',
	},
	{ fr: '/domotique/', en: '/en/smart-home/', de: '/de/smart-home/', it: '/it/domotica/', es: '/es/domotica/' },
	{ fr: '/marque-makeblock/', en: '/en/makeblock-brand/', de: '/de/marke-makeblock/', it: '/it/marchio-makeblock/', es: '/es/marca-makeblock/' },
	{ fr: '/marque-matatalab/', en: '/en/matatalab-brand/', de: '/de/marke-matatalab/', it: '/it/marchio-matatalab/', es: '/es/marca-matatalab/' },
	{ fr: '/marque-elegoo/', en: '/en/elegoo-brand/', de: '/de/marke-elegoo/', it: '/it/marchio-elegoo/', es: '/es/marca-elegoo/' },
	{
		fr: '/marque-lego/',
		en: '/en/lego-education-brand/',
		de: '/de/marke-lego-education/',
		it: '/it/marchio-lego-education/',
		es: '/es/marca-lego-education/',
		nl: '/nl/lego-education-merk/',
	},
	{ fr: '/marque-raspberry-pi/', en: '/en/raspberry-pi-brand/', de: '/de/marke-raspberry-pi/', it: '/it/marchio-raspberry-pi/', es: '/es/marca-raspberry-pi/' },
	{ fr: '/marque-sonoff/', en: '/en/sonoff-brand/', de: '/de/marke-sonoff/' },
	{ it: '/it/shelly-gen4-quale-modulo-scegliere/', es: '/es/shelly-gen4-que-modulo-elegir/' },
	{ fr: '/mentions-legales/', de: '/de/impressum/', it: '/it/note-legali/', es: '/es/aviso-legal/' },
	{ fr: '/marques/', en: '/en/brands/', de: '/de/marken/', it: '/it/marchi/', es: '/es/marcas/' },
	{ fr: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/', en: '/en/mbot-vs-mbot2/', de: '/de/mbot-vs-mbot2/', it: '/it/mbot-vs-mbot2/', es: '/es/mbot-vs-mbot2/' },
	{
		fr: '/activite-mbot-detecteur-dintrusion/',
		en: '/en/mbot-activity-intrusion-detector/',
		uk: '/uk/mbot-activity-intrusion-detector/',
		ca: '/ca/mbot-activity-intrusion-detector/',
		de: '/de/mbot-aktivitaet-einbruchmelder/',
		it: '/it/attivita-mbot-rilevatore-intrusione/',
		es: '/es/actividad-mbot-detector-intrusion/',
	},
	{ fr: '/thymio-3-nouveautes-prix-avis-comparatif-mbot2/', en: '/en/thymio-3-review-price-vs-mbot2/', de: '/de/thymio-3-test-preis-vs-mbot2/', it: '/it/thymio-3-recensione-prezzo-vs-mbot2/', es: '/es/thymio-3-opinion-precio-vs-mbot2/' },
	{ fr: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', en: '/en/mbot3-release-date-rumors-mbot2-rover-alternatives/', de: '/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen/', it: '/it/mbot3-data-uscita-voci-mbot2-rover-alternative/', es: '/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas/' },
	{ fr: '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/', en: '/en/sphero-blueprint-robotics-review-modular-robot/', de: '/de/sphero-blueprint-robotics-test-modularer-roboter/', it: '/it/sphero-blueprint-robotics-recensione-robot-modulare/', es: '/es/sphero-blueprint-robotics-opinion-robot-modular/' },
	{ fr: '/lego-education-computer-science-ai-2026-alternatives-spike-prime/', en: '/en/lego-education-computer-science-ai-2026-spike-prime-alternatives/', de: '/de/lego-education-computer-science-ai-2026-spike-prime-alternativen/', it: '/it/lego-education-computer-science-ai-2026-alternative-spike-prime/', es: '/es/lego-education-computer-science-ai-2026-alternativas-spike-prime/' },
	{ fr: '/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/', en: '/en/educational-robots-2026-2027-calendar-buying-guide/', de: '/de/bildungsroboter-2026-2027-kalender-kaufberater/', it: '/it/robot-educativi-2026-2027-calendario-guida-acquisto/', es: '/es/robots-educativos-2026-2027-calendario-guia-compra/' },
	{ fr: '/mbot-vs-codey-rocky-comparatif/', en: '/en/mbot-vs-codey-rocky/', de: '/de/mbot-vs-codey-rocky/' },
	{ fr: '/mon-premier-programme-mbot/', en: '/en/first-mbot-program/', de: '/de/erstes-mbot-programm/' },
	{ fr: '/mblock-bluetooth-erreurs-frequentes-depannage/', en: '/en/mblock-bluetooth-troubleshooting/', de: '/de/mblock-bluetooth-probleme/', es: '/es/mblock-bluetooth-solucion/', it: '/it/mblock-bluetooth-problemi/' },
	{ fr: '/sinscrire-sur-mblock/', en: '/en/create-mblock-account/', de: '/de/mblock-konto-erstellen/', it: '/it/creare-account-mblock/', es: '/es/crear-cuenta-mblock/' },
	{ fr: '/logiciel-mblock-makeblock-mbot-quel-choisir/', en: '/en/mblock-software-which-to-choose/', de: '/de/mblock-software-welche-waehlen/', it: '/it/software-mblock-quale-scegliere/', es: '/es/software-mblock-cual-elegir/', nl: '/nl/mblock-software-welke-kiezen/' },
	{
		fr: '/mbot2-vs-sphero-bolt-plus-comparatif/',
		en: '/en/mbot2-vs-sphero-bolt-plus/',
		uk: '/uk/mbot2-vs-sphero-bolt-plus/',
		ca: '/ca/mbot2-vs-sphero-bolt-plus/',
		de: '/de/mbot2-vs-sphero-bolt-plus/',
		it: '/it/mbot2-vs-sphero-bolt-plus/',
		es: '/es/mbot2-vs-sphero-bolt-plus/',
		nl: '/nl/mbot2-vs-sphero-bolt-plus/',
	},
	{
		fr: '/thymio-vs-mbot-comparatif/',
		en: '/en/thymio-vs-mbot/',
		uk: '/uk/thymio-vs-mbot/',
		ca: '/ca/thymio-vs-mbot/',
		de: '/de/thymio-vs-mbot/',
		it: '/it/thymio-vs-mbot/',
		es: '/es/thymio-vs-mbot/',
		nl: '/nl/thymio-vs-mbot/',
	},
	{ fr: '/scratch-creer-un-jeu-video-premiere-partie/', en: '/en/scratch-video-game-scrolling-backdrop/', de: '/de/scratch-spiel-hintergrund-verschieben/', it: '/it/scratch-gioco-scorrere-lo-sfondo/', es: '/es/scratch-juego-desplazar-el-fondo/' },
	{ fr: '/robot-educatif-eilik-compagnon/', en: '/en/eilik-desktop-companion/', de: '/de/eilik-tischroboter/', it: '/it/eilik-robot-da-tavolo/', es: '/es/eilik-robot-de-mesa/' },
	{ fr: '/idees-cadeaux-robotique-noel-rentree-anniversaire/', en: '/en/robotics-gift-ideas-by-age/', de: '/de/robotik-geschenkideen-nach-alter/', it: '/it/idee-regalo-robotica-per-eta/', es: '/es/ideas-regalo-robotica-por-edad/' },
	{ fr: '/c-arduino-environnement-structure-sketch/', en: '/en/arduino-c-sketch-structure-serial/', de: '/de/arduino-c-sketch-aufbau-serial/' },
	{ fr: '/c-arduino-types-variables/', en: '/en/arduino-c-types-variables/', de: '/de/arduino-c-datentypen-variablen/' },
	{ fr: '/c-arduino-conditions-capteurs-actionneurs/', en: '/en/arduino-c-conditions-sensors/', de: '/de/arduino-c-bedingungen-sensoren/' },
	{ fr: null, en: '/en/buying-guides/', de: '/de/kaufberater/' },
	{ fr: null, en: '/en/comparisons/', de: '/de/vergleiche/' },
	{ fr: null, en: '/en/tutorials/', de: '/de/anleitungen/' },
	{ fr: null, en: '/en/arduino/', de: '/de/arduino/' },
];


/**
 * Pages EN déjà publiées mais sans équivalent FR déclaré (inventaire 8 langues du 12/11/2026) :
 * sans cette paire, ni la page FR ni la page EN n’avaient de hreflang, et /uk/ + /ca/ restaient orphelines.
 * Les pages DE/IT de la même série (fr: '' dans DE_PAGES / IT_PAGES) sont rattachées au passage.
 * Si une paire existe déjà pour l’une des URL (FR, EN, DE ou IT), les langues manquantes y sont ajoutées (fusion).
 */
const EN_RATTACHEES = [
	{ fr: '/c-arduino-fonctions-modularite-bonnes-pratiques/', en: '/en/arduino-c-functions-best-practices/', de: '/de/arduino-c-funktionen-best-practices/', it: '/it/arduino-c-funzioni-buone-pratiche/' },
	{ fr: '/programmation/arduino-c/', en: '/en/arduino-c/', de: '/de/arduino-c/', it: '/it/arduino-c/' },
	{ fr: '/categorie/arduino/', en: '/en/arduino/' },
	{ fr: '/quel-robot-educatif-choisir-2026/', en: '/en/best-educational-robot-2026/', de: '/de/bester-lernroboter-2026/', it: '/it/miglior-robot-educativo-2026/' },
	{ fr: '/meilleur-robot-programmable-enfant-2027/', en: '/en/best-educational-robot-2027/', de: '/de/bester-lernroboter-2027/', it: '/it/miglior-robot-educativo-2027/', es: '/es/mejor-robot-educativo-2027/', nl: '/nl/beste-educatieve-robot-2027/' },
	{ fr: '/quel-robot-acheter-enfant-10-ans-guide-achat/', en: '/en/best-robot-for-a-10-year-old/' },
	{ fr: '/quel-robot-acheter-enfant-12-ans-guide-achat/', en: '/en/best-robot-for-a-12-year-old/' },
	{ fr: '/robot-programmable-14-ans-ado/', en: '/en/best-robot-for-a-14-year-old/' },
	{
		fr: '/quel-robot-acheter-enfant-6-ans-guide-achat/',
		en: '/en/best-robot-for-a-6-year-old/',
		de: '/de/lernroboter-6-jahre/',
		it: '/it/robot-programmabile-6-anni/',
		es: '/es/robot-programable-6-anos/',
	},
	{
		fr: '/domotique/debuter-domotique-par-ou-commencer/',
		en: '/en/smart-home/getting-started/',
		de: '/de/smart-home/einstieg/',
		it: '/it/domotica/come-iniziare/',
		es: '/es/domotica/como-empezar/',
	},
	{
		fr: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
		en: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/',
		de: '/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/',
		it: '/it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/',
		es: '/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/',
	},
	{
		fr: '/domotique/quelle-carte-esp32-choisir-domotique/',
		en: '/en/smart-home/which-esp32-board-for-smart-home/',
		de: '/de/smart-home/welche-esp32-platine-smart-home/',
		it: '/it/domotica/quale-scheda-esp32-domotica/',
		es: '/es/domotica/que-placa-esp32-domotica/',
	},
	{
		fr: '/domotique/unboxing-kit-electrohobby-esp32/',
		en: '/en/smart-home/electrohobby-esp32-kit-unboxing/',
		uk: '/en/smart-home/electrohobby-esp32-kit-unboxing/',
		ca: '/en/smart-home/electrohobby-esp32-kit-unboxing/',
		de: '/de/smart-home/electrohobby-esp32-kit-auspacken/',
		it: '/it/domotica/unboxing-kit-electrohobby-esp32/',
		es: '/es/domotica/unboxing-kit-electrohobby-esp32/',
		nl: '/nl/unboxing-kit-electrohobby-esp32/',
	},
	{
		fr: '/domotique/porte-garage-connectee-nodon-homey/',
		en: '/en/smart-home/garage-door-nodon-relay-homey/',
		uk: '/en/smart-home/garage-door-nodon-relay-homey/',
		ca: '/en/smart-home/garage-door-nodon-relay-homey/',
		de: '/de/smart-home/garagentor-nodon-relais-homey/',
		it: '/it/domotica/porta-garage-rele-nodon-homey/',
		es: '/es/domotica/puerta-garaje-rele-nodon-homey/',
		nl: '/nl/garage-deur-nodon-homey/',
	},
	{
		fr: '/domotique/agent-ia-homey-cle-api-advanced-flow/',
		en: '/en/smart-home/ai-agent-homey-api-key-advanced-flow/',
		uk: '/en/smart-home/ai-agent-homey-api-key-advanced-flow/',
		ca: '/en/smart-home/ai-agent-homey-api-key-advanced-flow/',
		de: '/de/smart-home/ki-agent-homey-api-schluessel-advanced-flow/',
		it: '/it/domotica/agente-ia-homey-chiave-api-advanced-flow/',
		es: '/es/domotica/agente-ia-homey-clave-api-advanced-flow/',
		nl: '/nl/ai-agent-homey-api-sleutel-advanced-flow/',
	},
	{
		fr: '/domotique/raspberry-pi-5-nvme-serveur-domotique-home-assistant-zigbee2mqtt/',
		en: '/en/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		uk: '/uk/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		ca: '/ca/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		de: '/de/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		it: '/it/domotica/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		es: '/es/domotica/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
		nl: '/nl/smart-home/raspberry-pi-5-nvme-smart-home-server-home-assistant-zigbee2mqtt/',
	},
	{
		fr: '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/',
		en: '/en/smart-home/gmktec-m6-ultra-home-assistant-server/',
		uk: '/en/smart-home/gmktec-m6-ultra-home-assistant-server/',
		ca: '/en/smart-home/gmktec-m6-ultra-home-assistant-server/',
		de: '/de/smart-home/gmktec-m6-ultra-home-assistant-server/',
		it: '/it/domotica/test-gmktec-m6-ultra-server-domotica-home-assistant/',
		es: '/es/domotica/test-gmktec-m6-ultra-servidor-domotica-home-assistant/',
		nl: '/nl/gmktec-m6-ultra-home-assistant-server/',
	},
	{
		fr: '/domotique/installer-heatzy-pilote-radiateur-fil-pilote/',
		en: '/en/smart-home/install-heatzy-pilote-pilot-wire-radiator/',
		uk: '/en/smart-home/install-heatzy-pilote-pilot-wire-radiator/',
		ca: '/en/smart-home/install-heatzy-pilote-pilot-wire-radiator/',
		de: '/de/smart-home/heatzy-pilote-installieren-steuerdraht-heizkoerper/',
		it: '/it/domotica/installare-heatzy-pilote-radiatore-filo-pilota/',
		es: '/es/domotica/instalar-heatzy-pilote-radiador-hilo-piloto/',
		nl: '/nl/smart-home/heatzy-pilote-installeren-stuurdraad-radiator/',
	},
	{
		fr: '/domotique/heatzy-pilote-vs-heatzy-pilote-pro-comparatif/',
		en: '/en/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
		uk: '/en/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
		ca: '/en/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
		de: '/de/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
		it: '/it/domotica/heatzy-pilote-vs-heatzy-pilote-pro/',
		es: '/es/domotica/heatzy-pilote-vs-heatzy-pilote-pro/',
		nl: '/nl/smart-home/heatzy-pilote-vs-heatzy-pilote-pro/',
	},
	{
		fr: '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/',
		en: '/en/smart-home/heatzy-pilote-pro-review-pilot-wire-homey/',
		uk: '/en/smart-home/heatzy-pilote-pro-review-pilot-wire-homey/',
		ca: '/en/smart-home/heatzy-pilote-pro-review-pilot-wire-homey/',
		de: '/de/smart-home/heatzy-pilote-pro-test-steuerdraht-homey/',
		it: '/it/domotica/test-heatzy-pilote-pro-filo-pilota-homey/',
		es: '/es/domotica/prueba-heatzy-pilote-pro-hilo-piloto-homey/',
		nl: '/nl/heatzy-pilote-pro-test-stuurdraad-homey/',
	},
	{
		fr: '/domotique/home-assistant-vs-homey-pro-comparatif/',
		en: '/en/smart-home/home-assistant-vs-homey-pro/',
		uk: '/en/smart-home/home-assistant-vs-homey-pro/',
		ca: '/en/smart-home/home-assistant-vs-homey-pro/',
		de: '/de/smart-home/home-assistant-vs-homey-pro/',
		it: '/it/domotica/home-assistant-vs-homey-pro/',
		es: '/es/domotica/home-assistant-vs-homey-pro/',
		nl: '/nl/home-assistant-vs-homey-pro/',
	},
	{
		fr: '/domotique/homey-pro-vs-homey-pro-mini-comparatif/',
		en: '/en/smart-home/homey-pro-vs-homey-pro-mini/',
		uk: '/en/smart-home/homey-pro-vs-homey-pro-mini/',
		ca: '/en/smart-home/homey-pro-vs-homey-pro-mini/',
		de: '/de/smart-home/homey-pro-vs-homey-pro-mini/',
		it: '/it/domotica/homey-pro-vs-homey-pro-mini/',
		es: '/es/domotica/homey-pro-vs-homey-pro-mini/',
		nl: '/nl/homey-pro-vs-homey-pro-mini/',
	},
	{
		fr: '/domotique/testeur-portee-zigbee-homey-pro-esp32-c6/',
		en: '/en/smart-home/zigbee-range-tester-homey-pro-esp32-c6/',
		uk: '/en/smart-home/zigbee-range-tester-homey-pro-esp32-c6/',
		ca: '/en/smart-home/zigbee-range-tester-homey-pro-esp32-c6/',
		de: '/de/smart-home/zigbee-reichweiten-tester-homey-pro-esp32-c6/',
		it: '/it/domotica/tester-portata-zigbee-homey-pro-esp32-c6/',
		es: '/es/domotica/probador-cobertura-zigbee-homey-pro-esp32-c6/',
		nl: '/nl/smart-home/zigbee-bereik-tester-homey-pro-esp32-c6/',
	},
	{ fr: '/partenariat/', en: '/about/' },
	{ fr: '/categorie/', en: '/en/buying-guides/' },
	{ fr: '/categorie/cadeaux/', en: '/en/robotics-gift-ideas-by-age/' },
	{ fr: '/programmes/', en: '/en/download-mblock-5-free/' },
	{ fr: '/quel-robot-acheter-enfant-7-ans-guide-achat/', en: '/en/best-robot-for-a-7-year-old/' },
	{ fr: '/quel-robot-acheter-enfant-8-ans-guide-achat/', en: '/en/best-robot-for-an-8-year-old/' },
	{ fr: '/categorie/guide/', en: '/en/buying-guides/' },
	{ fr: '/categorie/comparatif/', en: '/en/comparisons/' },
	{ fr: '/telecharger-mblock-5-gratuit-guide-2026/', en: '/en/download-mblock-5-free/', de: '/de/mblock-5-kostenlos-herunterladen/' },
	{ fr: '/robot-moins-de-100-euros/', en: '/en/educational-robot-under-100/', es: '/es/robot-educativo-menos-de-100-euros/' },
	{ fr: '/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/', en: '/en/makeblock-cyberpi-overview/', de: '/de/makeblock-cyberpi-ueberblick/', it: '/it/makeblock-cyberpi-panoramica/' },
	{ fr: '/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/', en: '/en/matatalab-tale-bot-educational-robot/', de: '/de/matatalab-tale-bot-lernroboter/', it: '/it/matatalab-tale-bot-robot-educativo/' },
	{ fr: '/mblock-en-ligne-programmer-sans-installer/', en: '/en/mblock-online-no-install/', de: '/de/mblock-online-ohne-installation/', it: '/it/mblock-online-senza-installazione/' },
	{ fr: '/activite-mbot-faire-clignoter-les-leds/', en: '/en/mbot-activity-blink-leds/', de: '/de/mbot-aktivitaet-leds-blinken/', it: '/it/attivita-mbot-far-lampeggiare-led/' },
	{ fr: '/activite-mbot-mesurer-des-distances/', en: '/en/mbot-activity-measure-distance/', de: '/de/mbot-aktivitaet-entfernung-messen/', it: '/it/attivita-mbot-misurare-distanze/' },
	{ fr: '/activite-mbot-faire-defiler-un-texte/', en: '/en/mbot-activity-scroll-text/', de: '/de/mbot-aktivitaet-text-scrollen/', it: '/it/attivita-mbot-far-scorrere-testo/' },
	{ fr: '/mbot-mon-premier-robot-educatif/', en: '/en/mbot-my-first-educational-robot/', de: '/de/mbot-mein-erster-lernroboter/', it: '/it/mbot-il-mio-primo-robot-educativo/' },
	{ fr: '/mbot-avis-faut-il-acheter-pour-un-enfant/', en: '/en/mbot-review-worth-buying/', de: '/de/mbot-test-kaufen/', it: '/it/mbot-recensione-vale-la-pena/' },
	{ fr: '/serie-capteur-ultrason-mbot-4-ralentir-sarreter-obstacle/', en: '/en/mbot-ultrasonic-4-slow-stop-obstacle/', de: '/de/mbot-ultraschall-4-langsamer-stopp/', it: '/it/mbot-ultrasuoni-4-rallentare-ostacolo/' },
	{
		fr: '/mbot-vs-lego-robot-lequel-est-le-meilleur/',
		en: '/en/mbot-vs-lego-robot/',
		de: '/de/mbot-vs-lego-roboter/',
		it: '/it/mbot-vs-lego-robot/',
		es: '/es/mbot-vs-lego-robot/',
		nl: '/nl/mbot-vs-lego-robot/',
	},
	{ fr: '/python-conditions-if-else/', en: '/en/python-conditions-if-else/' },
	{ fr: '/python-mini-jeu-terminal/', en: '/en/python-mini-terminal-game/', de: '/de/python-mini-terminalspiel/', it: '/it/python-mini-gioco-terminale/' },
	{ fr: '/python-av-packaging-pyproject/', en: '/en/python-packaging-pyproject/', de: '/de/python-packaging-pyproject/', it: '/it/python-packaging-pyproject/' },
	{ fr: '/python-inter-pathlib/', en: '/en/python-pathlib/', de: '/de/python-pathlib/', it: '/it/python-pathlib/' },
	{ fr: '/python-types-et-saisie/', en: '/en/python-types-and-input/', de: '/de/python-datentypen-eingabe/', it: '/it/python-tipi-e-input/' },
	{ fr: '/mise-en-route-raspberry-pi-3-modele-b/', en: '/en/raspberry-pi-3-getting-started/', de: '/de/raspberry-pi-3-erste-schritte/', it: '/it/raspberry-pi-3-primi-passi/' },
	{ fr: '/raspberry-pi-4-quelle-version-memoire-acheter/', en: '/en/raspberry-pi-4-which-ram/', de: '/de/raspberry-pi-4-welcher-ram/', it: '/it/raspberry-pi-4-quale-ram/' },
	{ fr: '/domotique/rubrique/guides-achat/', en: '/en/smart-home/buying-guides/' },
	{
		fr: '/domotique/projets/porte-garage-connectee/',
		en: '/en/smart-home/connected-garage-door/',
		de: '/de/smart-home/garagentor-vernetzt/',
		it: '/it/domotica/porta-garage-connessa/',
		es: '/es/domotica/puerta-garaje-conectada/',
	},
	{ fr: '/domotique/rubrique/esp32/', en: '/en/smart-home/esp32-projects/' },
	{ fr: '/domotique/projets-esp32/arrosage-automatique/', en: '/en/smart-home/esp32-projects/automatic-irrigation/' },
	{ fr: '/domotique/projets-esp32/capteur-ouverture-porte-fenetre/', en: '/en/smart-home/esp32-projects/door-window-sensor/' },
	{ fr: '/domotique/projets-esp32/compteur-linky-tic/', en: '/en/smart-home/esp32-projects/energy-meter-pulse/' },
	{ fr: '/domotique/projets-esp32/porte-garage/', en: '/en/smart-home/esp32-projects/garage-door/' },
	{ fr: '/domotique/projets-esp32/detecteur-presence-mmwave-ld2410/', en: '/en/smart-home/esp32-projects/mmwave-presence-ld2410/' },
	{ fr: '/domotique/projets-esp32/sonnette-connectee/', en: '/en/smart-home/esp32-projects/smart-doorbell/' },
	{ fr: '/domotique/projets-esp32/capteur-temperature-humidite/', en: '/en/smart-home/esp32-projects/temperature-humidity-sensor/' },
	{ fr: '/domotique/projets-esp32/detecteur-fuite-eau/', en: '/en/smart-home/esp32-projects/water-leak-detector/' },
	{ fr: '/domotique/projets-esp32/niveau-sel-adoucisseur-capteur-connecte/', en: '/en/smart-home/esp32-projects/water-softener-salt-level-sensor/' },
	{ fr: '/domotique/projets-esp32/station-meteo-bme280-bh1750/', en: '/en/smart-home/esp32-projects/weather-station-bme280-bh1750/' },
	{ fr: '/domotique/projets-esp32/eclairage-led-ws2812/', en: '/en/smart-home/esp32-projects/ws2812-led-lighting/' },
	{ fr: '/domotique/bases-cablage-esp32-gpio/', en: '/en/smart-home/esp32-wiring-gpio-basics/' },
	{ fr: '/domotique/mises-a-jour-ota-esphome/', en: '/en/smart-home/esphome-ota-updates/' },
	{
		fr: '/domotique/premieres-automatisations-domotique/',
		en: '/en/smart-home/first-smart-home-automations/',
		de: '/de/smart-home/erste-smart-home-automatisierungen/',
		it: '/it/domotica/prime-automazioni-domotica/',
		es: '/es/domotica/primeras-automatizaciones-domotica/',
	},
	{ fr: '/domotique/premiers-appareils-domotique-acheter/', en: '/en/smart-home/first-smart-home-devices-to-buy/' },
	{ fr: '/domotique/flasher-code-esp32-esphome/', en: '/en/smart-home/flash-esp32-esphome/' },
	{ fr: '/domotique/rubrique/debuter/', en: '/en/smart-home/getting-started-guides/' },
	{ fr: '/domotique/rubrique/home-assistant/', en: '/en/smart-home/home-assistant/' },
	{ fr: '/domotique/installer-esphome-home-assistant/', en: '/en/smart-home/install-esphome-home-assistant/' },
	{ fr: '/domotique/projets/portail-electrique-connecte/', en: '/en/smart-home/projects/electric-gate-from-phone/' },
	{ fr: '/domotique/rubrique/robots-aspirateurs/', en: '/en/smart-home/robot-vacuums/' },
	{ fr: '/domotique/erreurs-debutant-domotique-faq/', en: '/en/smart-home/smart-home-beginner-mistakes-faq/' },
	{ fr: '/domotique/glossaire-domotique/', en: '/en/smart-home/smart-home-glossary/' },
	{ fr: '/domotique/quelle-box-domotique-choisir-debutant/', en: '/en/smart-home/which-smart-home-hub-for-beginners/' },
	{ fr: '/categorie/tutoriel/', en: '/en/tutorials/' },
	{ fr: '/programmation-enfant-a-quel-age-commencer/', en: '/en/when-to-start-coding-with-kids/' },
	// Lot EN 3 (12/11/2026) : séries Python courtes + fiches robots.
	{ fr: '/mbot2-de-makeblock-le-robot-educatif-pour-apprendre-la-robotique/', en: '/en/mbot2-makeblock-what-it-teaches/' },
	{ fr: '/python-carnet-todo-1-cahier-json/', en: '/en/python-todo-notebook-1-brief-and-json/' },
	{ fr: '/python-carnet-todo-2-lire-ecrire-json/', en: '/en/python-todo-notebook-2-read-write-json/' },
	{ fr: '/python-carnet-todo-3-modele-donnees/', en: '/en/python-todo-notebook-3-data-model/' },
	{ fr: '/python-carnet-todo-4-menu-cli/', en: '/en/python-todo-notebook-4-cli-menu/' },
	{ fr: '/python-carnet-todo-5-persistance/', en: '/en/python-todo-notebook-5-persistence/' },
	{ fr: '/python-carnet-todo-6-projet-complet/', en: '/en/python-todo-notebook-6-complete/' },
	{ fr: '/le-robot-tale-bot-de-chez-matatalab-questions-reponses/', en: '/en/matatalab-tale-bot-faq/' },
	{ fr: '/matatalab-une-entreprise-innovante/', en: '/en/matatalab-the-company/' },
	{ fr: '/mbot2-vs-cyberpi-comparatif/', en: '/en/mbot2-vs-cyberpi/' },
	{ fr: '/python-pendu-1-cahier-mot-masque/', en: '/en/python-hangman-1-masked-word/' },
	{ fr: '/python-pendu-2-mots-depuis-fichier/', en: '/en/python-hangman-2-word-list/' },
	{ fr: '/python-pendu-3-affichage-lettres/', en: '/en/python-hangman-3-display/' },
	{ fr: '/python-pendu-4-boucle-partie/', en: '/en/python-hangman-4-game-loop/' },
	{ fr: '/python-pendu-5-victoire-defaite/', en: '/en/python-hangman-5-win-or-lose/' },
	{ fr: '/python-pendu-6-projet-complet/', en: '/en/python-hangman-6-complete/' },
	{ fr: '/robot-educatif-pas-cher-compromis/', en: '/en/cheap-educational-robot-tradeoffs/' },
	{ fr: '/raspberry-pi-ou-kit-robot-ado-guide/', en: '/en/raspberry-pi-or-robot-kit-for-teens/' },
	{ fr: '/python-environnement-developpement/', en: '/en/python-development-environment/' },
	{ fr: '/mblock-depannage-codes-erreurs-mbot-arduino/', en: '/en/mblock-arduino-upload-errors/' },
	{ fr: '/projet-av-journal-1-architecture/', en: '/en/python-journal-cli-1-architecture/' },
	{ fr: '/projet-av-journal-2-parse-generateurs/', en: '/en/python-journal-cli-2-generators/' },
	{ fr: '/projet-av-journal-3-decorateurs/', en: '/en/python-journal-cli-3-decorators/' },
	{ fr: '/projet-av-journal-4-asyncio-batch/', en: '/en/python-journal-cli-4-asyncio/' },
	{ fr: '/projet-av-journal-5-typing-mypy/', en: '/en/python-journal-cli-5-typing-mypy/' },
	{ fr: '/projet-av-journal-6-package-pyproject/', en: '/en/python-journal-cli-6-package/' },
	{ fr: '/projet-inter-agenda-1-cahier-des-charges/', en: '/en/python-planner-cli-1-brief/' },
	{ fr: '/projet-inter-agenda-2-donnees-pathlib/', en: '/en/python-planner-cli-2-pathlib/' },
	{ fr: '/projet-inter-agenda-3-modele-poo/', en: '/en/python-planner-cli-3-model/' },
	{ fr: '/projet-inter-agenda-4-tests-pytest/', en: '/en/python-planner-cli-4-pytest/' },
	{ fr: '/projet-inter-agenda-5-cli-argparse/', en: '/en/python-planner-cli-5-argparse/' },
	{ fr: '/projet-inter-agenda-6-livraison-extensions/', en: '/en/python-planner-cli-6-shipping/' },
	{ fr: '/python-bataille-navale-1-cahier-des-charges/', en: '/en/python-battleship-1-brief/' },
	{ fr: '/python-bataille-navale-2-grille-et-affichage/', en: '/en/python-battleship-2-grid-display/' },
	{ fr: '/python-bataille-navale-4-tirs-et-marques/', en: '/en/python-battleship-4-shots/' },
	{ fr: '/serie-capteur-ultrason-mbot-1-mesurer-distance/', en: '/en/mbot-ultrasonic-1-measure-distance/' },
	{ fr: '/serie-capteur-ultrason-mbot-2-radar-recul-paliers/', en: '/en/mbot-ultrasonic-2-distance-bands/' },
	{ fr: '/serie-capteur-ultrason-mbot-3-radar-recul-cadence-distance/', en: '/en/mbot-ultrasonic-3-parking-sensor/' },
	{ fr: '/atelier-stem-imprimante-3d-neuheiten-2026-2027/', en: '/en/stem-lab-3d-printer-2026-2027/' },
	{ fr: '/robot-educatif-codey-rocky-makeblock/', en: '/en/codey-rocky-makeblock/' },
	{ fr: '/calculateur-budget-robot-classe/', en: '/en/class-robot-budget-calculator/' },
	{ fr: '/outil-quel-robot-enfant/', en: '/en/which-educational-robot-by-age/' },
	{
		fr: '/quel-robot-educatif-choisir/',
		en: '/en/educational-robot-finder/',
		uk: '/uk/educational-robot-finder/',
		ca: '/ca/educational-robot-finder/',
		de: '/de/lernroboter-finder/',
		es: '/es/buscador-robot-educativo/',
		it: '/it/trova-robot-educativo/',
		nl: '/nl/educatieve-robot-kiezer/',
	},
	// Lot EN 4 (12/11/2026) : leçons Python restantes et guides d’achat.
	{ fr: '/python-av-typing-avance/', en: '/en/python-advanced-typing/' },
	{ fr: '/python-bataille-navale-3-placement-bateaux/', en: '/en/python-battleship-3-placing-ships/' },
	{ fr: '/python-av-asyncio/', en: '/en/python-advanced-asyncio/' },
	{ fr: '/python-bataille-navale-5-coule-et-victoire/', en: '/en/python-battleship-5-sunk-and-win/' },
	{ fr: '/deballage-et-premier-pas-du-robot-tale-bot-de-chez-matatalab/', en: '/en/matatalab-tale-bot-unboxing/' },
	{ fr: '/python-av-context-managers/', en: '/en/python-advanced-context-managers/' },
	{ fr: '/python-inter-regex-re/', en: '/en/python-intermediate-regex/' },
	{ fr: '/quel-robot-educatif-plus-de-1000-euros-guide-expert-2026/', en: '/en/educational-robot-over-1000/' },
	{ fr: '/quel-robot-educatif-entre-500-et-1000-euros-guide-2026/', en: '/en/educational-robot-500-1000/' },
	{ fr: '/python-inter-tests-qualite/', en: '/en/python-intermediate-tests/' },
	{ fr: '/prix-mbot-mbot2-ranger-comparatif-2026/', en: '/en/mbot-mbot2-ranger-prices-2026/' },
	{ fr: '/robot-programmable-scratch-lequel-choisir/', en: '/en/scratch-programmable-robot/' },
	{ fr: '/python-fonctions/', en: '/en/python-functions/' },
	{ fr: '/python-bataille-navale-6-jeu-complet/', en: '/en/python-battleship-6-complete-game/' },
	{ fr: '/python-boucles-for-while/', en: '/en/python-loops-for-while/' },
	{ fr: '/python-av-generateurs-iterateurs/', en: '/en/python-advanced-generators/' },
	{ fr: '/python-fichiers-texte/', en: '/en/python-text-files/' },
	{ fr: '/python-av-decorateurs-functools/', en: '/en/python-advanced-decorators/' },
	{ fr: '/quel-robot-educatif-autour-de-200-euros-guide-2026/', en: '/en/educational-robot-around-200/' },
	{ fr: '/python-inter-poo-classes/', en: '/en/python-intermediate-classes/' },
	{ fr: '/python-erreurs-debogage/', en: '/en/python-errors-and-debugging/' },
	{ fr: '/c-arduino-boucles-timing/', en: '/en/arduino-c-loops-and-timing/' },
	{ fr: '/python-listes-et-chaines/', en: '/en/python-lists-and-strings/' },
	{ fr: '/robot-educatif-sans-ecran-guide/', en: '/en/screen-free-educational-robots/' },
	{ fr: '/python-inter-venv-pip/', en: '/en/python-intermediate-venv-pip/' },
	{ fr: '/quel-robot-acheter-enfant-6-ans-guide-achat/', en: '/en/educational-robot-age-6/' },
	{ fr: '/python-variables-affichage/', en: '/en/python-variables-and-print/' },
	{ fr: '/robot-moins-de-50-euros/', en: '/en/educational-robot-under-50/' },
	{ fr: '/robot-pedagogique-ecole/', en: '/en/robots-for-school/' },
	{ fr: '/kit-robotique-adulte-debutant/', en: '/en/robotics-kit-for-adult-beginners/' },
	// Lot EN 5 : derniers guides du blog + parcours.
	{ fr: '/robot-programmable-python/', en: '/en/best-python-programmable-robot/' },
	{ fr: '/equiper-classe-robots-budget-packs-2026/', en: '/en/equip-a-classroom-robot-packs-2026/' },
	{ fr: '/python-inter-modules-imports/', en: '/en/python-intermediate-modules/' },
	{ fr: '/alternatives-lego-spike-comparatif-2026/', en: '/en/lego-spike-alternatives-2026/' },
	{ fr: '/kit-raspberry-pi-5-complet/', en: '/en/raspberry-pi-5-complete-kit/' },
	{ fr: '/cadeau-robot-enfant-8-ans/', en: '/en/robot-gift-for-an-8-year-old/' },
	{ fr: '/robots-technologie-college-guide/', en: '/en/robots-for-middle-school-technology/' },
	{ fr: '/cadeau-robot-enfant-10-ans/', en: '/en/robot-gift-for-a-10-year-old/' },
	{ fr: '/cadeau-geek-ado-programmation/', en: '/en/programming-gifts-for-teens/' },
	{ fr: '/programmation/', en: '/en/learn-to-code/' },
	{ fr: '/programmation/python/', en: '/en/python-course/' },
	{ fr: '/programmation/python-intermediaire/', en: '/en/python-intermediate-course/' },
	{ fr: '/programmation/python-avance/', en: '/en/python-advanced-course/' },
	{ fr: '/programmation/pendu/', en: '/en/python-hangman-course/' },
	{ fr: '/programmation/bataille-navale/', en: '/en/python-battleship-course/' },
	{ fr: '/programmation/carnet-todo/', en: '/en/python-todo-course/' },
	{ fr: '/programmation/projet-python-avance-journal/', en: '/en/python-journal-course/' },
	{ fr: '/programmation/projet-python-intermediaire-agenda/', en: '/en/python-planner-course/' },
];

function fusionnerPaires(paires, ajouts) {
	const out = paires.map((p) => ({ ...p }));
	for (const a of ajouts) {
		const p = out.find((x) => Object.entries(a).some(([k, v]) => v && x[k] === v));
		if (!p) out.push({ ...a });
		else for (const [k, v] of Object.entries(a)) if (!p[k]) p[k] = v;
	}
	return out;
}

// LANG_PAIRS est construit après EN/DE/IT/ES_PAGES (voir fin de fichier).
// Pages /en/ publiées (cartes accueil, menu latéral).
export const EN_PAGES = [
	{ href: '/en/black-friday/', fr: '/black-friday/', title: 'Black Friday 2026: educational robots and smart home' },
	{ href: '/en/educational-robot-christmas-gifts-2026/', fr: '/robot-educatif-cadeau-noel-2026/', title: 'Educational robot Christmas gifts 2026' },
	{ href: '/en/best-programmable-robot-for-kids/', fr: '/meilleur-robot-programmable-enfant-2026/', title: 'Best programmable robot for kids: how to choose by age' },
	{ href: '/en/robotics-equipment-for-renters/', fr: '/equipement-robotique-locataire/', title: 'Robotics equipment for renters, without a workshop' },
	{ href: '/en/arduino-robot-kit-for-kids/', fr: '/meilleur-robot-educatif-arduino-kit-choisir/', title: 'Arduino robot kit for kids: how to choose' },
	{ href: '/en/osoyoo-sport-car-v1-unboxing/', fr: '/unboxing-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0 unboxing: rechargeable battery and 6 free lessons' },
	{ href: '/en/osoyoo-sport-car-v1-assembly-wiring/', fr: '/assemblage-branchement-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: assembly and wiring' },
	{ href: '/en/osoyoo-sport-car-v1-getting-started/', fr: '/utilisation-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: getting started and steering test' },
	{ href: '/en/joy-pi-note-2-raspberry-pi-5-unboxing/', fr: '/unboxing-joy-pi-note-2-raspberry-pi-5/', title: 'Joy-Pi Note II unboxing: 8 GB Raspberry Pi 5, sensors and accessories' },
	{ href: '/en/raspberry-pi-3-vs-4-vs-5/', fr: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', title: 'Raspberry Pi 3 vs 4 vs 5: which one to buy' },
	{ href: '/en/raspberry-pi-5-which-ram/', fr: '/raspberry-pi-5-quelle-version-memoire-acheter/', title: 'Raspberry Pi 5: 2GB, 4GB, 8GB or 16GB?' },
	{ href: '/en/install-mblock-5-windows/', fr: '/installer-mblock-5-sous-windows-10/', title: 'How to install mBlock 5 on Windows 10 and 11' },
	{ href: '/en/scratch-activity-square/', fr: '/activite-scratch-le-carre/', title: 'How to draw a square in Scratch' },
	{ href: '/en/connect-four-python/', fr: '/programmation/puissance-4/', title: 'Connect Four in Python, six chapters' },
	{ href: '/en/smart-home/getting-started/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Smart home for beginners (UK & US): where to start' },
	{ href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/', fr: '/domotique/home-assistant-green-vs-raspberry-pi-5/', title: 'Home Assistant Green vs Raspberry Pi 5' },
	{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', fr: '/domotique/meilleur-dongle-zigbee-home-assistant/', title: 'Best Zigbee dongle for Home Assistant' },
	{ href: '/en/smart-home/smart-plugs-uk-us/', fr: '/domotique/prise-connectee-zigbee-home-assistant/', title: 'Smart plugs for the UK and US' },
	{ href: '/en/mbot-vs-mbot2/', fr: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/', title: 'mBot vs mBot2: differences and which to buy' },
	{ href: '/en/mbot-vs-codey-rocky/', fr: '/mbot-vs-codey-rocky-comparatif/', title: 'mBot vs Codey Rocky' },
	{ href: '/en/first-mbot-program/', fr: '/mon-premier-programme-mbot/', title: 'Your first mBot program in mBlock 5' },
	{ href: '/en/mblock-bluetooth-troubleshooting/', fr: '/mblock-bluetooth-erreurs-frequentes-depannage/', title: 'mBlock Bluetooth troubleshooting' },
	{ href: '/en/arduino/', fr: '/c-arduino-environnement-structure-sketch/', title: 'Arduino C course (3 lessons)' },
	{ href: '/en/brands/', fr: '/marques/', title: 'Our brand pages' },
	{ href: '/en/smart-home/matter-1-6-new-features-nfc-setup/', fr: '/domotique/matter-1-6-nouveautes-nfc-maison-connectee/', title: 'Matter 1.6 (17 June 2026): NFC pairing, multi-admin and your smart home' },
	{ href: '/en/smart-home/home-assistant-2026-10-matter-reolink-tuya-batteries/', fr: '/domotique/home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries/', title: 'Home Assistant 2026.10 (7 Oct 2026): Matter, Reolink, Tuya local and batteries' },
	{ href: '/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/', fr: '/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/', title: 'Smart home 2027: Home Assistant vs Homey vs Jeedom vs Alexa' },
	{ href: '/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/', fr: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/', title: 'Matter, Thread, Zigbee or Wi-Fi in 2027: differences and which to choose' },
	{ href: '/en/smart-home/smart-home-trends-2027-ces-mmwave-local-ai-energy/', fr: '/domotique/tendances-domotique-2027-ces-mmwave-ia-locale-energie-sans-abonnement/', title: 'Smart home trends 2027: CES, mmWave, local AI and energy without subscriptions' },
	{ href: '/en/smart-home/homey-pro-unboxing-setup/', fr: '/domotique/test-homey-pro-deballage-installation/', title: 'Homey Pro review: unboxing and setup (part 1)' },
	{ href: '/en/smart-home/garage-door-nodon-relay-homey/', fr: '/domotique/porte-garage-connectee-nodon-homey/', title: 'Connected garage door: NodOn relay and Homey Pro' },
	{ href: '/en/smart-home/electrohobby-esp32-kit-unboxing/', fr: '/domotique/unboxing-kit-electrohobby-esp32/', title: 'ElectroHobby.es kit unboxing: 2 ESP32 DevKit boards and sensors (gifted)' },
	{ href: '/en/smart-home/ai-agent-homey-api-key-advanced-flow/', fr: '/domotique/agent-ia-homey-cle-api-advanced-flow/', title: 'An AI agent builds my Homey Advanced Flows with an API key' },

	{ href: '/en/smart-home/gmktec-m6-ultra-home-assistant-server/', fr: '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/', title: 'GMKtec M6 Ultra as a home-automation server: Home Assistant, Homey and a local voice assistant' },
	{ href: '/en/smart-home/heatzy-pilote-pro-review-pilot-wire-homey/', fr: '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/', title: 'Heatzy Pilote Pro review: pilot-wire installation and control with Homey Pro' },
	{ href: '/en/sajuworlds-review-ai-game-maker-kids/', fr: '/test-avis-sajuworlds-createur-jeux-ia-enfants/', title: 'SajuWorlds review: AI game maker for kids (hands-on test)' },
	{ href: '/en/arduino-alvik-unboxing-setup/', fr: '/deballage-arduino-alvik-mise-en-route/', title: 'Arduino Alvik unboxing: touch pad, battery and first steps (part 1)' },

];
// Pages /de/ publiées (cartes accueil, menu latéral).
export const DE_PAGES = [
	{ href: '/de/black-friday/', fr: '/black-friday/', title: 'Black Friday 2026: Lernroboter und Smart Home' },
	{ href: '/de/lernroboter-weihnachtsgeschenke-2026/', fr: '/robot-educatif-cadeau-noel-2026/', title: 'Lernroboter zu Weihnachten 2026: Geschenk-Tipps' },
	{ href: '/de/bester-programmierbarer-roboter-fuer-kinder/', fr: '/meilleur-robot-programmable-enfant-2026/', title: 'Bester programmierbarer Roboter für Kinder: Auswahl nach Alter' },
	{ href: '/de/robotik-ausruestung-fuer-mieter/', fr: '/equipement-robotique-locataire/', title: 'Robotik-Ausrüstung für Mieter, ohne Werkstatt' },
	{ href: '/de/arduino-roboter-bausatz-fuer-kinder/', fr: '/meilleur-robot-educatif-arduino-kit-choisir/', title: 'Arduino-Roboterbausatz für Kinder: so wählen Sie' },
	{ href: '/de/osoyoo-sport-car-v1-auspacken/', fr: '/unboxing-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0 ausgepackt: Akku inklusive und 6 kostenlose Lektionen' },
	{ href: '/de/osoyoo-sport-car-v1-zusammenbau-anschluss/', fr: '/assemblage-branchement-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: Zusammenbau und Anschluss' },
	{ href: '/de/osoyoo-sport-car-v1-inbetriebnahme/', fr: '/utilisation-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: Inbetriebnahme und Lenkungstest' },
	{ href: '/de/joy-pi-note-2-raspberry-pi-5-auspacken/', fr: '/unboxing-joy-pi-note-2-raspberry-pi-5/', title: 'Joy-Pi Note II ausgepackt: Raspberry Pi 5 mit 8 GB, Sensoren und Zubehör' },
	{ href: '/de/raspberry-pi-3-vs-4-vs-5/', fr: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', title: 'Raspberry Pi 3 vs 4 vs 5: welchen kaufen?' },
	{ href: '/de/raspberry-pi-5-welcher-ram/', fr: '/raspberry-pi-5-quelle-version-memoire-acheter/', title: 'Raspberry Pi 5: 2 GB, 4 GB, 8 GB oder 16 GB?' },
	{ href: '/de/mblock-5-installieren-windows/', fr: '/installer-mblock-5-sous-windows-10/', title: 'mBlock 5 unter Windows 10 und 11 installieren' },
	{ href: '/de/smart-home/einstieg/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Smart Home für Einsteiger: wo anfangen?' },
	{ href: '/de/smart-home/home-assistant-green-vs-raspberry-pi-5/', fr: '/domotique/home-assistant-green-vs-raspberry-pi-5/', title: 'Home Assistant Green vs Raspberry Pi 5' },
	{ href: '/de/smart-home/bester-zigbee-stick-home-assistant/', fr: '/domotique/meilleur-dongle-zigbee-home-assistant/', title: 'Bester Zigbee-Stick für Home Assistant' },
	{ href: '/de/smart-home/smarte-steckdosen/', fr: '/domotique/prise-connectee-zigbee-home-assistant/', title: 'Smarte Steckdosen (Schuko) für Home Assistant' },
	{ href: '/de/mbot-vs-mbot2/', fr: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/', title: 'mBot vs mBot2: Unterschiede' },
	{ href: '/de/mbot-vs-codey-rocky/', fr: '/mbot-vs-codey-rocky-comparatif/', title: 'mBot vs Codey Rocky' },
	{ href: '/de/erstes-mbot-programm/', fr: '/mon-premier-programme-mbot/', title: 'Das erste mBot-Programm in mBlock 5' },
	{ href: '/de/mblock-bluetooth-probleme/', fr: '/mblock-bluetooth-erreurs-frequentes-depannage/', title: 'mBlock-Bluetooth-Probleme lösen' },
	{ href: '/de/arduino/', fr: '/c-arduino-environnement-structure-sketch/', title: 'Arduino-C-Kurs (3 Lektionen)' },
	{ href: '/de/marken/', fr: '/marques/', title: 'Unsere Markenseiten' },
	{ href: '/de/smart-home/matter-1-6-neue-funktionen-nfc-einrichtung/', fr: '/domotique/matter-1-6-nouveautes-nfc-maison-connectee/', title: 'Matter 1.6 (17. Juni 2026): NFC, Multi-Admin und Auswirkungen auf Smart Home' },
	{ href: '/de/smart-home/home-assistant-2026-10-matter-reolink-tuya-batterien/', fr: '/domotique/home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries/', title: 'Home Assistant 2026.10 (7. Okt. 2026): Matter, Reolink, Tuya lokal, Batterien' },
	{ href: '/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/', fr: '/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/', title: 'Smart Home 2027: Home Assistant, Homey, Jeedom oder Alexa im Vergleich' },
	{ href: '/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/', fr: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/', title: 'Matter, Thread, Zigbee oder Wi-Fi 2027: Unterschiede und Protokollwahl' },
	{ href: '/de/smart-home/smart-home-trends-2027-ces-mmwave-lokale-ki-energie/', fr: '/domotique/tendances-domotique-2027-ces-mmwave-ia-locale-energie-sans-abonnement/', title: 'Smart-Home-Trends 2027: CES, mmWave, lokale KI und Energie ohne Abo' },
	{ href: '/de/smart-home/homey-pro-auspacken-einrichtung/', fr: '/domotique/test-homey-pro-deballage-installation/', title: 'Homey Pro im Test: Auspacken und Einrichtung (Teil 1)' },
	{ href: '/de/smart-home/garagentor-nodon-relais-homey/', fr: '/domotique/porte-garage-connectee-nodon-homey/', title: 'Vernetztes Garagentor: NodOn-Relais und Homey Pro' },
	{ href: '/de/smart-home/erste-smart-home-automatisierungen/', fr: '/domotique/premieres-automatisations-domotique/', title: 'Erste Smart-Home-Automatisierungen' },
	{ href: '/de/smart-home/erste-smart-home-geraete-kaufen/', fr: '/domotique/premiers-appareils-domotique-acheter/', title: 'Erste Smart-Home-Geräte kaufen' },
	{ href: '/de/smart-home/garagentor-vernetzt/', fr: '/domotique/projets/porte-garage-connectee/', title: 'Garagentor vernetzen' },
	{ href: '/de/smart-home/smart-home-anfaengerfehler-faq/', fr: '/domotique/erreurs-debutant-domotique-faq/', title: 'Smart-Home-Anfängerfehler (FAQ)' },
	{ href: '/de/smart-home/einstieg/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Smart Home Einstieg: kompletter Leitfaden' },
	{ href: '/de/smart-home/smart-home-glossar/', fr: '/domotique/glossaire-domotique/', title: 'Smart-Home-Glossar' },
	{ href: '/de/smart-home/welche-smart-home-zentrale-fuer-einsteiger/', fr: '/domotique/quelle-box-domotique-choisir-debutant/', title: 'Welche Smart-Home-Zentrale für Einsteiger?' },
	{ href: '/de/lernroboter-4-jahre/', fr: '/robot-enfant-4-ans/', title: 'Lernroboter ab 4 Jahren' },
	{ href: '/de/lernroboter-5-jahre/', fr: '/quel-robot-acheter-enfant-5-ans-guide-achat/', title: 'Lernroboter ab 5 Jahren' },
	{ href: '/de/lernroboter-6-jahre/', fr: '/quel-robot-acheter-enfant-6-ans-guide-achat/', title: 'Lernroboter ab 6 Jahren' },
	{ href: '/de/lernroboter-7-jahre/', fr: '/quel-robot-acheter-enfant-7-ans-guide-achat/', title: 'Lernroboter ab 7 Jahren' },
	{ href: '/de/lernroboter-8-jahre/', fr: '/quel-robot-acheter-enfant-8-ans-guide-achat/', title: 'Lernroboter ab 8 Jahren' },
	{ href: '/de/lernroboter-10-jahre/', fr: '/quel-robot-acheter-enfant-10-ans-guide-achat/', title: 'Lernroboter ab 10 Jahren' },
	{ href: '/de/lernroboter-12-jahre/', fr: '/quel-robot-acheter-enfant-12-ans-guide-achat/', title: 'Lernroboter ab 12 Jahren' },
	{ href: '/de/lernroboter-14-jahre/', fr: '/robot-programmable-14-ans-ado/', title: 'Lernroboter ab 14 Jahren' },
	{ href: '/de/bildungsroboter-2026-2027-kalender-kaufberater/', fr: '/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/', title: 'Bildungsroboter 2026–2027' },
	{ href: '/de/lego-education-computer-science-ai-2026-spike-prime-alternativen/', fr: '/lego-education-computer-science-ai-2026-alternatives-spike-prime/', title: 'LEGO SPIKE Alternativen' },
	{ href: '/de/sphero-blueprint-robotics-test-modularer-roboter/', fr: '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/', title: 'Sphero Blueprint Test' },
	{ href: '/de/sajuworlds-test-ki-spielemacher-kinder/', fr: '/test-avis-sajuworlds-createur-jeux-ia-enfants/', title: 'SajuWorlds Test: KI-Spielemacher für Kinder' },
	{ href: '/de/arduino-alvik-auspacken-einrichtung/', fr: '/deballage-arduino-alvik-mise-en-route/', title: 'Arduino Alvik ausgepackt: Touch-Pad, Akku und erste Schritte (Teil 1)' },
	{ href: '/de/thymio-3-test-preis-vs-mbot2/', fr: '/thymio-3-avis-prix-vs-mbot2/', title: 'Thymio 3 vs mBot2' },
	{ href: '/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen/', fr: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', title: 'mBot3 Gerüchte' },

	{ href: '/de/scratch-schule-zuhause-einstieg/', fr: '/scratch-ecole-maison-par-ou-commencer/', title: 'Scratch Schule und Zuhause: Einstieg' },
	{ href: '/de/10-kostenlose-mbot-klassenprojekte/', fr: '', title: '10 kostenlose mBot-Klassenprojekte' },
	{ href: '/de/arduino-c-funktionen-best-practices/', fr: '/c-arduino-fonctions-modularite-bonnes-pratiques/', title: 'Arduino C: Funktionen und Best Practices' },
	{ href: '/de/arduino-c/', fr: '/programmation/arduino-c/', title: 'Arduino C für Einsteiger' },
	{ href: '/de/bester-lernroboter-2026/', fr: '/quel-robot-educatif-choisir-2026/', title: 'Bester Lernroboter 2026' },
	{ href: '/de/erste-schritte-mblock-5/', fr: '', title: 'Erste Schritte mit mBlock 5' },
	{ href: '/de/lernroboter-200-500-euro/', fr: '', title: 'Lernroboter zwischen 200 und 500 €' },
	{ href: '/de/makeblock-cyberpi-ueberblick/', fr: '/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/', title: 'Makeblock CyberPi im Überblick' },
	{ href: '/de/matatalab-tale-bot-lernroboter/', fr: '/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/', title: 'Matatalab Tale-Bot Lernroboter' },
	{ href: '/de/mblock-5-kostenlos-herunterladen/', fr: '/telecharger-mblock-5-gratuit-guide-2026/', title: 'mBlock 5 kostenlos herunterladen' },
	{ href: '/de/mblock-online-ohne-installation/', fr: '/mblock-en-ligne-programmer-sans-installer/', title: 'mBlock online ohne Installation' },
	{ href: '/de/mblock-software-welche-waehlen/', fr: '', title: 'mBlock-Software: welche Version wählen?' },
	{ href: '/de/mblock-vs-scratch/', fr: '', title: 'mBlock vs Scratch' },
	{ href: '/de/mbot-aktivitaet-einbruchmelder/', fr: '', title: 'mBot-Aktivität: Einbruchmelder' },
	{ href: '/de/mbot-aktivitaet-entfernung-messen/', fr: '/activite-mbot-mesurer-des-distances/', title: 'mBot-Aktivität: Entfernung messen' },
	{ href: '/de/mbot-aktivitaet-leds-blinken/', fr: '/activite-mbot-faire-clignoter-les-leds/', title: 'mBot-Aktivität: LEDs blinken lassen' },
	{ href: '/de/mbot-aktivitaet-text-scrollen/', fr: '/activite-mbot-faire-defiler-un-texte/', title: 'mBot-Aktivität: Text scrollen' },
	{ href: '/de/mbot-bloecke-installieren/', fr: '', title: 'Zusatzblöcke für mBot installieren' },
	{ href: '/de/mbot-ein-stunden-projekte/', fr: '', title: 'mBot-Projekte für eine Stunde' },
	{ href: '/de/mbot-mein-erster-lernroboter/', fr: '/mbot-mon-premier-robot-educatif/', title: 'mBot: mein erster Lernroboter' },
	{ href: '/de/mbot-test-kaufen/', fr: '/mbot-avis-faut-il-acheter-pour-un-enfant/', title: 'mBot kaufen: Testbericht' },
	{ href: '/de/mbot-ultraschall-4-langsamer-stopp/', fr: '/serie-capteur-ultrason-mbot-4-ralentir-sarreter-obstacle/', title: 'mBot Ultraschall: langsamer Stopp' },
	{ href: '/de/mbot-vs-lego-roboter/', fr: '/mbot-vs-lego-robot-lequel-est-le-meilleur/', title: 'mBot vs LEGO-Roboter' },
	{ href: '/de/mbot-zubehoer-einstieg/', fr: '', title: 'mBot-Zubehör für Einsteiger' },
	{ href: '/de/python-datentypen-eingabe/', fr: '/python-types-et-saisie/', title: 'Python: Datentypen und Eingabe' },
	{ href: '/de/python-mini-terminalspiel/', fr: '/python-mini-jeu-terminal/', title: 'Python-Mini-Terminalspiel' },
	{ href: '/de/python-packaging-pyproject/', fr: '/python-av-packaging-pyproject/', title: 'Python-Packaging mit pyproject.toml' },
	{ href: '/de/python-pathlib/', fr: '/python-inter-pathlib/', title: 'Python pathlib' },
	{ href: '/de/raspberry-pi-3-erste-schritte/', fr: '/mise-en-route-raspberry-pi-3-modele-b/', title: 'Raspberry Pi 3: erste Schritte' },
	{ href: '/de/raspberry-pi-4-welcher-ram/', fr: '/raspberry-pi-4-quelle-version-memoire-acheter/', title: 'Raspberry Pi 4: welcher RAM?' },
	{ href: '/de/scratch-aktivitaet-quadrat/', fr: '/activite-scratch-le-carre/', title: 'Scratch-Aktivität: Quadrat zeichnen' },
	{ href: '/de/vier-gewinnt-python/', fr: '/programmation/puissance-4/', title: 'Vier gewinnt in Python, sechs Kapitel' },
	{ href: '/de/smart-home/electrohobby-esp32-kit-auspacken/', fr: '/domotique/unboxing-kit-electrohobby-esp32/', title: 'ElectroHobby.es-Kit ausgepackt: 2 ESP32-DevKit und Sensoren (Geschenk der Marke)' },
	{ href: '/de/smart-home/ki-agent-homey-api-schluessel-advanced-flow/', fr: '/domotique/agent-ia-homey-cle-api-advanced-flow/', title: 'Ein KI-Agent erstellt meine Homey Advanced Flows per API-Schlüssel' },
	{ href: '/de/smart-home/gmktec-m6-ultra-home-assistant-server/', fr: '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/', title: 'GMKtec M6 Ultra als Smart-Home-Server: Home Assistant, Homey und lokaler Sprachassistent' },
	{ href: '/de/smart-home/heatzy-pilote-pro-test-steuerdraht-homey/', fr: '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/', title: 'Heatzy Pilote Pro im Test: Montage am Steuerdraht und Steuerung mit Homey Pro' },

];
// Pages /it/ publiées.
export const IT_PAGES = [
	{ href: '/it/black-friday/', fr: '/black-friday/', title: 'Black Friday 2026: robot educativi e domotica' },
	{ href: '/it/regalo-natale-robot-educativo-2026/', fr: '/robot-educatif-cadeau-noel-2026/', title: 'Regalo Natale 2026: robot educativi programmabili' },
	{ href: '/it/miglior-robot-programmabile-per-bambini/', fr: '/meilleur-robot-programmable-enfant-2026/', title: 'Miglior robot programmabile per bambini: come scegliere per età' },
	{ href: '/it/attrezzatura-robotica-per-inquilini/', fr: '/equipement-robotique-locataire/', title: 'Attrezzatura robotica per inquilini, senza laboratorio' },
	{ href: '/it/kit-robot-arduino-per-bambini/', fr: '/meilleur-robot-educatif-arduino-kit-choisir/', title: 'Kit robot Arduino per bambini: come sceglierlo' },
	{ href: '/it/unboxing-osoyoo-sport-car-v1/', fr: '/unboxing-osoyoo-sport-car-v1-arduino/', title: 'Unboxing OSOYOO Sport Car V1.0: batteria inclusa e 6 lezioni gratuite' },
	{ href: '/it/assemblaggio-collegamento-osoyoo-sport-car-v1/', fr: '/assemblage-branchement-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: assemblaggio e collegamento' },
	{ href: '/it/utilizzo-osoyoo-sport-car-v1/', fr: '/utilisation-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: presa in mano e test dello sterzo' },
	{ href: '/it/unboxing-joy-pi-note-2-raspberry-pi-5/', fr: '/unboxing-joy-pi-note-2-raspberry-pi-5/', title: 'Unboxing Joy-Pi Note II: Raspberry Pi 5 da 8 GB, sensori e accessori' },
	{ href: '/it/raspberry-pi-3-vs-4-vs-5/', fr: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', title: 'Raspberry Pi 3 vs 4 vs 5: quale comprare?' },
	{ href: '/it/domotica/come-iniziare/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Domotica per principianti: da dove iniziare' },
	{ href: '/it/domotica/home-assistant-green-vs-raspberry-pi-5/', fr: '/domotique/home-assistant-green-vs-raspberry-pi-5/', title: 'Home Assistant Green vs Raspberry Pi 5' },
	{ href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/', fr: '/domotique/meilleur-dongle-zigbee-home-assistant/', title: 'Miglior chiavetta Zigbee per Home Assistant' },
	{ href: '/it/domotica/prese-smart/', fr: '/domotique/prise-connectee-zigbee-home-assistant/', title: "Prese smart per Home Assistant in Italia" },
	{ href: '/it/shelly-gen4-quale-modulo-scegliere/', fr: '', title: 'Shelly Gen4: quale modulo scegliere per la domotica' },
	{ href: '/it/marchi/', fr: '/marques/', title: 'Le nostre pagine marchio' },
	{ href: '/it/domotica/matter-1-6-novita-nfc-smart-home/', fr: '/domotique/matter-1-6-nouveautes-nfc-maison-connectee/', title: 'Matter 1.6 (17 giugno 2026): NFC, multi-admin e casa intelligente' },
	{ href: '/it/domotica/home-assistant-2026-10-matter-reolink-tuya-batterie/', fr: '/domotique/home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries/', title: 'Home Assistant 2026.10 (7 ott 2026): Matter, Reolink, Tuya locale e batterie' },
	{ href: '/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa/', fr: '/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/', title: 'Casa intelligente 2027: confronto Home Assistant, Homey, Jeedom e Alexa' },
	{ href: '/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/', fr: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/', title: 'Matter, Thread, Zigbee o Wi-Fi nel 2027: differenze e quale protocollo scegliere' },
	{ href: '/it/domotica/tendenze-domotica-2027-ces-mmwave-ia-locale-energia/', fr: '/domotique/tendances-domotique-2027-ces-mmwave-ia-locale-energie-sans-abonnement/', title: 'Tendenze domotica 2027: CES, mmWave, IA locale ed energia senza abbonamento' },
	{ href: '/it/domotica/test-homey-pro-unboxing-installazione/', fr: '/domotique/test-homey-pro-deballage-installation/', title: 'Prova Homey Pro: unboxing e installazione (parte 1)' },
	{ href: '/it/domotica/porta-garage-rele-nodon-homey/', fr: '/domotique/porte-garage-connectee-nodon-homey/', title: 'Porta del garage connessa: relè NodOn e Homey Pro' },
	{ href: '/it/domotica/errori-principianti-domotica-faq/', fr: '/domotique/erreurs-debutant-domotique-faq/', title: 'Errori principianti domotica (FAQ)' },
	{ href: '/it/domotica/glossario-domotica/', fr: '/domotique/glossaire-domotique/', title: 'Glossario domotica' },
	{ href: '/it/domotica/come-iniziare/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Iniziare domotica: guida completa' },
	{ href: '/it/domotica/porta-garage-connessa/', fr: '/domotique/projets/porte-garage-connectee/', title: 'Porta garage connessa' },
	{ href: '/it/domotica/prime-automazioni-domotica/', fr: '/domotique/premieres-automatisations-domotique/', title: 'Prime automazioni domotica' },
	{ href: '/it/domotica/primi-dispositivi-domotica-da-comprare/', fr: '/domotique/premiers-appareils-domotique-acheter/', title: 'Primi dispositivi domotica da comprare' },
	{ href: '/it/domotica/quale-box-domotica-per-principianti/', fr: '/domotique/quelle-box-domotique-choisir-debutant/', title: 'Quale box domotica per principianti' },
	{ href: '/it/domotica/robot-lavapavimenti-stazione-autopulente/', fr: '/domotique/robot-laveur-serpilliere-station-autonettoyante/', title: 'Robot lavapavimenti e stazioni' },
	{ href: '/it/robot-programmabile-4-anni/', fr: '/robot-enfant-4-ans/', title: 'Robot programmabile 4 anni' },
	{ href: '/it/robot-programmabile-5-anni/', fr: '/quel-robot-acheter-enfant-5-ans-guide-achat/', title: 'Robot programmabile 5 anni' },
	{ href: '/it/robot-programmabile-6-anni/', fr: '/quel-robot-acheter-enfant-6-ans-guide-achat/', title: 'Robot programmabile 6 anni' },
	{ href: '/it/robot-programmabile-7-anni/', fr: '/quel-robot-acheter-enfant-7-ans-guide-achat/', title: 'Robot programmabile 7 anni' },
	{ href: '/it/robot-programmabile-8-anni/', fr: '/quel-robot-acheter-enfant-8-ans-guide-achat/', title: 'Robot programmabile 8 anni' },
	{ href: '/it/robot-programmabile-10-anni/', fr: '/quel-robot-acheter-enfant-10-ans-guide-achat/', title: 'Robot programmabile 10 anni' },
	{ href: '/it/robot-programmabile-12-anni/', fr: '/quel-robot-acheter-enfant-12-ans-guide-achat/', title: 'Robot programmabile 12 anni' },
	{ href: '/it/robot-programmabile-14-anni/', fr: '/robot-programmable-14-ans-ado/', title: 'Robot programmabile 14 anni' },
	{ href: '/it/lego-education-computer-science-ai-2026-alternative-spike-prime/', fr: '/lego-education-computer-science-ai-2026-alternatives-spike-prime/', title: 'LEGO SPIKE alternative' },
	{ href: '/it/sphero-blueprint-robotics-recensione-robot-modulare/', fr: '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/', title: 'Sphero Blueprint recensione' },
	{ href: '/it/sajuworlds-recensione-creatore-giochi-ia-bambini/', fr: '/test-avis-sajuworlds-createur-jeux-ia-enfants/', title: 'Recensione SajuWorlds: creatore di giochi IA' },
	{ href: '/it/unboxing-arduino-alvik-messa-in-servizio/', fr: '/deballage-arduino-alvik-mise-en-route/', title: 'Unboxing Arduino Alvik: touch pad, batteria e primi passi (parte 1)' },
	{ href: '/it/thymio-3-recensione-prezzo-vs-mbot2/', fr: '/thymio-3-avis-prix-vs-mbot2/', title: 'Thymio 3 vs mBot2' },
	{ href: '/it/mbot3-data-uscita-voci-mbot2-rover-alternative/', fr: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', title: 'mBot3: voci e alternative' },
	{ href: '/it/robot-educativi-2026-2027-calendario-guida-acquisto/', fr: '/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/', title: 'Robot educativi 2026–2027' },

	{ href: '/it/10-progetti-mbot-gratis-classe/', fr: '', title: '10 progetti mbot gratis classe' },
	{ href: '/it/accessori-mbot-da-dove-iniziare/', fr: '', title: 'Accessori mbot da dove iniziare' },
	{ href: '/it/arduino-c-funzioni-buone-pratiche/', fr: '/c-arduino-fonctions-modularite-bonnes-pratiques/', title: 'Arduino c funzioni buone pratiche' },
	{ href: '/it/arduino-c/', fr: '/programmation/arduino-c/', title: 'Arduino c' },
	{ href: '/it/attivita-mbot-far-lampeggiare-led/', fr: '/activite-mbot-faire-clignoter-les-leds/', title: 'Attività mBot: far lampeggiare i LED' },
	{ href: '/it/attivita-mbot-far-scorrere-testo/', fr: '/activite-mbot-faire-defiler-un-texte/', title: 'Attività mBot: testo scorrevole' },
	{ href: '/it/attivita-mbot-misurare-distanze/', fr: '/activite-mbot-mesurer-des-distances/', title: 'Attività mBot: misurare le distanze' },
	{ href: '/it/attivita-mbot-rilevatore-intrusione/', fr: '', title: 'Attività mBot: rilevatore di intrusione' },
	{ href: '/it/attivita-scratch-il-quadrato/', fr: '/activite-scratch-le-carre/', title: 'Attività Scratch: disegnare un quadrato' },
	{ href: '/it/forza-quattro-python/', fr: '/programmation/puissance-4/', title: 'Forza Quattro in Python, sei capitoli' },
	{ href: '/it/installare-blocchi-mbot/', fr: '', title: 'Installare blocchi mbot' },
	{ href: '/it/installare-mblock-5-windows/', fr: '', title: 'Installare mblock 5 windows' },
	{ href: '/it/makeblock-cyberpi-panoramica/', fr: '/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/', title: 'Makeblock cyberpi panoramica' },
	{ href: '/it/matatalab-tale-bot-robot-educativo/', fr: '/le-robot-tale-bot-de-chez-matatalab-un-outil-educatif-pour-enfants/', title: 'Matatalab tale bot robot educativo' },
	{ href: '/it/mblock-bluetooth-problemi/', fr: '/mblock-bluetooth-erreurs-frequentes-depannage/', title: 'mBlock Bluetooth: il mBot non si connette' },
	{ href: '/it/mblock-online-senza-installazione/', fr: '/mblock-en-ligne-programmer-sans-installer/', title: 'Mblock online senza installazione' },
	{ href: '/it/mblock-vs-scratch/', fr: '', title: 'Mblock vs scratch' },
	{ href: '/it/mbot-il-mio-primo-robot-educativo/', fr: '/mbot-mon-premier-robot-educatif/', title: 'Mbot il mio primo robot educativo' },
	{ href: '/it/mbot-recensione-vale-la-pena/', fr: '/mbot-avis-faut-il-acheter-pour-un-enfant/', title: 'Mbot recensione vale la pena' },
	{ href: '/it/mbot-ultrasuoni-4-rallentare-ostacolo/', fr: '/serie-capteur-ultrason-mbot-4-ralentir-sarreter-obstacle/', title: 'Mbot ultrasuoni 4 rallentare ostacolo' },
	{ href: '/it/mbot-vs-lego-robot/', fr: '/mbot-vs-lego-robot-lequel-est-le-meilleur/', title: 'mBot vs robot LEGO' },
	{ href: '/it/mbot-vs-mbot2/', fr: '/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/', title: 'mBot vs mBot2: differenze e quale comprare' },
	{ href: '/it/miglior-robot-educativo-2026/', fr: '/quel-robot-educatif-choisir-2026/', title: 'Miglior robot educativo 2026' },
	{ href: '/it/primi-passi-mblock-5/', fr: '', title: 'Primi passi mblock 5' },
	{ href: '/it/primo-programma-mbot/', fr: '', title: 'Primo programma mbot' },
	{ href: '/it/progetti-mbot-un-ora/', fr: '', title: 'Progetti mbot un ora' },
	{ href: '/it/python-mini-gioco-terminale/', fr: '/python-mini-jeu-terminal/', title: 'Python mini gioco terminale' },
	{ href: '/it/python-packaging-pyproject/', fr: '/python-av-packaging-pyproject/', title: 'Python packaging pyproject' },
	{ href: '/it/python-pathlib/', fr: '/python-inter-pathlib/', title: 'Python pathlib' },
	{ href: '/it/python-tipi-e-input/', fr: '/python-types-et-saisie/', title: 'Python tipi e input' },
	{ href: '/it/raspberry-pi-3-primi-passi/', fr: '/mise-en-route-raspberry-pi-3-modele-b/', title: 'Raspberry pi 3 primi passi' },
	{ href: '/it/raspberry-pi-4-quale-ram/', fr: '/raspberry-pi-4-quelle-version-memoire-acheter/', title: 'Raspberry Pi 4: quale RAM' },
	{ href: '/it/raspberry-pi-5-quale-ram/', fr: '/raspberry-pi-5-quelle-version-memoire-acheter/', title: 'Raspberry Pi 5: quale RAM' },
	{ href: '/it/robot-educativo-200-500-euro/', fr: '/quel-robot-educatif-entre-200-et-500-euros-guide-2026/', title: 'Robot educativi 200–500 €' },
	{ href: '/it/scaricare-mblock-5-gratis/', fr: '/telecharger-mblock-5-gratuit-guide-2026/', title: 'Scaricare mBlock 5 gratis' },
	{ href: '/it/scratch-scuola-casa-inizio/', fr: '/scratch-ecole-maison-par-ou-commencer/', title: 'Scratch scuola e casa' },
	{ href: '/it/software-mblock-quale-scegliere/', fr: '/logiciel-mblock-makeblock-mbot-quel-choisir/', title: 'Software mBlock: quale scegliere' },
	{ href: '/it/domotica/unboxing-kit-electrohobby-esp32/', fr: '/domotique/unboxing-kit-electrohobby-esp32/', title: 'Unboxing del kit ElectroHobby.es: 2 ESP32 DevKit e sensori (prodotto offerto)' },
	{ href: '/it/domotica/agente-ia-homey-chiave-api-advanced-flow/', fr: '/domotique/agent-ia-homey-cle-api-advanced-flow/', title: 'Un agente IA crea i miei Advanced Flow Homey con una chiave API' },
	{ href: '/it/domotica/test-gmktec-m6-ultra-server-domotica-home-assistant/', fr: '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/', title: 'GMKtec M6 Ultra come server di domotica: Home Assistant, Homey e assistente vocale locale' },
	{ href: '/it/domotica/test-heatzy-pilote-pro-filo-pilota-homey/', fr: '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/', title: 'Prova del Heatzy Pilote Pro: installazione su filo pilota e controllo con Homey Pro' },

];
// Pages /es/ publiées.
export const ES_PAGES = [
	{ href: '/es/black-friday/', fr: '/black-friday/', title: 'Black Friday 2026: robots educativos y domótica' },
	{ href: '/es/regalo-navidad-robot-educativo-2026/', fr: '/robot-educatif-cadeau-noel-2026/', title: 'Regalo Navidad 2026: robots educativos programables' },
	{ href: '/es/mejor-robot-programable-para-ninos/', fr: '/meilleur-robot-programmable-enfant-2026/', title: 'Mejor robot programable para niños: cómo elegir según la edad' },
	{ href: '/es/robot-educativo-menos-de-100-euros/', fr: '/robot-moins-de-100-euros/', title: 'Robot educativo menos de 100 €: guía 2026' },
	{ href: '/es/equipo-robotica-para-inquilinos/', fr: '/equipement-robotique-locataire/', title: 'Equipo de robótica para inquilinos: qué elegir sin taller' },
	{ href: '/es/kit-robot-arduino-para-ninos/', fr: '/meilleur-robot-educatif-arduino-kit-choisir/', title: 'Kit de robot Arduino para niños: cómo elegirlo' },
	{ href: '/es/unboxing-osoyoo-sport-car-v1/', fr: '/unboxing-osoyoo-sport-car-v1-arduino/', title: 'Unboxing OSOYOO Sport Car V1.0: batería incluida y 6 lecciones gratis' },
	{ href: '/es/montaje-conexion-osoyoo-sport-car-v1/', fr: '/assemblage-branchement-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: montaje y conexión' },
	{ href: '/es/uso-osoyoo-sport-car-v1/', fr: '/utilisation-osoyoo-sport-car-v1-arduino/', title: 'OSOYOO Sport Car V1.0: puesta en marcha y prueba de la dirección' },
	{ href: '/es/unboxing-joy-pi-note-2-raspberry-pi-5/', fr: '/unboxing-joy-pi-note-2-raspberry-pi-5/', title: 'Unboxing Joy-Pi Note II: Raspberry Pi 5 de 8 GB, sensores y accesorios' },
	{ href: '/es/raspberry-pi-3-vs-4-vs-5/', fr: '/raspberry-pi-3-vs-4-vs-5-comparatif-2026/', title: 'Raspberry Pi 3 vs 4 vs 5: ¿cuál comprar?' },
	{ href: '/es/actividad-scratch-el-cuadrado/', fr: '/activite-scratch-le-carre/', title: 'Actividad Scratch: dibujar un cuadrado' },
	{ href: '/es/conecta-4-python/', fr: '/programmation/puissance-4/', title: 'Conecta 4 en Python, seis capítulos' },
	{ href: '/es/domotica/como-empezar/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Domótica para principiantes: por dónde empezar' },
	{ href: '/es/domotica/home-assistant-green-vs-raspberry-pi-5/', fr: '/domotique/home-assistant-green-vs-raspberry-pi-5/', title: 'Home Assistant Green vs Raspberry Pi 5' },
	{ href: '/es/domotica/mejor-dongle-zigbee-home-assistant/', fr: '/domotique/meilleur-dongle-zigbee-home-assistant/', title: 'Mejor dongle Zigbee para Home Assistant' },
	{ href: '/es/domotica/enchufes-inteligentes/', fr: '/domotique/prise-connectee-zigbee-home-assistant/', title: 'Enchufes inteligentes para Home Assistant en España' },
	{ href: '/es/shelly-gen4-que-modulo-elegir/', fr: '', title: 'Shelly Gen4: qué módulo elegir para domótica' },
	{ href: '/es/marcas/', fr: '/marques/', title: 'Nuestras páginas de marca' },
	{ href: '/es/domotica/matter-1-6-novedades-nfc-casa-inteligente/', fr: '/domotique/matter-1-6-nouveautes-nfc-maison-connectee/', title: 'Matter 1.6 (17 junio 2026): NFC, multi-admin y hogar inteligente' },
	{ href: '/es/domotica/home-assistant-2026-10-matter-reolink-tuya-baterias/', fr: '/domotique/home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries/', title: 'Home Assistant 2026.10 (7 oct 2026): Matter, Reolink, Tuya local y baterías' },
	{ href: '/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa/', fr: '/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/', title: 'Hogar inteligente 2027: comparativa Home Assistant, Homey, Jeedom y Alexa' },
	{ href: '/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/', fr: '/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/', title: 'Matter, Thread, Zigbee o Wi-Fi en 2027: diferencias y qué protocolo elegir' },
	{ href: '/es/domotica/tendencias-domotica-2027-ces-mmwave-ia-local-energia/', fr: '/domotique/tendances-domotique-2027-ces-mmwave-ia-locale-energie-sans-abonnement/', title: 'Tendencias domótica 2027: CES, mmWave, IA local y energía sin suscripción' },
	{ href: '/es/domotica/test-homey-pro-unboxing-instalacion/', fr: '/domotique/test-homey-pro-deballage-installation/', title: 'Prueba del Homey Pro: unboxing e instalación (parte 1)' },
	{ href: '/es/domotica/puerta-garaje-rele-nodon-homey/', fr: '/domotique/porte-garage-connectee-nodon-homey/', title: 'Puerta de garaje conectada: relé NodOn y Homey Pro' },
	{ href: '/es/domotica/test-homey-pro-unboxing-instalacion/', fr: '/domotique/test-homey-pro-deballage-installation/', title: 'Prueba del Homey Pro: unboxing e instalación (parte 1)' },
	{ href: '/es/lego-education-computer-science-ai-2026-alternativas-spike-prime/', fr: '/lego-education-computer-science-ai-2026-alternatives-spike-prime/', title: 'LEGO Education CS & AI 2026: alternativas a SPIKE Prime' },
	{ href: '/es/robots-educativos-2026-2027-calendario-guia-compra/', fr: '/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/', title: 'Robots educativos 2026–2027: calendario y guía de compra' },
	{ href: '/es/sphero-blueprint-robotics-opinion-robot-modular/', fr: '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/', title: 'Sphero Blueprint Robotics: opinión' },
	{ href: '/es/sajuworlds-prueba-creador-juegos-ia-ninos/', fr: '/test-avis-sajuworlds-createur-jeux-ia-enfants/', title: 'SajuWorlds: prueba del creador de juegos con IA' },
	{ href: '/es/unboxing-arduino-alvik-puesta-en-marcha/', fr: '/deballage-arduino-alvik-mise-en-route/', title: 'Unboxing Arduino Alvik: touch pad, batería y primeros pasos (parte 1)' },
	{ href: '/es/thymio-3-opinion-precio-vs-mbot2/', fr: '/thymio-3-avis-prix-vs-mbot2/', title: 'Thymio 3: opinión y precio vs mBot2' },
	{ href: '/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas/', fr: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', title: 'mBot3: rumores de lanzamiento y alternativas' },
	{ href: '/es/domotica/como-empezar/', fr: '/domotique/debuter-domotique-par-ou-commencer/', title: 'Empezar en domótica: guía completa' },
	{ href: '/es/domotica/errores-principiante-domotica-faq/', fr: '/domotique/erreurs-debutant-domotique-faq/', title: 'Errores de principiante en domótica (FAQ)' },
	{ href: '/es/domotica/glosario-domotica/', fr: '/domotique/glossaire-domotique/', title: 'Glosario domótica' },
	{ href: '/es/domotica/primeras-automatizaciones-domotica/', fr: '/domotique/premieres-automatisations-domotique/', title: 'Primeras automatizaciones domótica' },
	{ href: '/es/domotica/primeros-dispositivos-domotica-comprar/', fr: '/domotique/premiers-appareils-domotique-acheter/', title: 'Primeros dispositivos domótica a comprar' },
	{ href: '/es/domotica/puerta-garaje-conectada/', fr: '/domotique/projets/porte-garage-connectee/', title: 'Puerta de garaje conectada' },
	{ href: '/es/domotica/que-box-domotica-elegir-principiante/', fr: '/domotique/quelle-box-domotique-choisir-debutant/', title: 'Qué hub domótica elegir (principiante)' },
	{ href: '/es/robot-programable-4-anos/', fr: '/robot-enfant-4-ans/', title: 'Robot programable para 4 años' },
	{ href: '/es/robot-programable-5-anos/', fr: '/quel-robot-acheter-enfant-5-ans-guide-achat/', title: 'Robot programable para 5 años' },
	{ href: '/es/robot-programable-6-anos/', fr: '/quel-robot-acheter-enfant-6-ans-guide-achat/', title: 'Robot programable para 6 años' },
	{ href: '/es/robot-programable-7-anos/', fr: '/quel-robot-acheter-enfant-7-ans-guide-achat/', title: 'Robot programable para 7 años' },
	{ href: '/es/robot-programable-8-anos/', fr: '/quel-robot-acheter-enfant-8-ans-guide-achat/', title: 'Robot programable para 8 años' },
	{ href: '/es/robot-programable-10-anos/', fr: '/quel-robot-acheter-enfant-10-ans-guide-achat/', title: 'Robot programable para 10 años' },
	{ href: '/es/robot-programable-12-anos/', fr: '/quel-robot-acheter-enfant-12-ans-guide-achat/', title: 'Robot programable para 12 años' },
	{ href: '/es/robot-programable-14-anos/', fr: '/robot-programmable-14-ans-ado/', title: 'Robot programable para 14 años' },
	{ href: '/es/domotica/', fr: '/domotique/', title: 'Hub domótica' },
	{ href: '/es/aviso-legal/', fr: '/mentions-legales/', title: 'Aviso legal' },
	{ href: '/es/domotica/unboxing-kit-electrohobby-esp32/', fr: '/domotique/unboxing-kit-electrohobby-esp32/', title: 'Unboxing del kit ElectroHobby.es: 2 ESP32 DevKit y sensores (producto cedido)' },
	{ href: '/es/domotica/agente-ia-homey-clave-api-advanced-flow/', fr: '/domotique/agent-ia-homey-cle-api-advanced-flow/', title: 'Un agente de IA crea mis Advanced Flows de Homey con una clave API' },

	{ href: '/es/domotica/test-gmktec-m6-ultra-servidor-domotica-home-assistant/', fr: '/domotique/test-gmktec-m6-ultra-serveur-domotique-home-assistant/', title: 'GMKtec M6 Ultra como servidor de domótica: Home Assistant, Homey y asistente de voz local' },
	{ href: '/es/domotica/prueba-heatzy-pilote-pro-hilo-piloto-homey/', fr: '/domotique/test-heatzy-pilote-pro-fil-pilote-homey/', title: 'Prueba del Heatzy Pilote Pro: instalación con hilo piloto y control con Homey Pro' },

];

const normPairPath = (h) => (h && !h.endsWith('/') ? `${h}/` : h || '');

/** Cartes accueil → paires hreflang (fusion avec paires existantes). */
function pagesToLangPairs(pages, localeKey) {
	return pages
		.filter((p) => p.href)
		.map(({ href, fr }) => {
			const pair = { [localeKey]: normPairPath(href) };
			if (fr) pair.fr = normPairPath(fr);
			return pair;
		});
}

const CATALOG_LANG_PAIRS = fusionnerPaires(
	[],
	[
		...pagesToLangPairs(EN_PAGES, 'en'),
		...pagesToLangPairs(DE_PAGES, 'de'),
		...pagesToLangPairs(IT_PAGES, 'it'),
		...pagesToLangPairs(ES_PAGES, 'es'),
	],
);

export const LANG_PAIRS = fusionnerPaires(
	[
		...STATIC_LANG_PAIRS,
		...DOMOTIQUE_LANG_PAIRS,
		...SMART_HOME_TOOL_LANG_PAIRS,
		...ROBOT_TOOL_LANG_PAIRS,
		...MBOT2_SERIES_LANG_PAIRS,
		...PAIRES_PARTENAIRES,
		...SECTION_INDEX_LANG_PAIRS,
	],
	[...EN_RATTACHEES, ...CATALOG_LANG_PAIRS, ...buildErrorCatalogLangPairs(), ...esp32ProjectLangPairs()],
);

export const langOf = (p) => {
	if (p === '/fr-ca' || p === '/fr-ca/' || p.startsWith('/fr-ca/')) return 'frCa';
	for (const l of ['uk', 'ca', 'us', 'en', 'de', 'it', 'es', 'nl']) {
		if (p === `/${l}` || p.startsWith(`/${l}/`)) return l;
	}
	return 'fr';
};
export const slugOf = (p) => p.replace(/\/$/, '').split('/').pop();
const norm = (p) => (p.endsWith('/') ? p : p + '/');

/** Ajoute les chemins UK/CA dérivés de la version EN quand ils existent en production. */
export function frPathToFrCa(frPath) {
	if (!frPath) return null;
	if (frPath === '/') return '/fr-ca/';
	return frPath.startsWith('/') ? `/fr-ca${frPath}` : `/fr-ca/${frPath}`;
}

function enPartnerSlug(enPath) {
	const m = /^\/en\/partners\/([^/]+)\/$/.exec(enPath);
	return m ? m[1] : null;
}

/** UK/CA ne reçoivent pas de miroir EN si la fiche partenaire n’est pas publiée sur ce marché (évite hreflang → 301). */
function mayMirrorEnPartnerTo(locale, enPath) {
	const slug = enPartnerSlug(enPath);
	if (!slug) return true;
	return slugsPourLocale(locale, PUBLIES).includes(slug);
}

/** Lien pour le sélecteur de langue : pas de fallback UK/CA sur fiches partenaires EN seules. */
export function switcherHrefForLocale(pair, loc) {
	if (!pair) return null;
	if (pair[loc]) return pair[loc];
	if ((loc === 'uk' || loc === 'ca') && pair.en && mayMirrorEnPartnerTo(loc, pair.en)) {
		return pair.en.replace(/^\/en\//, `/${loc}/`);
	}
	return null;
}

export function expandLangPair(pair) {
	if (!pair) return null;
	const x = { ...pair };
	if (x.en && !x.uk && mayMirrorEnPartnerTo('uk', x.en)) {
		x.uk = x.en.replace(/^\/en\//, '/uk/');
	}
	if (x.en && !x.ca && mayMirrorEnPartnerTo('ca', x.en)) {
		x.ca = x.en.replace(/^\/en\//, '/ca/');
	}
	if (!OMIT_US_HREFLANG && x.en && !x.us) x.us = x.en;
	if (x.fr && !x.frCa) {
		x.frCa = x.fr.startsWith('/partenaires/') ? x.fr : frPathToFrCa(x.fr);
	}
	for (const key of Object.keys(x)) {
		if (typeof x[key] === 'string') x[key] = resolvePartnerRedirect(x[key]);
	}
	return x;
}

/** Lien canonique pour le sélecteur en-US (évite /us/ qui redirige en 301). */
export function canonicalEnUsHref(pair, enHref = '/en/') {
	const expanded = expandLangPair(pair);
	if (expanded?.us) return expanded.us;
	if (expanded?.en) return expanded.en;
	return enHref;
}

export function findPair(pathname) {
	const p = norm(pathname);
	for (const paths of Object.values(SECTION_INDEX_PATHS)) {
		if (Object.values(paths).includes(p)) {
			return expandLangPair({ ...paths });
		}
	}
	const direct = LANG_PAIRS.find(
		(x) =>
			x.fr === p ||
			x.en === p ||
			x.de === p ||
			x.it === p ||
			x.es === p ||
			x.nl === p ||
			x.uk === p ||
			x.ca === p ||
			x.us === p ||
			x.frCa === p,
	);
	if (direct) return expandLangPair(direct);
	if (p.startsWith('/uk/') || p === '/uk/') {
		const enP = p.replace(/^\/uk(\/|$)/, '/en$1');
		const found = LANG_PAIRS.find((x) => x.en === enP);
		if (found) return expandLangPair(found);
	}
	if (p.startsWith('/ca/') || p === '/ca/') {
		const enP = p.replace(/^\/ca(\/|$)/, '/en$1');
		const found = LANG_PAIRS.find((x) => x.en === enP);
		if (found) return expandLangPair(found);
	}
	if (p.startsWith('/en/') || p === '/en/') {
		const enP = p.replace(/^\/us(\/|$)/, '/en$1');
		const found = LANG_PAIRS.find((x) => x.en === enP);
		if (found) return expandLangPair(found);
	}
	if (p.startsWith('/fr-ca/') || p === '/fr-ca/') {
		const frP = p === '/fr-ca/' ? '/' : p.replace(/^\/fr-ca/, '') || '/';
		const found = LANG_PAIRS.find((x) => x.fr === frP);
		if (found) return expandLangPair(found);
	}
	const top = p.split('/').filter(Boolean)[0];
	const localeRoots = new Set(['en', 'de', 'it', 'es', 'nl', 'uk', 'ca', 'us', 'fr-ca']);
	if (!top || !localeRoots.has(top)) {
		return expandLangPair({ fr: p });
	}
	return null;
}
