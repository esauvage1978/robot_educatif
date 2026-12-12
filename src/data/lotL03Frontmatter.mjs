/**
 * Lot L03 test-reprise-CD — champs structure par chemin public (fichiers src présents).
 * Appliqué par scripts/apply-lot-l03-structure.mjs
 */
export const LOT_L03_PATHS = {
	'/sphero-blueprint-robotics-presentation-avis-robot-modulaire/': {
		file: 'src/content/blog/sphero-blueprint-robotics-presentation-avis-robot-modulaire.mdx',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'<strong>Sphero Blueprint Robotics</strong> (fin 2026) cible le <strong>lycée et les clubs</strong> avec un châssis modulaire et du <strong>Python</strong> ; pour un <strong>premier robot</strong> en classe ou à la maison, le <strong>mBot2</strong> reste plus simple à lancer avec <strong>mBlock</strong>.',
		points: [
			{ icon: 'child', title: 'Âge et filière', text: 'Blueprint vise collège–lycée et projets longs ; mBot2 convient dès ~10 ans avec démo mobile rapide.' },
			{ icon: 'tools', title: 'Modularité', text: 'Blueprint = mécanique reconfigurable ; mBot2 = robot roulant prêt à programmer le jour même.' },
			{ icon: 'wifi', title: 'Logiciel', text: 'IDE Sphero + Python sur Blueprint ; mBlock (blocs puis Python) sur mBot2 — deux écosystèmes distincts.' },
			{ icon: 'cart', title: 'Budget école', text: 'Vérifiez le prix du jour sur Amazon avant commande — les gammes premium et Makeblock ne se recouvrent pas toujours.' },
		],
		conclusion:
			'Pour une <strong>équipe lycée</strong> qui veut du <strong>mécanique modulaire</strong> et des séances longues, Blueprint mérite d’être sur la liste dès que le prix et le stock sont clairs. Pour un <strong>premier achat</strong> ou une classe qui débute, le <strong>mBot2</strong> reste le choix le plus rapide : robot qui roule, capteurs au sol et <strong>mBlock</strong> déjà documenté sur le site. Comparez les deux besoins avant de mélanger IDE Sphero et mBlock la même année.',
		faq: [
			{
				question: 'Blueprint ou mBot2 pour un cours au collège ?',
				answer:
					'Pour une <strong>première série de séances</strong> avec démo visible en dix minutes, le <strong>mBot2</strong> l’emporte. Blueprint convient quand les élèves ont déjà dépassé les sphères Sphero et veulent du <strong>châssis modulaire</strong> et du Python sur une plateforme Sphero.',
			},
			{
				question: 'Faut-il attendre Blueprint si on a un budget limité ?',
				answer:
					'Non si l’objectif est un robot opérationnel cette année : le <strong>mBot2</strong> et le <strong>mBot Ranger</strong> couvrent déjà robotique mobile et projets progressifs. Blueprint reste une option « fin 2026 » à surveiller pour les clubs STI2D.',
			},
			{
				question: 'Les deux se programment-ils en Python ?',
				answer:
					'Oui, mais pas avec le même outil : <strong>Python</strong> via l’IDE Sphero sur Blueprint, et <strong>mBlock + Python</strong> sur mBot2. Prévoyez un seul fil logiciel par promotion pour limiter le temps d’installation.',
			},
		],
	},
	'/en/sphero-blueprint-robotics-review-modular-robot/': {
		file: 'src/pages/en/sphero-blueprint-robotics-review-modular-robot.md',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'<strong>Sphero Blueprint Robotics</strong> (late 2026) targets <strong>high school and clubs</strong> with a modular chassis and <strong>Python</strong>; for a <strong>first classroom robot</strong>, <strong>mBot2</strong> is still easier to run day one with <strong>mBlock</strong>.',
		points: [
			{ icon: 'child', title: 'Age and goals', text: 'Blueprint suits longer capstone builds; mBot2 fits roughly 10+ with a rolling demo fast.' },
			{ icon: 'tools', title: 'Hardware', text: 'Blueprint = reconfigurable mechanics; mBot2 = complete rover out of the box.' },
			{ icon: 'wifi', title: 'Software', text: 'Sphero IDE + Python vs mBlock blocks then Python — plan one stack per class.' },
			{ icon: 'cart', title: 'Listings', text: 'Confirm kit names and today’s price on Amazon before ordering either platform.' },
		],
		conclusion:
			'Choose <strong>Blueprint</strong> when a team already outgrew Sphero spheres and wants <strong>modular engineering</strong> with Python. Choose <strong>mBot2</strong> when you need a <strong>rolling robot this term</strong>, familiar block coding, and a path to Python without learning a new IDE. One clear scenario beats buying both at once.',
		faq: [
			{
				question: 'Blueprint or mBot2 for a first STEM class?',
				answer:
					'<strong>mBot2</strong> wins for week-one demos and mBlock lessons. <strong>Blueprint</strong> fits when students are ready for longer mechanical projects and Sphero’s Python workflow.',
			},
			{
				question: 'Should schools wait for Blueprint?',
				answer:
					'Not if you need hardware now: <strong>mBot2</strong> and <strong>mBot Ranger</strong> already cover mobile robotics. Treat Blueprint as a late-2026 option to watch for club budgets.',
			},
			{
				question: 'Do both support Python?',
				answer:
					'Yes, with different tools: Sphero’s IDE on Blueprint, <strong>mBlock</strong> on mBot2. Standardise on one environment per cohort to save setup time.',
			},
		],
	},
	'/de/sphero-blueprint-robotics-test-modularer-roboter/': {
		file: 'src/pages/de/sphero-blueprint-robotics-test-modularer-roboter.md',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'<strong>Sphero Blueprint Robotics</strong> (Ende 2026) richtet sich an <strong>Oberstufe und AGs</strong> mit modularem Aufbau und <strong>Python</strong>; als <strong>Erstroboter</strong> bleibt der <strong>mBot2</strong> mit <strong>mBlock</strong> praktischer.',
		points: [
			{ icon: 'child', title: 'Alter & Ziel', text: 'Blueprint für längere Projekte; mBot2 ab ca. 10 Jahren mit schneller Roll-Demo.' },
			{ icon: 'tools', title: 'Mechanik', text: 'Blueprint = umbaubar; mBot2 = fertiger Lernroboter mit Sensoren.' },
			{ icon: 'wifi', title: 'Software', text: 'Sphero-IDE vs. mBlock — pro Kurs ein Ökosystem wählen.' },
			{ icon: 'cart', title: 'Angebot prüfen', text: 'Kit-Bezeichnung und Tagespreis auf Amazon.de vor dem Kauf kontrollieren.' },
		],
		conclusion:
			'<strong>Blueprint</strong> lohnt sich für Teams, die modulare Mechanik und Python über Sphero fahren wollen. <strong>mBot2</strong> bleibt die sichere Wahl für den schnellen Einstieg in der Klasse. Beides parallel einzuführen kostet Installations- und Supportzeit — lieber ein klares Szenario wählen.',
		faq: [
			{
				question: 'Blueprint oder mBot2 für die Sekundarstufe?',
				answer:
					'Für den <strong>schnellen Unterrichtseinstieg</strong>: <strong>mBot2</strong>. Blueprint passt, wenn Schülerinnen und Schüler längere Mechanik-Projekte mit Sphero-Python stemmen.',
			},
			{
				question: 'Auf Blueprint warten?',
				answer:
					'Nur wenn kein Roboters sofort nötig ist. <strong>mBot2</strong> und <strong>mBot Ranger</strong> decken mobile Robotik heute schon ab.',
			},
			{
				question: 'Python auf beiden?',
				answer:
					'Ja, aber mit unterschiedlichen IDEs. Einheitlich <strong>mBlock</strong> oder Sphero wählen, nicht beides im selben Halbjahr.',
			},
		],
	},
	'/it/sphero-blueprint-robotics-recensione-robot-modulare/': {
		file: 'src/pages/it/sphero-blueprint-robotics-recensione-robot-modulare.md',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'<strong>Sphero Blueprint Robotics</strong> (fine 2026) mira al <strong>liceo e ai club</strong> con telaio modulare e <strong>Python</strong>; come <strong>primo robot</strong>, <strong>mBot2</strong> con <strong>mBlock</strong> resta più immediato.',
		points: [
			{ icon: 'child', title: 'Età e percorso', text: 'Blueprint per progetti lunghi; mBot2 intorno ai 10 anni con demo che si muove subito.' },
			{ icon: 'tools', title: 'Modularità', text: 'Blueprint = meccanica riconfigurabile; mBot2 = rover completo.' },
			{ icon: 'wifi', title: 'Software', text: 'IDE Sphero vs mBlock — un solo ambiente per classe.' },
			{ icon: 'cart', title: 'Prezzo', text: 'Controlla titolo e prezzo del giorno su Amazon.it prima dell’ordine.' },
		],
		conclusion:
			'Scegli <strong>Blueprint</strong> se il team vuole ingegneria modulare e Python Sphero. Scegli <strong>mBot2</strong> se serve un robot che rotola già quest’anno con blocchi e poi Python. Un solo filo didattico vale più di due kit a metà.',
		faq: [
			{
				question: 'Blueprint o mBot2 a scuola?',
				answer:
					'<strong>mBot2</strong> per le prime ore con demo visibile. <strong>Blueprint</strong> quando si superano le sfere Sphero e servono progetti meccanici lunghi.',
			},
			{
				question: 'Conviene aspettare Blueprint?',
				answer:
					'No se serve hardware subito: <strong>mBot2</strong> e <strong>mBot Ranger</strong> coprono già la robotica mobile.',
			},
			{
				question: 'Python su entrambi?',
				answer:
					'Sì, ma con IDE diversi. Standardizza su <strong>mBlock</strong> o Sphero, non entrambi nello stesso anno scolastico.',
			},
		],
	},
	'/es/sphero-blueprint-robotics-opinion-robot-modular/': {
		file: 'src/pages/es/sphero-blueprint-robotics-opinion-robot-modular.md',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'<strong>Sphero Blueprint Robotics</strong> (finales de 2026) apunta a <strong>instituto y clubs</strong> con chasis modular y <strong>Python</strong>; como <strong>primer robot</strong>, el <strong>mBot2</strong> con <strong>mBlock</strong> sigue siendo más directo.',
		points: [
			{ icon: 'child', title: 'Edad', text: 'Blueprint para proyectos largos; mBot2 desde unos 10 años con demo móvil rápida.' },
			{ icon: 'tools', title: 'Mecánica', text: 'Blueprint reconfigurable; mBot2 robot completo con sensores.' },
			{ icon: 'wifi', title: 'Software', text: 'IDE Sphero frente a mBlock: elige un entorno por grupo.' },
			{ icon: 'cart', title: 'Precio', text: 'Revisa la ficha y el precio del día en Amazon.es antes de comprar.' },
		],
		conclusion:
			'<strong>Blueprint</strong> encaja si el equipo busca mecánica modular y Python en el ecosistema Sphero. <strong>mBot2</strong> encaja si hace falta un robot que ruede este curso con bloques y camino a Python. Mejor un escenario claro que dos plataformas a medias.',
		faq: [
			{
				question: '¿Blueprint o mBot2 en clase?',
				answer:
					'<strong>mBot2</strong> para las primeras sesiones con demo visible. <strong>Blueprint</strong> cuando los alumnos quieren proyectos mecánicos largos con Python Sphero.',
			},
			{
				question: '¿Esperar a Blueprint?',
				answer:
					'Solo si no urge material: <strong>mBot2</strong> y <strong>mBot Ranger</strong> ya cubren robótica móvil.',
			},
			{
				question: '¿Python en ambos?',
				answer:
					'Sí, con herramientas distintas. Unifica <strong>mBlock</strong> o Sphero por curso escolar.',
			},
		],
	},
	'/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente/': {
		file: 'src/content/blog/decouvrez-makeblock-cyberpi-une-carte-de-developpement-electronique-polyvalente.md',
		heroImage: '../../assets/blog-heroes/hero-cyberpi.webp',
		answer30:
			'La <strong>CyberPi</strong> est une carte avec écran, capteurs et Wi-Fi pour projets sur table ; le <strong>mBot2</strong> intègre cette carte dans un <strong>robot qui roule</strong> — achetez la carte seule pour le bureau, le robot pour les parcours au sol.',
		points: [
			{ icon: 'bolt', title: 'Mobile ou fixe', text: 'Démo sur table, mini-jeux et objets connectés : CyberPi seule. Ligne au sol et capteurs de déplacement : mBot2.' },
			{ icon: 'wifi', title: 'mBlock commun', text: 'Blocs puis Python sur les deux — un seul logiciel Makeblock à installer.' },
			{ icon: 'tools', title: 'mBuild vs RJ25', text: 'CyberPi utilise mBuild, pas les capteurs RJ25 du mBot classique.' },
			{ icon: 'cart', title: 'Prix daté', text: 'Le montant cité dans l’article vient d’un relevé passé — vérifiez la fiche Amazon du jour.' },
		],
		conclusion:
			'Pour montrer une interface sur l’écran de la carte et explorer le Wi-Fi sans châssis, la <strong>CyberPi seule</strong> suffit. Pour une vidéo de robot qui avance et des activités capteurs au sol, prenez le <strong>mBot2</strong>. Les deux passent par <strong>mBlock</strong> : inutile d’acheter les deux le même jour sans projet précis.',
		faq: [
			{
				question: 'CyberPi seule ou mBot2 ?',
				answer:
					'<strong>CyberPi seule</strong> pour le bureau ; <strong>mBot2</strong> si l’élève veut surtout un robot roulant avec la même carte à l’intérieur.',
			},
			{
				question: 'À quel âge ?',
				answer: 'Vers 8–9 ans avec adulte en blocs ; vers 10 ans pour Python avec accompagnement — adaptez à la lecture et à la patience.',
			},
			{
				question: 'Les capteurs mBot v1 sont-ils compatibles ?',
				answer: 'Non : la CyberPi utilise le bus <strong>mBuild</strong>, pas le connecteur <strong>RJ25</strong> de l’ancien mBot.',
			},
		],
	},
	'/en/makeblock-cyberpi-overview/': {
		file: 'src/pages/en/makeblock-cyberpi-overview.md',
		stripSelectors: ['div.article-toc'],
		answer30:
			'The <strong>CyberPi</strong> is a board with a screen, sensors, and Wi-Fi for desk projects; <strong>mBot2</strong> embeds the same brain in a <strong>rolling robot</strong> — buy the board alone for tabletop coding, the robot for floor challenges.',
		points: [
			{ icon: 'bolt', title: 'Desk or rover', text: 'UI, sound, and Wi-Fi gadgets: CyberPi alone. Line follow and distance demos: mBot2.' },
			{ icon: 'wifi', title: 'One mBlock install', text: 'Blocks then Python on both devices with Makeblock mBlock 5.' },
			{ icon: 'tools', title: 'mBuild bus', text: 'CyberPi extensions use mBuild, not legacy mBot RJ25 sensors.' },
			{ icon: 'child', title: 'Age', text: 'Often 8–9 with adult for blocks; 10+ for Python with support — match reading level.' },
		],
		conclusion:
			'Pick <strong>CyberPi alone</strong> when the project stays on the desk and the child wants the built-in screen. Pick <strong>mBot2</strong> when the goal is a rolling demo and floor sensors. Install <strong>mBlock</strong> once — you do not need both hardware boxes on day one.',
		faq: [
			{
				question: 'What is the Makeblock CyberPi?',
				answer:
					'CyberPi is a compact ESP32 board with a colour screen, joystick, microphone, speaker, light sensor, and gyroscope. It powers the mBot2 robot and can be bought alone for desk projects in mBlock blocks or Python.',
			},
			{
				question: 'At what age is CyberPi appropriate?',
				answer:
					'From about 8–9 with an adult for blocks; from about 10 for Python with support. It suits middle-school makers who already understand loops from Scratch or mBlock.',
			},
			{
				question: 'CyberPi alone or mBot2?',
				answer:
					'CyberPi alone for screen, sound, and desk coding. Choose mBot2 if you want a rolling robot with the same CyberPi brain, encoder motors, and rechargeable battery.',
			},
		],
	},
	'/de/makeblock-cyberpi-ueberblick/': {
		file: 'src/pages/de/makeblock-cyberpi-ueberblick.md',
		answer30:
			'Die <strong>CyberPi</strong> ist eine Platine mit Display, Sensoren und WLAN für Projekte am Tisch; der <strong>mBot2</strong> steckt dieselbe Karte in einen <strong>fahrenden Robot</strong> — Platine allein fürs Schreibtischprojekt, Robot für Boden-Challenges.',
		points: [
			{ icon: 'bolt', title: 'Tisch oder Rover', text: 'Mini-Spiele und IoT am Tisch: CyberPi allein. Linien und Hindernisse: mBot2.' },
			{ icon: 'wifi', title: 'mBlock', text: 'Blöcke und später Python — einmal installieren für beide Wege.' },
			{ icon: 'tools', title: 'mBuild', text: 'Erweiterungen über mBuild, nicht RJ25 vom klassischen mBot.' },
			{ icon: 'child', title: 'Alter', text: 'Oft ab ca. 10 mit Lesen am PC und Erwachsenen bei der ersten Einrichtung.' },
		],
		conclusion:
			'<strong>CyberPi allein</strong>, wenn das Projekt auf dem Tisch bleibt. <strong>mBot2</strong>, wenn Kinder einen Robot zeigen wollen, der fährt. Beides nutzt <strong>mBlock</strong> — beide Kits am selben Tag sind selten nötig.',
		faq: [
			{
				question: 'Ab welchem Alter eignet sich die CyberPi?',
				answer:
					'Makeblock richtet CyberPi und mBot2 an ältere Kinder und Jugendliche (ca. 10+) aus, wenn Lesen am Computer sitzt und ein Erwachsener bei der ersten Installation hilft.',
			},
			{
				question: 'Braucht die CyberPi einen mBot?',
				answer: 'Nein. Die Platine läuft allein am Tisch; der mBot2 nutzt dieselbe CyberPi als Herzstück für fahrende Projekte.',
			},
			{
				question: 'CyberPi allein oder mBot2?',
				answer:
					'CyberPi allein für Display, Sound und Tischprojekte. mBot2, wenn ein fahrender Robot mit Encodermotoren und Akku im Kit stehen soll.',
			},
		],
	},
	'/it/makeblock-cyberpi-panoramica/': {
		file: 'src/pages/it/makeblock-cyberpi-panoramica.md',
		answer30:
			'La <strong>CyberPi</strong> è una scheda con schermo, sensori e Wi-Fi per progetti da tavolo; <strong>mBot2</strong> integra lo stesso cervello in un <strong>robot che si muove</strong> — scheda da sola per il banco, robot per piste e sensori a terra.',
		points: [
			{ icon: 'bolt', title: 'Tavolo o rover', text: 'Interfaccia e suono: CyberPi da sola. Seguire linee e ostacoli: mBot2.' },
			{ icon: 'wifi', title: 'mBlock', text: 'Blocchi e poi Python con un’unica installazione mBlock 5.' },
			{ icon: 'tools', title: 'mBuild', text: 'Moduli magnetici mBuild, non RJ25 del vecchio mBot.' },
			{ icon: 'child', title: 'Età', text: 'Spesso dai 10 anni con lettura autonoma e adulto per la prima configurazione.' },
		],
		conclusion:
			'Scegli la <strong>CyberPi da sola</strong> per progetti sul tavolo. Scegli <strong>mBot2</strong> se l’obiettivo è un robot che rotola. <strong>mBlock</strong> basta una volta — non servono entrambi i kit lo stesso giorno.',
		faq: [
			{
				question: 'Da che età ha senso la CyberPi?',
				answer:
					'Makeblock la posiziona insieme a mBot2 verso i 10 anni e oltre, con lettura autonoma al PC e un adulto per la prima installazione.',
			},
			{
				question: 'Serve un robot mBot per usare la CyberPi?',
				answer: 'No: la scheda funziona da sola sul tavolo; mBot2 integra la stessa CyberPi come cervello del robot.',
			},
			{
				question: 'CyberPi da sola o mBot2?',
				answer:
					'CyberPi da sola per schermo e codice al banco. mBot2 se vuoi un robot mobile con motori encoder e batteria ricaricabile.',
			},
		],
	},
	'/python-inter-tests-qualite/': {
		file: 'src/content/blog/python-inter-tests-qualite.md',
		answer30:
			'Les <strong>tests automatisés</strong> figent le comportement attendu : commence par <code>assert</code> en local, puis une <strong>suite unittest ou pytest</strong> relançable avant chaque modification — complétée par un linter (<strong>ruff</strong> ou flake8).',
		points: [
			{ icon: 'check', title: 'assert rapide', text: 'Pratique en cours, mais supprimé avec `python -O` — pas pour la sécurité en production.' },
			{ icon: 'tools', title: 'unittest', text: 'Classes TestCase et méthodes test_* : erreurs lisibles en classe.' },
			{ icon: 'bolt', title: 'pytest', text: 'Fonctions test_* et assert simples ; découverte dans tests/ ou test_*.py.' },
			{ icon: 'screen', title: 'Linter', text: 'Ruff ou flake8 repèrent le style sans exécuter la logique métier.' },
		],
		conclusion:
			'Après cette leçon, lance <strong>pytest -v</strong> sur un petit module de ta série Python intermédiaire, puis ajoute <strong>ruff check</strong> en habitude. Les tests protègent la logique ; le linter nettoie la forme — les deux ensemble évitent les « petites corrections » qui cassent ailleurs.',
		faq: [
			{
				question: 'Pourquoi ne pas s’appuyer sur assert en production ?',
				answer:
					'<code>assert</code> lève <code>AssertionError</code> si la condition est fausse, mais Python <strong>supprime</strong> les assert avec <code>python -O</code>. Réserve-les aux tests rapides et à pytest ; utilise unittest ou des vérifications explicites en production.',
			},
			{
				question: 'Test unitaire ou test d’intégration ?',
				answer:
					'Le <strong>test unitaire</strong> isole une fonction ou une classe (dépendances simulées). Le <strong>test d’intégration</strong> enchaîne plusieurs composants ou fichiers réels. Cette leçon reste sur les bases unitaires et les linters.',
			},
			{
				question: 'Comment pytest trouve-t-il les tests ?',
				answer:
					'Par convention : fichiers <code>test_*.py</code> ou dossier <code>tests/</code>, fonctions <code>test_*</code>. Lance <code>pytest -v</code> à la racine du projet pour voir la liste découverte.',
			},
		],
	},
	'/en/python-intermediate-tests/': {
		file: 'src/pages/en/python-intermediate-tests.md',
		answer30:
			'<strong>Automated tests</strong> capture expected behavior: start with <code>assert</code> locally, then a <strong>unittest or pytest</strong> suite you re-run before every change — paired with a linter (<strong>ruff</strong> or flake8).',
		points: [
			{ icon: 'check', title: 'Quick assert', text: 'Fine for lessons, but stripped by `python -O` — not for production safety checks.' },
			{ icon: 'tools', title: 'unittest', text: 'TestCase classes and test_* methods give structured failure messages.' },
			{ icon: 'bolt', title: 'pytest', text: 'Plain test_* functions and asserts; discovery via tests/ or test_*.py.' },
			{ icon: 'screen', title: 'Linter', text: 'Ruff or flake8 flags style issues without running business logic.' },
		],
		conclusion:
			'Run <strong>pytest -v</strong> on a tiny module after this lesson, then make <strong>ruff check</strong> a habit. Tests guard behavior; the linter guards shape — together they catch regressions before merge.',
		faq: [
			{
				question: 'Why should production checks not rely on assert?',
				answer:
					'assert raises AssertionError when the condition is false, but Python removes assert statements when you run with python -O. Use assert for quick local checks and for pytest. Use unittest or explicit checks when a failure must still happen in an optimized production run.',
			},
			{
				question: 'How is a unit test different from an integration test?',
				answer:
					'A unit test exercises one isolated piece, often a function or a class with stand-in dependencies. An integration test runs several components together, sometimes with real files or other input and output. This lesson stays on unit-test basics and on linters.',
			},
			{
				question: 'How does pytest discover tests?',
				answer:
					'By naming: files named test_*.py or a tests/ folder, functions named test_*. Run pytest -v at the project root to list what it finds.',
			},
		],
	},
	'/projet-inter-agenda-4-tests-pytest/': {
		file: 'src/content/blog/projet-inter-agenda-4-tests-pytest.md',
		answer30:
			'Dans le projet <strong>Agenda CLI</strong>, <strong>pytest</strong> isole <code>AgendaService</code> avec <strong>tmp_path</strong> (fichier temporaire par test) ou un stockage simulé — une assertion par comportement métier.',
		points: [
			{ icon: 'tools', title: 'Fixture tmp_path', text: 'Chaque test reçoit un répertoire vide ; le JSON d’agenda ne pollue pas le disque.' },
			{ icon: 'check', title: 'Service seul', text: 'Tester ajout, liste vide et ID inconnu sans passer par la CLI.' },
			{ icon: 'bolt', title: 'Mocks', text: 'Injecter un faux storage en mémoire pour des cas d’erreur JSON.' },
			{ icon: 'screen', title: 'CLI plus tard', text: 'test_cli reste optionnel tant que argparse n’est pas factorisé.' },
		],
		conclusion:
			'Structure un dossier <strong>tests/</strong> avec <code>test_service.py</code> avant d’attaquer la partie CLI : quand le modèle change, pytest signale les régressions en quelques secondes. Passe à la <a href="/projet-inter-agenda-5-cli-argparse/">partie 5 argparse</a> une fois les règles métier couvertes.',
		faq: [
			{
				question: 'Pourquoi tmp_path plutôt qu’un fichier fixe ?',
				answer:
					'<strong>tmp_path</strong> crée un dossier temporaire par test : les tests restent parallélisables et ne laissent pas <code>agenda.json</code> dans le repo.',
			},
			{
				question: 'Que tester avant la CLI ?',
				answer:
					'Les règles de <code>AgendaService</code> : ajout valide, suppression d’un ID absent, lecture d’un JSON invalide. La ligne de commande vient après.',
			},
			{
				question: 'Quelle commande pour lancer la suite ?',
				answer: 'À la racine du projet : <code>pytest -v</code>. Ajoute <code>-k nom</code> pour filtrer un test pendant le debug.',
			},
		],
	},
	'/domotique/unboxing-kit-electrohobby-esp32/': {
		file: 'src/content/domotique/unboxing-kit-electrohobby-esp32.mdx',
		structureSkip: ['faq'],
		answer30:
			'Le 19 novembre 2026, nous avons reçu un colis <strong>offert par ElectroHobby.es</strong> : deux ESP32 DevKit, une ESP32-C3, capteurs et relais. Ce texte est un <strong>déballage</strong> du contenu — <strong>pas encore un test</strong> ni un verdict qualité.',
		points: [
			{ icon: 'tools', title: 'Inventaire réel', text: 'Comparez la liste du colis aux photos avant de souder ou flasher.' },
			{ icon: 'wifi', title: 'Piste ESPHome', text: 'Les cartes serviront aux futurs tutoriels domotique du site, pas comme premier cadeau enfant.' },
			{ icon: 'home', title: 'Hub recommandé', text: 'Sans Home Assistant ou Homey, le kit n’a de sens qu’après un guide d’entrée ESP32.' },
			{ icon: 'cart', title: 'Pas de prix inventé', text: 'Consultez l’offre du jour sur la boutique ou Amazon si vous cherchez un équivalent.' },
		],
		conclusion:
			'Conservez ce colis comme <strong>réserve de cartes et capteurs</strong> pour les prochains articles ESP32 du site. Nous publierons les essais au fur et à mesure ; jusqu’ici, seule la <strong>liste du contenu</strong> fait foi.',
	},
	'/en/smart-home/electrohobby-esp32-kit-unboxing/': {
		file: 'src/pages/en/smart-home/electrohobby-esp32-kit-unboxing.md',
		structureSkip: ['faq'],
		answer30:
			'On 19 November 2026 we received a parcel <strong>gifted by ElectroHobby.es</strong>: two ESP32 DevKit boards, an ESP32-C3, sensors, and relays. This page is an <strong>unboxing</strong> of that shipment — <strong>not a hands-on review</strong> yet.',
		points: [
			{ icon: 'tools', title: 'Check the list', text: 'Match parts to the photos before you flash or solder anything.' },
			{ icon: 'wifi', title: 'ESPHome path', text: 'Planned for upcoming smart-home tutorials, not a child’s first robot gift.' },
			{ icon: 'home', title: 'Need a hub', text: 'Without Home Assistant or similar, start with an ESP32 starter guide first.' },
			{ icon: 'cart', title: 'No made-up prices', text: 'Check today’s shop listing if you want an equivalent kit.' },
		],
		conclusion:
			'Treat this shipment as <strong>hardware stock</strong> for future ESP32 walkthroughs on the site. Follow-up tests will come article by article; for now only the <strong>parts list</strong> is confirmed.',
	},
	'/de/smart-home/electrohobby-esp32-kit-auspacken/': {
		file: 'src/pages/de/smart-home/electrohobby-esp32-kit-auspacken.md',
		structureSkip: ['faq'],
		answer30:
			'Am 19. November 2026 erhielten wir ein Paket <strong>geschenkt von ElectroHobby.es</strong> mit zwei ESP32-DevKit, ESP32-C3, Sensoren und Relais. Dieser Text ist ein <strong>Unboxing</strong> — <strong>noch kein Praxistest</strong>.',
		points: [
			{ icon: 'tools', title: 'Inhalt prüfen', text: 'Teileliste mit Fotos abgleichen, bevor du flashst oder lötest.' },
			{ icon: 'wifi', title: 'ESPHome später', text: 'Geplant für kommende Smart-Home-Tutorials, kein erstes Kinderroboter-Geschenk.' },
			{ icon: 'home', title: 'Hub nötig', text: 'Ohne Home Assistant erst einen ESP32-Einstieg lesen.' },
			{ icon: 'cart', title: 'Keine erfundenen Preise', text: 'Aktuelles Angebot im Shop prüfen, wenn du Nachbau suchst.' },
		],
		conclusion:
			'Nutze das Kit als <strong>Materialreserve</strong> für kommende ESP32-Artikel. Messungen und Urteile folgen später; hier zählt nur der <strong>Inventarstand</strong>.',
	},
	'/it/domotica/unboxing-kit-electrohobby-esp32/': {
		file: 'src/pages/it/domotica/unboxing-kit-electrohobby-esp32.md',
		structureSkip: ['faq'],
		answer30:
			'Il 19 novembre 2026 abbiamo ricevuto un pacco <strong>offerto da ElectroHobby.es</strong> con due ESP32 DevKit, ESP32-C3, sensori e relè. Questa pagina è un <strong>unboxing</strong> — <strong>non ancora una prova</strong> sul campo.',
		points: [
			{ icon: 'tools', title: 'Lista reale', text: 'Confronta l’inventario con le foto prima di saldare o flashare.' },
			{ icon: 'wifi', title: 'Percorso ESPHome', text: 'Per i futuri tutorial smart home del sito, non come primo regalo robot.' },
			{ icon: 'home', title: 'Serve un hub', text: 'Senza Home Assistant, inizia da una guida introduttiva ESP32.' },
			{ icon: 'cart', title: 'Niente prezzi inventati', text: 'Controlla l’offerta del giorno se cerchi un kit simile.' },
		],
		conclusion:
			'Tratta il colis come <strong>scorta di componenti</strong> per i prossimi articoli ESP32. I test arriveranno a parte; per ora vale solo l’<strong>elenco del contenuto</strong>.',
	},
	'/es/domotica/unboxing-kit-electrohobby-esp32/': {
		file: 'src/pages/es/domotica/unboxing-kit-electrohobby-esp32.md',
		structureSkip: ['faq'],
		answer30:
			'El 19 de noviembre de 2026 recibimos un paquete <strong>cedido por ElectroHobby.es</strong> con dos ESP32 DevKit, ESP32-C3, sensores y relés. Este artículo es un <strong>unboxing</strong> — <strong>aún no es una prueba</strong> en laboratorio.',
		points: [
			{ icon: 'tools', title: 'Inventario', text: 'Compara la lista con las fotos antes de soldar o flashear.' },
			{ icon: 'wifi', title: 'Ruta ESPHome', text: 'Pensado para futuros tutoriales domóticos, no como primer robot infantil.' },
			{ icon: 'home', title: 'Hace falta un hub', text: 'Sin Home Assistant, empieza por una guía ESP32 básica.' },
			{ icon: 'cart', title: 'Sin precios inventados', text: 'Consulta la tienda si buscas un kit equivalente.' },
		],
		conclusion:
			'Guarda el kit como <strong>reserva de hardware</strong> para los próximos artículos ESP32. Las mediciones vendrán después; aquí solo cuenta el <strong>contenido del envío</strong>.',
	},
	'/it/attivita-mbot-far-scorrere-testo/': {
		file: 'src/pages/it/attivita-mbot-far-scorrere-testo.md',
		heroImage: '../../assets/blog-heroes/hero-mbot-vs.webp',
		answer30:
			'Sul <strong>mBot</strong>, un messaggio scorre sulla <strong>matrice LED</strong> spostando la posizione <strong>X</strong> in un loop con ritardo — non ruotando i pixel a mano.',
		points: [
			{ icon: 'screen', title: 'Finestra mobile', text: 'Il testo è un nastro più largo della matrice 5×8; cambi X per farlo scorrere.' },
			{ icon: 'bolt', title: 'Variabile X', text: 'Incrementa X (o decrementa) ogni ciclo con una pausa breve.' },
			{ icon: 'tools', title: 'Regola lunghezza', text: 'Spesso lunghezza×5+15 per il tempo di scorrimento completo.' },
			{ icon: 'child', title: 'Prerequisiti', text: 'mBlock 5, blocchi mBot e primo programma già caricato sulla scheda.' },
		],
		conclusion:
			'Quando il banner funziona, riusa la stessa logica per messaggi più lunghi o per alternare testo e suoni sullo stesso robot. Per passo dopo passo su mBlock, collega al <a href="/it/primo-programma-mbot/">primo programma mBot</a> e alla <a href="/it/mbot-il-mio-primo-robot-educativo/">scheda mBot</a>.',
		faq: [
			{
				question: 'Serve mBot2 o basta il mBot classico?',
				answer:
					'L’attività è pensata per il <strong>mBot</strong> con matrice LED 5×8. Su <strong>mBot2</strong> i blocchi display possono avere nomi diversi — adatta X e ritardo, ma l’idea resta uguale.',
			},
			{
				question: 'Il testo non scorre: cosa controllare?',
				answer: 'Verifica che X cambi nel loop, che il ritardo non sia zero e che il blocco «mostra» usi la variabile posizione, non un valore fisso.',
			},
			{
				question: 'Quale versione di mBlock?',
				answer: 'mBlock 5 con pacchetto <strong>mBot</strong> installato ; i nomi dei blocchi possono variare con la lingua dell’interfaccia.',
			},
		],
	},
	'/es/matatalab-tale-bot-robot-educativo/': {
		file: 'src/pages/es/matatalab-tale-bot-robot-educativo.md',
		answer30:
			'El <strong>Tale-Bot Pro</strong> de Matatalab enseña secuencias <strong>sin pantalla</strong> con teclas y cartas — ideal unos <strong>5–9 años</strong> ; a partir de ~8–10 años, un <strong>mBot</strong> con bloques en el PC suele ser el siguiente paso.',
		points: [
			{ icon: 'child', title: 'Edad real', text: 'A los 4 años suele ser juego guiado; de 5 a 9 encaja mejor para secuencias propias.' },
			{ icon: 'screen', title: 'Sin tablet', text: 'Programación con dedos alrededor del tapete, no en una app Scratch.' },
			{ icon: 'cart', title: 'Precio variable', text: 'Consulta la ficha del día — no fijamos importe aquí.' },
			{ icon: 'bolt', title: 'Después', text: 'Mayores de 9 años suelen pedir sensores o bloques — ahí entra Makeblock.' },
		],
		conclusion:
			'Si buscas <strong>primer robot sin pantalla</strong> y cuentos en el tapete, el Tale-Bot Pro encaja en la franja 5–9 años con un adulto al principio. Si el niño ya lee consignas en el PC y quiere sensores, mira antes un <strong>mBot</strong> o guías por edad en el sitio.',
		faq: [
			{
				question: '¿Necesita tableta o cuenta?',
				answer: 'No para jugar: bastan teclas y cartas. La app sirve sobre todo para actualizar el firmware del robot.',
			},
			{
				question: '¿A qué edad empezar?',
				answer: 'Para secuencias de verdad, mejor de 5 a 9 años con ayuda al inicio. A los 4 años suele ser sobre todo historias guiadas.',
			},
			{
				question: '¿Qué diferencia hay con un mBot?',
				answer:
					'Tale-Bot Pro es sin pantalla y con cartas. El <strong>mBot</strong> se programa con bloques en el ordenador y encaja mejor a partir de 8–10 años.',
			},
		],
	},
	'/es/mbot-opinion-vale-la-pena/': {
		file: 'src/pages/es/mbot-opinion-vale-la-pena.md',
		answer30:
			'El <strong>mBot</strong> merece la pena si el niño tiene unos <strong>8–12 años</strong>, un adulto para la primera conexión y ganas de proyectos en <strong>mBlock</strong> ; si buscas <strong>Python pronto</strong>, valora el <strong>mBot2</strong>.',
		points: [
			{ icon: 'child', title: 'Edad y paciencia', text: 'Montaje y Bluetooth la primera vez piden 30–90 minutos con un adulto.' },
			{ icon: 'tools', title: 'Kit completo', text: 'Ultrasonidos, línea, zumbador y luces — sin cambiar de marca al principio.' },
			{ icon: 'cart', title: 'Presupuesto', text: 'El clásico suele costar menos que mBot2; confirma pack y precio en Amazon.es.' },
			{ icon: 'wifi', title: 'Evolución', text: 'mBlock tipo Scratch hoy; mBot2 mañana si el objetivo es Python en CyberPi.' },
		],
		conclusion:
			'Compra el <strong>mBot clásico</strong> si el presupuesto es ajustado y el objetivo es el primer robot serio en bloques. Elige <strong>mBot2</strong> si planeas varios años y texto en Python sin recomprar. En ambos casos, reserva tiempo para la primera sesión Bluetooth sin prisas.',
		faq: [
			{
				question: '¿Merece la pena el mBot en 2026?',
				answer:
					'Sí para familias y clubs que quieren un robot montable con sensores y muchos tutoriales. No si buscas solo juego sin PC — entonces conviene un robot sin pantalla más joven.',
			},
			{
				question: '¿mBot o mBot2?',
				answer:
					'mBot para Scratch y presupuesto contenido. mBot2 si el alumno ya va hacia Python y matriz LED en la misma marca.',
			},
			{
				question: '¿Qué edad mínima?',
				answer: 'Orientativamente desde 8 años con acompañamiento ; de 10 en adelante más autonomía en mBlock.',
			},
		],
	},
};