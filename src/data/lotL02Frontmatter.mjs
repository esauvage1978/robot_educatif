/**
 * Lot L02-comparatif-reprise-CD — structure gabarit (answer30, points, conclusion, FAQ).
 * Appliqué par scripts/apply-lot-l02-structure.mjs
 */
/** @type {Record<string, import('./lotL01Frontmatter.mjs').LOT_L01_PATHS extends Record<string, infer V> ? V : never>} */
export const LOT_L02_PATHS = {
	'/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/': {
		file: 'src/content/blog/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives.mdx',
		legacyStrip: 'mbot3',
		answer30:
			'Au <strong>28 octobre 2026</strong>, Makeblock n’a annoncé aucun <strong>mBot3</strong> daté : commandez un <strong>mBot2</strong> ou un kit <strong>mBot Ranger</strong> si vous équipez la classe ou la maison maintenant.',
		points: [
			{ icon: 'bolt', title: 'Rover plutôt qu’attendre', text: 'L’extension mBot2 Rover ajoute chenilles et capteurs sans changer de génération logicielle.' },
			{ icon: 'wifi', title: 'CyberPi inchangée', text: 'Les rumeurs « mBot3 » parlent surtout de châssis : la carte reste l’écosystème mBlock actuel.' },
			{
				icon: 'cart',
				title: 'Prix du jour',
				text: 'Les prix affichés sont datés : vérifiez le prix du jour sur la fiche avant d’acheter.',
			},
			{ icon: 'child', title: 'Budget classe', text: 'Comparez mBot2, Ranger et micro:bit selon l’âge réel et le temps adulte disponible.' },
		],
		conclusion:
			'Sans annonce officielle Makeblock, reporter un achat pour un <strong>mBot3 hypothétique</strong> prive souvent les élèves de deux trimestres de pratique. Le <strong>mBot2</strong> couvre Scratch, Python et Wi-Fi ; le <strong>Ranger</strong> complète si vous voulez du tout-terrain. Listez vos objectifs pédagogiques (ligne, obstacle, bras) puis choisissez <strong>un</strong> kit en stock — pas deux robots redondants le même jour.',
		faq: [
			{
				question: 'Existe-t-il une date de sortie mBot3 ?',
				answer:
					'Non en octobre 2026 : aucune fiche produit ni profil mBlock public pour un mBot3. Les discussions 2027 sur les forums ne remplacent pas une annonce constructeur.',
			},
			{
				question: 'mBot2 Rover remplace-t-il un futur mBot3 ?',
				answer:
					'Pour beaucoup de classes, oui : vous gardez la <strong>CyberPi</strong> et vous changez le châssis. Voir le comparatif <a href="/mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants/">mBot vs mBot2</a> pour le socle logiciel.',
			},
			{
				question: 'Quelles alternatives si le budget est serré ?',
				answer:
					'Le hub <a href="/meilleur-robot-programmable-enfant-2026/">meilleur robot programmable</a> détaille micro:bit, Thymio 3 et kits moins chers selon l’âge.',
			},
		],
	},
	'/en/mbot3-release-date-rumors-mbot2-rover-alternatives/': {
		file: 'src/pages/en/mbot3-release-date-rumors-mbot2-rover-alternatives.md',
		legacyStrip: 'mbot3',
		answer30:
			'<strong>As of 28 October 2026</strong>, Makeblock has <strong>no dated mBot3</strong> on record—buy <strong>mBot2</strong> or the <strong>mBot Ranger</strong> kit if you need a classroom or home fleet now.',
		points: [
			{ icon: 'bolt', title: 'Rover beats waiting', text: 'The mBot2 Rover add-on adds treads and sensors without a new software generation.' },
			{ icon: 'wifi', title: 'Same CyberPi story', text: 'Rumours mostly concern chassis; mBlock targets today’s CyberPi inside mBot2.' },
			{
				icon: 'cart',
				title: 'Check listings',
				text: 'Displayed prices are dated—check today’s price on the product page before you buy.',
			},
			{ icon: 'child', title: 'Fleet planning', text: 'Match mBot2, Ranger, or micro:bit to real age and adult setup time.' },
		],
		conclusion:
			'Delaying for a hypothetical <strong>mBot3</strong> often costs a full term of practice. <strong>mBot2</strong> already covers Scratch, Python, and Wi-Fi; <strong>Ranger</strong> helps when you need off-road demos. Pick <strong>one</strong> in-stock kit aligned with your lesson plan—not two overlapping Makeblock boxes.',
		faq: [
			{
				question: 'Is there an official mBot3 release date?',
				answer: 'Not as of October 2026: no product sheet or dedicated mBlock profile. Forum guesses for 2027 are not a manufacturer announcement.',
			},
			{
				question: 'Does mBot2 Rover replace a future mBot3?',
				answer:
					'For many schools, yes: keep <strong>CyberPi</strong> and swap the chassis. See <a href="/en/mbot-vs-mbot2/">mBot vs mBot2</a> for the software baseline.',
			},
			{
				question: 'Cheaper alternatives?',
				answer:
					'Our <a href="/en/best-programmable-robot-for-kids/">best programmable robot for kids</a> hub lists micro:bit paths and age-specific guides.',
			},
		],
	},
	'/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen/': {
		file: 'src/pages/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen.md',
		legacyStrip: 'mbot3',
		answer30:
			'<strong>Stand 28. Oktober 2026</strong> hat Makeblock keinen datierten <strong>mBot3</strong> angekündigt — bestellen Sie <strong>mBot2</strong> oder <strong>mBot Ranger</strong>, wenn der Unterricht jetzt starten soll.',
		points: [
			{ icon: 'bolt', title: 'Rover statt Warten', text: 'Das Rover-Upgrade ergänzt Ketten und Sensoren ohne neue Software-Generation.' },
			{ icon: 'wifi', title: 'CyberPi bleibt', text: 'Gerüchte drehen sich um Chassis; mBlock zielt auf die heutige CyberPi im mBot2.' },
			{
				icon: 'cart',
				title: 'Preis prüfen',
				text: 'Angezeigte Preise sind datiert — prüfen Sie den Tagespreis auf der Produktseite vor dem Kauf.',
			},
			{ icon: 'child', title: 'Klassenbudget', text: 'mBot2, Ranger oder micro:bit nach realem Alter und Setup-Zeit wählen.' },
		],
		conclusion:
			'Auf einen hypothetischen <strong>mBot3</strong> zu warten kostet oft ein ganzes Schulhalbjahr Übung. <strong>mBot2</strong> deckt Scratch, Python und WLAN ab; der <strong>Ranger</strong> lohnt sich für Gelände-Demos. Ein Kit in Bestand — nicht zwei überlappende Makeblock-Kisten am selben Tag.',
		faq: [
			{
				question: 'Gibt es ein offizielles mBot3-Datum?',
				answer: 'Nein (Oktober 2026): keine Produktseite, kein eigenes mBlock-Profil. Forumsspekulationen ersetzen keine Herstellerankündigung.',
			},
			{
				question: 'Ersetzt der Rover einen künftigen mBot3?',
				answer: 'Für viele Schulen ja: <strong>CyberPi</strong> behalten, Chassis tauschen. Siehe <a href="/de/mbot-vs-mbot2/">mBot vs mBot2</a>.',
			},
			{
				question: 'Günstigere Alternativen?',
				answer: '<a href="/de/bester-programmierbarer-roboter-fuer-kinder/">Bester programmierbarer Roboter für Kinder</a> listet micro:bit und Altersleitfäden.',
			},
		],
	},
	'/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas/': {
		file: 'src/pages/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas.md',
		legacyStrip: 'mbot3',
		answer30:
			'<strong>A 28 de octubre de 2026</strong>, Makeblock no ha anunciado un <strong>mBot3</strong> con fecha — compra <strong>mBot2</strong> o el kit <strong>mBot Ranger</strong> si necesitas robots ya en clase o en casa.',
		points: [
			{ icon: 'bolt', title: 'Rover sin esperar', text: 'El complemento Rover añade orugas y sensores sin cambiar de generación de software.' },
			{ icon: 'wifi', title: 'La misma CyberPi', text: 'Los rumores hablan del chasis; mBlock sigue apuntando a la CyberPi del mBot2.' },
			{
				icon: 'cart',
				title: 'Precio del día',
				text: 'Los precios mostrados están fechados: compruebe el precio del día en la ficha antes de comprar.',
			},
			{ icon: 'child', title: 'Presupuesto aula', text: 'Elige mBot2, Ranger o micro:bit según edad real y tiempo adulto.' },
		],
		conclusion:
			'Retrasar la compra por un <strong>mBot3</strong> hipotético suele costar un trimestre de práctica. El <strong>mBot2</strong> ya cubre Scratch, Python y Wi-Fi; el <strong>Ranger</strong> ayuda en terreno. Un solo kit en stock alineado con tu proyecto — no dos cajas Makeblock redundantes.',
		faq: [
			{
				question: '¿Hay fecha oficial de mBot3?',
				answer: 'No en octubre de 2026: ni ficha de producto ni perfil mBlock dedicado.',
			},
			{
				question: '¿El Rover sustituye a un futuro mBot3?',
				answer: 'Para muchas clases, sí: conserva la <strong>CyberPi</strong> y cambia el chasis. Ver <a href="/es/mbot-vs-mbot2/">mBot vs mBot2</a>.',
			},
			{
				question: '¿Alternativas más baratas?',
				answer: '<a href="/es/mejor-robot-programable-para-ninos/">Mejor robot programable para niños</a> y guías por edad.',
			},
		],
	},
	'/it/mbot3-data-uscita-voci-mbot2-rover-alternative/': {
		file: 'src/pages/it/mbot3-data-uscita-voci-mbot2-rover-alternative.md',
		legacyStrip: 'mbot3',
		answer30:
			'<strong>Al 28 ottobre 2026</strong> Makeblock non ha annunciato un <strong>mBot3</strong> datato — acquista <strong>mBot2</strong> o il kit <strong>mBot Ranger</strong> se la classe deve partire subito.',
		points: [
			{ icon: 'bolt', title: 'Rover invece di aspettare', text: 'Il kit Rover aggiunge cingoli e sensori senza una nuova generazione software.' },
			{ icon: 'wifi', title: 'CyberPi invariata', text: 'Le voci riguardano soprattutto il telaio; mBlock resta sulla CyberPi dell’mBot2.' },
			{
				icon: 'cart',
				title: 'Prezzo aggiornato',
				text: 'I prezzi mostrati sono datati: controllate il prezzo del giorno sulla scheda prima di acquistare.',
			},
			{ icon: 'child', title: 'Budget scuola', text: 'Scegli mBot2, Ranger o micro:bit in base all’età e al tempo di setup.' },
		],
		conclusion:
			'Aspettare un <strong>mBot3</strong> ipotetico toglie spesso un trimestre di pratica. L’<strong>mBot2</strong> copre già Scratch, Python e Wi-Fi; il <strong>Ranger</strong> serve per demo fuoristrada. Un solo kit disponibile — non due scatole Makeblock sovrapposte.',
		faq: [
			{
				question: 'Esiste una data ufficiale per mBot3?',
				answer: 'No a ottobre 2026: nessuna scheda prodotto né profilo mBlock dedicato.',
			},
			{
				question: 'Il Rover sostituisce un futuro mBot3?',
				answer: 'Per molte classi sì: tieni la <strong>CyberPi</strong> e cambia il telaio. Vedi <a href="/it/mbot-vs-mbot2/">mBot vs mBot2</a>.',
			},
			{
				question: 'Alternative più economiche?',
				answer: '<a href="/it/miglior-robot-programmabile-per-bambini/">Miglior robot programmabile per bambini</a>.',
			},
		],
	},
	'/idees-cadeaux-robotique-noel-rentree-anniversaire/': {
		file: 'src/content/blog/idees-cadeaux-robotique-noel-rentree-anniversaire.md',
		legacyStrip: 'gifts',
		answer30:
			'Alignez le cadeau sur <strong>l’âge réel</strong> et le <strong>temps adulte</strong> du premier jour : un robot sans écran pour 5–7 ans, un <strong>mBot</strong> dès 8 ans avec PC, pas un gros kit jamais déballé.',
		points: [
			{ icon: 'child', title: 'Âge, pas étiquette', text: 'Lecture, patience et place au sol comptent plus que « 8–12 ans » sur la boîte.' },
			{ icon: 'home', title: 'Espace et rituel', text: 'Prévoir un parcours ou une table, et une heure ensemble le jour J évite la frustration.' },
			{ icon: 'screen', title: 'Écran oui/non', text: 'Noël le soir : privilégier sans écran ; rentrée : Scratch possible si l’appli est déjà installée.' },
			{ icon: 'cart', title: 'Prix relevés', text: 'Les badges des cartes reprennent des tarifs Amazon.fr connus — vérifiez avant commande.' },
		],
		conclusion:
			'Notez sur la carte : <strong>PC ou tablette compatible</strong>, piles ou USB, et qui aide au montage. Un robot utilisé dix fois vaut mieux qu’un « kit 14 ans » ouvert une fois. Le hub <a href="/meilleur-robot-programmable-enfant-2026/">meilleur robot programmable</a> complète selon le budget.',
		faq: [
			{
				question: 'Noël ou anniversaire : même robot ?',
				answer:
					'À Noël, évitez les kits longs à monter le soir du 24. À l’anniversaire, un modèle <strong>prêt à l’emploi</strong> (Botley, Codey Rocky) marche mieux.',
			},
			{
				question: 'Offrir un mBot à 7 ans ?',
				answer:
					'Plutôt vers 8 ans avec un adulte pour mBlock — sinon <a href="/quel-robot-acheter-enfant-5-ans-guide-achat/">guide 5 ans</a> ou <a href="/quel-robot-acheter-enfant-6-ans-guide-achat/">guide 6 ans</a>.',
			},
			{
				question: 'Budget serré ?',
				answer: '<a href="/robot-educatif-pas-cher-compromis/">Robot pas cher : compromis</a> et souris Code & Go dans les guides par âge.',
			},
		],
	},
	'/en/robotics-gift-ideas-by-age/': {
		file: 'src/pages/en/robotics-gift-ideas-by-age.md',
		legacyStrip: 'gifts-en',
		answer30:
			'Match the gift to <strong>real age</strong> and <strong>adult time on day one</strong>: screen-free for 5–7, an <strong>mBot</strong> from 8 with a PC—not a big kit that never gets opened.',
		points: [
			{ icon: 'child', title: 'Age, not box label', text: 'Reading, patience, and floor space beat “ages 8–12” marketing.' },
			{ icon: 'home', title: 'Space + ritual', text: 'A track or table plus one hour together on the big day prevents tears.' },
			{ icon: 'screen', title: 'Screen policy', text: 'Christmas evening: screen-free wins; back-to-school: Scratch is fine if the app is pre-installed.' },
			{ icon: 'cart', title: 'Dated prices', text: 'Card badges use known Amazon listings—confirm seller and pack before checkout.' },
		],
		conclusion:
			'Write on the card: <strong>compatible PC or tablet</strong>, batteries or USB, and who helps with setup. Ten sessions beat a “teen kit” opened once. See <a href="/en/best-programmable-robot-for-kids/">best programmable robot for kids</a> for the full map.',
		faq: [
			{
				question: 'Christmas vs birthday?',
				answer: 'On Christmas night, skip long screw-driver builds. Birthdays suit <strong>ready-to-run</strong> robots (Botley, Codey Rocky).',
			},
			{
				question: 'mBot at 7?',
				answer: 'Better from 8 with an adult for mBlock—otherwise our <a href="/en/best-robot-for-a-5-year-old/">age-5</a> or <a href="/en/educational-robot-age-6/">age-6</a> guides.',
			},
			{
				question: 'Tight budget?',
				answer: '<a href="/en/cheap-educational-robot-tradeoffs/">Cheap robot trade-offs</a> and Code & Go in the age guides.',
			},
		],
	},
	'/de/robotik-geschenkideen-nach-alter/': {
		file: 'src/pages/de/robotik-geschenkideen-nach-alter.md',
		legacyStrip: 'gifts-en',
		answer30:
			'Passen Sie das Geschenk an <strong>Alter</strong> und <strong>Erwachsenenzeit am ersten Tag</strong> an: bildschirmfrei für 5–7, <strong>mBot</strong> ab 8 mit PC — kein großes Kit, das in der Ecke bleibt.',
		points: [
			{ icon: 'child', title: 'Alter statt Etikett', text: 'Lesen, Ausdauer und Platz am Boden zählen mehr als „8–12 Jahre“.' },
			{ icon: 'home', title: 'Raum & Ritual', text: 'Parcours oder Tisch plus eine gemeinsame Stunde verhindern Frust.' },
			{ icon: 'screen', title: 'Bildschirm', text: 'Heiligabend: ohne Bildschirm; Schulstart: Scratch, wenn mBlock schon installiert ist.' },
			{ icon: 'cart', title: 'Preise', text: 'Karten zeigen bekannte Amazon.de-Angebote — Packung vor dem Kauf prüfen.' },
		],
		conclusion:
			'Auf die Karte: <strong>PC/Tablet</strong>, Akku/USB und wer beim Setup hilft. Zehn Nutzungen schlagen ein „Teen-Kit“, das einmal aufgeht. Hub: <a href="/de/bester-programmierbarer-roboter-fuer-kinder/">bester programmierbarer Roboter</a>.',
		faq: [
			{ question: 'Weihnachten oder Geburtstag?', answer: 'Heiligabend: keine langen Montage-Kits. Geburtstag: <strong>sofort spielbare</strong> Roboter (Botley, Codey Rocky).' },
			{ question: 'mBot mit 7?', answer: 'Eher ab 8 mit Erwachsenen für mBlock — sonst <a href="/de/lernroboter-5-jahre/">5 Jahre</a> oder <a href="/de/lernroboter-6-jahre/">6 Jahre</a>.' },
			{ question: 'Kleines Budget?', answer: '<a href="/robot-educatif-pas-cher-compromis/">Günstige Kompromisse (FR)</a> und Code & Go in den Altersguides.' },
		],
	},
	'/es/ideas-regalo-robotica-por-edad/': {
		file: 'src/pages/es/ideas-regalo-robotica-por-edad.md',
		legacyStrip: 'gifts-en',
		answer30:
			'Elige según <strong>edad real</strong> y <strong>tiempo adulto el primer día</strong>: sin pantalla de 5 a 7 años, <strong>mBot</strong> desde los 8 con PC — no un kit grande sin abrir.',
		points: [
			{ icon: 'child', title: 'Edad, no caja', text: 'Lectura, paciencia y espacio en el suelo importan más que «8–12 años».' },
			{ icon: 'home', title: 'Espacio y ritual', text: 'Recorrido o mesa más una hora juntos evitan frustración.' },
			{ icon: 'screen', title: 'Pantalla', text: 'Nochebuena: sin pantalla; vuelta al cole: Scratch si la app ya está instalada.' },
			{ icon: 'cart', title: 'Precios', text: 'Tarjetas con precios Amazon.es conocidos — revisa el pack.' },
		],
		conclusion:
			'En la tarjeta: <strong>PC/tablet compatible</strong>, pilas/USB y quién ayuda. Diez sesiones valen más que un kit «ado» abierto una vez. Ver <a href="/es/mejor-robot-programable-para-ninos/">mejor robot programable</a>.',
		faq: [
			{ question: '¿Navidad o cumpleaños?', answer: 'En Nochebuena, evita montajes largos. Cumpleaños: robots <strong>listos</strong> (Botley, Codey Rocky).' },
			{ question: '¿mBot a los 7?', answer: 'Mejor desde 8 con adulto para mBlock — guías <a href="/es/robot-programable-5-anos/">5 años</a> o <a href="/es/robot-programable-6-anos/">6 años</a>.' },
			{ question: '¿Presupuesto bajo?', answer: 'Guías por edad y souris Code & Go en el hub FR <a href="/robot-educatif-pas-cher-compromis/">pas cher</a>.' },
		],
	},
	'/it/idee-regalo-robotica-per-eta/': {
		file: 'src/pages/it/idee-regalo-robotica-per-eta.md',
		legacyStrip: 'gifts-en',
		answer30:
			'Abbina il regalo a <strong>età reale</strong> e <strong>tempo adulto il primo giorno</strong>: senza schermo 5–7 anni, <strong>mBot</strong> dall’8 anni con PC — non un kit grande mai aperto.',
		points: [
			{ icon: 'child', title: 'Età, non scatola', text: 'Lettura, pazienza e spazio sul pavimento contano più di «8–12 anni».' },
			{ icon: 'home', title: 'Spazio e rito', text: 'Percorso o tavolo più un’ora insieme il giorno del regalo.' },
			{ icon: 'screen', title: 'Schermo', text: 'Vigilia: meglio senza schermo; rentrée: Scratch se mBlock è già installato.' },
			{ icon: 'cart', title: 'Prezzi', text: 'Badge con prezzi Amazon.it noti — verifica il contenuto.' },
		],
		conclusion:
			'Sulla cartolina: <strong>PC/tablet</strong>, batterie/USB e chi aiuta al setup. Dieci sessioni battono un kit «teen» aperto una volta. Hub: <a href="/it/miglior-robot-programmabile-per-bambini/">miglior robot programmabile</a>.',
		faq: [
			{ question: 'Natale o compleanno?', answer: 'Vigilia: niente montaggi lunghi. Compleanno: robot <strong>pronti</strong> (Botley, Codey Rocky).' },
			{ question: 'mBot a 7 anni?', answer: 'Meglio dall’8 con adulto per mBlock — <a href="/it/robot-programmabile-5-anni/">5 anni</a> o <a href="/it/robot-programmabile-6-anni/">6 anni</a>.' },
			{ question: 'Budget basso?', answer: '<a href="/robot-educatif-pas-cher-compromis/">Compromessi budget (FR)</a> e Code & Go.' },
		],
	},
	'/mbot-vs-lego-robot-lequel-est-le-meilleur/': {
		file: 'src/content/blog/mbot-vs-lego-robot-lequel-est-le-meilleur.md',
		legacyStrip: 'mbot-lego',
		answer30:
			'Choisissez <strong>LEGO SPIKE</strong> si l’enfant vit pour les briques et le FLL ; choisissez <strong>mBot / mBot2</strong> pour un robot roulant compact, mBlock documenté en français et souvent un prix d’entrée plus bas.',
		points: [
			{ icon: 'tools', title: 'Construction vs châssis', text: 'SPIKE = rebuild Technic ; mBot = petit robot vissé, démo rapide au sol.' },
			{ icon: 'cart', title: 'SPIKE hors catalogue', text: 'Depuis juin 2026, LEGO ne vend plus SPIKE en direct — stocks revendeurs variables.' },
			{ icon: 'child', title: 'Âge réel', text: 'mBot dès 8 ans avec adulte ; SPIKE Essential plutôt 6–8 si encore trouvable.' },
			{ icon: 'wifi', title: 'Logiciel', text: 'mBlock (Scratch-like) vs app SPIKE Word Blocks puis Python — deux courbes distinctes.' },
		],
		conclusion:
			'Il n’y a pas de vainqueur universel : si l’enfant montre déjà des maquettes LEGO Technic toute la journée, cherchez encore du SPIKE chez un revendeur. Si l’objectif est un <strong>robot qui roule cette semaine</strong>, le <strong>mBot2</strong> (ou le mBot pour budget) est le pari le plus sûr en 2026. Posez une question : veut-il surtout <strong>construire</strong> ou <strong>programmer un parcours</strong> ?',
		faq: [
			{
				question: 'SPIKE Essential ou mBot pour 8 ans ?',
				answer: 'SPIKE si vous trouvez du stock et aimez les briques ; <strong>mBot</strong> si vous voulez un robot roulant rapidement — voir <a href="/mbot-avis-faut-il-acheter-pour-un-enfant/">avis mBot</a>.',
			},
			{
				question: 'Mindstorms 51515 encore pertinent ?',
				answer: 'Occasion seulement : applis et pièces incertaines sur le long terme ; préférez du neuf mBot2 si vous achetez aujourd’hui.',
			},
			{
				question: 'Et pour un club FLL ?',
				answer: 'SPIKE Prime manquait au catalogue direct — voir <a href="/alternatives-lego-spike-comparatif-2026/">alternatives SPIKE</a> et budgets revendeurs.',
			},
		],
	},
	'/en/mbot-vs-lego-robot/': {
		file: 'src/pages/en/mbot-vs-lego-robot.md',
		heroImage: '/images/illustrations/mbot-vs-lego-robot-lequel-est-le-meilleur.webp',
		legacyStrip: 'mbot-lego',
		answer30:
			'Pick <strong>LEGO SPIKE</strong> when the child lives for bricks and FLL-style builds; pick <strong>mBot / mBot2</strong> for a compact rolling robot, a documented mBlock path, and often a lower entry price.',
		points: [
			{ icon: 'tools', title: 'Build vs chassis', text: 'SPIKE = Technic rebuilds; mBot = small screwed kit, fast floor demos.' },
			{ icon: 'cart', title: 'SPIKE after June 2026', text: 'LEGO no longer sells SPIKE direct—reseller stock only, prices vary.' },
			{ icon: 'child', title: 'Real age', text: 'mBot from 8 with an adult; SPIKE Essential aimed at 6–8 if you still find stock.' },
			{ icon: 'wifi', title: 'Software', text: 'mBlock (Scratch-like) vs SPIKE Word Blocks then Python—different learning curves.' },
		],
		conclusion:
			'No universal winner: if the child already builds Technic all day, hunt SPIKE with a reseller. If the goal is a <strong>robot that drives this week</strong>, <strong>mBot2</strong> (or mBot on a budget) is the safer 2026 bet. Ask: do they want to <strong>build</strong> or <strong>code a path</strong>?',
		faq: [
			{
				question: 'SPIKE Essential or mBot at 8?',
				answer: 'SPIKE when stock and bricks motivate; <strong>mBot</strong> for a rolling robot fast—see <a href="/en/mbot-review-worth-buying/">mBot review</a>.',
			},
			{
				question: 'Is Mindstorms 51515 still OK?',
				answer: 'Used only—apps and spares are uncertain; prefer new mBot2 if you buy today.',
			},
			{
				question: 'FIRST LEGO League clubs?',
				answer: 'SPIKE Prime left direct sale—see <a href="/en/lego-spike-alternatives-2026/">SPIKE alternatives</a> and reseller budgets.',
			},
		],
	},
	'/de/mbot-vs-lego-roboter/': {
		file: 'src/pages/de/mbot-vs-lego-roboter.md',
		heroImage: '/images/illustrations/mbot-vs-lego-robot-lequel-est-le-meilleur.webp',
		legacyStrip: 'mbot-lego',
		answer30:
			'<strong>LEGO SPIKE</strong>, wenn das Kind für Steine und FLL lebt; <strong>mBot / mBot2</strong> für einen kompakten Rollroboter, dokumentiertes mBlock und oft niedrigeren Einstiegspreis.',
		points: [
			{ icon: 'tools', title: 'Bau vs Chassis', text: 'SPIKE = Technic-Umbauten; mBot = kleiner Roboter, schnelle Boden-Demos.' },
			{ icon: 'cart', title: 'SPIKE seit Juni 2026', text: 'LEGO verkauft SPIKE nicht mehr direkt — nur Händlerreste.' },
			{ icon: 'child', title: 'Alter', text: 'mBot ab 8 mit Erwachsenem; SPIKE Essential eher 6–8, falls verfügbar.' },
			{ icon: 'wifi', title: 'Software', text: 'mBlock vs SPIKE Word Blocks / Python.' },
		],
		conclusion:
			'Kein Allround-Sieger: Technic-Fans → SPIKE beim Händler suchen. Ziel <strong>fahrender Roboter diese Woche</strong> → <strong>mBot2</strong> oder mBot im Budget. Frage: <strong>bauen</strong> oder <strong>Parcours programmieren</strong>?',
		faq: [
			{ question: 'SPIKE Essential oder mBot mit 8?', answer: 'SPIKE bei Motivation durch Steine; <strong>mBot</strong> für schnellen Rollroboter — <a href="/de/mbot-test-kaufen/">mBot-Test</a>.' },
			{ question: 'Mindstorms 51515?', answer: 'Nur gebraucht; bei Neuanschaffung eher mBot2.' },
			{ question: 'FLL?', answer: '<a href="/alternatives-lego-spike-comparatif-2026/">SPIKE-Alternativen (FR)</a>.' },
		],
	},
	'/es/mbot-vs-lego-robot/': {
		file: 'src/pages/es/mbot-vs-lego-robot.md',
		heroImage: '/images/illustrations/mbot-vs-lego-robot-lequel-est-le-meilleur.webp',
		legacyStrip: 'mbot-lego',
		answer30:
			'<strong>LEGO SPIKE</strong> si el niño vive para las piezas y el estilo FLL; <strong>mBot / mBot2</strong> para un robot rodante compacto, mBlock documentado y a menudo un precio de entrada más bajo.',
		points: [
			{ icon: 'tools', title: 'Construcción vs chasis', text: 'SPIKE = Technic; mBot = kit pequeño, demo rápida en el suelo.' },
			{ icon: 'cart', title: 'SPIKE tras junio 2026', text: 'LEGO ya no vende SPIKE directo — stock de revendedores.' },
			{ icon: 'child', title: 'Edad', text: 'mBot desde 8 con adulto; SPIKE Essential 6–8 si hay stock.' },
			{ icon: 'wifi', title: 'Software', text: 'mBlock frente a Word Blocks y Python en SPIKE.' },
		],
		conclusion:
			'Sin ganador universal: amantes de Technic → buscar SPIKE; objetivo <strong>robot que ruede esta semana</strong> → <strong>mBot2</strong> o mBot. ¿Prefiere <strong>construir</strong> o <strong>programar un recorrido</strong>?',
		faq: [
			{ question: '¿SPIKE o mBot a los 8?', answer: '<strong>mBot</strong> para rodar rápido — <a href="/es/mbot-opinion-vale-la-pena/">opinión mBot</a>.' },
			{ question: '¿Mindstorms 51515?', answer: 'Solo de segunda mano; hoy mejor mBot2 nuevo.' },
			{ question: '¿FLL?', answer: '<a href="/alternatives-lego-spike-comparatif-2026/">Alternativas SPIKE (FR)</a>.' },
		],
	},
	'/it/mbot-vs-lego-robot/': {
		file: 'src/pages/it/mbot-vs-lego-robot.md',
		heroImage: '/images/illustrations/mbot-vs-lego-robot-lequel-est-le-meilleur.webp',
		legacyStrip: 'mbot-lego',
		answer30:
			'<strong>LEGO SPIKE</strong> se il bambino vive per i mattoncini e lo stile FLL; <strong>mBot / mBot2</strong> per un robot compatto che rotola, mBlock documentato e spesso prezzo d’ingresso più basso.',
		points: [
			{ icon: 'tools', title: 'Costruzione vs telaio', text: 'SPIKE = Technic; mBot = kit piccolo, demo veloce a terra.' },
			{ icon: 'cart', title: 'SPIKE dal 2026', text: 'LEGO non vende più SPIKE diretto — solo rivenditori.' },
			{ icon: 'child', title: 'Età', text: 'mBot dall’8 con adulto; SPIKE Essential 6–8 se disponibile.' },
			{ icon: 'wifi', title: 'Software', text: 'mBlock vs Word Blocks / Python su SPIKE.' },
		],
		conclusion:
			'Nessun vincitore assoluto: fan di Technic → cercare SPIKE; obiettivo <strong>robot che si muove questa settimana</strong> → <strong>mBot2</strong>. Costruire o <strong>programmare un percorso</strong>?',
		faq: [
			{ question: 'SPIKE o mBot a 8 anni?', answer: '<strong>mBot</strong> per muoversi in fretta — <a href="/it/mbot-recensione-vale-la-pena/">recensione mBot</a>.' },
			{ question: 'Mindstorms 51515?', answer: 'Solo usato; oggi meglio mBot2 nuovo.' },
			{ question: 'FLL?', answer: '<a href="/alternatives-lego-spike-comparatif-2026/">Alternative SPIKE (FR)</a>.' },
		],
	},
	'/nl/mbot-vs-lego-robot/': {
		file: 'src/pages/nl/mbot-vs-lego-robot.md',
		heroImage: '/images/illustrations/mbot-vs-lego-robot-lequel-est-le-meilleur.webp',
		legacyStrip: 'mbot-lego',
		answer30:
			'Kies <strong>LEGO SPIKE</strong> als uw kind vooral wil bouwen; kies <strong>mBot / mBot2</strong> voor een compacte rijdrobot, mBlock en vaak een lagere instapprijs.',
		points: [
			{ icon: 'tools', title: 'Bouwen vs chassis', text: 'SPIKE = Technic; mBot = kleine kit, snelle demorit op de vloer.' },
			{ icon: 'cart', title: 'SPIKE sinds 2026', text: 'LEGO verkoopt SPIKE niet meer rechtstreeks — alleen wederverkopers.' },
			{ icon: 'child', title: 'Leeftijd', text: 'mBot vanaf 8 met begeleiding; SPIKE Essential 6–8 indien te vinden.' },
			{ icon: 'wifi', title: 'Software', text: 'mBlock versus SPIKE Word Blocks / Python.' },
		],
		conclusion:
			'Geen algemene winnaar: Technic-fans → SPIKE zoeken; doel <strong>rijdende robot deze week</strong> → <strong>mBot2</strong>. Bouwen of <strong>parcours programmeren</strong>?',
		faq: [
			{ question: 'SPIKE of mBot op 8 jaar?', answer: '<strong>mBot</strong> voor snel rijden — <a hreflang="en" href="/en/mbot-review-worth-buying/">mBot review (EN)</a>.' },
			{ question: 'Mindstorms 51515?', answer: 'Alleen tweedehands; nieuw liever mBot2.' },
			{ question: 'FLL?', answer: '<a hreflang="fr" href="/alternatives-lego-spike-comparatif-2026/">SPIKE-alternatieven (FR)</a>.' },
		],
	},
	'/en/educational-robot-age-6/': {
		file: 'src/pages/en/educational-robot-age-6.md',
		legacyStrip: 'age6-en',
		heroImage: '/images/illustrations/quel-robot-acheter-enfant-6-ans-guide-achat.webp',
		answer30:
			'At <strong>6</strong>, pick a robot the child can program <strong>alone in under ten minutes</strong> without reading well—<strong>Botley 2.0</strong> screen-free or <strong>Codey Rocky</strong> when you accept short tablet sessions.',
		points: [
			{ icon: 'child', title: 'Bridge year', text: 'Between age-5 arrows and age-8 Scratch—sequences of 5–10 steps, not text-heavy apps.' },
			{ icon: 'screen', title: 'Screen policy', text: 'Screen-free remote wins at bedtime; picture blocks OK with time limits.' },
			{ icon: 'tools', title: 'Little assembly', text: 'Ready-to-run beats an 80-piece screw kit that stays a parent project.' },
			{ icon: 'cart', title: 'Check listings', text: 'Card prices from Amazon.com readings—Cultura link on Code & Go where noted.' },
		],
		conclusion:
			'<strong>Botley 2.0</strong> stays our default for first-time coders with zero screen. Choose <strong>Codey Rocky</strong> when the child already likes tablets and you can coach the first mBlock sessions. The <a href="/en/best-robot-for-an-8-year-old/">age-8 guide</a> is the next step when reading clicks.',
		faq: [
			{
				question: 'From what age can a child program a robot?',
				answer: 'From 4–5 with buttons or cards; at 6 they chain longer sequences. Scratch blocks land around 7–8.',
			},
			{
				question: 'Is a robot with an app too much screen at 6?',
				answer: 'Not always—treat it as making, not passive video. Cap sessions at ~20 minutes and mix with screen-free play.',
			},
			{
				question: 'Does a 6-year-old need assembly?',
				answer: 'No—screw-driver kits matter from ~8 with an adult. At 6 the win is programming often.',
			},
		],
	},
};