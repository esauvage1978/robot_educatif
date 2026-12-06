/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'} LangContenu */

/** @param {string} lang */
export function ecovacsTexts(lang) {
	const l = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	return COPY[l] || COPY.fr;
}

export const ECOVACS_GUIDES_LIES = [
	{ kind: 'dom', slug: 'robot-aspirateur-compatible-home-assistant', key: 'gHa' },
	{ kind: 'dom', slug: 'robot-aspirateur-moins-de-200-euros', key: 'g200' },
	{ kind: 'dom', slug: 'robot-aspirateur-laveur-serpilliere-station', key: 'gStation' },
	{ kind: 'dom', slug: 'robot-aspirateur-navigation-lidar-camera-gyroscope', key: 'gNav' },
	{ kind: 'pair', fr: '/black-friday/', key: 'gBf' },
	{ kind: 'hubCodes', key: 'gCodes' },
];

/** @type {Record<LangContenu, Record<string, unknown>>} */
const COPY = {
	fr: {
		htmlLang: 'fr',
		title: 'Promotion de Noël ECOVACS FR 2026 : jusqu’à −58 %',
		description:
			'Promotion officielle ECOVACS France du 7 au 20 décembre 2026 : jusqu’à −58 % sur robots aspirateurs et lave-vitres phares. Sans code ni prix affichés ici ; conseils avant d’acheter.',
		breadcrumbHome: 'Accueil',
		breadcrumbHub: 'Codes promo et bons plans',
		hubCodesPath: '/codes-promo/',
		etiquette: 'Partenaire · Domotique',
		h1: 'Promotion de Noël ECOVACS FR 2026',
		updated: 'Mis à jour le 06/12/2026',
		chapo:
			'Du 7 au 20 décembre 2026 (minuit à 23 h 59, heure de Paris), la boutique ECOVACS France propose une promotion officielle avec des économies jusqu’à −58 % sur une sélection DEEBOT et WINBOT. Aucun code à recopier ici : les remises s’affichent sur la boutique.',
		introSource:
			'ECOVACS FR nous a communiqué cette promotion via le partenaire Awin n° 4198720 et nous l’avons recoupée avec la page https://www.ecovacs.com/fr/shop/promotion, consultée le 06/12/2026. Nous n’affichons ni prix figés ni code dont la validité n’est pas datée officiellement.',
		franceOnly:
			'Offre de la boutique <strong>ECOVACS France</strong> uniquement. Si vous commandez depuis un autre pays, vérifiez la livraison, la garantie et le SAV avant de payer.',
		affDisclaimer:
			'Le lien vers la boutique ECOVACS est un lien affilié : nous touchons une commission si vous achetez, sans surcoût pour vous.',
		sommaireHeadings: {
			offre: 'L’offre en un coup d’œil',
			etapes: 'Comment en profiter',
			produits: 'Produits phares',
			avant: 'Avant de commander',
			guides: 'Guides liés',
		},
		hOffre: 'L’offre en un coup d’œil',
		thRemise: 'Économies',
		thPortee: 'Sur quoi',
		thPeriode: 'Période',
		remiseCell: 'Jusqu’à −58 % (selon modèle et pack)',
		porteeCell:
			'Robots aspirateurs DEEBOT (stations OMNI, packs) et robot lave-vitres WINBOT de la sélection promotionnelle ECOVACS FR.',
		periodeCell: '7 décembre 2026 00:00 – 20 décembre 2026 23:59 (heure de Paris)',
		upcoming: 'L’offre démarre le <strong>7 décembre 2026</strong>. Revenez alors pour le lien boutique ; les remises s’affichent sur la page promotion ECOVACS France.',
		fini: 'Cette promotion est terminée. Consultez la boutique ECOVACS France pour les offres en cours, sans garantie de remise identique.',
		btnActif: 'Voir la promotion sur ECOVACS France',
		btnFin: 'Voir la boutique ECOVACS France',
		btnUpcoming: 'Page promotion ECOVACS France',
		hSteps: 'Comment en profiter',
		steps: [
			'Ouvrez la page promotion de la boutique ECOVACS France (lien ci-dessus).',
			'Choisissez un modèle ou un pack de la sélection : le pourcentage de remise dépend du produit.',
			'Avant de commander, vérifiez dimensions de la station, bruit, entretien (sacs, brosses, serpillières) et compatibilité domotique sur la fiche officielle.',
		],
		hProduits: 'Produits phares',
		pProduits:
			'Caractéristiques issues des fiches officielles ECOVACS, recoupées le 06/12/2026. Aucun prix n’est affiché ici : seul le site marchand fait foi.',
		produitsAussi:
			'Également mis en avant par ECOVACS : Pack DEEBOT T90S PRO OMNI (blanc).',
		pourQui: 'À savoir',
		btnProduit: 'Voir sur ECOVACS France',
		hAvant: 'Avant de commander',
		avant: [
			'Une station OMNI demande de la place et un accès aux eaux usées propres : mesurez l’emplacement et prévoyez l’entretien (vidange, serpillières, filtres).',
			'Le bruit en aspiration et en lavage compte en appartement : consultez les valeurs constructeur et les avis récents.',
			'Home Assistant, Matter ou cloud : la compatibilité varie selon le modèle et l’intégration — vérifiez sur la fiche ECOVACS, sans nous fier à une promesse générique.',
		],
		hGuides: 'Guides liés',
		gHa: 'Robots aspirateurs et Home Assistant',
		g200: 'Robot aspirateur à moins de 200 €',
		gStation: 'Robot laveur avec station serpillière',
		gNav: 'Navigation LiDAR, caméra ou gyroscope',
		gBf: 'Black Friday et bons plans domotique',
		gCodes: 'Tous les codes promo et bons plans',
		lienAffilie: 'Lien affilié',
		encartTitle: 'Promo Noël ECOVACS FR',
		encartTeaser: 'Jusqu’à −58 % sur une sélection DEEBOT et WINBOT, du 7 au 20/12/2026 (boutique France).',
		encartLink: 'Voir les conditions',
		produits: {
			'deebot-t90': {
				info: 'Aspiration BLAST 40 000 Pa, serpillière OZMO ROLLER 3.0, démêlage ZeroTangle 4.0, lavage de serpillière à 100 °C, station OMNI tout-en-un.',
				pour: 'Prévoir la place et l’accès pour la station ; vidange et consommables à planifier.',
			},
			'deebot-x12s': {
				info: 'Pack d’entretien OmniCyclone : OZMO ROLLER 3.0, aspiration BLAST 53 AW, couvercle intelligent et levage du rouleau.',
				pour: 'Vérifier sur la fiche ECOVACS la compatibilité du pack avec votre modèle DEEBOT.',
			},
			'deebot-t50': {
				info: '25 000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, épaisseur 81 mm.',
				pour: 'Mesurer l’emplacement de la station OMNI ; profil fin utile sous les meubles bas (selon fiche constructeur).',
			},
			'winbot-w3': {
				info: 'Robot lave-vitres : lavage Vortex Wash, TruEdge, navigation WIN-SLAM 5.0, protection en 12 étapes.',
				pour: 'Vitres difficiles d’accès ; complète un aspirateur, ne le remplace pas.',
			},
		},
	},
	en: {
		htmlLang: 'en',
		title: 'ECOVACS FR Christmas promotion 2026: up to 58% off',
		description:
			'Official ECOVACS France sale 7–20 December 2026: up to 58% off selected DEEBOT and WINBOT models. No codes or prices on this page; honest buying tips.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Deals and promo codes',
		hubCodesPath: '/en/black-friday/',
		etiquette: 'Partner · Smart home',
		h1: 'ECOVACS FR Christmas promotion 2026',
		updated: 'Last updated: 6 December 2026',
		chapo:
			'From 7 to 20 December 2026 (Paris time), the ECOVACS France store runs an official promotion with savings up to 58% on selected DEEBOT and WINBOT units. We do not list codes or fixed prices here.',
		introSource:
			'ECOVACS FR shared this promotion with partners (Awin no. 4198720). We also checked https://www.ecovacs.com/fr/shop/promotion on 6 December 2026.',
		franceOnly:
			'This is the <strong>ECOVACS France</strong> store offer only. From another country, check delivery, warranty and support before ordering.',
		affDisclaimer:
			'The ECOVACS store link is an affiliate link: we may earn a commission if you buy, at no extra cost to you.',
		sommaireHeadings: {
			offre: 'The offer at a glance',
			etapes: 'How to use it',
			produits: 'Featured products',
			avant: 'Before you order',
			guides: 'Related guides',
		},
		hOffre: 'The offer at a glance',
		thRemise: 'Savings',
		thPortee: 'Applies to',
		thPeriode: 'Period',
		remiseCell: 'Up to 58% off (model and bundle dependent)',
		porteeCell: 'Selected DEEBOT vacuum-mop robots (OMNI docks, bundles) and WINBOT window robots on ECOVACS FR.',
		periodeCell: '7 Dec 2026 00:00 – 20 Dec 2026 23:59 (Paris time)',
		upcoming: 'The offer starts on <strong>7 December 2026</strong>. Check back then for the store link; discounts appear on the ECOVACS France promotion page.',
		fini: 'This promotion has ended. See the ECOVACS France store for current deals, with no guarantee of the same discount.',
		btnActif: 'See the promotion on ECOVACS France',
		btnFin: 'Visit the ECOVACS France store',
		btnUpcoming: 'ECOVACS France promotion page',
		hSteps: 'How to use it',
		steps: [
			'Open the promotion page on the ECOVACS France store (link above).',
			'Pick a model or bundle from the selection; the discount rate depends on the SKU.',
			'Before checkout, check dock size, noise, maintenance and smart-home compatibility on the official product page.',
		],
		hProduits: 'Featured products',
		pProduits:
			'Specs from official ECOVACS product pages, checked on 6 December 2026. No prices here — the merchant site is the only reference.',
		produitsAussi:
			'Also highlighted by ECOVACS: DEEBOT T90S PRO OMNI bundle (white).',
		pourQui: 'Good to know',
		btnProduit: 'See on ECOVACS France',
		hAvant: 'Before you order',
		avant: [
			'An OMNI dock needs floor space and wastewater access: measure the spot and plan consumable upkeep.',
			'Noise matters in flats: read manufacturer specs and recent reviews.',
			'Home Assistant, Matter or cloud features vary by model — confirm on ECOVACS pages, do not assume.',
		],
		hGuides: 'Related guides',
		gHa: 'Robot vacuums and Home Assistant',
		g200: 'Robot vacuum under 200 euros',
		gStation: 'Mop robots with self-cleaning dock',
		gNav: 'LiDAR, camera or gyro navigation',
		gBf: 'Black Friday and smart-home deals',
		gCodes: 'All deals and promo codes',
		lienAffilie: 'Affiliate link',
		encartTitle: 'ECOVACS FR Christmas deal',
		encartTeaser: 'Up to 58% off selected DEEBOT & WINBOT, 7–20 Dec 2026 (France store).',
		encartLink: 'See conditions',
		produits: {
			'deebot-t90': {
				info: 'BLAST 40,000 Pa suction, OZMO ROLLER 3.0 mop, ZeroTangle 4.0, 100 °C mop washing, all-in-one OMNI dock.',
				pour: 'Allow floor space and access for the dock; plan emptying and consumables.',
			},
			'deebot-x12s': {
				info: 'OmniCyclone maintenance kit: OZMO ROLLER 3.0, BLAST 53 AW suction, smart cover and roller lift.',
				pour: 'Confirm on the ECOVACS page that the kit fits your DEEBOT model.',
			},
			'deebot-t50': {
				info: '25,000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, 81 mm tall.',
				pour: 'Measure the OMNI dock footprint; slim profile for low furniture (per manufacturer specs).',
			},
			'winbot-w3': {
				info: 'Window-cleaning robot: Vortex Wash, TruEdge, WIN-SLAM 5.0 navigation, 12-step protection.',
				pour: 'Hard-to-reach windows; complements, does not replace, a vacuum robot.',
			},
		},
	},
	de: {
		htmlLang: 'de',
		title: 'ECOVACS FR Weihnachtsaktion 2026: bis zu 58 % Rabatt',
		description:
			'Offizielle ECOVACS-Frankreich-Aktion vom 7. bis 20. Dezember 2026: bis 58 % auf ausgewählte DEEBOT- und WINBOT-Modelle. Keine Codes oder Preise auf dieser Seite.',
		breadcrumbHome: 'Start',
		breadcrumbHub: 'Gutscheine und Angebote',
		hubCodesPath: '/de/black-friday/',
		etiquette: 'Partner · Smart Home',
		h1: 'ECOVACS FR Weihnachtsaktion 2026',
		updated: 'Aktualisiert am 06.12.2026',
		chapo:
			'Vom 7. bis 20. Dezember 2026 (Pariser Zeit) läuft im ECOVACS-Frankreich-Shop eine offizielle Aktion mit Ersparnissen bis 58 % auf ausgewählte DEEBOT- und WINBOT-Geräte.',
		introSource:
			'ECOVACS FR teilte diese Aktion mit Partnern (Awin Nr. 4198720). Abgleich mit https://www.ecovacs.com/fr/shop/promotion am 06.12.2026.',
		franceOnly:
			'Angebot nur im <strong>ECOVACS-Frankreich-Shop</strong>. Von anderen Ländern aus Lieferung, Garantie und Support prüfen.',
		affDisclaimer:
			'Der Link zum ECOVACS-Shop ist ein Affiliate-Link: Bei Kauf kann eine Provision anfallen, ohne Mehrkosten für Sie.',
		sommaireHeadings: {
			offre: 'Das Angebot auf einen Blick',
			etapes: 'So nutzen Sie es',
			produits: 'Highlights',
			avant: 'Vor der Bestellung',
			guides: 'Passende Ratgeber',
		},
		hOffre: 'Das Angebot auf einen Blick',
		thRemise: 'Ersparnis',
		thPortee: 'Gilt für',
		thPeriode: 'Zeitraum',
		remiseCell: 'Bis zu 58 % (je nach Modell/Pack)',
		porteeCell: 'Ausgewählte DEEBOT-Saug-/Wischroboter (OMNI-Stationen, Bundles) und WINBOT-Fensterroboter bei ECOVACS FR.',
		periodeCell: '7.–20. Dezember 2026 (Pariser Zeit)',
		upcoming: 'Die Aktion beginnt am <strong>7. Dezember 2026</strong>.',
		fini: 'Diese Aktion ist beendet. Aktuelle Angebote im ECOVACS-Frankreich-Shop prüfen.',
		btnActif: 'Aktion im ECOVACS-Frankreich-Shop ansehen',
		btnFin: 'ECOVACS-Frankreich-Shop besuchen',
		btnUpcoming: 'Promotionsseite ECOVACS Frankreich',
		hSteps: 'So nutzen Sie es',
		steps: [
			'Öffnen Sie die Promotionsseite im ECOVACS-Frankreich-Shop.',
			'Wählen Sie ein Modell oder Bundle aus der Auswahl.',
			'Vor dem Kauf Platzbedarf der Station, Lautstärke, Pflege und Smart-Home-Kompatibilität auf der Herstellerseite prüfen.',
		],
		hProduits: 'Highlights',
		pProduits:
			'Merkmale laut offiziellen ECOVACS-Produktseiten, abgeglichen am 06.12.2026. Keine Preise hier.',
		produitsAussi:
			'Ebenfalls von ECOVACS hervorgehoben: Pack DEEBOT T90S PRO OMNI (weiß).',
		pourQui: 'Hinweis',
		btnProduit: 'Bei ECOVACS Frankreich ansehen',
		hAvant: 'Vor der Bestellung',
		avant: [
			'OMNI-Stationen brauchen Platz und Wartung — vorher ausmessen.',
			'Lautstärke in Wohnungen ernst nehmen.',
			'Home Assistant / Matter je Modell auf der ECOVACS-Seite prüfen.',
		],
		hGuides: 'Passende Ratgeber',
		gHa: 'Saugroboter und Home Assistant',
		g200: 'Saugroboter unter 200 €',
		gStation: 'Wischroboter mit Selbstreinigungsstation',
		gNav: 'Navigation LiDAR, Kamera, Gyro',
		gBf: 'Black Friday Smart Home',
		gCodes: 'Alle Gutscheine und Angebote',
		lienAffilie: 'Affiliate-Link',
		encartTitle: 'ECOVACS FR Weihnachten',
		encartTeaser: 'Bis 58 % auf DEEBOT & WINBOT, 7.–20.12.2026 (Shop Frankreich).',
		encartLink: 'Bedingungen ansehen',
		produits: {
			'deebot-t90': {
				info: 'BLAST-Saugleistung 40 000 Pa, OZMO ROLLER 3.0, ZeroTangle 4.0, Moppwäsche bei 100 °C, OMNI-All-in-one-Station.',
				pour: 'Platz und Zugang für die Station einplanen; Entleerung und Verbrauchsmaterial.',
			},
			'deebot-x12s': {
				info: 'OmniCyclone-Wartungspack: OZMO ROLLER 3.0, BLAST 53 AW, intelligente Abdeckung und Rollenhub.',
				pour: 'Kompatibilität des Packs mit Ihrem DEEBOT auf der ECOVACS-Seite prüfen.',
			},
			'deebot-t50': {
				info: '25 000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, Bauhöhe 81 mm.',
				pour: 'Stellfläche der OMNI-Station ausmessen; flaches Profil für niedrige Möbel (laut Hersteller).',
			},
			'winbot-w3': {
				info: 'Fensterroboter: Vortex Wash, TruEdge, WIN-SLAM 5.0, Schutz in 12 Schritten.',
				pour: 'Schwer erreichbare Fenster; ergänzt einen Saugroboter, ersetzt ihn nicht.',
			},
		},
	},
	es: {
		htmlLang: 'es',
		title: 'Promoción Navidad ECOVACS FR 2026: hasta −58 %',
		description:
			'Promoción oficial ECOVACS Francia del 7 al 20 de diciembre de 2026: hasta 58 % en DEEBOT y WINBOT seleccionados. Sin códigos ni precios en esta página.',
		breadcrumbHome: 'Inicio',
		breadcrumbHub: 'Códigos descuento y ofertas',
		hubCodesPath: '/es/black-friday/',
		etiquette: 'Partner · Domótica',
		h1: 'Promoción Navidad ECOVACS FR 2026',
		updated: 'Actualizado el 06/12/2026',
		chapo:
			'Del 7 al 20 de diciembre de 2026 (hora de París), la tienda ECOVACS Francia ofrece hasta un 58 % de ahorro en una selección DEEBOT y WINBOT.',
		introSource:
			'ECOVACS FR comunicó esta promoción a socios (Awin n.º 4198720) y comprobamos https://www.ecovacs.com/fr/shop/promotion el 06/12/2026.',
		franceOnly:
			'Oferta solo de la tienda <strong>ECOVACS Francia</strong>. Desde otro país, verifica envío y garantía.',
		affDisclaimer:
			'El enlace a ECOVACS es de afiliado: podemos recibir comisión sin coste extra para ti.',
		sommaireHeadings: {
			offre: 'La oferta de un vistazo',
			etapes: 'Cómo aprovecharla',
			produits: 'Productos destacados',
			avant: 'Antes de pedir',
			guides: 'Guías relacionadas',
		},
		hOffre: 'La oferta de un vistazo',
		thRemise: 'Ahorro',
		thPortee: 'A qué se aplica',
		thPeriode: 'Periodo',
		remiseCell: 'Hasta −58 % (según modelo y pack)',
		porteeCell: 'Robots DEEBOT (estaciones OMNI, packs) y WINBOT de la selección ECOVACS FR.',
		periodeCell: '7–20 diciembre 2026 (hora de París)',
		upcoming: 'La oferta empieza el <strong>7 de diciembre de 2026</strong>.',
		fini: 'Esta promoción ha terminado. Consulta la tienda ECOVACS Francia.',
		btnActif: 'Ver promoción en ECOVACS Francia',
		btnFin: 'Ir a ECOVACS Francia',
		btnUpcoming: 'Página promoción ECOVACS Francia',
		hSteps: 'Cómo aprovecharla',
		steps: [
			'Abre la página de promoción de la tienda ECOVACS Francia.',
			'Elige modelo o pack de la selección.',
			'Antes de pagar, revisa tamaño de estación, ruido, mantenimiento y domótica en la ficha oficial.',
		],
		hProduits: 'Productos destacados',
		pProduits:
			'Datos de las fichas oficiales ECOVACS, comprobados el 06/12/2026. Sin precios aquí.',
		produitsAussi:
			'También destacado por ECOVACS: Pack DEEBOT T90S PRO OMNI (blanco).',
		pourQui: 'A tener en cuenta',
		btnProduit: 'Ver en ECOVACS Francia',
		hAvant: 'Antes de pedir',
		avant: [
			'Una estación OMNI necesita espacio y mantenimiento.',
			'El ruido importa en pisos pequeños.',
			'Home Assistant o Matter: comprueba modelo por modelo en ECOVACS.',
		],
		hGuides: 'Guías relacionadas',
		gHa: 'Robots aspiradores y Home Assistant',
		g200: 'Robot aspirador por menos de 200 €',
		gStation: 'Robot friega con estación',
		gNav: 'Navegación LiDAR, cámara o giroscopio',
		gBf: 'Black Friday domótica',
		gCodes: 'Todos los códigos y ofertas',
		lienAffilie: 'Enlace de afiliado',
		encartTitle: 'Promo Navidad ECOVACS FR',
		encartTeaser: 'Hasta −58 % en DEEBOT y WINBOT, 7–20/12/2026 (tienda Francia).',
		encartLink: 'Ver condiciones',
		produits: {
			'deebot-t90': {
				info: 'Aspiración BLAST 40 000 Pa, OZMO ROLLER 3.0, ZeroTangle 4.0, lavado de mopa a 100 °C, estación OMNI todo en uno.',
				pour: 'Espacio y acceso para la estación; planifica vaciado y consumibles.',
			},
			'deebot-x12s': {
				info: 'Pack de mantenimiento OmniCyclone: OZMO ROLLER 3.0, aspiración BLAST 53 AW, tapa inteligente y elevación del rodillo.',
				pour: 'Comprueba en ECOVACS la compatibilidad del pack con tu modelo DEEBOT.',
			},
			'deebot-t50': {
				info: '25 000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, grosor 81 mm.',
				pour: 'Mide el hueco de la estación OMNI; perfil bajo para muebles bajos (según ficha del fabricante).',
			},
			'winbot-w3': {
				info: 'Robot limpiacristales: Vortex Wash, TruEdge, WIN-SLAM 5.0, protección en 12 pasos.',
				pour: 'Ventanas de difícil acceso; complementa un aspirador, no lo sustituye.',
			},
		},
	},
	it: {
		htmlLang: 'it',
		title: 'Promozione Natale ECOVACS FR 2026: fino al −58 %',
		description:
			'Promozione ufficiale ECOVACS Francia dal 7 al 20 dicembre 2026: fino al 58 % su DEEBOT e WINBOT selezionati. Nessun codice o prezzo su questa pagina.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Codici sconto e offerte',
		hubCodesPath: '/it/black-friday/',
		etiquette: 'Partner · Domotica',
		h1: 'Promozione Natale ECOVACS FR 2026',
		updated: 'Aggiornato il 06/12/2026',
		chapo:
			'Dal 7 al 20 dicembre 2026 (ora di Parigi), lo store ECOVACS Francia propone fino al 58 % di risparmio su una selezione DEEBOT e WINBOT.',
		introSource:
			'ECOVACS FR ha comunicato l’offerta ai partner (Awin n. 4198720); verifica su https://www.ecovacs.com/fr/shop/promotion il 06/12/2026.',
		franceOnly:
			'Offerta solo dello store <strong>ECOVACS Francia</strong>. Da altri paesi, controlla spedizione e garanzia.',
		affDisclaimer:
			'Il link a ECOVACS è di affiliazione: possiamo ricevere una commissione senza costi extra.',
		sommaireHeadings: {
			offre: 'L’offerta in sintesi',
			etapes: 'Come approfittarne',
			produits: 'Prodotti in evidenza',
			avant: 'Prima di ordinare',
			guides: 'Guide correlate',
		},
		hOffre: 'L’offerta in sintesi',
		thRemise: 'Risparmio',
		thPortee: 'Su cosa',
		thPeriode: 'Periodo',
		remiseCell: 'Fino al −58 % (secondo modello e pack)',
		porteeCell: 'Robot DEEBOT (stazioni OMNI, bundle) e WINBOT della selezione ECOVACS FR.',
		periodeCell: '7–20 dicembre 2026 (ora di Parigi)',
		upcoming: 'L’offerta inizia il <strong>7 dicembre 2026</strong>.',
		fini: 'Questa promozione è terminata. Controlla lo store ECOVACS Francia.',
		btnActif: 'Vedi promozione su ECOVACS Francia',
		btnFin: 'Vai allo store ECOVACS Francia',
		btnUpcoming: 'Pagina promozione ECOVACS Francia',
		hSteps: 'Come approfittarne',
		steps: [
			'Apri la pagina promozioni dello store ECOVACS Francia.',
			'Scegli modello o bundle dalla selezione.',
			'Prima dell’ordine, controlla ingombro stazione, rumore, manutenzione e domotica sulla scheda ufficiale.',
		],
		hProduits: 'Prodotti in evidenza',
		pProduits:
			'Dati dalle schede ufficiali ECOVACS, verificati il 06/12/2026. Nessun prezzo qui.',
		produitsAussi:
			'Segnalato anche da ECOVACS: Pack DEEBOT T90S PRO OMNI (bianco).',
		pourQui: 'Da sapere',
		btnProduit: 'Vedi su ECOVACS Francia',
		hAvant: 'Prima di ordinare',
		avant: [
			'Una stazione OMNI richiede spazio e manutenzione.',
			'Il rumore conta negli appartamenti.',
			'Home Assistant o Matter: verifica modello per modello su ECOVACS.',
		],
		hGuides: 'Guide correlate',
		gHa: 'Robot aspirapolvere e Home Assistant',
		g200: 'Robot sotto i 200 €',
		gStation: 'Robot lavapavimenti con stazione',
		gNav: 'Navigazione LiDAR, camera o giroscopio',
		gBf: 'Black Friday domotica',
		gCodes: 'Tutti i codici e le offerte',
		lienAffilie: 'Link di affiliazione',
		encartTitle: 'Promo Natale ECOVACS FR',
		encartTeaser: 'Fino al −58 % su DEEBOT e WINBOT, 7–20/12/2026 (store Francia).',
		encartLink: 'Vedi condizioni',
		produits: {
			'deebot-t90': {
				info: 'Aspirazione BLAST 40 000 Pa, OZMO ROLLER 3.0, ZeroTangle 4.0, lavaggio panno a 100 °C, stazione OMNI tutto-in-uno.',
				pour: 'Spazio e accesso per la stazione; svuotamento e consumabili da pianificare.',
			},
			'deebot-x12s': {
				info: 'Pack manutenzione OmniCyclone: OZMO ROLLER 3.0, aspirazione BLAST 53 AW, coperchio intelligente e sollevamento rullo.',
				pour: 'Verifica sulla scheda ECOVACS la compatibilità del pack con il tuo DEEBOT.',
			},
			'deebot-t50': {
				info: '25 000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, spessore 81 mm.',
				pour: 'Misura lo spazio per la stazione OMNI; profilo basso sotto i mobili (secondo scheda produttore).',
			},
			'winbot-w3': {
				info: 'Robot lavavetri: Vortex Wash, TruEdge, WIN-SLAM 5.0, protezione in 12 passaggi.',
				pour: 'Finestre difficili da raggiungere; integra un aspirapolvere, non lo sostituisce.',
			},
		},
	},
	nl: {
		htmlLang: 'nl',
		title: 'ECOVACS FR kerstactie 2026: tot 58% korting',
		description:
			'Officiële ECOVACS Frankrijk-actie 7–20 december 2026: tot 58% op geselecteerde DEEBOT- en WINBOT-modellen. Geen codes of prijzen op deze pagina.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Aanbiedingen',
		hubCodesPath: '/nl/black-friday/',
		etiquette: 'Partner · Smart home',
		h1: 'ECOVACS FR kerstactie 2026',
		updated: 'Bijgewerkt op 06-12-2026',
		chapo:
			'Van 7 tot 20 december 2026 (Parijse tijd) biedt de ECOVACS Frankrijk-shop tot 58% korting op een selectie DEEBOT- en WINBOT-robots.',
		introSource:
			'ECOVACS FR deelde deze actie met partners (Awin nr. 4198720); gecontroleerd op https://www.ecovacs.com/fr/shop/promotion op 06-12-2026.',
		franceOnly:
			'Aanbod alleen van de <strong>ECOVACS Frankrijk</strong>-shop. Bestel je vanuit een ander land, controleer levering en garantie.',
		affDisclaimer:
			'De ECOVACS-link is een affiliatielink: we kunnen commissie ontvangen zonder meerprijs voor jou.',
		sommaireHeadings: {
			offre: 'De aanbieding in één oogopslag',
			etapes: 'Zo profiteer je',
			produits: 'Uitgelichte producten',
			avant: 'Vóór je bestelt',
			guides: 'Gerelateerde gidsen',
		},
		hOffre: 'De aanbieding in één oogopslag',
		thRemise: 'Besparing',
		thPortee: 'Geldt voor',
		thPeriode: 'Periode',
		remiseCell: 'Tot 58% korting (per model/pack)',
		porteeCell: 'Geselecteerde DEEBOT-stofzuig-/dweilrobots (OMNI-stations, bundles) en WINBOT bij ECOVACS FR.',
		periodeCell: '7–20 december 2026 (Parijse tijd)',
		upcoming: 'De actie start op <strong>7 december 2026</strong>.',
		fini: 'Deze actie is afgelopen. Bekijk de ECOVACS Frankrijk-shop voor huidige deals.',
		btnActif: 'Bekijk de actie bij ECOVACS Frankrijk',
		btnFin: 'Naar ECOVACS Frankrijk',
		btnUpcoming: 'Promotiepagina ECOVACS Frankrijk',
		hSteps: 'Zo profiteer je',
		steps: [
			'Open de promotiepagina van de ECOVACS Frankrijk-shop.',
			'Kies een model of bundle uit de selectie.',
			'Controleer vóór afrekenen stationruimte, geluid, onderhoud en smart-home-compatibiliteit op de officiële productpagina.',
		],
		hProduits: 'Uitgelichte producten',
		pProduits:
			'Kenmerken volgens officiële ECOVACS-productpagina’s, gecontroleerd op 06-12-2026. Geen prijzen hier.',
		produitsAussi:
			'Ook uitgelicht door ECOVACS: Pack DEEBOT T90S PRO OMNI (wit).',
		pourQui: 'Let op',
		btnProduit: 'Bekijk bij ECOVACS Frankrijk',
		hAvant: 'Vóór je bestelt',
		avant: [
			'Een OMNI-station vraagt ruimte en onderhoud.',
			'Geluid telt in appartementen.',
			'Home Assistant of Matter: per model op ECOVACS controleren.',
		],
		hGuides: 'Gerelateerde gidsen',
		gHa: 'Robotstofzuigers en Home Assistant',
		g200: 'Robotstofzuiger onder €200',
		gStation: 'Dweilrobot met zelfreinigend station',
		gNav: 'LiDAR-, camera- of gyro-navigatie',
		gBf: 'Black Friday smart home',
		gCodes: 'Alle aanbiedingen',
		lienAffilie: 'Affiliatielink',
		encartTitle: 'ECOVACS FR kerstdeal',
		encartTeaser: 'Tot 58% op DEEBOT & WINBOT, 7–20-12-2026 (Frankrijk-shop).',
		encartLink: 'Bekijk voorwaarden',
		produits: {
			'deebot-t90': {
				info: 'BLAST-zuigkracht 40 000 Pa, OZMO ROLLER 3.0, ZeroTangle 4.0, dweilwassen op 100 °C, OMNI-alles-in-één-station.',
				pour: 'Ruimte en toegang voor het station; legen en verbruiksartikelen plannen.',
			},
			'deebot-x12s': {
				info: 'OmniCyclone-onderhoudspack: OZMO ROLLER 3.0, BLAST 53 AW, slim deksel en rolheffing.',
				pour: 'Controleer op de ECOVACS-pagina of het pack bij jouw DEEBOT-model past.',
			},
			'deebot-t50': {
				info: '25 000 Pa, ZeroTangle 3.0, TruEdge 2.0, AIVI 3D 3.0, hoogte 81 mm.',
				pour: 'Meet de plek voor het OMNI-station; laag profiel onder lage meubels (volgens fabrikant).',
			},
			'winbot-w3': {
				info: 'Ramenrobot: Vortex Wash, TruEdge, WIN-SLAM 5.0, bescherming in 12 stappen.',
				pour: 'Moeilijk bereikbare ramen; vult een stofzuigerrobot aan, vervangt die niet.',
			},
		},
	},
};