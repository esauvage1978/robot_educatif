/**
 * Lot L04-comparatif-reprise-CD — structure gabarit (answer30, points, conclusion, FAQ).
 * Appliqué par scripts/apply-lot-structure.mjs --lot=l04
 */
/** @type {Record<string, import('./lotL01Frontmatter.mjs').LOT_L01_PATHS extends Record<string, infer V> ? V : never>} */
export const LOT_L04_PATHS = {
	'/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/': {
		file: 'src/content/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.mdx',
		legacyStrip: 'matter',
		heroImage: '/images/domotique/homey/homey-app-reseau-thread.webp',
		answer30:
			'En 2027, gardez le <strong>Wi-Fi</strong> pour le débit (caméras, prises), le <strong>Zigbee</strong> pour les capteurs à pile, et ajoutez <strong>Matter over Thread</strong> quand vous mélangez Apple et Google — souvent piloté par un <strong>Raspberry Pi 5</strong> ou une box HA locale.',
		points: [
			{ icon: 'wifi', title: 'Rôles distincts', text: 'Matter est une couche applicative ; Thread et Zigbee sont des maillages radio ; le Wi-Fi reste le roi du débit.' },
			{ icon: 'bolt', title: 'Débutant HA', text: 'Capteurs Zigbee + prises Wi-Fi locales ; Matter quand vous changez d’ampoules ou d’enceintes.' },
			{ icon: 'cart', title: 'Prix du jour', text: 'Dongle, border router et Pi : vérifiez le prix du jour sur la fiche avant d’acheter.' },
			{ icon: 'child', title: 'Locataire ou proprio', text: 'Sans travaux : prises Wi-Fi ou Matter ; maillage Zigbee si vous acceptez un coordinateur USB.' },
		],
		conclusion:
			'Ne cherchez pas un protocole unique : commencez par ce que vous avez déjà (box, iPhone, Google Home). Un <strong>Raspberry Pi 5</strong> avec Zigbee USB et quelques prises locales couvre la majorité des foyers en 2027 ; ajoutez un border router Thread seulement si vous achetez des appareils Matter certifiés. Mesurez un besoin (capteur, caméra, ampoule) avant d’empiler trois écosystèmes.',
		faq: [
			{
				question: 'Matter remplace-t-il Zigbee ?',
				answer:
					'Non : Matter s’appuie souvent sur Thread (proche Zigbee) mais vos capteurs Zigbee existants restent valides avec un coordinateur. Voir le <a href="/domotique/meilleur-dongle-zigbee-home-assistant/">comparatif des dongles</a>.',
			},
			{
				question: 'Faut-il un border router Thread ?',
				answer:
					'Oui si vous utilisez <strong>Matter over Thread</strong> sans autre maillage : une enceinte, une TV ou un hub dédié peut assurer le rôle. Le Wi-Fi seul ne remplace pas ce maillage.',
			},
			{
				question: 'Quel hub pour démarrer ?',
				answer:
					'<strong>Home Assistant</strong> sur Pi 5 ou Green, plus un dongle Zigbee : reportez les gadgets Wi-Fi cloud tant que l’automatisme local n’est pas stable. Guide : <a href="/domotique/debuter-en-domotique-guide-complet/">débuter en domotique</a>.',
			},
		],
	},
	'/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/': {
		file: 'src/pages/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027.md',
		legacyStrip: 'matter',
		heroImage: '/images/domotique/homey/homey-app-reseau-thread.webp',
		answer30:
			'In 2027, keep <strong>Wi-Fi</strong> for bandwidth (cameras, plugs), <strong>Zigbee</strong> for battery sensors, and add <strong>Matter over Thread</strong> when Apple and Google must share gear—often driven by a local <strong>Raspberry Pi 5</strong> or dedicated HA host.',
		points: [
			{ icon: 'wifi', title: 'Separate jobs', text: 'Matter is an app layer; Thread and Zigbee are mesh radios; Wi-Fi still wins on throughput.' },
			{ icon: 'bolt', title: 'HA beginner path', text: 'Zigbee sensors plus local Wi-Fi plugs; add Matter when you replace bulbs or speakers.' },
			{ icon: 'cart', title: 'Check listings', text: 'Sticks, border routers, and Pi boards move in price—confirm today’s offer before checkout.' },
			{ icon: 'child', title: 'Renter vs owner', text: 'No drilling: Wi-Fi or Matter plugs; Zigbee mesh once you accept a USB coordinator.' },
		],
		conclusion:
			'There is no single winner protocol—start from what you already own. A <strong>Raspberry Pi 5</strong> with a Zigbee USB stick and a few local plugs covers most homes in 2027; add a Thread border router only when you buy certified Matter hardware. Name one use case (sensor, camera, bulb) before stacking three ecosystems.',
		faq: [
			{
				question: 'Does Matter replace Zigbee?',
				answer:
					'Not for existing mesh: Matter often rides Thread, but Zigbee sensors stay valid with a coordinator. See <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">best Zigbee dongle</a>.',
			},
			{
				question: 'Do I need a Thread border router?',
				answer:
					'Yes for <strong>Matter over Thread</strong> without another mesh—a speaker, display, or dedicated hub can fill the role. Wi-Fi alone does not replace that layer.',
			},
			{
				question: 'Which hub first?',
				answer:
					'<strong>Home Assistant</strong> on Pi 5 or Green plus a Zigbee stick; delay cloud Wi-Fi gadgets until local automations are stable. <a href="/domotique/debuter-en-domotique-guide-complet/">Getting started guide (FR)</a> applies to the stack.',
			},
		],
	},
	'/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/': {
		file: 'src/pages/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027.md',
		legacyStrip: 'matter',
		heroImage: '/images/domotique/homey/homey-app-reseau-thread.webp',
		answer30:
			'En 2027, mantén el <strong>Wi-Fi</strong> para cámaras y enchufes, <strong>Zigbee</strong> para sensores a pilas y añade <strong>Matter sobre Thread</strong> si mezclas Apple y Google — con un <strong>Raspberry Pi 5</strong> o hub HA local como base.',
		points: [
			{ icon: 'wifi', title: 'Funciones distintas', text: 'Matter es capa de aplicación; Thread y Zigbee son mallas; el Wi-Fi sigue mandando en débito.' },
			{ icon: 'bolt', title: 'Primeros pasos en HA', text: 'Sensores Zigbee y enchufes Wi-Fi locales; Matter al sustituir bombillas o altavoces.' },
			{ icon: 'cart', title: 'Precio del día', text: 'Dongle, border router y Pi: comprueba el precio del día en la ficha antes de comprar.' },
			{ icon: 'child', title: 'Alquiler u hogar propio', text: 'Sin obras: enchufes Wi-Fi o Matter; malla Zigbee si aceptas coordinador USB.' },
		],
		conclusion:
			'No busques un único protocolo: parte de lo que ya tienes. Un <strong>Raspberry Pi 5</strong> con Zigbee USB y enchufes locales cubre la mayoría de hogares en 2027; el border router Thread solo cuando compres hardware Matter certificado.',
		faq: [
			{
				question: '¿Matter sustituye a Zigbee?',
				answer:
					'No del todo: tus sensores Zigbee actuales siguen valiendo con coordinador. Ver <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">mejor dongle Zigbee</a>.',
			},
			{
				question: '¿Hace falta border router Thread?',
				answer:
					'Sí para <strong>Matter over Thread</strong> sin otra malla: altavoz, pantalla o hub dedicado. El Wi-Fi solo no lo reemplaza.',
			},
			{
				question: '¿Qué hub elegir primero?',
				answer:
					'<strong>Home Assistant</strong> en Pi 5 o Green más dongle Zigbee; pospone gadgets solo en la nube hasta tener automatizaciones locales estables.',
			},
		],
	},
	'/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/': {
		file: 'src/pages/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027.md',
		legacyStrip: 'matter',
		heroImage: '/images/domotique/homey/homey-app-reseau-thread.webp',
		answer30:
			'Nel 2027 tieni il <strong>Wi-Fi</strong> per telecamere e prese, lo <strong>Zigbee</strong> per sensori a batteria e aggiungi <strong>Matter over Thread</strong> se mescoli Apple e Google — di solito con un <strong>Raspberry Pi 5</strong> o hub HA locale.',
		points: [
			{ icon: 'wifi', title: 'Ruoli diversi', text: 'Matter è lo strato applicativo; Thread e Zigbee sono mesh radio; il Wi-Fi resta leader sul throughput.' },
			{ icon: 'bolt', title: 'Primo setup HA', text: 'Sensori Zigbee e prese Wi-Fi locali; Matter quando cambi lampadine o speaker.' },
			{ icon: 'cart', title: 'Prezzo aggiornato', text: 'Dongle, border router e Pi: controlla il prezzo del giorno sulla scheda prima dell’acquisto.' },
			{ icon: 'child', title: 'Affitto o casa', text: 'Senza lavori: prese Wi-Fi o Matter; mesh Zigbee se accetti un coordinatore USB.' },
		],
		conclusion:
			'Non esiste un protocollo unico: parti da ciò che hai già. Un <strong>Raspberry Pi 5</strong> con chiavetta Zigbee e alcune prese locali copre la maggior parte delle case nel 2027; border router Thread solo con dispositivi Matter certificati.',
		faq: [
			{
				question: 'Matter sostituisce Zigbee?',
				answer:
					'Non per la mesh esistente: i sensori Zigbee restano validi con coordinatore. Vedi <a href="/it/domotica/miglior-chiavetta-zigbee-home-assistant/">miglior dongle Zigbee</a>.',
			},
			{
				question: 'Serve un border router Thread?',
				answer:
					'Sì per <strong>Matter over Thread</strong> senza altra mesh: speaker, display o hub dedicato. Il Wi-Fi da solo non basta.',
			},
			{
				question: 'Quale hub per iniziare?',
				answer:
					'<strong>Home Assistant</strong> su Pi 5 o Green più dongle Zigbee; rimanda i gadget solo cloud finché le automazioni locali non sono stabili.',
			},
		],
	},
	'/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/': {
		file: 'src/content/blog/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif.mdx',
		legacyStrip: 'calendar',
		heroImage: '/images/blog-thumbnails/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif.webp',
		answer30:
			'Entre <strong>octobre 2026</strong> et la <strong>rentrée 2027</strong>, Thymio 3, LEGO CS &amp; AI et Sphero Blueprint arrivent — sans <strong>mBot3</strong> annoncé, le <strong>mBot2</strong> reste le choix le plus sûr pour Scratch→Python dès maintenant.',
		points: [
			{ icon: 'bolt', title: 'Calendrier annoncé', text: 'Thymio 3 (sept. 2026), LEGO CS &amp; AI (avr. 2026), Blueprint en automne — prix repères dans le tableau du bas.' },
			{ icon: 'child', title: 'Âge × langage', text: 'La matrice relie VPL, Scratch, MicroPython et Arduino C++ : ne montez pas d’un cran sans adulte disponible.' },
			{ icon: 'wifi', title: 'mBot2 déjà prêt', text: 'CyberPi, Wi-Fi et mBlock couvrent la classe sans attendre une rumeur mBot3.' },
			{
				icon: 'cart',
				title: 'Prix du jour',
				text: 'mBot2, Ranger et micro:bit bougent souvent — vérifiez le prix du jour sur la fiche avant commande.',
			},
		],
		conclusion:
			'Sans annonce Makeblock, reporter l’achat pour un mBot3 hypothétique prive souvent les élèves d’un trimestre de pratique. Pour <strong>8–11 ans</strong> et un budget réaliste, commandez un <strong>mBot2</strong> (ou le Rover si vous voulez du terrain) ; gardez Thymio 3 ou LEGO CS &amp; AI pour les projets capteurs sans écran ou modulaires déjà budgétés.',
		faq: [
			{
				question: 'Acheter mBot2 ou attendre Thymio 3 ?',
				answer:
					'<strong>mBot2</strong> si vous voulez rouler cette semaine ; <strong>Thymio 3</strong> si le programme privilégie capteurs et VPL sans écran. Comparatif : <a href="/thymio-3-nouveautes-prix-avis-comparatif-mbot2/">Thymio 3 vs mBot2</a>.',
			},
			{
				question: 'LEGO CS &amp; AI vaut-il le prix ?',
				answer:
					'Oui si la classe est déjà LEGO ; sinon le hub <a href="/meilleur-robot-programmable-enfant-2026/">meilleur robot programmable</a> propose des alternatives moins chères.',
			},
			{
				question: 'Un seul robot pour la maison ?',
				answer:
					'Évitez deux kits redondants : un <strong>mBot2</strong> + micro:bit pour le budget serré, ou Sphero Blueprint plus tard si le lycée le demande.',
			},
		],
	},
	'/en/educational-robots-2026-2027-calendar-buying-guide/': {
		file: 'src/pages/en/educational-robots-2026-2027-calendar-buying-guide.md',
		legacyStrip: 'calendar',
		heroImage: '/images/blog-thumbnails/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif.webp',
		answer30:
			'From <strong>October 2026</strong> through <strong>2027 back-to-school</strong>, Thymio 3, LEGO CS &amp; AI, and Sphero Blueprint land on the calendar—with no dated <strong>mBot3</strong>, <strong>mBot2</strong> is still the safest Scratch→Python buy today.',
		points: [
			{ icon: 'bolt', title: 'Announced windows', text: 'Thymio 3 (Sept 2026), LEGO CS &amp; AI (April 2026), Blueprint in fall—anchors in the calendar table below.' },
			{ icon: 'child', title: 'Age × language', text: 'Match VPL, Scratch, MicroPython, and Arduino C++ to real patience and adult setup time.' },
			{ icon: 'wifi', title: 'mBot2 ready now', text: 'CyberPi, Wi-Fi, and mBlock already cover classrooms without waiting on mBot3 rumours.' },
			{ icon: 'cart', title: 'Today’s price', text: 'mBot2, Ranger, and micro:bit listings move—check today’s price on the product page before you buy.' },
		],
		conclusion:
			'Delaying for a hypothetical mBot3 often costs a full term of practice. For <strong>ages 8–11</strong> on a realistic budget, buy <strong>mBot2</strong> (or Rover for terrain); reserve Thymio 3 or LEGO CS &amp; AI for sensor-heavy or modular programs you already funded.',
		faq: [
			{
				question: 'mBot2 now or wait for Thymio 3?',
				answer:
					'<strong>mBot2</strong> if you need wheels this week; <strong>Thymio 3</strong> for screen-free sensors and VPL. See <a href="/en/thymio-3-features-price-review-vs-mbot2/">Thymio 3 vs mBot2</a>.',
			},
			{
				question: 'Is LEGO CS &amp; AI worth it?',
				answer:
					'If the class is already LEGO-heavy, yes. Otherwise start at <a href="/en/best-programmable-robot-for-kids/">best programmable robot for kids</a>.',
			},
			{
				question: 'One robot for home?',
				answer: 'Avoid two overlapping boxes: one <strong>mBot2</strong> plus micro:bit on a tight budget, or Sphero Blueprint later if high school requires it.',
			},
		],
	},
	'/it/robot-educativi-2026-2027-calendario-guida-acquisto/': {
		file: 'src/pages/it/robot-educativi-2026-2027-calendario-guida-acquisto.md',
		legacyStrip: 'calendar',
		heroImage: '/images/blog-thumbnails/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif.webp',
		answer30:
			'Da <strong>ottobre 2026</strong> alla <strong>rentrée 2027</strong>: Thymio 3, LEGO CS &amp; AI e Sphero Blueprint in calendario; senza <strong>mBot3</strong> ufficiale, l’<strong>mBot2</strong> resta l’acquisto Scratch→Python più sicuro oggi.',
		points: [
			{ icon: 'bolt', title: 'Date annunciate', text: 'Thymio 3 (set. 2026), LEGO CS &amp; AI (apr. 2026), Blueprint in autunno — prezzi nel calendario sotto.' },
			{ icon: 'child', title: 'Età × linguaggio', text: 'Allinea VPL, Scratch, MicroPython e Arduino C++ a pazienza reale e tempo adulto.' },
			{ icon: 'wifi', title: 'mBot2 subito', text: 'CyberPi, Wi-Fi e mBlock coprono la classe senza attendere voci su mBot3.' },
			{ icon: 'cart', title: 'Prezzo del giorno', text: 'mBot2, Ranger e micro:bit cambiano spesso — verifica il prezzo del giorno prima dell’ordine.' },
		],
		conclusion:
			'Aspettare un mBot3 ipotetico costa spesso un trimestre di pratica. Per <strong>8–11 anni</strong> e budget realistico, acquista <strong>mBot2</strong> (o Rover per il fuoristrada); tieni Thymio 3 o LEGO CS &amp; AI per progetti sensori o modulari già finanziati.',
		faq: [
			{
				question: 'mBot2 ora o Thymio 3?',
				answer:
					'<strong>mBot2</strong> se serve un robot che si muove subito; <strong>Thymio 3</strong> per sensori senza schermo. Vedi <a href="/it/thymio-3-novita-prezzo-recensione-vs-mbot2/">Thymio 3 vs mBot2</a>.',
			},
			{
				question: 'LEGO CS &amp; AI conviene?',
				answer:
					'Sì se la classe è già LEGO; altrimenti l’hub <a href="/it/miglior-robot-programmabile-per-bambini/">miglior robot programmabile</a>.',
			},
			{
				question: 'Un solo robot a casa?',
				answer: 'Evita due kit sovrapposti: un <strong>mBot2</strong> + micro:bit con budget stretto, o Sphero Blueprint dopo se il liceo lo richiede.',
			},
		],
	},
	'/en/smart-home/home-assistant-backup-power-ups/': {
		file: 'src/pages/en/smart-home/home-assistant-backup-power-ups.md',
		legacyStrip: 'backup',
		heroImage: '/images/products/raspberry-pi-5-4gb.webp',
		answer30:
			'Size backup for <strong>Home Assistant + router + switch</strong> in real watts, pick a <strong>UPS with NUT</strong> for clean shutdown, and keep mains-powered Zigbee routers on the backed-up strip—a <strong>Raspberry Pi 5</strong> host is easier to budget than guessing from PSU labels.',
		points: [
			{ icon: 'bolt', title: 'Measure, don’t guess', text: 'Plug meter or energy entity in HA—router draw often beats the Pi.' },
			{ icon: 'wifi', title: 'Zigbee mesh', text: 'Battery sensors keep working; mains routers on plugs need power or distant nodes drop.' },
			{ icon: 'cart', title: 'Check runtime math', text: 'UPS class and Wh ratings vary—confirm price and VA/Wh on the listing before buying.' },
			{ icon: 'child', title: 'Automate shutdown', text: 'NUT + numeric_state below ~25% on battery avoids SD corruption on the HA host.' },
		],
		conclusion:
			'List every device that must stay online during a short outage, measure total watts, then buy headroom—not the biggest UPS on sale. A measured <strong>Raspberry Pi 5</strong> (or Green) plus router on a <strong>NUT-compatible UPS</strong> beats a power station you cannot automate. Re-test unplugging the UPS from the wall after you add Zigbee routers.',
		faq: [
			{
				question: 'UPS or portable power station?',
				answer:
					'<strong>UPS</strong> for minutes to hours plus USB/NUT shutdown. Stations help longer runtime but rarely integrate cleanly—confirm <strong>UPS/EPS transfer time</strong>, not pass-through charging alone.',
			},
			{
				question: 'Is the Pi 5 PSU rating my load?',
				answer:
					'No—27 W is the supply limit; typical HA draw is far lower. Measure at the plug or use an smart plug with energy reporting.',
			},
			{
				question: 'What if NUT is not available?',
				answer:
					'Use a witness device on <strong>non-backed-up</strong> mains (e.g. ESPHome on wall power) to detect grid loss and notify—see the ESP32 temperature sensor guide linked in the article.',
			},
		],
	},
	'/en/robotics-kit-for-adult-beginners/': {
		file: 'src/pages/en/robotics-kit-for-adult-beginners.md',
		legacyStrip: 'robotics-kit',
		answer30:
			'For a first self-built robot, a complete <strong>Arduino car kit with tutorials</strong> beats toy bots—our default pick is the <strong>ELEGOO Smart Robot Car V4.0</strong>, then ESP32 or Raspberry Pi once you know whether you prefer wiring or Python.',
		points: [
			{ icon: 'bolt', title: 'Tutorials first', text: 'PDF or GitHub lessons with wiring photos matter more than motor torque on day one.' },
			{ icon: 'tools', title: 'No soldering start', text: 'Screw terminals and Dupont connectors keep the first afternoon frustration-free.' },
			{ icon: 'cart', title: 'Budget the box', text: 'Batteries, charger, and Pi board are often extra—check today’s listing, not the headline price.' },
			{ icon: 'wifi', title: 'Platform path', text: 'Arduino for wires, ESP32 for phone control, Pi for camera and Python—pick one lane for month one.' },
		],
		conclusion:
			'If you will not open a soldering iron this month, buy the <strong>ELEGOO Smart Robot Car V4.0</strong> and finish obstacle avoidance and line follow before upgrading. Move to <strong>Freenove ESP32</strong> when Wi-Fi control motivates you, or a <strong>Pi car</strong> when Python vision is the goal—not both on the same weekend.',
		faq: [
			{
				question: 'Arduino or Raspberry Pi first?',
				answer:
					'<strong>Arduino</strong> for electronics intuition in a weekend; <strong>Pi</strong> when Python and a camera are the point. Many makers do Arduino, then add Pi for vision.',
			},
			{
				question: 'Are mBot kits for adults?',
				answer:
					'mBot targets classrooms and younger teens. This guide is for kits you assemble and program yourself—see <a href="/en/best-programmable-robot-for-kids/">programmable robots for kids</a> for closed bots.',
			},
			{
				question: 'Do I need solder?',
				answer:
					'Not for the shortlist here—connectors only. Soldering helps later for custom chassis.',
			},
		],
	},
	'/en/smart-home/robot-vacuums/': {
		file: 'src/pages/en/smart-home/robot-vacuums.md',
		legacyStrip: 'vacuum-hub',
		heroImage: '/images/products/roborock-q7-m5.webp',
		answer30:
			'Pick on <strong>navigation</strong>, <strong>mop</strong>, and <strong>Home Assistant integration</strong>—our hub favours <strong>LiDAR</strong> and official HA brands; on a budget, the <strong>Roborock Q7 M5</strong> is the default first robot.',
		points: [
			{ icon: 'bolt', title: 'LiDAR wins', text: 'Better maps and low obstacles than gyro-only budget bots—see the navigation guide in the table.' },
			{ icon: 'wifi', title: 'HA integration', text: 'Roborock’s official integration keeps control local; avoid an extra cloud if you already run Zigbee.' },
			{ icon: 'cart', title: 'Price check', text: 'Under-200 € models rotate—open today’s deal before choosing on an old review price.' },
			{ icon: 'child', title: 'Renter friendly', text: 'No drilling; mapping still needs a clear floor—plan storage for docks in small flats.' },
		],
		conclusion:
			'Buy a <strong>LiDAR Roborock</strong> with official Home Assistant support if you already automate lights and sensors—start with the <strong>Q7 M5</strong> when budget is tight. Skip cloud-only Wi-Fi bots when HA is the brain of the house; add mop and self-empty only after the vacuum runs a reliable schedule for two weeks.',
		faq: [
			{
				question: 'Robot without Home Assistant?',
				answer:
					'Fine in a phone-only home. Once Zigbee automations matter, an <strong>official HA integration</strong> avoids another proprietary cloud.',
			},
			{
				question: 'LiDAR or camera in a cluttered living room?',
				answer:
					'<strong>LiDAR</strong> handles low furniture and rugs better; camera bots can work on very tight budgets—see the navigation comparison linked above.',
			},
			{
				question: 'Mop worth it?',
				answer:
					'Light mopping helps maintenance; rotary mops with lift suit mixed floors. Read the mop and dock guide before paying for a station you cannot empty easily.',
			},
		],
	},
	'/domotique/rubrique/robots-aspirateurs/': {
		file: 'src/pages/domotique/rubrique/robots-aspirateurs.md',
		legacyStrip: 'vacuum-hub',
		heroImage: '/images/products/roborock-q7-m5.webp',
		structureSkip: ['faq'],
		answer30:
			'Un robot s’achète sur <strong>navigation</strong>, <strong>lavage</strong> et <strong>intégration Home Assistant</strong> — notre rubrique privilégie le <strong>LiDAR</strong> et les marques officiellement intégrées ; à petit budget, le <strong>Roborock Q7 M5</strong> reste le premier choix.',
		points: [
			{ icon: 'bolt', title: 'LiDAR d’abord', text: 'Cartographie et obstacles bas mieux gérés qu’avec un simple gyroscope — voir le guide navigation du tableau.' },
			{ icon: 'wifi', title: 'Pilotage HA', text: 'Roborock en intégration officielle limite le cloud si vous avez déjà du Zigbee.' },
			{ icon: 'cart', title: 'Prix du jour', text: 'Les modèles sous 200 € tournent vite — vérifiez l’offre du jour avant de vous fier à un ancien comparatif.' },
			{ icon: 'child', title: 'Location ou petit logement', text: 'Pas de perçage ; prévoyez la place pour la base et un sol dégagé les premières cartes.' },
		],
		conclusion:
			'Choisissez un <strong>Roborock LiDAR</strong> intégré officiellement à Home Assistant si la domotique pilote déjà vos capteurs — commencez par le <strong>Q7 M5</strong> si le budget est serré. Reportez serpillière et station auto-vide après deux semaines de planning fiable.',
		faq: [
			{
				question: 'Robot sans Home Assistant ?',
				answer:
					'Possible si tout passe par l’app constructeur. Dès que vous croisez capteurs Zigbee, une <strong>intégration HA officielle</strong> évite un cloud de plus.',
			},
			{
				question: 'LiDAR ou caméra dans un salon encombré ?',
				answer:
					'Le <strong>LiDAR</strong> gère mieux obstacles bas et tapis ; la caméra peut suffire à budget très serré — comparatif navigation dans le tableau.',
			},
			{
				question: 'Le lavage vaut-il le surcoût ?',
				answer:
					'Lavage léger pour entretien ; serpillières rotatives avec relevage pour sols mixtes. Lisez le guide stations avant d’acheter une base difficile à vider.',
			},
		],
	},
};