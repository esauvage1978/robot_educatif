/** @typedef {{ label: string, next: string }} DiagChoice */
/** @typedef {{ kind: 'question', text: string, choices: DiagChoice[] }} DiagQuestion */
/** @typedef {{ kind: 'solution', title: string, steps: string[], difficulty: 1|2|3|4|5, time: string, cost: string, tools: string, caution?: string, links?: { href: string, label: string }[] }} DiagSolution */

export const SYMPTOM_DIAG_PAGE = {
	title: 'Diagnostic domotique par symptôme',
	description:
		'Arbre de diagnostic interactif : Home Assistant, Shelly, Aqara et Sonoff — déconnexions Wi-Fi/Zigbee, latence à l’allumage, mesure de consommation incohérente, appairage impossible.',
	intro:
		'Choisissez le symptôme principal, répondez aux questions courtes : vous obtenez une piste de dépannage avec niveau de difficulté, temps, coût et outils. Ce guide ne remplace pas le SAV constructeur.',
};

export const SYMPTOM_TOOL_SHELL = {
	answerTitle: 'La réponse en 30 secondes',
	answerHtml:
		'Choisissez un <strong>symptôme</strong> (appairage, capteur hors ligne, lumière qui clignote) : l’arbre propose les causes fréquentes en <strong>Zigbee</strong>, <strong>Shelly</strong> et <strong>Home Assistant</strong>, avec liens vers nos fiches codes erreurs.',
	answerCta: 'Ouvrir l’arbre',
	treeTitle: 'Arbre de diagnostic',
	conclusionTitle: 'Notre conclusion',
	conclusionHtml:
		'Partez du symptôme visible, vérifiez l’alimentation et le coordinateur Zigbee, puis ouvrez la fiche code erreur correspondante avant de remplacer le matériel.',
	faqTitle: 'FAQ',
	faq: [
		{
			question: 'Le diagnostic remplace-t-il le SAV ?',
			answer: 'Non — il oriente le dépannage ; la garantie passe par le revendeur.',
		},
		{
			question: 'Faut-il Home Assistant ?',
			answer: 'Non pour lire l’arbre ; oui pour appliquer la plupart des correctifs listés.',
		},
		{
			question: 'Et si le Zigbee est saturé ?',
			answer: 'Ajoutez un routeur alimenté et rapprochez le capteur du coordinateur.',
		},
	],
	readAlsoTitle: 'À lire aussi',
	readAlso: [
		{
			href: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
			title: 'Codes erreurs Zigbee et Home Assistant',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/domotique/meilleur-dongle-zigbee-home-assistant/',
			title: 'Meilleur dongle Zigbee',
			image: '/images/products/sonoff-zbdongle-e.webp',
		},
		{
			href: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
			title: 'Matrice compatibilité',
			image: '/images/illustrations/home-assistant-raspberry-pi-5-installation.webp',
		},
	],
};

export const SYMPTOM_ROOTS = [
	{ id: 'disconnect', label: 'Le module se déconnecte (Wi-Fi ou Zigbee)', start: 'disc-proto' },
	{ id: 'latency', label: 'Latence à l’allumage (lumière, volet, prise)', start: 'lat-cloud' },
	{ id: 'power', label: 'Mesure de consommation incohérente', start: 'pwr-device' },
	{ id: 'pairing', label: 'Appairage impossible', start: 'pair-proto' },
];

/** @type {Record<string, DiagQuestion | DiagSolution>} */
export const DIAG_NODES = {
	'disc-proto': {
		kind: 'question',
		text: 'Quel type de connexion utilise l’appareil concerné ?',
		choices: [
			{ label: 'Wi-Fi (Shelly, Sonoff, prise Tapo…)', next: 'disc-wifi' },
			{ label: 'Zigbee (Aqara, capteur sur Home Assistant / Homey)', next: 'disc-zigbee' },
			{ label: 'Je ne sais pas', next: 'disc-unknown' },
		],
	},
	'disc-wifi': {
		kind: 'question',
		text: 'La déconnexion survient surtout…',
		choices: [
			{ label: 'Après quelques heures ou la nuit', next: 'sol-wifi-sleep' },
			{ label: 'Quand le routeur ou la box redémarre', next: 'sol-wifi-dhcp' },
			{ label: 'En permanence (entité unavailable dans Home Assistant)', next: 'sol-wifi-mdns' },
		],
	},
	'disc-zigbee': {
		kind: 'question',
		text: 'Le capteur ou module est alimenté comment ?',
		choices: [
			{ label: 'Sur pile (porte, mouvement, température…)', next: 'sol-zigbee-battery' },
			{ label: 'Sur secteur / dans la prise (routeur Zigbee)', next: 'sol-zigbee-router' },
			{ label: 'Micromodule derrière interrupteur (Aqara, Sonoff ZB)', next: 'sol-zigbee-neutral' },
		],
	},
	'disc-unknown': {
		kind: 'solution',
		title: 'Identifier le protocole avant de dépanner',
		steps: [
			'Dans Home Assistant : Paramètres → Appareils et services → ouvrez l’appareil et notez l’intégration (Shelly, Zigbee Home Automation, Zigbee2MQTT, Matter…).',
			'Si l’appareil n’apparaît que dans l’app mobile du fabricant (eWeLink, Aqara Home), il est souvent encore sur le cloud — prévoyez une migration locale ou un dongle Zigbee.',
			'Pour Shelly/Sonoff Wi-Fi : l’IP doit rester joignable (ping depuis le réseau local). Pour Zigbee : vérifiez le coordinateur (dongle USB) et la carte réseau Z2M ou ZHA.',
		],
		difficulty: 2,
		time: '10–20 min',
		cost: '0 €',
		tools: 'Navigateur, Home Assistant',
		links: [
			{ href: '/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/', label: 'Répertoire codes erreurs' },
		],
	},
	'sol-wifi-sleep': {
		kind: 'solution',
		title: 'Shelly / Sonoff Wi-Fi — veille réseau ou économie d’énergie',
		steps: [
			'Dans l’interface Shelly ou eWeLink : désactivez l’option « Wi-Fi sleep » ou équivalent si le module le propose.',
			'Sur la box : réservez une IP fixe (DHCP statique) pour le module ; évitez l’isolement « invité » qui coupe les appareils IoT.',
			'Si le module est loin du routeur : ajoutez un point d’accès mesh ou rapprochez-le ; 2,4 GHz uniquement pour la plupart des Shelly.',
			'Mettez à jour le firmware Shelly/Sonoff depuis le réseau local avant de réintégrer dans Home Assistant.',
		],
		difficulty: 2,
		time: '15–30 min',
		cost: '0 €',
		tools: 'Interface web Shelly, box internet',
		caution: 'Ne coupez pas le secteur 230 V sans compétence : coupez le disjoncteur du circuit concerné.',
		links: [{ href: '/domotique/code-erreur/shelly-offline/', label: 'Fiche Shelly offline' }],
	},
	'sol-wifi-dhcp': {
		kind: 'solution',
		title: 'Adresse IP qui change après redémarrage box',
		steps: [
			'Attribuez une réservation DHCP (MAC du Shelly/Sonoff) sur la box ou le routeur.',
			'Dans Home Assistant, intégration Shelly : préférez la découverte mDNS ; si l’entité reste unavailable, supprimez et réajoutez l’hôte avec la nouvelle IP.',
			'Évitez les double-NAT (box + routeur Wi-Fi en cascade) sans règle de redirection.',
		],
		difficulty: 2,
		time: '20 min',
		cost: '0 €',
		tools: 'Interface box, Home Assistant',
	},
	'sol-wifi-mdns': {
		kind: 'solution',
		title: 'Home Assistant ne voit plus le module Wi-Fi',
		steps: [
			'Pingez l’IP du Shelly depuis un PC du même VLAN ; si échec : problème réseau, pas Home Assistant.',
			'Vérifiez que CoIoT / mDNS n’est pas filtré (VLAN IoT séparé sans mDNS reflector).',
			'Réinitialisation douce : reboot module (coupe circuit ou bouton reset selon modèle), puis réappairage intégration Shelly.',
			'Consultez la fiche erreur dédiée si un code s’affiche dans les journaux.',
		],
		difficulty: 3,
		time: '30–45 min',
		cost: '0 €',
		tools: 'Terminal ping, journaux HA',
		links: [{ href: '/domotique/code-erreur/shelly-mdns-coiot-lost/', label: 'Fiche mDNS / CoIoT' }],
	},
	'sol-zigbee-battery': {
		kind: 'solution',
		title: 'Capteur Zigbee sur pile qui « tombe » du réseau',
		steps: [
			'Remplacez la pile (CR2032 ou AAA selon modèle Aqara) ; vérifiez l’orientation et l’état des contacts.',
			'Rapprochez le capteur à moins d’1 m d’une prise Zigbee alimentée (routeur) pendant la remise en service.',
			'Dans Zigbee2MQTT ou ZHA : supprimez l’appareil et réappairez près d’un routeur stable (pas uniquement sur pile voisine).',
			'Évitez les murs métalliques et les micro-ondes actifs entre capteur et coordinateur.',
		],
		difficulty: 2,
		time: '15 min',
		cost: '2–8 € (piles)',
		tools: 'Z2M ou ZHA, pile neuve',
		links: [{ href: '/domotique/code-erreur/aqara-interview-sleep/', label: 'Fiche Aqara interview' }],
	},
	'sol-zigbee-router': {
		kind: 'solution',
		title: 'Prise ou module Zigbee routeur instable',
		steps: [
			'Vérifiez que l’appareil est bien sur secteur (les capteurs pile ne routent pas le maillage).',
			'Sur la carte réseau Z2M : LQI parent > 100 idéalement ; déplacez la prise routeur vers le centre de la maison.',
			'Mettez à jour le firmware du coordinateur (Sonoff ZBDongle-E Ember, etc.).',
			'Si déconnexions après mise à jour HA : redémarrez le dongle USB et l’intégration Zigbee.',
		],
		difficulty: 3,
		time: '25–40 min',
		cost: '0–25 € (prise routeur)',
		tools: 'Carte Zigbee2MQTT, navigateur',
		links: [{ href: '/domotique/code-erreur/z2m-no-route/', label: 'Fiche No network route' }],
	},
	'sol-zigbee-neutral': {
		kind: 'solution',
		title: 'Micromodule Zigbee derrière interrupteur',
		steps: [
			'Confirmez la présence du fil neutre au boîtier ; sans neutre, certains modules Aqara/Sonoff clignotent ou se déconnectent.',
			'Vérifiez le charge minimum (ampoules LED compatibles, pas uniquement halogène).',
			'Réappairage : maintenez le bouton du module 5–10 s, mode appairage Z2M/ZHA, canal Zigbee fixe si Wi-Fi 2,4 GHz saturé.',
		],
		difficulty: 4,
		time: '45–90 min',
		cost: '0 € (ou électricien si neutre absent)',
		tools: 'Testeur, Z2M/ZHA',
		caution: 'Travaux sous tension interdits sans qualification ; coupez le disjoncteur.',
		links: [{ href: '/domotique/code-erreur/sonoff-zbmini-l2-led-blink/', label: 'Fiche Sonoff ZBMini L2' }],
	},
	'lat-cloud': {
		kind: 'question',
		text: 'La lumière ou la prise réagit avec quel délai typique ?',
		choices: [
			{ label: '1–3 secondes (cloud ou scène lourde)', next: 'sol-lat-cloud' },
			{ label: 'Moins d’une seconde en local mais HA est lent', next: 'sol-lat-ha' },
			{ label: 'Uniquement via l’app fabricant, pas dans HA', next: 'sol-lat-local' },
		],
	},
	'sol-lat-cloud': {
		kind: 'solution',
		title: 'Latence cloud ou double passage',
		steps: [
			'Passez le Shelly/Sonoff en contrôle local (IP directe, intégration native HA) plutôt que via un cloud tiers.',
			'Désactivez les scènes qui enchaînent plusieurs services (cloud + HA) sur le même bouton.',
			'Pour Zigbee : commandez via Home Assistant ou Homey sur le même LAN, pas via relais cloud Aqara si évitable.',
		],
		difficulty: 2,
		time: '20 min',
		cost: '0 €',
		tools: 'Home Assistant, intégrations locales',
	},
	'sol-lat-ha': {
		kind: 'solution',
		title: 'Home Assistant ou Raspberry Pi surchargé',
		steps: [
			'Vérifiez CPU / disque du Pi (Supervisor → Système) ; carte SD lente = automatisations retardées.',
			'Préférez MQTT ou API locale Shelly plutôt que polling HTTP toutes les secondes.',
			'Réduisez les automatisations « à chaque changement » sur entités très bavardes (capteurs mouvement).',
		],
		difficulty: 3,
		time: '30–60 min',
		cost: '0–35 € (SSD USB si SD usée)',
		tools: 'HA Supervisor, journal système',
	},
	'sol-lat-local': {
		kind: 'solution',
		title: 'Migrer vers un contrôle local',
		steps: [
			'Flashez ou configurez le module en mode LAN (Shelly, Sonoff DIY) puis ajoutez-le dans Home Assistant.',
			'Pour Aqara Zigbee : utilisez un coordinateur (Sonoff dongle + Z2M) au lieu du hub cloud seul.',
			'Testez une commande depuis l’onglet Développeur HA : si instantané, le problème vient de l’app mobile cloud.',
		],
		difficulty: 3,
		time: '45 min',
		cost: '15–35 € (dongle Zigbee si besoin)',
		tools: 'Dongle USB, Z2M ou ZHA',
		links: [{ href: '/domotique/zigbee2mqtt-ou-zha-home-assistant/', label: 'Zigbee2MQTT ou ZHA' }],
	},
	'pwr-device': {
		kind: 'question',
		text: 'Quel type de mesure pose problème ?',
		choices: [
			{ label: 'Shelly EM / 3EM (puissance négative ou erratique)', next: 'sol-pwr-em' },
			{ label: 'Prise connectée (W sous-estimés)', next: 'sol-pwr-plug' },
			{ label: 'Capteur consommation Zigbee (Aqara, etc.)', next: 'sol-pwr-zigbee' },
		],
	},
	'sol-pwr-em': {
		kind: 'solution',
		title: 'Shelly Pro 3EM / EM — valeurs incohérentes',
		steps: [
			'Vérifiez le sens de branchement des transformateurs de courant (CT) et le calibre (50 A, 80 A…).',
			'Calibrez depuis l’interface Shelly après charge stable (plaque ou radiateur connu).',
			'Dans HA : utilisez les entités « active power » corrigées, pas un template obsolète.',
		],
		difficulty: 4,
		time: '45–90 min',
		cost: '0 €',
		tools: 'Pince ampèremétrique, interface Shelly',
		caution: 'Mesures sur circuits 230 V : disjoncteur coupé pour toute manipulation des CT.',
		links: [{ href: '/domotique/code-erreur/shelly-pro-3em-negative-power/', label: 'Fiche puissance négative' }],
	},
	'sol-pwr-plug': {
		kind: 'solution',
		title: 'Prise connectée — faible charge non détectée',
		steps: [
			'Les prises bas coût ignorent souvent les charges < 5–8 W (veille TV, routeur silencieux).',
			'Testez avec une charge connue (lampe 40 W incandescente ou résistance test).',
			'Pour suivi précis : Shelly Plus Plug S ou compteur dédié plutôt qu’une prise « smart » générique.',
		],
		difficulty: 2,
		time: '15 min',
		cost: '0 €',
		tools: 'Charge test, Home Assistant',
	},
	'sol-pwr-zigbee': {
		kind: 'solution',
		title: 'Capteur Zigbee de puissance',
		steps: [
			'Mettez à jour le firmware via Z2M si disponible ; certains clusters ZCL rapportent par pas de 1 W.',
			'Vérifiez l’unité dans HA (W vs kWh cumulé) et la fréquence de rapport (économie pile = valeurs retardées).',
			'Comparez avec une prise de référence sur la même charge.',
		],
		difficulty: 3,
		time: '25 min',
		cost: '0 €',
		tools: 'Zigbee2MQTT, charge connue',
	},
	'pair-proto': {
		kind: 'question',
		text: 'Vous essayez d’appairer…',
		choices: [
			{ label: 'Un appareil Zigbee (Aqara, Sonoff ZB, capteur)', next: 'pair-zigbee' },
			{ label: 'Un Shelly / Sonoff Wi-Fi dans Home Assistant', next: 'pair-wifi' },
			{ label: 'Matter / Homey', next: 'pair-matter' },
		],
	},
	'pair-zigbee': {
		kind: 'question',
		text: 'Le message d’erreur ou le comportement ressemble à…',
		choices: [
			{ label: 'Timeout / Error 205 / interview failed', next: 'sol-pair-205' },
			{ label: 'Rien ne se passe en mode appairage', next: 'sol-pair-permit' },
			{ label: 'Appareil appairé mais entités manquantes', next: 'sol-pair-interview' },
		],
	},
	'pair-wifi': {
		kind: 'solution',
		title: 'Shelly / Sonoff Wi-Fi — échec d’ajout HA',
		steps: [
			'Connectez le téléphone au Wi-Fi 2,4 GHz du même réseau que Home Assistant pendant la config initiale.',
			'Utilisez l’AP mode Shelly (réseau Shelly-XXXX) si la découverte automatique échoue.',
			'Désactivez temporairement le VLAN invité qui bloque le mDNS entre HA et l’appareil.',
		],
		difficulty: 2,
		time: '20 min',
		cost: '0 €',
		tools: 'Smartphone, HA',
	},
	'pair-matter': {
		kind: 'solution',
		title: 'Matter ou Homey — appairage bloqué',
		steps: [
			'Vérifiez IPv6 et mDNS sur le LAN (Homey Matter est sensible aux box sans multicast).',
			'Rapprochez le hub et l’appareil ; réinitialisez l’appareil (factory reset) avant nouvelle tentative.',
			'Consultez les fiches Homey Matter si le code d’erreur est affiché dans l’app.',
		],
		difficulty: 3,
		time: '30 min',
		cost: '0 €',
		tools: 'App Homey, box réseau',
		links: [{ href: '/domotique/code-erreur/homey-matter-failed/', label: 'Fiche Matter failed' }],
	},
	'sol-pair-205': {
		kind: 'solution',
		title: 'Zigbee — timeout interview (205)',
		steps: [
			'Activez « Permit join » sur Z2M/ZHA, maintenez le bouton du capteur jusqu’au clignotement rapide.',
			'Rapprochez à < 1 m du coordinateur USB ; évitez le canal 11 si Wi-Fi saturé.',
			'Supprimez l’appareil fantôme dans Z2M avant de réessayer.',
		],
		difficulty: 2,
		time: '10–20 min',
		cost: '0 €',
		tools: 'Zigbee2MQTT ou ZHA',
		links: [{ href: '/domotique/code-erreur/z2m-205/', label: 'Fiche Error 205' }],
	},
	'sol-pair-permit': {
		kind: 'solution',
		title: 'Mode appairage non détecté',
		steps: [
			'Vérifiez que le dongle coordinateur est bien reconnu (USB direct sur Pi, pas hub défaillant).',
			'Redémarrez Zigbee2MQTT ; durée permit join ≥ 120 s.',
			'Pour Aqara : appui long 5 s jusqu’à LED clignotante ; batterie neuve si faible.',
		],
		difficulty: 2,
		time: '15 min',
		cost: '0 €',
		tools: 'Journal Z2M, dongle USB',
	},
	'sol-pair-interview': {
		kind: 'solution',
		title: 'Interview Zigbee incomplète',
		steps: [
			'Dans Z2M : « Reconfigure » ou « Interview » sur l’appareil.',
			'Mettez à jour zigbee-herdsman-converters / ZHA quirk si modèle récent.',
			'Si entités manquantes : vérifiez la compatibilité Matter-over-bridge vs Zigbee direct.',
		],
		difficulty: 3,
		time: '20–35 min',
		cost: '0 €',
		tools: 'Z2M, mises à jour HA',
		links: [{ href: '/domotique/code-erreur/z2m-interview-failed/', label: 'Fiche interview failed' }],
	},
};
