/** Blocs éditoriaux communs aux fiches partenaires (profondeur, sans inventer offres). */

export const FICHE_COPY = {
	fr: {
		crumbAria: "Fil d'Ariane",
		promosTitle: 'Codes promo du partenaire',
		produitsTitle: 'Produits phares',
		codeLabel: 'Code',
		promoSansCode: 'Offre sans code à saisir — le tarif s’applique selon les conditions du marchand.',
		promosVides:
			'Aucun code promo vérifié n’est enregistré pour ce partenaire. Consultez la boutique (bouton ci-dessus) ou notre page codes promo pour les offres du moment.',
		produitsVides:
			'Nous n’avons pas encore de sélection produit affiliée pour ce partenaire. Utilisez le lien boutique ou le site officiel.',
		produitsVidesAvecShop: 'Parcourez la boutique via le bouton affilié pour voir le catalogue à jour.',
		voirOffre: 'Voir l’offre',
		voirProduit: 'Voir le produit',
		boutiqueIndisponible: 'Lien boutique affilié en cours de vérification — site officiel ci-dessous si disponible.',
		goOutin: 'Visiter Outin Germany',
		goWirkaufens: 'Visiter WIRKAUFENS DE',
	},
	en: {
		crumbAria: 'Breadcrumb',
		promosTitle: 'Partner promo codes',
		produitsTitle: 'Featured products',
		codeLabel: 'Code',
		promoSansCode: 'No code required — pricing depends on the merchant’s terms.',
		promosVides:
			'No verified promo code is on file for this partner. Check the shop button above or our deals page for current offers.',
		produitsVides:
			'We do not yet list affiliate product picks for this partner. Use the shop or official site links.',
		produitsVidesAvecShop: 'Browse the catalog via the affiliate shop button for up-to-date listings.',
		voirOffre: 'View offer',
		voirProduit: 'View product',
		boutiqueIndisponible: 'Affiliate shop link is being verified — official site below when available.',
		goOutin: 'Visit Outin Germany',
		goWirkaufens: 'Visit WIRKAUFENS DE',
	},
	de: {
		crumbAria: 'Brotkrümelnavigation',
		promosTitle: 'Aktionscodes des Partners',
		produitsTitle: 'Empfohlene Produkte',
		codeLabel: 'Code',
		promoSansCode: 'Kein Code nötig — Preise gemäß Bedingungen des Händlers.',
		promosVides:
			'Kein geprüfter Aktionscode für diesen Partner hinterlegt. Nutzen Sie den Shop-Button oder unsere Deals-Seite.',
		produitsVides:
			'Noch keine Affiliate-Produktauswahl. Nutzen Sie Shop- oder offiziellen Website-Link.',
		produitsVidesAvecShop: 'Katalog über den Affiliate-Shop-Button für aktuelle Angebote.',
		voirOffre: 'Angebot ansehen',
		voirProduit: 'Produkt ansehen',
		boutiqueIndisponible: 'Affiliate-Shop-Link wird geprüft — offizielle Website unten, falls vorhanden.',
		goOutin: 'Outin Germany besuchen',
		goWirkaufens: 'WIRKAUFENS DE besuchen',
	},
	it: {
		crumbAria: 'Percorso',
		promosTitle: 'Codici promo del partner',
		produitsTitle: 'Prodotti in evidenza',
		codeLabel: 'Codice',
		promoSansCode: 'Nessun codice — prezzo secondo le condizioni del negozio.',
		promosVides:
			'Nessun codice promo verificato per questo partner. Controlla il negozio sopra o la pagina offerte del sito.',
		produitsVides: 'Nessuna selezione prodotti affiliata per ora. Usa i link negozio o sito ufficiale.',
		produitsVidesAvecShop: 'Sfoglia il catalogo dal pulsante negozio affiliato.',
		voirOffre: 'Vedi offerta',
		voirProduit: 'Vedi prodotto',
		boutiqueIndisponible: 'Link affiliato in verifica — sito ufficiale sotto se disponibile.',
		goOutin: 'Visita Outin Germany',
		goWirkaufens: 'Visita WIRKAUFENS DE',
	},
	es: {
		crumbAria: 'Ruta de navegación',
		promosTitle: 'Códigos promocionales del socio',
		produitsTitle: 'Productos destacados',
		codeLabel: 'Código',
		promoSansCode: 'Sin código — el precio depende de las condiciones del comercio.',
		promosVides:
			'No hay código verificado para este socio. Consulte la tienda arriba o la página de ofertas del sitio.',
		produitsVides: 'Aún no hay productos afiliados seleccionados. Use los enlaces de tienda o web oficial.',
		produitsVidesAvecShop: 'Explore el catálogo con el botón de tienda afiliada.',
		voirOffre: 'Ver oferta',
		voirProduit: 'Ver producto',
		boutiqueIndisponible: 'Enlace afiliado en revisión — web oficial abajo si está disponible.',
		goOutin: 'Visitar Outin Germany',
		goWirkaufens: 'Visitar WIRKAUFENS DE',
	},
	nl: {
		crumbAria: 'Kruimelpad',
		promosTitle: 'Promocodes van de partner',
		produitsTitle: 'Uitgelichte producten',
		codeLabel: 'Code',
		promoSansCode: 'Geen code nodig — prijs volgens voorwaarden van de winkel.',
		promosVides:
			'Geen geverifieerde promocode voor deze partner. Bekijk de shop-knop of onze aanbiedingenpagina.',
		produitsVides: 'Nog geen affiliate-productselectie. Gebruik de shop- of officiële site-link.',
		produitsVidesAvecShop: 'Bekijk de catalogus via de affiliate shop-knop.',
		voirOffre: 'Bekijk aanbieding',
		voirProduit: 'Bekijk product',
		boutiqueIndisponible: 'Affiliate shop-link wordt gecontroleerd — officiële site hieronder indien beschikbaar.',
		goOutin: 'Outin Germany bezoeken',
		goWirkaufens: 'WIRKAUFENS DE bezoeken',
	},
};

/** Liens boutique Awin pour fiches dédiées */
export const FICHE_GO_LINKS = {
	'outin-germany': '/go/aw-127821-307f712f24/',
	'wirkaufens-de': '/go/aw-14133-8e0f4a2bc1/',
};