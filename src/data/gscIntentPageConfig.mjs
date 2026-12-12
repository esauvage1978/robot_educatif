/** Config CTA conversion GSC (pick, tableau, conclusion) par clé logique de page. */

const PICK_UI = {
	fr: { title: 'Notre choix', tableTitle: 'Comparatif rapide avec offres', conclusionTitle: 'Notre conclusion' },
	en: { title: 'Our pick', tableTitle: 'Quick comparison', conclusionTitle: 'Bottom line' },
	de: { title: 'Unsere Wahl', tableTitle: 'Kurzvergleich mit Angeboten', conclusionTitle: 'Fazit' },
	it: { title: 'La nostra scelta', tableTitle: 'Confronto rapido con offerte', conclusionTitle: 'In sintesi' },
	es: { title: 'Nuestra elección', tableTitle: 'Comparativa rápida', conclusionTitle: 'Conclusión' },
	nl: { title: 'Onze keuze', tableTitle: 'Snelle vergelijking', conclusionTitle: 'Conclusie' },
};

export { PICK_UI };

/** @typedef {{ locale: string, market: string, pick: {id:string,badge?:string}[], table: {id:string,badge?:string}[], conclusion: {id:string,badge?:string}, skipInjectTable?: boolean }} GscIntentConfig */

/** @type {Record<string, GscIntentConfig>} */
export const GSC_INTENT_KEYS = {
	'guide-10': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Notre choix n°1' },
			{ id: 'elegoo-robot-car', badge: 'Budget intermédiaire' },
		],
		table: [
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'elegoo-robot-car', badge: 'Ado avec adulte' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre recommandation 10 ans' },
	},
	'guide-5': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Sans écran' },
			{ id: 'codey-rocky', badge: 'Dès 6 ans' },
		],
		table: [
			{ id: 'botley-2', badge: '4–7 ans' },
			{ id: 'code-and-go-souris', badge: 'Montessori' },
			{ id: 'codey-rocky', badge: '6–9 ans' },
		],
		conclusion: { id: 'botley-2', badge: 'Cadeau 5 ans' },
	},
	'guide-12': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Scratch puis Python' },
			{ id: 'elegoo-robot-car', badge: 'Arduino' },
		],
		table: [
			{ id: 'mbot2', badge: 'Collège' },
			{ id: 'elegoo-robot-car', badge: '13+ avec adulte' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Projet Linux' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix 12 ans' },
	},
	'guide-8': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: 'Choix sûr 8 ans' },
			{ id: 'codey-rocky', badge: 'Tout-en-un' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'mbot2', badge: 'Si budget large' },
		],
		conclusion: { id: 'mbot', badge: 'Notre recommandation 8 ans' },
	},
	'guide-6': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: "Pour aller jusqu'à Scratch" },
		],
		table: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: "Pour aller jusqu'à Scratch" },
			{ id: 'code-and-go-souris', badge: 'Petit budget' },
		],
		conclusion: { id: 'botley-2', badge: 'Notre choix 6 ans' },
	},
	'guide-7': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: 'Meilleur sans écran' },
			{ id: 'codey-rocky', badge: 'Meilleur premier robot Scratch' },
		],
		table: [
			{ id: 'botley-2', badge: 'Sans écran' },
			{ id: 'code-and-go-souris', badge: 'Petit budget' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'mbot', badge: 'À construire, à deux' },
		],
		conclusion: { id: 'codey-rocky', badge: 'Si prêt pour les blocs' },
	},
	'guide-14': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'elegoo-robot-car', badge: 'Meilleur choix Arduino' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Projets avancés' },
		],
		table: [
			{ id: 'elegoo-robot-car', badge: 'Arduino' },
			{ id: 'raspberry-pi-5-8gb', badge: 'Linux' },
			{ id: 'cyberpi', badge: 'Python accessible' },
		],
		conclusion: { id: 'elegoo-robot-car', badge: 'Si les moteurs attirent' },
	},
	'hub-best-robot': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'botley-2', badge: '5–7 ans' },
		],
		table: [
			{ id: 'botley-2', badge: '5–7 ans' },
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'elegoo-robot-car', badge: 'Ado' },
		],
		conclusion: { id: 'mbot', badge: 'Hub — premier achat' },
	},
	'raspberry-compare': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'raspberry-pi-5-8gb', badge: 'Usage maker / IA' },
			{ id: 'raspberry-pi-5-4gb', badge: 'Premier Pi 5' },
		],
		table: [
			{ id: 'raspberry-pi-5-4gb', badge: '4 Go' },
			{ id: 'raspberry-pi-5-8gb', badge: '8 Go' },
		],
		conclusion: { id: 'raspberry-pi-5-8gb', badge: 'Choix long terme' },
	},
	'robot-4': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'code-and-go-souris', badge: 'Sans écran' },
			{ id: 'botley-2', badge: 'Robustesse' },
		],
		table: [
			{ id: 'code-and-go-souris', badge: '3–5 ans' },
			{ id: 'botley-2', badge: '4–7 ans' },
			{ id: 'tale-bot-pro', badge: 'Matatalab' },
		],
		conclusion: { id: 'code-and-go-souris', badge: 'Notre choix 4 ans' },
	},
	'mbot-review': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: 'Produit du test' },
			{ id: 'mbot2', badge: 'Montée en gamme' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
		],
		conclusion: { id: 'mbot', badge: 'Oui si 8–12 ans' },
	},
	'vacuum-nav': {
		locale: 'en',
		market: 'uk',
		pick: [{ id: 'roborock-q7-m5', badge: 'LiDAR budget pick' }],
		table: [{ id: 'roborock-q7-m5', badge: 'LiDAR + HA' }],
		conclusion: { id: 'roborock-q7-m5', badge: 'Best LiDAR value' },
	},
	'mbot2-vs-cyberpi': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		table: [
			{ id: 'mbot2', badge: 'Robot mobile' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix démo' },
		skipInjectTable: false,
		skipInjectConclusion: true,
	},
	'mbot2-vs-cyberpi-en': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'Rolling robot' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		table: [],
		conclusion: { id: 'mbot2', badge: 'Demo pick' },
		skipInjectTable: true,
		skipInjectConclusion: true,
	},
	'mbot3-alts-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Disponible maintenant' },
			{ id: 'mbot-ranger', badge: 'Tout-terrain' },
		],
		table: [
			{ id: 'mbot2', badge: 'CyberPi, Python' },
			{ id: 'mbot-ranger', badge: '3 morphologies' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Notre choix sans attendre' },
		skipInjectConclusion: true,
	},
	'mbot3-alts-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'Available now' },
			{ id: 'mbot-ranger', badge: 'All-terrain kit' },
		],
		table: [
			{ id: 'mbot2', badge: 'CyberPi, Python' },
			{ id: 'mbot-ranger', badge: 'Three builds' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		conclusion: { id: 'mbot2', badge: 'Smart buy today' },
		skipInjectConclusion: true,
	},
	'robotics-gifts-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'botley-2', badge: '5–7 ans' },
			{ id: 'mbot', badge: '8–10 ans' },
			{ id: 'mbot2', badge: '10 ans et +' },
		],
		table: [
			{ id: 'botley-2', badge: 'Sans écran' },
			{ id: 'codey-rocky', badge: 'Scratch' },
			{ id: 'mbot', badge: 'Premier robot' },
			{ id: 'mbot2', badge: 'Python' },
		],
		conclusion: { id: 'mbot', badge: 'Cadeau polyvalent' },
		skipInjectConclusion: true,
	},
	'robotics-gifts-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'botley-2', badge: 'Ages 5–7' },
			{ id: 'mbot', badge: 'Ages 8–10' },
			{ id: 'mbot2', badge: '10+ Scratch/Python' },
		],
		table: [
			{ id: 'botley-2', badge: 'Screen-free' },
			{ id: 'codey-rocky', badge: 'Scratch path' },
			{ id: 'mbot', badge: 'First rolling robot' },
			{ id: 'mbot2', badge: 'Stronger sensors' },
		],
		conclusion: { id: 'mbot', badge: 'Safe class gift' },
		skipInjectConclusion: true,
	},
	'mbot-vs-lego-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot', badge: 'Budget rentrée' },
			{ id: 'mbot2', badge: 'Python & capteurs' },
		],
		table: [
			{ id: 'mbot', badge: '8–12 ans' },
			{ id: 'mbot2', badge: '10–14 ans' },
		],
		conclusion: { id: 'mbot2', badge: 'Si SPIKE introuvable' },
		skipInjectConclusion: true,
	},
	'mbot-vs-lego-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot', badge: 'Lower entry price' },
			{ id: 'mbot2', badge: 'Python & sensors' },
		],
		table: [
			{ id: 'mbot', badge: 'Ages 8–12' },
			{ id: 'mbot2', badge: 'Ages 10–14' },
		],
		conclusion: { id: 'mbot2', badge: 'When SPIKE is gone' },
		skipInjectConclusion: true,
	},
	'spare-parts-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [],
		table: [],
		conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Socle à sécuriser' },
		skipInjectPick: true,
		skipInjectTable: true,
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'spare-parts-i18n': {
		locale: 'en',
		market: 'us',
		pick: [],
		table: [],
		conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Protect the Pi first' },
		skipInjectPick: true,
		skipInjectTable: true,
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'matter-2027-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Passerelle locale' },
			{ id: 'gmktec-m6-ultra', badge: 'Serveur HA dédié' },
		],
		table: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Pi 5 + dongle' },
			{ id: 'gmktec-m6-ultra', badge: 'x86 silencieux' },
		],
		conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Démarrage prudent' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'matter-2027-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Local gateway' },
			{ id: 'gmktec-m6-ultra', badge: 'Dedicated HA box' },
		],
		table: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Pi 5 + stick' },
			{ id: 'gmktec-m6-ultra', badge: 'Quiet x86' },
		],
		conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Practical start' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'robot-vacuum-hub-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [{ id: 'roborock-q7-m5', badge: 'LiDAR & HA local' }],
		table: [{ id: 'roborock-q7-m5', badge: 'Rubrique aspirateurs' }],
		conclusion: { id: 'roborock-q7-m5', badge: 'Bon premier robot' },
		skipInjectTable: true,
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'robot-vacuum-hub-i18n': {
		locale: 'en',
		market: 'us',
		pick: [{ id: 'roborock-q7-m5', badge: 'LiDAR & local HA' }],
		table: [{ id: 'roborock-q7-m5', badge: 'Vacuum hub pick' }],
		conclusion: { id: 'roborock-q7-m5', badge: 'Solid first robot' },
		skipInjectTable: true,
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'robots-calendar-fr': {
		locale: 'fr',
		market: 'fr',
		pick: [
			{ id: 'mbot2', badge: 'Disponible maintenant' },
			{ id: 'mbot-ranger', badge: 'Tout-terrain' },
		],
		table: [
			{ id: 'mbot2', badge: 'Scratch → Python' },
			{ id: 'mbot-ranger', badge: '3 châssis' },
			{ id: 'cyberpi', badge: 'Carte Wi-Fi' },
		],
		conclusion: { id: 'mbot2', badge: 'Sans attendre 2027' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'robots-calendar-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'mbot2', badge: 'In stock today' },
			{ id: 'mbot-ranger', badge: 'All-terrain' },
		],
		table: [
			{ id: 'mbot2', badge: 'Scratch → Python' },
			{ id: 'mbot-ranger', badge: 'Three builds' },
			{ id: 'cyberpi', badge: 'Wi-Fi board' },
		],
		conclusion: { id: 'mbot2', badge: 'Buy before hype' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'ha-backup-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Low idle draw' },
			{ id: 'gmktec-m6-ultra', badge: 'x86 + UPS headroom' },
		],
		table: [
			{ id: 'raspberry-pi-5-4gb', badge: 'Pi + SSD' },
			{ id: 'gmktec-m6-ultra', badge: 'Mini PC' },
		],
		conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Start measurable' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
	'robotics-kit-adult-i18n': {
		locale: 'en',
		market: 'us',
		pick: [
			{ id: 'elegoo-robot-car', badge: 'Arduino start' },
			{ id: 'freenove-esp32-car', badge: 'Connected build' },
		],
		table: [
			{ id: 'elegoo-robot-car', badge: 'UNO car' },
			{ id: 'freenove-esp32-car', badge: 'ESP32 cam' },
			{ id: 'freenove-4wd-rpi', badge: 'Pi chassis' },
			{ id: 'sunfounder-picar-x', badge: 'Pi camera car' },
		],
		conclusion: { id: 'elegoo-robot-car', badge: 'First soldering-free kit' },
		skipInjectConclusion: false,
		skipConclusionHeading: true,
	},
};

/** Badges pick/table/conclusion localisés pour clés i18n partagées (lot L02). */
export const GSC_INTENT_LOCALE_PATCH = {
	'mbot3-alts-i18n': {
		de: {
			pick: [
				{ id: 'mbot2', badge: 'Jetzt erhältlich' },
				{ id: 'mbot-ranger', badge: 'Gelände-Kit' },
			],
			table: [
				{ id: 'mbot2', badge: 'CyberPi, Python' },
				{ id: 'mbot-ranger', badge: 'Drei Bauformen' },
				{ id: 'cyberpi', badge: 'Wi-Fi-Board' },
			],
			conclusion: { id: 'mbot2', badge: 'Sinnvoller Kauf heute' },
		},
		es: {
			pick: [
				{ id: 'mbot2', badge: 'Disponible ya' },
				{ id: 'mbot-ranger', badge: 'Kit todo terreno' },
			],
			table: [
				{ id: 'mbot2', badge: 'CyberPi, Python' },
				{ id: 'mbot-ranger', badge: 'Tres montajes' },
				{ id: 'cyberpi', badge: 'Placa Wi-Fi' },
			],
			conclusion: { id: 'mbot2', badge: 'Compra sensata hoy' },
		},
		it: {
			pick: [
				{ id: 'mbot2', badge: 'Disponibile ora' },
				{ id: 'mbot-ranger', badge: 'Kit fuoristrada' },
			],
			table: [
				{ id: 'mbot2', badge: 'CyberPi, Python' },
				{ id: 'mbot-ranger', badge: 'Tre configurazioni' },
				{ id: 'cyberpi', badge: 'Scheda Wi-Fi' },
			],
			conclusion: { id: 'mbot2', badge: 'Scelta intelligente oggi' },
		},
		nl: {
			pick: [
				{ id: 'mbot2', badge: 'Nu verkrijgbaar' },
				{ id: 'mbot-ranger', badge: 'Terreinkit' },
			],
			table: [
				{ id: 'mbot2', badge: 'CyberPi, Python' },
				{ id: 'mbot-ranger', badge: 'Drie bouwvormen' },
				{ id: 'cyberpi', badge: 'Wi-Fi-bord' },
			],
			conclusion: { id: 'mbot2', badge: 'Slimme koop vandaag' },
		},
	},
	'robotics-gifts-i18n': {
		de: {
			pick: [
				{ id: 'botley-2', badge: '5–7 Jahre' },
				{ id: 'mbot', badge: '8–10 Jahre' },
				{ id: 'mbot2', badge: '10+ Scratch/Python' },
			],
			table: [
				{ id: 'botley-2', badge: 'Ohne Bildschirm' },
				{ id: 'codey-rocky', badge: 'Scratch-Einstieg' },
				{ id: 'mbot', badge: 'Erster Laufroboter' },
				{ id: 'mbot2', badge: 'Stärkere Sensoren' },
			],
			conclusion: { id: 'mbot', badge: 'Sicheres Klassengeschenk' },
		},
		es: {
			pick: [
				{ id: 'botley-2', badge: '5–7 años' },
				{ id: 'mbot', badge: '8–10 años' },
				{ id: 'mbot2', badge: '10+ Scratch/Python' },
			],
			table: [
				{ id: 'botley-2', badge: 'Sin pantalla' },
				{ id: 'codey-rocky', badge: 'Ruta Scratch' },
				{ id: 'mbot', badge: 'Primer robot móvil' },
				{ id: 'mbot2', badge: 'Sensores avanzados' },
			],
			conclusion: { id: 'mbot', badge: 'Regalo seguro en clase' },
		},
		it: {
			pick: [
				{ id: 'botley-2', badge: '5–7 anni' },
				{ id: 'mbot', badge: '8–10 anni' },
				{ id: 'mbot2', badge: '10+ Scratch/Python' },
			],
			table: [
				{ id: 'botley-2', badge: 'Senza schermo' },
				{ id: 'codey-rocky', badge: 'Percorso Scratch' },
				{ id: 'mbot', badge: 'Primo robot mobile' },
				{ id: 'mbot2', badge: 'Sensori più ricchi' },
			],
			conclusion: { id: 'mbot', badge: 'Regalo sicuro in classe' },
		},
		nl: {
			pick: [
				{ id: 'botley-2', badge: '5–7 jaar' },
				{ id: 'mbot', badge: '8–10 jaar' },
				{ id: 'mbot2', badge: '10+ Scratch/Python' },
			],
			table: [
				{ id: 'botley-2', badge: 'Schermloos' },
				{ id: 'codey-rocky', badge: 'Scratch-pad' },
				{ id: 'mbot', badge: 'Eerste rijrobot' },
				{ id: 'mbot2', badge: 'Meer sensoren' },
			],
			conclusion: { id: 'mbot', badge: 'Veilig klasgeschenk' },
		},
	},
	'mbot-vs-lego-i18n': {
		de: {
			pick: [
				{ id: 'mbot', badge: 'Günstiger Einstieg' },
				{ id: 'mbot2', badge: 'Python & Sensoren' },
			],
			table: [
				{ id: 'mbot', badge: '8–12 Jahre' },
				{ id: 'mbot2', badge: '10–14 Jahre' },
			],
			conclusion: { id: 'mbot2', badge: 'Wenn SPIKE fehlt' },
		},
		es: {
			pick: [
				{ id: 'mbot', badge: 'Precio de entrada' },
				{ id: 'mbot2', badge: 'Python y sensores' },
			],
			table: [
				{ id: 'mbot', badge: '8–12 años' },
				{ id: 'mbot2', badge: '10–14 años' },
			],
			conclusion: { id: 'mbot2', badge: 'Si SPIKE no está' },
		},
		it: {
			pick: [
				{ id: 'mbot', badge: 'Prezzo d’ingresso' },
				{ id: 'mbot2', badge: 'Python e sensori' },
			],
			table: [
				{ id: 'mbot', badge: '8–12 anni' },
				{ id: 'mbot2', badge: '10–14 anni' },
			],
			conclusion: { id: 'mbot2', badge: 'Se SPIKE manca' },
		},
		nl: {
			pick: [
				{ id: 'mbot', badge: 'Lagere instapprijs' },
				{ id: 'mbot2', badge: 'Python & sensoren' },
			],
			table: [
				{ id: 'mbot', badge: '8–12 jaar' },
				{ id: 'mbot2', badge: '10–14 jaar' },
			],
			conclusion: { id: 'mbot2', badge: 'Als SPIKE weg is' },
		},
	},
	'spare-parts-i18n': {
		de: {
			pick: [
				{ id: 'raspberry-pi-5-4gb', badge: 'HA-Kern' },
				{ id: 'raspberry-pi-5-8gb', badge: 'Mehr RAM' },
			],
			table: [
				{ id: 'raspberry-pi-5-4gb', badge: '4 GB' },
				{ id: 'raspberry-pi-5-8gb', badge: '8 GB' },
			],
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Pi zuerst absichern' },
		},
		es: {
			pick: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Núcleo HA' },
				{ id: 'raspberry-pi-5-8gb', badge: 'Más RAM' },
			],
			table: [
				{ id: 'raspberry-pi-5-4gb', badge: '4 GB' },
				{ id: 'raspberry-pi-5-8gb', badge: '8 GB' },
			],
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Protege el Pi primero' },
		},
		it: {
			pick: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Cuore HA' },
				{ id: 'raspberry-pi-5-8gb', badge: 'Più RAM' },
			],
			table: [
				{ id: 'raspberry-pi-5-4gb', badge: '4 GB' },
				{ id: 'raspberry-pi-5-8gb', badge: '8 GB' },
			],
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Proteggi prima il Pi' },
		},
		de: {
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Pi zuerst absichern' },
		},
	},
	'matter-2027-i18n': {
		es: {
			pick: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Pasarela local' },
				{ id: 'gmktec-m6-ultra', badge: 'Servidor HA' },
			],
			table: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Pi 5 + dongle' },
				{ id: 'gmktec-m6-ultra', badge: 'x86 silencioso' },
			],
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Arranque prudente' },
		},
		it: {
			pick: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Gateway locale' },
				{ id: 'gmktec-m6-ultra', badge: 'Server HA dedicato' },
			],
			table: [
				{ id: 'raspberry-pi-5-4gb', badge: 'Pi 5 + chiavetta' },
				{ id: 'gmktec-m6-ultra', badge: 'x86 silenzioso' },
			],
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Partenza graduale' },
		},
		de: {
			conclusion: { id: 'raspberry-pi-5-4gb', badge: 'Vorsichtiger Einstieg' },
		},
	},
	'robots-calendar-i18n': {
		it: {
			pick: [
				{ id: 'mbot2', badge: 'Disponibile ora' },
				{ id: 'mbot-ranger', badge: 'Fuoristrada' },
			],
			table: [
				{ id: 'mbot2', badge: 'Scratch → Python' },
				{ id: 'mbot-ranger', badge: 'Tre telai' },
				{ id: 'cyberpi', badge: 'Scheda Wi-Fi' },
			],
		},
	},
};

/** Chemins (slash final) → clé logique. */
export const GSC_INTENT_PATHS = {
	'/quel-robot-acheter-enfant-10-ans-guide-achat/': 'guide-10',
	'/de/lernroboter-10-jahre/': 'guide-10',
	'/it/robot-programmabile-10-anni/': 'guide-10',
	'/es/robot-programable-10-anos/': 'guide-10',
	'/en/best-robot-for-a-10-year-old/': 'guide-10',
	'/quel-robot-acheter-enfant-5-ans-guide-achat/': 'guide-5',
	'/de/lernroboter-5-jahre/': 'guide-5',
	'/it/robot-programmabile-5-anni/': 'guide-5',
	'/es/robot-programable-5-anos/': 'guide-5',
	'/en/best-robot-for-a-5-year-old/': 'guide-5',
	'/quel-robot-acheter-enfant-12-ans-guide-achat/': 'guide-12',
	'/de/lernroboter-12-jahre/': 'guide-12',
	'/it/robot-programmabile-12-anni/': 'guide-12',
	'/es/robot-programable-12-anos/': 'guide-12',
	'/en/best-robot-for-a-12-year-old/': 'guide-12',
	'/quel-robot-acheter-enfant-8-ans-guide-achat/': 'guide-8',
	'/de/lernroboter-8-jahre/': 'guide-8',
	'/it/robot-programmabile-8-anni/': 'guide-8',
	'/es/robot-programable-8-anos/': 'guide-8',
	'/en/best-robot-for-an-8-year-old/': 'guide-8',
	'/quel-robot-acheter-enfant-6-ans-guide-achat/': 'guide-6',
	'/quel-robot-acheter-enfant-7-ans-guide-achat/': 'guide-7',
	'/robot-programmable-14-ans-ado/': 'guide-14',
	'/meilleur-robot-programmable-enfant-2026/': 'hub-best-robot',
	'/de/bester-programmierbarer-roboter-fuer-kinder/': 'hub-best-robot',
	'/it/miglior-robot-programmabile-per-bambini/': 'hub-best-robot',
	'/es/mejor-robot-programable-para-ninos/': 'hub-best-robot',
	'/en/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/uk/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/ca/best-programmable-robot-for-kids/': 'hub-best-robot',
	'/raspberry-pi-3-vs-4-vs-5-comparatif-2026/': 'raspberry-compare',
	'/de/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/it/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/es/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/en/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/uk/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/ca/raspberry-pi-3-vs-4-vs-5/': 'raspberry-compare',
	'/robot-enfant-4-ans/': 'robot-4',
	'/de/lernroboter-4-jahre/': 'robot-4',
	'/it/robot-programmabile-4-anni/': 'robot-4',
	'/es/robot-programable-4-anos/': 'robot-4',
	'/en/best-robot-for-a-4-year-old/': 'robot-4',
	'/mbot-avis-faut-il-acheter-pour-un-enfant/': 'mbot-review',
	'/de/mbot-test-kaufen/': 'mbot-review',
	'/it/mbot-recensione-vale-la-pena/': 'mbot-review',
	'/en/mbot-review-worth-buying/': 'mbot-review',
	'/domotique/robot-aspirateur-navigation-lidar-camera-gyroscope/': 'vacuum-nav',
	'/en/smart-home/robot-vacuum-navigation-lidar-camera-gyro/': 'vacuum-nav',
	'/mbot2-vs-cyberpi-comparatif/': 'mbot2-vs-cyberpi',
	'/en/mbot2-vs-cyberpi/': 'mbot2-vs-cyberpi-en',
	'/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/': 'mbot3-alts-fr',
	'/en/mbot3-release-date-rumors-mbot2-rover-alternatives/': 'mbot3-alts-i18n',
	'/uk/mbot3-release-date-rumors-mbot2-rover-alternatives/': 'mbot3-alts-i18n',
	'/ca/mbot3-release-date-rumors-mbot2-rover-alternatives/': 'mbot3-alts-i18n',
	'/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen/': 'mbot3-alts-i18n',
	'/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas/': 'mbot3-alts-i18n',
	'/it/mbot3-data-uscita-voci-mbot2-rover-alternative/': 'mbot3-alts-i18n',
	'/idees-cadeaux-robotique-noel-rentree-anniversaire/': 'robotics-gifts-fr',
	'/en/robotics-gift-ideas-by-age/': 'robotics-gifts-i18n',
	'/uk/robotics-gift-ideas-by-age/': 'robotics-gifts-i18n',
	'/ca/robotics-gift-ideas-by-age/': 'robotics-gifts-i18n',
	'/de/robotik-geschenkideen-nach-alter/': 'robotics-gifts-i18n',
	'/es/ideas-regalo-robotica-por-edad/': 'robotics-gifts-i18n',
	'/it/idee-regalo-robotica-per-eta/': 'robotics-gifts-i18n',
	'/mbot-vs-lego-robot-lequel-est-le-meilleur/': 'mbot-vs-lego-fr',
	'/en/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/uk/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/ca/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/de/mbot-vs-lego-roboter/': 'mbot-vs-lego-i18n',
	'/es/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/it/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/nl/mbot-vs-lego-robot/': 'mbot-vs-lego-i18n',
	'/en/educational-robot-age-6/': 'guide-6',
	'/uk/educational-robot-age-6/': 'guide-6',
	'/ca/educational-robot-age-6/': 'guide-6',
	'/domotique/pieces-detachees-capteurs-compatibles-moins-cher/': 'spare-parts-fr',
	'/en/smart-home/spare-parts-sensors-compatible-budget/': 'spare-parts-i18n',
	'/uk/smart-home/spare-parts-sensors-compatible-budget/': 'spare-parts-i18n',
	'/ca/smart-home/spare-parts-sensors-compatible-budget/': 'spare-parts-i18n',
	'/de/smart-home/ersatzteile-sensoren-kompatible-guenstiger/': 'spare-parts-i18n',
	'/es/domotica/repuestos-sensores-compatibles-baratos/': 'spare-parts-i18n',
	'/it/domotica/ricambi-sensori-compatibili-economici/': 'spare-parts-i18n',
	'/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/': 'matter-2027-fr',
	'/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/': 'matter-2027-i18n',
	'/uk/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/': 'matter-2027-i18n',
	'/ca/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/': 'matter-2027-i18n',
	'/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/': 'matter-2027-i18n',
	'/it/domotica/matter-thread-zigbee-wifi-quale-protocollo-2027/': 'matter-2027-i18n',
	'/domotique/rubrique/robots-aspirateurs/': 'robot-vacuum-hub-fr',
	'/en/smart-home/robot-vacuums/': 'robot-vacuum-hub-i18n',
	'/uk/smart-home/robot-vacuums/': 'robot-vacuum-hub-i18n',
	'/ca/smart-home/robot-vacuums/': 'robot-vacuum-hub-i18n',
	'/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif/': 'robots-calendar-fr',
	'/en/educational-robots-2026-2027-calendar-buying-guide/': 'robots-calendar-i18n',
	'/uk/educational-robots-2026-2027-calendar-buying-guide/': 'robots-calendar-i18n',
	'/ca/educational-robots-2026-2027-calendar-buying-guide/': 'robots-calendar-i18n',
	'/it/robot-educativi-2026-2027-calendario-guida-acquisto/': 'robots-calendar-i18n',
	'/en/smart-home/home-assistant-backup-power-ups/': 'ha-backup-i18n',
	'/uk/smart-home/home-assistant-backup-power-ups/': 'ha-backup-i18n',
	'/ca/smart-home/home-assistant-backup-power-ups/': 'ha-backup-i18n',
	'/en/robotics-kit-for-adult-beginners/': 'robotics-kit-adult-i18n',
	'/uk/robotics-kit-for-adult-beginners/': 'robotics-kit-adult-i18n',
	'/ca/robotics-kit-for-adult-beginners/': 'robotics-kit-adult-i18n',
};