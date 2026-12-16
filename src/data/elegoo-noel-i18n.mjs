/** @typedef {'fr'|'en'|'de'|'es'|'it'|'nl'} LangContenu */

/** @param {string} lang */
export function elegooTexts(lang) {
	const l = lang === 'uk' || lang === 'ca' ? 'en' : lang;
	return COPY[l] || COPY.fr;
}

/** Chemins FR des guides liés (résolution via findPair / domotiqueI18n dans la page). */
export const ELEGOO_GUIDES_LIES = [
	{ kind: 'pair', fr: '/atelier-stem-imprimante-3d-neuheiten-2026-2027/', key: 'gStem' },
	{ kind: 'pair', fr: '/marque-elegoo/', key: 'gMarque' },
	{ kind: 'pair', fr: '/robot-educatif-cadeau-noel-2026/', key: 'gNoel' },
	{ kind: 'pair', fr: '/idees-cadeaux-robotique-noel-rentree-anniversaire/', key: 'gIdees' },
	{ kind: 'pair', fr: '/cadeau-geek-ado-programmation/', key: 'gAdo' },
	{ kind: 'pair', fr: '/black-friday/', key: 'gBf' },
	{ kind: 'pair', fr: '/categorie/cadeaux/', key: 'gCadeaux' },
	{ kind: 'hubCodes', key: 'gCodes' },
];

/** @type {Record<LangContenu, Record<string, unknown>>} */
const COPY = {
	fr: {
		htmlLang: 'fr',
		title: 'Soldes de Noël ELEGOO 2026 : jusqu’à −54 % sur imprimantes 3D',
		description:
			'Remises automatiques jusqu’à −54 % sur une sélection ELEGOO (FDM et résine), points doublés, sans code promo. Période, produits phares et conseils avant d’acheter.',
		breadcrumbHome: 'Accueil',
		breadcrumbHub: 'Codes promo et bons plans',
		hubCodesPath: '/codes-promo/',
		etiquette: 'Partenaire · Impression 3D',
		h1: 'Soldes de Noël ELEGOO 2026 : jusqu’à −54 %',
		updated: 'Mis à jour le 06/12/2026',
		chapo:
			'Du 1er au 25 décembre 2026 (9 h à 9 h, heure de Paris), ELEGOO applique des remises automatiques jusqu’à −54 % sur une sélection d’imprimantes 3D, filaments, résines et accessoires, avec points de fidélité doublés. Aucun code à saisir : les prix remisés s’affichent sur la boutique officielle.',
		introSource:
			'Cette offre nous a été communiquée par ELEGOO via la promotion partenaire n° 4190992 (fin le 25/12/2026) et confirmée sur la page officielle « ELEGOO Christmas Sales » de la boutique, consultée le 06/12/2026. Nous ne modifions aucune condition : dates, taux et exclusions sont ceux d’ELEGOO.',
		affDisclaimer:
			'Les liens vers la boutique ELEGOO sont des liens affiliés : nous touchons une commission si vous achetez, sans surcoût pour vous.',
		sommaireHeadings: {
			offre: 'L’offre en un coup d’œil',
			etapes: 'Comment en profiter',
			produits: 'Imprimantes en vedette',
			avant: 'Avant de commander',
			guides: 'Guides liés',
		},
		hOffre: 'L’offre en un coup d’œil',
		thRemise: 'Remise',
		thPortee: 'Sur quoi',
		thFin: 'Valable jusqu’au',
		remiseCell: 'Jusqu’à −54 % (remise automatique)',
		porteeCell:
			'Sélection officielle Noël : imprimantes 3D FDM et résine, filaments, résines et accessoires sur le site ELEGOO. Points de fidélité doublés sur les achats éligibles.',
		finCell: '25 décembre 2026, 9 h (heure de Paris / CET)',
		noteOffre:
			'Aucun code promo : les prix de Noël ne se cumulent pas avec d’autres codes, bons Spin & Win, parrainage ou échange de points. Offres valables sur le site officiel ELEGOO uniquement ; commandes via revendeurs tiers exclues. Les kits robots éducatifs (Smart Robot Car, etc.) ne font pas partie de cette sélection.',
		flashNote:
			'Ventes flash 24 h sur certains lots les 10–11, 17–18 et 24–25 décembre 2026 à partir de 9 h (CET).',
		fini: 'Cette offre est terminée. Les remises de Noël ne s’appliquent plus : consultez la boutique ELEGOO pour les prix en vigueur.',
		btnActif: 'Voir les soldes sur la boutique ELEGOO',
		btnFin: 'Voir la boutique ELEGOO',
		hSteps: 'Comment en profiter',
		steps: [
			'Ouvrez la page « ELEGOO Christmas Sales » sur la boutique ELEGOO de votre pays (lien ci-dessus).',
			'Ajoutez au panier les produits de la sélection Noël : la remise s’applique automatiquement, sans code.',
			'Avant de payer, vérifiez le total, la date de fin et les conditions sur la boutique ; ne combinez pas avec d’autres codes ou bons.',
		],
		hProduits: 'Imprimantes en vedette',
		pProduits:
			'Cinq modèles vérifiés le 06/12/2026 sur les pages officielles. Les kits robots ELEGOO ne sont pas concernés par cette promotion.',
		pourQui: 'Pour qui',
		btnProduit: 'Voir sur la boutique ELEGOO',
		prixEurNote:
			'Prix relevés le 06/12/2026 sur la boutique ELEGOO ; ils peuvent évoluer jusqu’à la fin de l’offre.',
		prixSurBoutique: 'Prix sur la boutique de votre pays (hors EUR affichés ici).',
		hAvant: 'Avant de commander',
		avant: [
			'La résine demande gants, ventilation et post-traitement (lavage, polymérisation) : à réserver à un espace préparé ou à un ado accompagné. Le FDM est en général plus simple pour une première imprimante à la maison.',
			'Comparez le prix final au panier : ELEGOO n’autorise pas le cumul avec d’autres remises ; seule la meilleure s’applique.',
			'Vérifiez livraison, garantie et SAV pour votre pays avant de commander sur la boutique choisie.',
		],
		hGuides: 'Guides liés',
		gStem: 'Atelier STEM · calendrier imprimantes 3D 2026–2027',
		gMarque: 'Marque ELEGOO (robots et makers)',
		gNoel: 'Cadeaux robot éducatif Noël 2026',
		gIdees: 'Idées cadeaux robotique par âge',
		gAdo: 'Cadeau geek ado programmation',
		gBf: 'Black Friday et bons plans',
		gCadeaux: 'Catégorie cadeaux',
		gCodes: 'Tous les codes promo et bons plans',
		lienAffilie: 'Lien affilié',
		encartTitle: 'Soldes Noël ELEGOO',
		encartTeaser: 'Jusqu’à −54 % sur une sélection d’imprimantes 3D, sans code, jusqu’au 25/12/2026.',
		encartLink: 'Voir l’offre',
		produits: {
			'centauri-carbon-2': {
				info: 'Imprimante 3D multicolore en combo : jusqu’à 500 mm/s, calibration automatique, buse durcie jusqu’à 350 °C, système multi-filaments.',
				pour: 'Atelier ventilé ; le combo multi-filaments demande de la place et une surveillance lors des changements de bobine.',
			},
			'centauri-2': {
				info: 'Impression jusqu’à 4 couleurs, structure CoreXY haute vitesse, installation simple, calibration automatique.',
				pour: 'Vérifier l’encombrement du combo ; imprimante fermée à installer sur une surface stable et dégagée.',
			},
			'neptune-3-pro': {
				info: 'FDM : plateau 225 × 225 × 280 mm, nivellement automatique, extrudeur direct à double engrenage, double vis mère, écran tactile amovible.',
				pour: 'Format à structure ouverte : bruit et poussières de filament possibles ; le FDM reste en général plus simple qu’une résine pour débuter à la maison.',
			},
			'saturn-4-ultra-16k': {
				info: 'Imprimante résine 16K : jusqu’à 150 mm/h, chauffage intelligent du réservoir, haute précision (selon ELEGOO).',
				pour: 'Gants, ventilation et post-traitement (lavage, polymérisation) indispensables ; espace dédié recommandé.',
			},
			'mars-5-ultra': {
				info: 'Imprimante résine LCD monochrome 9K, écran tactile de 7 pouces.',
				pour: 'Petit volume sur bureau ventilé ; gants, ventilation et lavage des pièces après impression.',
			},
		},
	},
	en: {
		htmlLang: 'en',
		title: 'ELEGOO Christmas Sale 2026: up to 54% off 3D printers',
		description:
			'Automatic discounts up to 54% on selected ELEGOO FDM and resin gear, double loyalty points, no promo code. Dates, featured printers and buying tips.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Deals and promo codes',
		hubCodesPath: '/en/black-friday/',
		etiquette: 'Partner · 3D printing',
		h1: 'ELEGOO Christmas Sale 2026: up to 54% off',
		updated: 'Last updated: 6 December 2026',
		chapo:
			'From 1 to 25 December 2026 (9 a.m. to 9 a.m. Central European Time), ELEGOO applies automatic discounts of up to 54% on a selection of 3D printers, filament, resin and accessories, with double loyalty points. No code needed: sale prices show on the official store.',
		introSource:
			'ELEGOO shared this offer with partners under promotion no. 4190992 (ends 25/12/2026) and we checked the official “ELEGOO Christmas Sales” store page on 6 December 2026. We do not change any condition: dates, rates and exclusions are ELEGOO’s.',
		affDisclaimer:
			'Links to the ELEGOO store are affiliate links: we may earn a commission if you buy, at no extra cost to you.',
		sommaireHeadings: {
			offre: 'The offer at a glance',
			etapes: 'How to use it',
			produits: 'Featured printers',
			avant: 'Before you order',
			guides: 'Related guides',
		},
		hOffre: 'The offer at a glance',
		thRemise: 'Discount',
		thPortee: 'Applies to',
		thFin: 'Valid until',
		remiseCell: 'Up to 54% off (automatic discount)',
		porteeCell:
			'Official Christmas selection: FDM and resin 3D printers, filament, resin and accessories on ELEGOO’s site. Double loyalty points on eligible orders.',
		finCell: '25 December 2026, 9 a.m. (Paris / CET)',
		noteOffre:
			'No promo code: Christmas prices cannot be combined with other codes, Spin & Win vouchers, referrals or point redemptions. Official ELEGOO website only; third-party sellers excluded. Educational robot kits (Smart Robot Car, etc.) are not in this sale.',
		flashNote:
			'24-hour flash deals on selected bundles on 10–11, 17–18 and 24–25 December 2026 from 9 a.m. CET.',
		fini: 'This offer has ended. Christmas discounts no longer apply: check the ELEGOO store for current prices.',
		btnActif: 'See the sale on the ELEGOO store',
		btnFin: 'Visit the ELEGOO store',
		hSteps: 'How to use it',
		steps: [
			'Open the “ELEGOO Christmas Sales” page on your country’s ELEGOO store (link above).',
			'Add Christmas selection items to your cart: the discount applies automatically, no code.',
			'Before paying, check the total, end date and store terms; do not stack other codes or vouchers.',
		],
		hProduits: 'Featured printers',
		pProduits:
			'Five models verified on official pages on 6 December 2026. ELEGOO robot kits are not part of this promotion.',
		pourQui: 'Best for',
		btnProduit: 'See on the ELEGOO store',
		prixEurNote:
			'Prices were checked on 6 December 2026 on ELEGOO’s store; they may change until the offer ends.',
		prixSurBoutique: 'See prices on your regional store (no EUR prices listed here).',
		hAvant: 'Before you order',
		avant: [
			'Resin needs gloves, ventilation and post-processing (wash, cure): plan a suitable space or an adult-supervised teen. FDM is usually easier for a first home printer.',
			'Compare the checkout total: ELEGOO does not allow stacking discounts; the best eligible one applies.',
			'Check shipping, warranty and support for your country before ordering.',
		],
		hGuides: 'Related guides',
		gStem: 'STEM lab · 2026–2027 3D printer timeline',
		gMarque: 'ELEGOO brand (robots and makers)',
		gNoel: 'Educational robot Christmas gifts 2026',
		gIdees: 'Robotics gift ideas by age',
		gAdo: 'Programming gifts for teens',
		gBf: 'Black Friday and deals',
		gCadeaux: 'Gift ideas hub',
		gCodes: 'All deals and promo codes',
		lienAffilie: 'Affiliate link',
		encartTitle: 'ELEGOO Christmas sale',
		encartTeaser: 'Up to 54% off selected 3D printers, no code, until 25 Dec 2026.',
		encartLink: 'See the offer',
		produits: {
			'centauri-carbon-2': {
				info: 'Multicolour 3D printer combo: up to 500 mm/s, automatic calibration, hardened nozzle up to 350 °C, multi-filament system.',
				pour: 'Ventilated workspace; the multi-filament combo needs floor space and attention when swapping spools.',
			},
			'centauri-2': {
				info: 'Up to 4-colour printing, high-speed CoreXY layout, straightforward setup, automatic calibration.',
				pour: 'Check the combo’s footprint; enclosed printer on a stable, clear bench or table.',
			},
			'neptune-3-pro': {
				info: 'FDM: 225 × 225 × 280 mm build volume, automatic bed levelling, direct-drive dual-gear extruder, dual lead screws, removable touch screen.',
				pour: 'Open-frame design: some noise and filament dust; FDM is usually easier than resin for a first printer at home.',
			},
			'saturn-4-ultra-16k': {
				info: '16K resin printer: up to 150 mm/h, smart resin heating, high precision (per ELEGOO).',
				pour: 'Gloves, ventilation and post-processing (wash, cure) are essential; plan a dedicated space.',
			},
			'mars-5-ultra': {
				info: '9K monochrome LCD resin printer, 7-inch touch screen.',
				pour: 'Compact desk setup; gloves, ventilation and part washing after printing.',
			},
		},
	},
	de: {
		htmlLang: 'de',
		title: 'ELEGOO Weihnachts-Sale 2026: bis zu 54 % auf 3D-Drucker',
		description:
			'Automatische Rabatte bis 54 % auf ausgewählte ELEGOO FDM- und Harzprodukte, doppelte Treuepunkte, kein Gutscheincode. Zeitraum, Top-Modelle und Kaufhinweise.',
		breadcrumbHome: 'Start',
		breadcrumbHub: 'Gutscheine und Angebote',
		hubCodesPath: '/de/black-friday/',
		etiquette: 'Partner · 3D-Druck',
		h1: 'ELEGOO Weihnachts-Sale 2026: bis zu 54 % Rabatt',
		updated: 'Aktualisiert am 06.12.2026',
		chapo:
			'Vom 1. bis 25. Dezember 2026 (jeweils 9 Uhr mitteleuropäischer Zeit) gibt es automatische Rabatte bis 54 % auf eine Auswahl an 3D-Druckern, Filament, Harz und Zubehör, plus doppelte Treuepunkte. Kein Code nötig: Die Aktionspreise erscheinen im offiziellen Shop.',
		introSource:
			'ELEGOO hat uns dieses Angebot als Partner über Promotion Nr. 4190992 (Ende 25.12.2026) mitgeteilt; geprüft am 06.12.2026 auf der offiziellen Seite « ELEGOO Christmas Sales ». Wir ändern keine Bedingung: Datum, Satz und Ausschlüsse liegen bei ELEGOO.',
		affDisclaimer:
			'Links zum ELEGOO-Shop sind Affiliate-Links: Bei einem Kauf erhalten wir ggf. eine Provision, ohne Mehrkosten für Sie.',
		sommaireHeadings: {
			offre: 'Das Angebot auf einen Blick',
			etapes: 'So nutzen Sie es',
			produits: 'Ausgewählte Drucker',
			avant: 'Vor der Bestellung',
			guides: 'Passende Ratgeber',
		},
		hOffre: 'Das Angebot auf einen Blick',
		thRemise: 'Rabatt',
		thPortee: 'Gilt für',
		thFin: 'Gültig bis',
		remiseCell: 'Bis zu 54 % (automatischer Rabatt)',
		porteeCell:
			'Offizielle Weihnachtsauswahl: FDM- und Harz-3D-Drucker, Filament, Harz und Zubehör im ELEGOO-Shop. Doppelte Treuepunkte auf berechtigte Bestellungen.',
		finCell: '25. Dezember 2026, 9 Uhr (Paris / MEZ)',
		noteOffre:
			'Kein Promo-Code: Weihnachtspreise lassen sich nicht mit anderen Codes, Spin-&-Win-Gutscheinen, Empfehlungen oder Punkten kombinieren. Nur die offizielle ELEGOO-Website; Drittanbieter ausgeschlossen. Bildungs-Roboterkits (Smart Robot Car usw.) sind nicht in dieser Aktion.',
		flashNote:
			'24-Stunden-Blitzangebote an ausgewählten Bundles am 10.–11., 17.–18. und 24.–25.12.2026 ab 9 Uhr MEZ.',
		fini: 'Dieses Angebot ist beendet. Weihnachtsrabatte gelten nicht mehr — aktuelle Preise im ELEGOO-Shop prüfen.',
		btnActif: 'Sale im ELEGOO-Shop ansehen',
		btnFin: 'ELEGOO-Shop besuchen',
		hSteps: 'So nutzen Sie es',
		steps: [
			'Öffnen Sie die Seite « ELEGOO Christmas Sales » im ELEGOO-Shop Ihres Landes (Link oben).',
			'Legen Sie Produkte der Weihnachtsauswahl in den Warenkorb — der Rabatt wird automatisch angewendet.',
			'Vor dem Bezahlen Gesamtsumme, Enddatum und Shop-Bedingungen prüfen; keine anderen Codes kombinieren.',
		],
		hProduits: 'Ausgewählte Drucker',
		pProduits:
			'Fünf Modelle am 06.12.2026 auf den offiziellen Seiten geprüft. ELEGOO-Roboterkits sind nicht Teil dieser Promotion.',
		pourQui: 'Geeignet für',
		btnProduit: 'Im ELEGOO-Shop ansehen',
		prixEurNote:
			'Preise am 06.12.2026 im ELEGOO-Shop ermittelt; sie können bis zum Ende der Aktion ändern.',
		prixSurBoutique: 'Preise im Shop Ihrer Region (hier keine EUR-Angaben).',
		hAvant: 'Vor der Bestellung',
		avant: [
			'Harz braucht Handschuhe, Lüftung und Nachbearbeitung (Waschen, Aushärten) — nur in vorbereiteten Räumen. FDM ist meist einfacher für den ersten Drucker zu Hause.',
			'Endpreis im Warenkorb vergleichen: ELEGOO erlaubt keinen Rabatt-Stack; der höchste berechtigte Rabatt gilt.',
			'Lieferung, Garantie und Support für Ihr Land vor dem Kauf prüfen.',
		],
		hGuides: 'Passende Ratgeber',
		gStem: 'STEM-Lab · 3D-Drucker-Zeitplan 2026–2027',
		gMarque: 'Marke ELEGOO',
		gNoel: 'Lernroboter zu Weihnachten 2026',
		gIdees: 'Robotik-Geschenkideen nach Alter',
		gAdo: 'Programmier-Geschenke für Teens',
		gBf: 'Black Friday und Angebote',
		gCadeaux: 'Geschenkideen',
		gCodes: 'Alle Gutscheine und Angebote',
		lienAffilie: 'Affiliate-Link',
		encartTitle: 'ELEGOO Weihnachts-Sale',
		encartTeaser: 'Bis zu 54 % auf ausgewählte 3D-Drucker, ohne Code, bis 25.12.2026.',
		encartLink: 'Angebot ansehen',
		produits: {
			'centauri-carbon-2': {
				info: 'Mehrfarb-3D-Drucker im Combo: bis 500 mm/s, automatische Kalibrierung, gehärtete Düse bis 350 °C, Multi-Filament-System.',
				pour: 'Belüfteter Arbeitsplatz; das Multi-Filament-Combo braucht Platz und Aufmerksamkeit beim Spulenwechsel.',
			},
			'centauri-2': {
				info: 'Druck bis zu 4 Farben, CoreXY-Hochgeschwindigkeitsaufbau, einfache Inbetriebnahme, automatische Kalibrierung.',
				pour: 'Stellfläche des Combos prüfen; geschlossener Drucker auf festem, freiem Untergrund.',
			},
			'neptune-3-pro': {
				info: 'FDM: Bauvolumen 225 × 225 × 280 mm, automatisches Nivellieren, Direct-Drive-Dual-Gearextruder, zwei Gewindespindeln, abnehmbares Touchdisplay.',
				pour: 'Offener Aufbau: Lärm und Feinstaub möglich; FDM ist meist einfacher als Harz für den ersten Drucker zu Hause.',
			},
			'saturn-4-ultra-16k': {
				info: '16K-Harzdrucker: bis 150 mm/h, intelligentes Harzheizen, hohe Präzision (laut ELEGOO).',
				pour: 'Handschuhe, Lüftung und Nachbearbeitung (Waschen, Aushärten) nötig; eigener Bereich empfohlen.',
			},
			'mars-5-ultra': {
				info: '9K-Monochrom-LCD-Harzdrucker, 7-Zoll-Touchscreen.',
				pour: 'Kompakter Arbeitsplatz; Handschuhe, Lüftung und Teilwäsche nach dem Druck.',
			},
		},
	},
	es: {
		htmlLang: 'es',
		title: 'Rebajas de Navidad ELEGOO 2026: hasta −54 % en impresoras 3D',
		description:
			'Descuentos automáticos de hasta el 54 % en una selección ELEGOO (FDM y resina), puntos dobles, sin código. Fechas, modelos destacados y consejos de compra.',
		breadcrumbHome: 'Inicio',
		breadcrumbHub: 'Códigos descuento y ofertas',
		hubCodesPath: '/es/black-friday/',
		etiquette: 'Partner · Impresión 3D',
		h1: 'Rebajas de Navidad ELEGOO 2026: hasta −54 %',
		updated: 'Actualizado el 06/12/2026',
		chapo:
			'Del 1 al 25 de diciembre de 2026 (de 9 h a 9 h, hora de París / CET), ELEGOO aplica descuentos automáticos de hasta el 54 % en impresoras 3D, filamentos, resinas y accesorios, con puntos de fidelidad dobles. Sin código: el precio rebajado aparece en la tienda oficial.',
		introSource:
			'ELEGOO nos comunicó esta oferta como socios (promoción n.º 4190992, fin 25/12/2026) y comprobamos la página oficial « ELEGOO Christmas Sales » el 06/12/2026. No modificamos ninguna condición.',
		affDisclaimer:
			'Los enlaces a la tienda ELEGOO son enlaces de afiliado: podemos recibir una comisión si compras, sin coste adicional.',
		sommaireHeadings: {
			offre: 'La oferta de un vistazo',
			etapes: 'Cómo aprovecharla',
			produits: 'Impresoras destacadas',
			avant: 'Antes de pedir',
			guides: 'Guías relacionadas',
		},
		hOffre: 'La oferta de un vistazo',
		thRemise: 'Descuento',
		thPortee: 'A qué se aplica',
		thFin: 'Válido hasta',
		remiseCell: 'Hasta −54 % (descuento automático)',
		porteeCell:
			'Selección oficial de Navidad: impresoras 3D FDM y resina, filamentos, resinas y accesorios en la web ELEGOO. Puntos dobles en pedidos elegibles.',
		finCell: '25 de diciembre de 2026, 9 h (París / CET)',
		noteOffre:
			'Sin código promocional: los precios de Navidad no se acumulan con otros códigos, vales Spin & Win, referidos ni canje de puntos. Solo web oficial ELEGOO; revendedores excluidos. Los kits robot educativos no están en esta promoción.',
		flashNote:
			'Ofertas flash de 24 h en lotes seleccionados los 10–11, 17–18 y 24–25 de diciembre de 2026 desde las 9 h CET.',
		fini: 'Esta oferta ha terminado. Los descuentos de Navidad ya no aplican: consulta la tienda ELEGOO.',
		btnActif: 'Ver rebajas en la tienda ELEGOO',
		btnFin: 'Ir a la tienda ELEGOO',
		hSteps: 'Cómo aprovecharla',
		steps: [
			'Abre la página « ELEGOO Christmas Sales » en la tienda ELEGOO de tu país.',
			'Añade productos de la selección de Navidad al carrito: el descuento se aplica solo, sin código.',
			'Antes de pagar, revisa el total, la fecha de fin y las condiciones en la tienda.',
		],
		hProduits: 'Impresoras destacadas',
		pProduits:
			'Cinco modelos verificados el 06/12/2026 en las páginas oficiales. Los kits robot ELEGOO no entran en esta promoción.',
		pourQui: 'Para quién',
		btnProduit: 'Ver en la tienda ELEGOO',
		prixEurNote:
			'Precios comprobados el 06/12/2026 en la tienda ELEGOO; pueden cambiar hasta el fin de la oferta.',
		prixSurBoutique: 'Precios en la tienda de tu región (sin EUR aquí).',
		hAvant: 'Antes de pedir',
		avant: [
			'La resina exige guantes, ventilación y postprocesado: mejor un espacio preparado o un adolescente supervisado. FDM suele ser más sencillo para empezar en casa.',
			'Compara el precio final: ELEGOO no permite acumular descuentos.',
			'Comprueba envío, garantía y soporte en tu país.',
		],
		hGuides: 'Guías relacionadas',
		gStem: 'Taller STEM · calendario impresoras 3D 2026–2027',
		gMarque: 'Marca ELEGOO',
		gNoel: 'Regalos robot educativo Navidad 2026',
		gIdees: 'Ideas regalo robótica por edad',
		gAdo: 'Regalos programación para adolescentes',
		gBf: 'Black Friday y ofertas',
		gCadeaux: 'Ideas de regalo',
		gCodes: 'Todos los códigos y ofertas',
		lienAffilie: 'Enlace de afiliado',
		encartTitle: 'Rebajas Navidad ELEGOO',
		encartTeaser: 'Hasta −54 % en impresoras 3D seleccionadas, sin código, hasta el 25/12/2026.',
		encartLink: 'Ver la oferta',
		produits: {
			'centauri-carbon-2': {
				info: 'Impresora 3D multicolor en combo: hasta 500 mm/s, calibración automática, boquilla endurecida hasta 350 °C, sistema multifilamento.',
				pour: 'Taller ventilado; el combo multifilamento necesita espacio y atención al cambiar bobinas.',
			},
			'centauri-2': {
				info: 'Impresión hasta 4 colores, estructura CoreXY de alta velocidad, instalación sencilla, calibración automática.',
				pour: 'Comprueba el espacio del combo; impresora cerrada sobre superficie estable y despejada.',
			},
			'neptune-3-pro': {
				info: 'FDM: volumen 225 × 225 × 280 mm, nivelación automática, extrusor directo de doble engranaje, dos husillos, pantalla táctil extraíble.',
				pour: 'Estructura abierta: ruido y polvo de filamento; el FDM suele ser más sencillo que la resina para empezar en casa.',
			},
			'saturn-4-ultra-16k': {
				info: 'Impresora de resina 16K: hasta 150 mm/h, calentamiento inteligente del depósito, alta precisión (según ELEGOO).',
				pour: 'Guantes, ventilación y postprocesado (lavado, curado) imprescindibles; espacio dedicado recomendable.',
			},
			'mars-5-ultra': {
				info: 'Impresora de resina LCD monocroma 9K, pantalla táctil de 7 pulgadas.',
				pour: 'Mesa ventilada; guantes, ventilación y lavado de piezas tras imprimir.',
			},
		},
	},
	it: {
		htmlLang: 'it',
		title: 'Saldi Natale ELEGOO 2026: fino al −54 % su stampanti 3D',
		description:
			'Sconti automatici fino al 54 % su una selezione ELEGOO (FDM e resina), punti doppi, nessun codice. Date, modelli in evidenza e consigli d’acquisto.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Codici sconto e offerte',
		hubCodesPath: '/it/black-friday/',
		etiquette: 'Partner · Stampa 3D',
		h1: 'Saldi Natale ELEGOO 2026: fino al −54 %',
		updated: 'Aggiornato il 06/12/2026',
		chapo:
			'Dal 1 al 25 dicembre 2026 (dalle 9 alle 9, ora di Parigi / CET), ELEGOO applica sconti automatici fino al 54 % su stampanti 3D, filamenti, resine e accessori, con punti fedeltà doppi. Nessun codice: i prezzi scontati compaiono sullo store ufficiale.',
		introSource:
			'ELEGOO ci ha trasmesso l’offerta come partner (promozione n. 4190992, fine 25/12/2026) e abbiamo consultato la pagina ufficiale « ELEGOO Christmas Sales » il 06/12/2026. Non modifichiamo alcuna condizione.',
		affDisclaimer:
			'I link allo store ELEGOO sono link di affiliazione: possiamo ricevere una commissione se acquisti, senza costi aggiuntivi.',
		sommaireHeadings: {
			offre: 'L’offerta in sintesi',
			etapes: 'Come approfittarne',
			produits: 'Stampanti in evidenza',
			avant: 'Prima di ordinare',
			guides: 'Guide correlate',
		},
		hOffre: 'L’offerta in sintesi',
		thRemise: 'Sconto',
		thPortee: 'Su cosa',
		thFin: 'Valido fino al',
		remiseCell: 'Fino al −54 % (sconto automatico)',
		porteeCell:
			'Selezione ufficiale di Natale: stampanti 3D FDM e resina, filamenti, resine e accessori sul sito ELEGOO. Punti doppi sugli ordini idonei.',
		finCell: '25 dicembre 2026, ore 9 (Parigi / CET)',
		noteOffre:
			'Nessun codice promo: i prezzi di Natale non sono cumulabili con altri codici, buoni Spin & Win, referral o punti. Solo sito ufficiale ELEGOO; rivenditori esclusi. I kit robot educativi non sono in promo.',
		flashNote:
			'Flash deal 24 h su bundle selezionati il 10–11, 17–18 e 24–25 dicembre 2026 dalle 9 CET.',
		fini: 'Questa offerta è terminata. Gli sconti di Natale non si applicano più: controlla lo store ELEGOO.',
		btnActif: 'Vedi i saldi sullo store ELEGOO',
		btnFin: 'Vai allo store ELEGOO',
		hSteps: 'Come approfittarne',
		steps: [
			'Apri la pagina « ELEGOO Christmas Sales » nello store ELEGOO del tuo paese.',
			'Aggiungi al carrello i prodotti della selezione Natalizia: lo sconto si applica da solo.',
			'Prima di pagare, controlla totale, data di fine e condizioni sullo store.',
		],
		hProduits: 'Stampanti in evidenza',
		pProduits:
			'Cinque modelli verificati il 06/12/2026 sulle pagine ufficiali. I kit robot ELEGOO non rientrano in questa promozione.',
		pourQui: 'Per chi',
		btnProduit: 'Vedi sullo store ELEGOO',
		prixEurNote:
			'Prezzi rilevati il 06/12/2026 sullo store ELEGOO; possono cambiare fino alla fine dell’offerta.',
		prixSurBoutique: 'Prezzi sullo store della tua regione (nessun EUR qui).',
		hAvant: 'Prima di ordinare',
		avant: [
			'La resina richiede guanti, ventilazione e post-trattamento: spazio adeguato o adolescente supervisionato. L’FDM è di solito più semplice per iniziare a casa.',
			'Confronta il prezzo finale: ELEGOO non permette sconti cumulati.',
			'Verifica spedizione, garanzia e assistenza nel tuo paese.',
		],
		hGuides: 'Guide correlate',
		gStem: 'Laboratorio STEM · calendario stampanti 2026–2027',
		gMarque: 'Marchio ELEGOO',
		gNoel: 'Regalo Natale robot educativo 2026',
		gIdees: 'Idee regalo robotica per età',
		gAdo: 'Regali programmazione per adolescenti',
		gBf: 'Black Friday e offerte',
		gCadeaux: 'Idee regalo',
		gCodes: 'Tutti i codici e le offerte',
		lienAffilie: 'Link di affiliazione',
		encartTitle: 'Saldi Natale ELEGOO',
		encartTeaser: 'Fino al −54 % su stampanti 3D selezionate, senza codice, fino al 25/12/2026.',
		encartLink: 'Vedi l’offerta',
		produits: {
			'centauri-carbon-2': {
				info: 'Stampante 3D multicolore in combo: fino a 500 mm/s, calibrazione automatica, ugello indurito fino a 350 °C, sistema multi-filamento.',
				pour: 'Laboratorio ventilato; il combo multi-filamento richiede spazio e attenzione al cambio bobina.',
			},
			'centauri-2': {
				info: 'Stampa fino a 4 colori, struttura CoreXY ad alta velocità, installazione semplice, calibrazione automatica.',
				pour: 'Verifica l’ingombro del combo; stampante chiusa su superficie stabile e libera.',
			},
			'neptune-3-pro': {
				info: 'FDM: volume 225 × 225 × 280 mm, livellamento automatico, estrusore diretto a doppio ingranaggio, doppia vite, touchscreen removibile.',
				pour: 'Telaio aperto: rumore e polvere di filamento; l’FDM è di solito più semplice della resina per iniziare a casa.',
			},
			'saturn-4-ultra-16k': {
				info: 'Stampante resina 16K: fino a 150 mm/h, riscaldamento intelligente del serbatoio, alta precisione (secondo ELEGOO).',
				pour: 'Guanti, ventilazione e post-trattamento (lavaggio, polimerizzazione) necessari; spazio dedicato consigliato.',
			},
			'mars-5-ultra': {
				info: 'Stampante resina LCD monocroma 9K, touchscreen da 7 pollici.',
				pour: 'Scrivania ventilata; guanti, ventilazione e lavaggio pezzi dopo la stampa.',
			},
		},
	},
	nl: {
		htmlLang: 'nl',
		title: 'ELEGOO kerstsale 2026: tot 54% korting op 3D-printers',
		description:
			'Automatische kortingen tot 54% op een ELEGOO-selectie (FDM en hars), dubbele punten, geen code. Periode, uitgelichte printers en kooptips.',
		breadcrumbHome: 'Home',
		breadcrumbHub: 'Aanbiedingen',
		hubCodesPath: '/nl/black-friday/',
		etiquette: 'Partner · 3D-printen',
		h1: 'ELEGOO kerstsale 2026: tot 54% korting',
		updated: 'Bijgewerkt op 06-12-2026',
		chapo:
			'Van 1 tot 25 december 2026 (9.00–9.00 uur Parijs / CET) gelden automatische kortingen tot 54% op een selectie 3D-printers, filament, hars en accessoires, met dubbele spaarpunten. Geen code nodig: actieprijzen staan in de officiële shop.',
		introSource:
			'ELEGOO deelde deze actie met partners (promotie nr. 4190992, eindigt 25-12-2026); gecontroleerd op de officiële pagina « ELEGOO Christmas Sales » op 06-12-2026. We wijzigen geen voorwaarden.',
		affDisclaimer:
			'Links naar de ELEGOO-shop zijn affiliatielinks: we kunnen commissie ontvangen als je koopt, zonder extra kosten voor jou.',
		sommaireHeadings: {
			offre: 'De aanbieding in één oogopslag',
			etapes: 'Zo profiteer je',
			produits: 'Uitgelichte printers',
			avant: 'Vóór je bestelt',
			guides: 'Gerelateerde gidsen',
		},
		hOffre: 'De aanbieding in één oogopslag',
		thRemise: 'Korting',
		thPortee: 'Geldt voor',
		thFin: 'Geldig tot',
		remiseCell: 'Tot 54% korting (automatisch)',
		porteeCell:
			'Officiële kerstselectie: FDM- en hars-3D-printers, filament, hars en accessoires op de ELEGOO-site. Dubbele punten op in aanmerking komende bestellingen.',
		finCell: '25 december 2026, 9.00 uur (Parijs / CET)',
		noteOffre:
			'Geen promocode: kerstprijzen zijn niet te combineren met andere codes, Spin & Win-vouchers, referrals of punten. Alleen de officiële ELEGOO-site; derden uitgesloten. Educatieve robotkits vallen niet onder deze actie.',
		flashNote:
			'24-uurs flashdeals op geselecteerde bundels op 10–11, 17–18 en 24–25 december 2026 vanaf 9.00 CET.',
		fini: 'Deze aanbieding is afgelopen. Kerstkortingen gelden niet meer — bekijk de ELEGOO-shop voor actuele prijzen.',
		btnActif: 'Bekijk de sale in de ELEGOO-shop',
		btnFin: 'Naar de ELEGOO-shop',
		hSteps: 'Zo profiteer je',
		steps: [
			'Open de pagina « ELEGOO Christmas Sales » in de ELEGOO-shop van jouw land.',
			'Leg producten uit de kerstselectie in je mandje — korting wordt automatisch toegepast.',
			'Controleer vóór betalen het totaal, de einddatum en de shopvoorwaarden.',
		],
		hProduits: 'Uitgelichte printers',
		pProduits:
			'Vijf modellen gecontroleerd op 06-12-2026 op de officiële pagina’s. ELEGOO-robotkits zitten niet in deze actie.',
		pourQui: 'Geschikt voor',
		btnProduit: 'Bekijk in de ELEGOO-shop',
		prixEurNote:
			'Prijzen vastgesteld op 06-12-2026 in de ELEGOO-shop; ze kunnen wijzigen tot het einde van de actie.',
		prixSurBoutique: 'Prijzen in de shop van jouw regio (geen EUR hier).',
		hAvant: 'Vóór je bestelt',
		avant: [
			'Hars vraagt handschoenen, ventilatie en nabewerking — plan een geschikte ruimte. FDM is meestal eenvoudiger voor een eerste printer thuis.',
			'Vergelijk de eindprijs: ELEGOO staat geen stapeling van kortingen toe.',
			'Controleer levering, garantie en support in jouw land.',
		],
		hGuides: 'Gerelateerde gidsen',
		gStem: 'STEM-lab · 3D-printerkalender 2026–2027',
		gMarque: 'Merk ELEGOO',
		gNoel: 'Kerstcadeau leerrobot 2026',
		gIdees: 'Robotica-cadeau-ideeën per leeftijd',
		gAdo: 'Programmeercadeaus voor tieners',
		gBf: 'Black Friday en deals',
		gCadeaux: 'Cadeau-ideeën',
		gCodes: 'Alle aanbiedingen',
		lienAffilie: 'Affiliatielink',
		encartTitle: 'ELEGOO kerstsale',
		encartTeaser: 'Tot 54% op geselecteerde 3D-printers, zonder code, tot 25-12-2026.',
		encartLink: 'Bekijk de aanbieding',
		produits: {
			'centauri-carbon-2': {
				info: 'Meerkleurige 3D-printer in combo: tot 500 mm/s, automatische kalibratie, geharde nozzle tot 350 °C, multi-filamentsysteem.',
				pour: 'Geventileerde werkplek; de multi-filament-combo vraagt ruimte en aandacht bij spoelwissel.',
			},
			'centauri-2': {
				info: 'Printen tot 4 kleuren, CoreXY-hoogsnelheidsopstelling, eenvoudige installatie, automatische kalibratie.',
				pour: 'Controleer de voetafdruk van de combo; gesloten printer op een stabiele, vrije tafel.',
			},
			'neptune-3-pro': {
				info: 'FDM: bouwvolume 225 × 225 × 280 mm, automatisch nivellement, direct-drive dual-gear-extruder, dubbele spil, verwijderbaar touchscherm.',
				pour: 'Open frame: geluid en fijne filamentstof mogelijk; FDM is meestal eenvoudiger dan hars voor een eerste printer thuis.',
			},
			'saturn-4-ultra-16k': {
				info: '16K-harsprinter: tot 150 mm/u, slimme harsverwarming, hoge precisie (volgens ELEGOO).',
				pour: 'Handschoenen, ventilatie en nabewerking (wassen, uitharden) nodig; eigen plek aan te raden.',
			},
			'mars-5-ultra': {
				info: '9K-monochroom LCD-harsprinter, 7-inch touchscherm.',
				pour: 'Compact bureau; handschoenen, ventilatie en onderdelen wassen na het printen.',
			},
		},
	},
};