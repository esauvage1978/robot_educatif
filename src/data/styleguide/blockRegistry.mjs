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
	{ id: 'compare-table', name: 'CompareTable', mockup: 'Variante comparatif', status: 'stable' },
	{ id: 'price-today', name: 'PriceTodayModule', mockup: 'Guide 5 ans', status: 'stable' },
	{ id: 'photo-gallery', name: 'PhotoGallery', mockup: 'Homey', status: 'stable' },
	{ id: 'product-card-compact', name: 'ProductCardCompact', mockup: 'Variante listing', status: 'stable' },
	{ id: 'project-part-card', name: 'ProjectPartCard', mockup: 'Variante fiche projet', status: 'stable' },
	{ id: 'numbered-steps-enriched', name: 'NumberedStepsEnriched', mockup: 'Variante tutoriel', status: 'stable' },
	{ id: 'series-nav', name: 'SeriesNav', mockup: 'Variante cours', status: 'stable' },
	{ id: 'hub-article-list', name: 'HubArticleList', mockup: 'Variante hub', status: 'stable' },
	{ id: 'search-results-demo', name: 'SearchResultsDemo', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'project-sheet', name: 'ProjectSheet', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'wiring-diagram', name: 'WiringDiagram', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'code-block', name: 'CodeBlock', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'exercise-card', name: 'ExerciseCard', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'error-code-sheet', name: 'ErrorCodeSheet', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'error-code-filter', name: 'ErrorCodeFilterDemo', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'symptom-table', name: 'SymptomTable', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'price-drop-card', name: 'PriceDropCard', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'promo-card', name: 'PromoCodeCard', mockup: 'Audit indispensables', status: 'catalog-only' },
	{ id: 'safety-callout', name: 'SafetyCallout', mockup: 'Homey / B0T variante', status: 'stable' },
];

/** Espace réservé — blocs à ajouter (hub, outils, listings…) */
export const BLOCK_REGISTRY_RESERVED = [
	{ id: 'breadcrumb', name: 'Breadcrumb', note: 'Fil d’Ariane standard' },
	{ id: 'toc-sticky', name: 'TocSticky', note: 'Sommaire article' },
	{ id: 'read-also', name: 'ReadAlso', note: 'À lire aussi éditorial' },
];