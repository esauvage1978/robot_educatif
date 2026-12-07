/**
 * Métadonnées du catalogue de blocs — ajouter une entrée pour chaque nouveau bloc.
 * id : identifiant stable (ancre #blk-<id>).
 */
export const BLOCK_REGISTRY = [
	{ id: 'brand-logo', name: 'BrandLogo', mockup: 'Accueil + en-têtes', status: 'stable' },
	{ id: 'site-chrome', name: 'SiteHeader / SiteFooter', mockup: 'Accueil', status: 'stable' },
	{ id: 'home-hero', name: 'HomeHero', mockup: 'Accueil', status: 'stable' },
	{ id: 'category-tiles', name: 'CategoryTiles', mockup: 'Accueil', status: 'stable' },
	{ id: 'product-carousel', name: 'ProductCarousel', mockup: 'Accueil', status: 'stable' },
	{ id: 'explore-grid', name: 'ExploreCardGrid', mockup: 'Accueil', status: 'stable' },
	{ id: 'newsletter', name: 'Newsletter', mockup: 'Accueil', status: 'stable' },
	{ id: 'trust-bar', name: 'TrustBar', mockup: 'Accueil', status: 'stable' },
	{ id: 'poster-header', name: 'PosterHeader', mockup: 'Homey + guide 5 ans', status: 'stable' },
	{ id: 'answer-30s', name: 'Answer30s', mockup: 'Homey + guide 5 ans', status: 'stable' },
	{ id: 'tested-product', name: 'TestedProduct', mockup: 'Homey', status: 'stable' },
	{ id: 'supply-grid', name: 'SupplyGrid', mockup: 'Homey', status: 'stable' },
	{ id: 'icon-row', name: 'IconRow', mockup: 'Homey + guide 5 ans', status: 'stable' },
	{ id: 'numbered-steps', name: 'NumberedSteps', mockup: 'Homey', status: 'stable' },
	{ id: 'troubleshoot', name: 'TroubleshootPanel', mockup: 'Homey', status: 'stable' },
	{ id: 'product-compare', name: 'ProductCompare', mockup: 'Guide 5 ans', status: 'stable' },
	{ id: 'quick-picks', name: 'QuickPicks', mockup: 'Guide 5 ans', status: 'stable' },
	{ id: 'mascot-callout', name: 'MascotCallout', mockup: 'Homey + guides', status: 'stable' },
	{ id: 'faq-express', name: 'FaqExpress', mockup: 'Homey', status: 'stable' },
	{ id: 'key-takeaways', name: 'KeyTakeaways', mockup: 'Homey', status: 'stable' },
	{ id: 'series-next', name: 'SeriesNext', mockup: 'Homey', status: 'stable' },
	{ id: 'affiliate-banner', name: 'AffiliateBanner', mockup: 'Tous articles', status: 'stable' },
];

/** Espace réservé — blocs à ajouter (hub, outils, listings…) */
export const BLOCK_REGISTRY_RESERVED = [
	{ id: 'breadcrumb', name: 'Breadcrumb', note: 'Fil d’Ariane standard' },
	{ id: 'toc-sticky', name: 'TocSticky', note: 'Sommaire article' },
	{ id: 'read-also', name: 'ReadAlso', note: 'À lire aussi éditorial' },
	{ id: 'price-table', name: 'PriceTable', note: 'Comparatif multi-boutiques' },
];