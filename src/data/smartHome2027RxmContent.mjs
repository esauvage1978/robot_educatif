/**
 * Textes cartes matériel smart-home 2027 — par locale (fr, en, uk, ca, de, es, it, nl).
 */
export const SMART_HOME_2027_RXM_UI = {
	fr: {
		title: 'Matériel recommandé (liens partenaires)',
		forWho: 'Pour qui ?',
		strengths: 'Points forts',
		toKnow: 'À savoir',
		affiliate: 'Lien affilié',
		cta: (hasPrice) => (hasPrice ? "Voir l'offre sur Amazon" : 'Voir le prix sur Amazon'),
		checked: 'Relevé le',
		store: 'sur Amazon.fr',
	},
	en: {
		title: 'Recommended gear (partner links)',
		forWho: 'Who is it for?',
		strengths: 'Strengths',
		toKnow: 'Good to know',
		affiliate: 'Affiliate link',
		cta: (hasPrice) => (hasPrice ? 'See the offer on Amazon' : 'See price on Amazon'),
		checked: 'Checked on',
		store: 'on Amazon.com',
	},
	uk: {
		title: 'Recommended gear (partner links)',
		forWho: 'Who is it for?',
		strengths: 'Strengths',
		toKnow: 'Good to know',
		affiliate: 'Affiliate link',
		cta: (hasPrice) => (hasPrice ? 'See the offer on Amazon' : 'See price on Amazon.co.uk'),
		checked: 'Checked on',
		store: 'on Amazon.co.uk',
	},
	ca: {
		title: 'Recommended gear (partner links)',
		forWho: 'Who is it for?',
		strengths: 'Strengths',
		toKnow: 'Good to know',
		affiliate: 'Affiliate link',
		cta: (hasPrice) => (hasPrice ? 'See the offer on Amazon' : 'See price on Amazon.ca'),
		checked: 'Checked on',
		store: 'on Amazon.ca',
	},
	de: {
		title: 'Empfohlenes Material (Partnerlinks)',
		forWho: 'Für wen?',
		strengths: 'Stärken',
		toKnow: 'Gut zu wissen',
		affiliate: 'Affiliate-Link',
		cta: (hasPrice) => (hasPrice ? 'Angebot auf Amazon' : 'Preis auf Amazon'),
		checked: 'Stand',
		store: 'auf Amazon.de',
	},
	es: {
		title: 'Material recomendado (enlaces de afiliado)',
		forWho: '¿Para quién?',
		strengths: 'Ventajas',
		toKnow: 'A tener en cuenta',
		affiliate: 'Enlace de afiliado',
		cta: (hasPrice) => (hasPrice ? 'Ver oferta en Amazon' : 'Ver precio en Amazon'),
		checked: 'Consultado el',
		store: 'en Amazon.es',
	},
	it: {
		title: 'Materiale consigliato (link affiliati)',
		forWho: 'Per chi?',
		strengths: 'Punti di forza',
		toKnow: 'Da sapere',
		affiliate: 'Link affiliato',
		cta: (hasPrice) => (hasPrice ? "Vedi l'offerta su Amazon" : 'Vedi prezzo su Amazon'),
		checked: 'Rilevato il',
		store: 'su Amazon.it',
	},
	nl: {
		title: 'Aanbevolen materiaal (partnerlinks)',
		forWho: 'Voor wie?',
		strengths: 'Sterke punten',
		toKnow: 'Goed om te weten',
		affiliate: 'Affiliate-link',
		cta: (hasPrice) => (hasPrice ? 'Bekijk aanbieding op Amazon' : 'Bekijk prijs op Amazon'),
		checked: 'Gecontroleerd op',
		store: 'op Amazon.nl',
	},
};

const ITEMS = {
	'ha-green': {
		fr: {
			brand: '<b>Nabu Casa</b> · hub local',
			alt: 'Box Home Assistant Green',
			forWho: 'Foyers qui veulent Home Assistant sans monter un Raspberry Pi.',
			strengths: 'Box prête à l’emploi, automatisations locales ; bon premier hub si le YAML vous tente.',
			toKnow: 'Vérifiez le titre exact de l’annonce Amazon avant de commander.',
		},
		en: {
			brand: '<b>Nabu Casa</b> · local hub',
			alt: 'Home Assistant Green hub',
			forWho: 'Households that want Home Assistant without assembling a Raspberry Pi.',
			strengths: 'Plug-and-play box with local automations; good first hub for YAML-curious beginners.',
			toKnow: 'Confirm the exact listing title on Amazon before checkout.',
		},
		de: {
			brand: '<b>Nabu Casa</b> · lokale Box',
			alt: 'Home Assistant Green',
			forWho: 'Haushalte, die Home Assistant ohne Raspberry-Pi-Zusammenbau wollen.',
			strengths: 'Fertige Box mit lokalen Automationen; guter Einstieg, wenn YAML interessiert.',
			toKnow: 'Listing-Titel auf Amazon.de vor dem Kauf prüfen.',
		},
		es: {
			brand: '<b>Nabu Casa</b> · hub local',
			alt: 'Home Assistant Green',
			forWho: 'Hogares que quieren Home Assistant sin montar un Raspberry Pi.',
			strengths: 'Caja lista para usar con automatizaciones locales; buen primer hub si el YAML le atrae.',
			toKnow: 'Confirme el título exacto del anuncio en Amazon.es antes de comprar.',
		},
		it: {
			brand: '<b>Nabu Casa</b> · hub locale',
			alt: 'Home Assistant Green',
			forWho: 'Famiglie che vogliono Home Assistant senza assemblare un Raspberry Pi.',
			strengths: 'Box pronta all’uso con automazioni locali; buon primo hub se il YAML vi incuriosisce.',
			toKnow: 'Verificate il titolo esatto dell’inserzione su Amazon.it prima dell’acquisto.',
		},
		nl: {
			brand: '<b>Nabu Casa</b> · lokale hub',
			alt: 'Home Assistant Green',
			forWho: 'Gezinnen die Home Assistant willen zonder Raspberry Pi te bouwen.',
			strengths: 'Plug-and-play box met lokale automatiseringen; goede eerste hub als YAML u aanspreekt.',
			toKnow: 'Controleer de exacte listingtitel op Amazon.nl vóór aankoop.',
		},
	},
	'sonoff-dongle': {
		fr: {
			brand: '<b>SONOFF</b> · coordinateur Zigbee',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Utilisateurs Home Assistant qui ajoutent du Zigbee à un serveur ou un Pi existant.',
			strengths: 'Clé USB populaire pour ZHA ou Zigbee2MQTT, large compatibilité.',
			toKnow: 'Choisissez ZHA ou Zigbee2MQTT une fois — la migration demande du temps.',
		},
		en: {
			brand: '<b>SONOFF</b> · Zigbee coordinator',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Home Assistant users adding Zigbee devices to an existing server or Pi.',
			strengths: 'Popular USB stick for ZHA or Zigbee2MQTT with broad device support.',
			toKnow: 'Pick ZHA vs Zigbee2MQTT once — migrating later takes time.',
		},
		de: {
			brand: '<b>SONOFF</b> · Zigbee-Koordinator',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Home-Assistant-Nutzer, die Zigbee an einen vorhandenen Server oder Pi anbinden.',
			strengths: 'Beliebter USB-Stick für ZHA oder Zigbee2MQTT mit breiter Geräteunterstützung.',
			toKnow: 'ZHA oder Zigbee2MQTT einmal festlegen — später umstellen kostet Zeit.',
		},
		es: {
			brand: '<b>SONOFF</b> · coordinador Zigbee',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Usuarios de Home Assistant que añaden Zigbee a un servidor o Pi ya en marcha.',
			strengths: 'Dongle USB habitual para ZHA o Zigbee2MQTT, con amplia compatibilidad.',
			toKnow: 'Elija ZHA o Zigbee2MQTT de una vez; migrar después lleva tiempo.',
		},
		it: {
			brand: '<b>SONOFF</b> · coordinatore Zigbee',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Chi usa Home Assistant e aggiunge Zigbee a un server o Pi già attivo.',
			strengths: 'Chiavetta USB diffusa per ZHA o Zigbee2MQTT, ampia compatibilità dispositivi.',
			toKnow: 'Scegliete ZHA o Zigbee2MQTT una volta sola — migrare dopo richiede tempo.',
		},
		nl: {
			brand: '<b>SONOFF</b> · Zigbee-coördinator',
			alt: 'SONOFF ZBDongle-E',
			forWho: 'Home Assistant-gebruikers die Zigbee toevoegen aan een bestaande server of Pi.',
			strengths: 'Populaire USB-stick voor ZHA of Zigbee2MQTT met brede apparaatondersteuning.',
			toKnow: 'Kies ZHA of Zigbee2MQTT één keer — later migreren kost tijd.',
		},
	},
	'aqara-fp2': {
		fr: {
			brand: '<b>Aqara</b> · présence',
			alt: 'Capteur de présence Aqara FP2',
			forWho: 'Pièces où un PIR rate les personnes immobiles (bureau, canapé, cuisine ouverte).',
			strengths: 'Présence mmWave plus fine qu’un simple détecteur de mouvement.',
			toKnow: 'Hauteur de pose et meubles influent sur la fiabilité — testez un emplacement.',
		},
		en: {
			brand: '<b>Aqara</b> · presence',
			alt: 'Aqara FP2 presence sensor',
			forWho: 'Rooms where PIR sensors miss still people (desks, sofas, open kitchens).',
			strengths: 'mmWave presence for finer occupancy than classic motion sensors.',
			toKnow: 'Mounting height and furniture layout affect reliability — plan a test spot.',
		},
		de: {
			brand: '<b>Aqara</b> · Anwesenheit',
			alt: 'Aqara FP2 Präsenzsensor',
			forWho: 'Räume, in denen PIR-Sensoren still sitzende Personen übersehen (Schreibtisch, Sofa).',
			strengths: 'mmWave-Präsenz feiner als klassische Bewegungsmelder.',
			toKnow: 'Montagehöhe und Möbel beeinflussen die Zuverlässigkeit — Testplatz planen.',
		},
		es: {
			brand: '<b>Aqara</b> · presencia',
			alt: 'Sensor de presencia Aqara FP2',
			forWho: 'Estancias donde un PIR no detecta a alguien quieto (escritorio, sofá, cocina abierta).',
			strengths: 'Presencia mmWave más precisa que un simple detector de movimiento.',
			toKnow: 'Altura de montaje y muebles influyen — pruebe primero una ubicación.',
		},
		it: {
			brand: '<b>Aqara</b> · presenza',
			alt: 'Sensore presenza Aqara FP2',
			forWho: 'Ambienti in cui un PIR non vede chi resta fermo (scrivania, divano, cucina aperta).',
			strengths: 'Presenza mmWave più fine dei classici sensori di movimento.',
			toKnow: 'Altezza e arredamento contano — prevedete una posizione di prova.',
		},
		nl: {
			brand: '<b>Aqara</b> · aanwezigheid',
			alt: 'Aqara FP2 aanwezigheidssensor',
			forWho: 'Ruimtes waar een PIR stilstaande personen mist (bureau, bank, open keuken).',
			strengths: 'mmWave-aanwezigheid fijner dan klassieke bewegingsmelders.',
			toKnow: 'Montagehoogte en meubels beïnvloeden betrouwbaarheid — test eerst een plek.',
		},
	},
	'tapo-p110m': {
		fr: {
			brand: '<b>Tapo</b> · prise Matter',
			alt: 'Prise connectée Tapo P110M Matter',
			forWho: 'Premiers accessoires Matter ou suivi d’énergie sur lampes et petits appareils.',
			strengths: 'Appairage Matter multi-écosystèmes et mesure de consommation sur la prise.',
			toKnow: 'La couverture Wi-Fi compte — vérifiez le routeur avant d’en acheter plusieurs.',
		},
		en: {
			brand: '<b>Tapo</b> · Matter plug',
			alt: 'Tapo P110M smart plug',
			forWho: 'First Matter accessories or energy monitoring on lamps and small appliances.',
			strengths: 'Matter pairing across ecosystems plus on-plug power metering.',
			toKnow: 'Wi-Fi reach matters; check router placement before buying several plugs.',
		},
		de: {
			brand: '<b>Tapo</b> · Matter-Steckdose',
			alt: 'Tapo P110M Matter-Steckdose',
			forWho: 'Erste Matter-Geräte oder Energiemessung an Lampen und kleinen Geräten.',
			strengths: 'Matter-Pairing über Ökosysteme hinweg plus Verbrauchsmessung in der Steckdose.',
			toKnow: 'WLAN-Reichweite zählt — Routerlage prüfen, bevor Sie mehrere Stecker kaufen.',
		},
		es: {
			brand: '<b>Tapo</b> · enchufe Matter',
			alt: 'Enchufe Tapo P110M Matter',
			forWho: 'Primeros accesorios Matter o medición de energía en lámparas y pequeños electrodomésticos.',
			strengths: 'Emparejamiento Matter entre ecosistemas y medición en el enchufe.',
			toKnow: 'Importa la cobertura Wi-Fi; compruebe el router antes de comprar varios enchufes.',
		},
		it: {
			brand: '<b>Tapo</b> · presa Matter',
			alt: 'Presa Tapo P110M Matter',
			forWho: 'Primi accessori Matter o monitoraggio energia su lampade e piccoli elettrodomestici.',
			strengths: 'Associazione Matter tra ecosistemi e misura consumi sulla presa.',
			toKnow: 'Copertura Wi-Fi conta — verificate il router prima di acquistare più prese.',
		},
		nl: {
			brand: '<b>Tapo</b> · Matter-stekker',
			alt: 'Tapo P110M Matter-stekker',
			forWho: 'Eerste Matter-accessoires of energiemeting op lampen en kleine apparaten.',
			strengths: 'Matter-koppeling tussen ecosystemen plus verbruiksmeting op de stekker.',
			toKnow: 'Wi-Fi-bereik telt — controleer de router voordat u meerdere stekkers koopt.',
		},
	},
};

const CARD_IDS = ['ha-green', 'sonoff-dongle', 'aqara-fp2', 'tapo-p110m'];

const ASINS = {
	'ha-green': 'B0CXVKSG19',
	'sonoff-dongle': 'B0B6P22YJC',
	'aqara-fp2': 'B0BSXCLR8R',
	'tapo-p110m': 'B0CDCLMC6W',
};

const NAMES = {
	'ha-green': 'Home Assistant Green',
	'sonoff-dongle': 'SONOFF ZBDongle-E',
	'aqara-fp2': 'Aqara FP2 / mmWave',
	'tapo-p110m': 'Tapo P110M Matter',
};

/** @param {string} locale fr|en|uk|ca|de|es|it|nl */
export function smartHome2027RxmLocale(locale) {
	if (locale === 'uk' || locale === 'ca') return locale;
	if (SMART_HOME_2027_RXM_UI[locale]) return locale;
	return 'en';
}

function itemCopyLocale(locale) {
	if (locale === 'uk' || locale === 'ca') return 'en';
	const loc = smartHome2027RxmLocale(locale);
	return ITEMS['ha-green'][loc] ? loc : 'en';
}

export function smartHome2027RxmUi(locale) {
	const loc = smartHome2027RxmLocale(locale);
	return SMART_HOME_2027_RXM_UI[loc] || SMART_HOME_2027_RXM_UI.en;
}

const IMAGES = {
	'ha-green': '/images/products/home-assistant-green.webp',
	'sonoff-dongle': '/images/products/sonoff-zbdongle-e.webp',
	'aqara-fp2': '/images/products/aqara-presence-fp2.webp',
	'tapo-p110m': '/images/products/tapo-p110.webp',
};

/** @param {string} locale */
export function smartHome2027RxmCards(locale) {
	const loc = itemCopyLocale(locale);
	return CARD_IDS.map((id) => ({
		id,
		name: NAMES[id],
		asin: ASINS[id],
		image: IMAGES[id],
		...(ITEMS[id][loc] || ITEMS[id].en),
	}));
}