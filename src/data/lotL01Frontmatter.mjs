/**
 * Lot pilote L01 — champs structure (answer30, points, conclusion, FAQ) par chemin public.
 * Appliqué par scripts/apply-lot-l01-structure.mjs
 */
export const LOT_L01_PATHS = {
	'/de/vergleiche/': {
		file: 'src/pages/de/vergleiche.md',
		answer30:
			'Starten Sie mit <strong>mBot vs mBot2</strong>, wenn Sie zwischen zwei Makeblock-Generationen wählen. Für Smart Home und Raspberry Pi eignen sich <strong>Pi 3/4/5</strong> und <strong>Home Assistant Green vs Pi 5</strong> als nächste Lesestufe.',
		points: [
			{ icon: 'child', title: 'Alter des Kindes', text: 'Die Vergleiche nennen empfohlene Altersstufen — nicht nur die Verpackung.' },
			{ icon: 'wifi', title: 'Software heute', text: 'mBlock-Version, WLAN und Python-Pfad müssen zu Ihrem Gerät passen.' },
			{ icon: 'cart', title: 'Preis am Verkaufstag', text: 'Affiliate-Links öffnen Amazon.de — Titel und Packungsinhalt vor dem Kauf prüfen.' },
			{ icon: 'tools', title: 'Ziel des Projekts', text: 'Roboter am Boden, Arduino-Auto oder Heimserver: unterschiedliche Vergleiche.' },
		],
		conclusion:
			'Lesen Sie <strong>einen</strong> Vergleich, der Ihre engste Wahl abbildet — dann den passenden Kaufberater für Budget und Alter. So vermeiden Sie zwei fast gleiche Kits im Regal.',
		faq: [
			{
				question: 'Welchen Vergleich zuerst?',
				answer: 'Beim ersten Lernroboter: <a href="/de/mbot-vs-mbot2/">mBot vs mBot2</a>. Für einen Heimserver: <a href="/de/raspberry-pi-3-vs-4-vs-5/">Raspberry Pi 3 vs 4 vs 5</a>.',
			},
			{
				question: 'Sind die Preise live?',
				answer: 'Robot-Seiten nutzen /go/-Links und Suchlinks — den Endpreis auf Amazon.de vor der Bestellung kontrollieren.',
			},
			{
				question: 'Decken die Vergleiche LEGO SPIKE ab?',
				answer: 'Ja, unter anderem <a href="/de/lego-education-computer-science-ai-2026-spike-prime-alternativen/">Alternativen zu LEGO SPIKE</a> nach Auslaufen des Direktvertriebs.',
			},
		],
	},
	'/en/buying-guides/': {
		file: 'src/pages/en/buying-guides.md',
		answer30:
			'Pick <strong>one buying question</strong> (age, budget, or smart-home gear). Start with <a href="/en/best-programmable-robot-for-kids/">best programmable robot for kids</a> if the child has no kit yet.',
		points: [
			{ icon: 'child', title: 'Real age and patience', text: 'Match the guide to how long the child can focus, not the box age alone.' },
			{ icon: 'screen', title: 'Screen or screen-free', text: 'Arrow robots and floor tiles suit younger children; blocks and Python come later.' },
			{ icon: 'cart', title: 'Check the listing', text: 'Amazon titles change — confirm mBot vs mBot2 and seller before checkout.' },
			{ icon: 'home', title: 'Smart home side', text: 'Pi RAM and Zigbee dongles have their own guides if the project is Home Assistant.' },
		],
		conclusion:
			'Use this hub as a <strong>map</strong>, then open the single guide that matches your shortlist. One well-chosen kit beats three half-used boxes.',
		faq: [
			{
				question: 'Which guide for a first robot?',
				answer: '<a href="/en/best-programmable-robot-for-kids/">Best programmable robot for kids</a> links to every age-specific guide.',
			},
			{
				question: 'UK or Canada shops?',
				answer: 'Mirrored pages under <a href="/uk/buying-guides/">/uk/</a> and <a href="/ca/buying-guides/">/ca/</a> use the same guides with regional Amazon hosts after build.',
			},
			{
				question: 'Arduino after block coding?',
				answer: 'See <a href="/en/arduino-robot-kit-for-kids/">Arduino robot kit for kids</a> once typed C/C++ is realistic (often 12+).',
			},
		],
	},
	'/en/comparisons/': {
		file: 'src/pages/en/comparisons.md',
		stripSelectors: ['nav.breadcrumb', 'div.article-toc'],
		answer30:
			'Open a comparison when two products look alike on paper but differ on <strong>price, software, or age</strong>. For a first classroom robot, start with <a href="/en/mbot-vs-mbot2/">mBot vs mBot2</a>.',
		points: [
			{ icon: 'bolt', title: 'One clear winner', text: 'Each article states which option fits a named scenario (home, class, smart home).' },
			{ icon: 'cart', title: 'Prices move', text: 'Affiliate /go/ links — confirm price and kit name on your Amazon store before paying.' },
			{ icon: 'wifi', title: 'Software path', text: 'CyberPi, mCore, Scratch, Python: the comparison spells out what installs on day one.' },
			{ icon: 'home', title: 'Not only robots', text: 'Pi generations and Home Assistant Green appear here when the hub is the decision.' },
		],
		conclusion:
			'Shortlist two names, read <strong>one</strong> comparison, then the buying guide for your child’s age to validate budget and accessories.',
		faq: [
			{
				question: 'Which comparison first on robot-educatif.info?',
				answer: 'First robot: <a href="/en/mbot-vs-mbot2/">mBot vs mBot2</a>. Home server: <a href="/en/raspberry-pi-3-vs-4-vs-5/">Raspberry Pi 3 vs 4 vs 5</a>, then <a href="/en/smart-home/home-assistant-green-vs-raspberry-pi-5/">Green vs Pi 5</a>.',
			},
			{
				question: 'Are prices in the comparisons live?',
				answer: 'Robot pages use affiliate /go/ links; confirm price and kit name on Amazon before checkout.',
			},
			{
				question: 'LEGO classroom kits?',
				answer: 'See <a href="/en/lego-education-computer-science-ai-2026-spike-prime-alternatives/">SPIKE Prime alternatives</a> after LEGO direct sales ended.',
			},
		],
	},
	'/mbot2-vs-cyberpi-comparatif/': {
		file: 'src/content/blog/mbot2-vs-cyberpi-comparatif.md',
		answer30:
			'Choisissez le <strong>mBot2</strong> pour un robot qui roule et se montre en démo ; la <strong>CyberPi</strong> seule si l’objectif est une carte avec écran, capteurs et Wi-Fi sans châssis.',
		points: [
			{ icon: 'bolt', title: 'Mobile ou sur table', text: 'Parcours au sol et capteurs de ligne : mBot2. Console, mini-jeux, objets connectés : CyberPi.' },
			{ icon: 'cart', title: 'Prix datés', text: 'Les montants du corps d’article viennent d’un relevé Amazon.fr — vérifiez la fiche du jour avant achat.' },
			{ icon: 'child', title: 'Âge réel', text: 'La fiche mBot2 indique souvent 10 ans et plus ; adaptez à la lecture et à la patience de l’enfant.' },
			{ icon: 'wifi', title: 'mBlock commun', text: 'Les deux se programment en blocs puis en Python — un seul logiciel à installer.' },
		],
		conclusion:
			'Pour un premier achat Makeblock, le <strong>mBot2</strong> reste le choix le plus parlant si l’enfant veut un robot qui roule, filme une démo et enchaîne parcours et capteurs au sol. La <strong>CyberPi seule</strong> convient quand le projet tient sur une table : interface, mini-jeux, Wi-Fi et capteurs sans châssis. Les deux passent par <strong>mBlock</strong> (blocs puis Python) ; inutile d’acheter les deux le même jour. Posez une question simple à l’élève : veut-il montrer une <strong>vidéo de robot qui avance</strong> ou un <strong>objet qu’il a codé sur l’écran</strong> ? La réponse tranche sans doubler le budget.',
		faq: [
			{
				question: 'Quelle différence entre le mBot2 et la CyberPi ?',
				answer:
					'Le mBot2 est un <strong>robot roulant complet</strong> : capteurs de ligne, obstacles et démos visibles en quelques minutes. La CyberPi est une <strong>carte avec écran et Wi-Fi</strong>, pensée pour des projets sur table (objets connectés, interfaces) plutôt que pour rouler.',
			},
			{
				question: 'La CyberPi est-elle incluse dans le mBot2 ?',
				answer:
					'La CyberPi sert de carte de commande dans le mBot2. Achetée seule, elle alimente d’autres montages Makeblock. Vérifiez toujours le <strong>contenu du kit</strong> sur la fiche Amazon du jour avant de commander.',
			},
			{
				question: 'Peut-on programmer les deux avec mBlock ?',
				answer:
					'Oui. <strong>mBlock</strong> gère les deux appareils en programmation par blocs, puis en Python sur la CyberPi ou le mBot2. Un seul logiciel à installer pour la maison ou la classe.',
			},
		],
	},
	'/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/': {
		file: 'src/content/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa.mdx',
		answer30:
			'<strong>Home Assistant</strong> reste la référence locale ouverte ; <strong>Homey</strong> simplifie le quotidien multi-protocoles ; <strong>Jeedom</strong> plaît aux profils plugins ; <strong>Alexa/Google</strong> conviennent si la voix prime sur la confidentialité.',
		points: [
			{ icon: 'home', title: 'Données chez vous', text: 'Comparez ce qui tourne sans cloud obligatoire et ce qui dépend d’un compte US.' },
			{ icon: 'cart', title: 'Coût total', text: 'Box, dongles, abonnements optionnels et temps d’installation entrent dans le budget.' },
			{ icon: 'wifi', title: 'Protocoles', text: 'Zigbee, Thread, Matter, Z-Wave : vérifiez la liste de vos appareils actuels.' },
			{ icon: 'tools', title: 'Niveau DIY', text: 'ESP32 et YAML HA ne sont pas le même effort qu’une app Homey prête à l’emploi.' },
		],
		conclusion:
			'Listez vos <strong>trois automatisations prioritaires</strong> et votre tolérance aux abonnements : le tableau du guide sert à éliminer une plateforme, pas à tout installer d’un coup.',
		faq: [
			{
				question: 'Peut-on migrer de Alexa vers Home Assistant ?',
				answer: 'Oui, souvent appareil par appareil — voir <a href="/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/">quel système choisir</a> pour le calendrier réaliste.',
			},
			{
				question: 'Homey sans abonnement ?',
				answer: 'Homey Pro évite l’abonnement cloud Homey ; les apps tierces peuvent rester payantes — lisez la fiche avant achat.',
			},
			{
				question: 'Matter change-t-il le choix en 2027 ?',
				answer: 'Matter réduit les silos mais ne remplace pas un hub pour Zigbee/Z-Wave historiques — le comparatif Matter du site complète cette page.',
			},
		],
	},
	'/de/kaufberater/': {
		file: 'src/pages/de/kaufberater.md',
		answer30:
			'Wählen Sie <strong>einen Einstieg</strong>: Alter (4–14), Budget oder Smart-Home-Zubehör. Ohne Roboters erleichert der <a href="/de/bester-programmierbarer-roboter-fuer-kinder/">Überblick programmierbare Roboter</a> die Orientierung.',
		points: [
			{ icon: 'child', title: 'Alter wirklich', text: 'Lesestufe und Ausdauer zählen mehr als die Altersangabe auf der Verpackung.' },
			{ icon: 'screen', title: 'Mit oder ohne Bildschirm', text: 'Pfeilroboter für jüngere Kinder; Blöcke und Python später.' },
			{ icon: 'cart', title: 'Angebot prüfen', text: 'Amazon-Titel wechseln — mBot und mBot2 vor dem Warenkorb vergleichen.' },
			{ icon: 'home', title: 'Raspberry & Zigbee', text: 'Pi-RAM und Zigbee-Stick haben eigene Ratgeber für Home Assistant.' },
		],
		conclusion:
			'Nutzen Sie den Hub als <strong>Landkarte</strong>, dann genau einen Ratgeber — ein gut genutztes Kit schlägt drei halb genutzte.',
		faq: [
			{ question: 'Erster Roboters?', answer: '<a href="/de/bester-programmierbarer-roboter-fuer-kinder/">Bester programmierbarer Roboter für Kinder</a> verlinkt alle Altersratgeber.' },
			{ question: 'Arduino später?', answer: '<a href="/de/arduino-roboter-bausatz-fuer-kinder/">Arduino-Roboterbausatz</a> ab etwa 12 Jahren mit Textcode.' },
			{ question: 'Weihnachten?', answer: '<a href="/de/lernroboter-weihnachtsgeschenke-2026/">Lernroboter zu Weihnachten 2026</a> mit Amazon.de-Links.' },
		],
	},
	'/en/arduino-c-functions-best-practices/': {
		file: 'src/pages/en/arduino-c-functions-best-practices.md',
		structureSkip: ['faq'],
		answer30:
			'Group repeated code into <strong>functions with parameters</strong> instead of copy-paste in <code>loop()</code> — your mBot or robot car stays readable when sensors are added.',
		points: [
			{ icon: 'tools', title: 'One job per function', text: 'Read sensor, decide, act — three short functions beat one long loop.' },
			{ icon: 'bolt', title: 'Parameters', text: 'Pass distances or pin numbers in; avoid global variables when starting out.' },
			{ icon: 'check', title: 'DRY', text: 'If you typed the same block twice, it belongs in a helper function.' },
			{ icon: 'child', title: 'Robot context', text: 'Ultrasonic stop and line follow share patterns — reuse them across lessons.' },
		],
		conclusion:
			'Finish lesson 4 (<a href="/en/arduino-c-loops-and-timing/">loops and timing</a>) first if <code>millis()</code> still feels new — functions sit on top of that timing model.',
	},
	'/en/mbot2-vs-cyberpi/': {
		file: 'src/pages/en/mbot2-vs-cyberpi.md',
		structureSkip: ['faq'],
		answer30:
			'Buy <strong>mBot2</strong> for a rolling demo and floor challenges; buy <strong>CyberPi alone</strong> for tabletop projects, screen UI, and Wi-Fi without a chassis.',
		points: [
			{ icon: 'bolt', title: 'Mobility', text: 'mBot2 is a complete rover; CyberPi is the control board — often inside mBot2.' },
			{ icon: 'cart', title: 'Check listings', text: 'Confirm pack contents on Amazon — kit vs bare board titles differ.' },
			{ icon: 'wifi', title: 'Same mBlock', text: 'Both use mBlock blocks then Python; install once for either device.' },
			{ icon: 'child', title: 'Age', text: 'Listing often says 8+ or 10+ — match reading level and patience.' },
		],
		conclusion:
			'Ask what the child wants to show first: a <strong>video of a robot moving</strong> or a <strong>gadget on the desk</strong> — that single answer picks the kit.',
	},
	'/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/': {
		file: 'src/pages/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa.md',
		answer30:
			'<strong>Home Assistant</strong> for open local control; <strong>Homey</strong> for easier multi-radio daily use; <strong>Jeedom</strong> for plugin-centric setups; <strong>Alexa/Google</strong> when voice beats privacy.',
		points: [
			{ icon: 'home', title: 'Local data', text: 'See what runs without mandatory cloud and what needs a US account.' },
			{ icon: 'cart', title: 'Total cost', text: 'Hub, dongles, optional subscriptions, and install time all count.' },
			{ icon: 'wifi', title: 'Protocols', text: 'Match Zigbee, Thread, Matter, and Z-Wave to devices you already own.' },
			{ icon: 'tools', title: 'DIY level', text: 'ESP32 and YAML are not the same effort as a polished consumer app.' },
		],
		conclusion:
			'If you like YAML, MQTT and owning your data, <strong>Home Assistant</strong> (often on a Green or Pi) is still the long-term hub. Choose <strong>Homey Pro</strong> when everyone at home needs a polished app and multi-radio pairing without reading forums. <strong>Jeedom</strong> fits if you already think in plugins and French community docs. Stay on <strong>Alexa or Google</strong> only when voice shortcuts matter more than local control — then add one local hub later for Zigbee devices that refuse the cloud.',
		faq: [
			{
				question: 'Migrate off Alexa?',
				answer:
					'Plan <strong>one room or protocol at a time</strong> (plugs first, then lights). Keep Alexa as a voice front-end while Home Assistant or Homey becomes the source of truth. Our <a href="/en/smart-home/home-assistant-jeedom-homey-which-hub/">hub comparison</a> lists realistic order and downtime.',
			},
			{
				question: 'Homey subscription?',
				answer:
					'<strong>Homey Pro</strong> runs automations locally without a mandatory Homey Cloud fee. Some third-party apps are paid once or yearly — check the app page before you rely on it for heating or security.',
			},
			{
				question: 'Matter in 2027?',
				answer:
					'Matter makes <strong>new</strong> accessories easier to pair across ecosystems, but it does not replace coordinators for existing Zigbee or Z-Wave mesh. Treat Matter as a plus when you buy hardware, not as a reason to rip out a working Zigbee stick.',
			},
		],
	},
	'/c-arduino-boucles-timing/': {
		file: 'src/content/blog/c-arduino-boucles-timing.md',
		structureSkip: ['faq'],
		answer30:
			'Sur un robot, une boucle <code>while</code> relit les capteurs en continu ; <code>delay()</code> bloque tout le programme ; <code>millis()</code> permet un clignotement ou un bip <strong>sans</strong> figer les boutons.',
		points: [
			{ icon: 'bolt', title: 'delay() simple mais bloquant', text: 'Cinq secondes de delay, cinq secondes sans obstacle détecté.' },
			{ icon: 'tools', title: 'millis() pour cadencer', text: 'Comparer l’instant courant à la dernière action, sans arrêter loop().' },
			{ icon: 'check', title: 'Compteurs', text: 'for et while pour répéter des mesures ou limiter les essais.' },
			{ icon: 'child', title: 'Cours mBot', text: 'Les exercices reprennent ultrason et boutons du robot en salle.' },
		],
		conclusion:
			'Quand <code>millis()</code> est stable, passez aux <a href="/c-arduino-fonctions-modularite-bonnes-pratiques/">fonctions et modularité</a> pour éviter de dupliquer le même code dans loop().',
	},
	'/nl/unboxing-kit-electrohobby-esp32/': {
		file: 'src/pages/nl/unboxing-kit-electrohobby-esp32.md',
		structureSkip: ['faq'],
		answer30:
			'Dit <strong>ESP32-starterkit</strong> levert sensoren en relais voor <strong>ESPHome</strong> en Home Assistant — ideaal als u al een hub hebt en lokaal wilt bouwen, niet als eerste cadeau zonder begeleiding.',
		points: [
			{ icon: 'tools', title: 'Inhoud controleren', text: 'Vergelijk de onderdelenlijst met de foto’s vóór u soldeert of flash.' },
			{ icon: 'wifi', title: 'ESPHome-pad', text: 'Flashen, OTA-updates en koppelen aan Homey of Home Assistant vragen tijd.' },
			{ icon: 'home', title: 'Niet alleen voor kinderen', text: 'Geschikt voor makers; jongere kinderen hebben eerst een kant-en-klaar robot.' },
			{ icon: 'cart', title: 'Prijs op de dag', text: 'Geen prijs verzinnen — controleer de actuele aanbieding op amazon.nl via /go/.' },
		],
		conclusion:
			'Zonder smart-home-hub is dit doosje pas zinvol na <a href="/nl/eerste-stappen-esp32-esphome-homey-pro/">ESPHome en Homey</a>; met hub wordt het een goed tweede project na een Plant Monitor of temperatuursensor.',
	},
};