/**
 * Métadonnées catalogue pour les fiches code erreur (slug unifiedErrorCatalog → offre Amazon /go/).
 */

/** @typedef {{ catalogId?: string, asin?: string, image?: string, name?: string }} ErrorProductMeta */

/** @type {Record<string, ErrorProductMeta>} */
export const ERROR_CATALOG_PRODUCT_META = {
	'sonoff-zbdongle-e': {
		catalogId: 'sonoff-zbdongle-e',
		asin: 'B0B6P22YJC',
		image: '/images/products/sonoff-zbdongle-e.webp',
	},
	'sonoff-zbdongle-p': {
		catalogId: 'sonoff-zbdongle-e',
		asin: 'B0BSWJ87Z2',
		image: '/images/models/sonoff-zbdongle-p.webp',
	},
	'home-assistant-green': {
		catalogId: 'home-assistant-green',
		asin: 'B0CXVKSG19',
		image: '/images/products/home-assistant-green.webp',
	},
	'home-assistant-yellow': {
		catalogId: 'home-assistant-green',
		asin: 'B0B9Y3X7FX',
		image: '/images/models/home-assistant-yellow.webp',
	},
	'makeblock-mbot2': { catalogId: 'mbot2' },
	'makeblock-mbot-mcore': { catalogId: 'mbot' },
	'makeblock-cyberpi': { catalogId: 'cyberpi' },
	'arduino-uno-r4': { catalogId: 'arduino-alvik', asin: 'B0D3Q9HX48' },
	'arduino-uno-r3': { catalogId: 'elegoo-uno-super-starter' },
};

/** Produits de repli par catégorie domotique (1 carte pertinente). */
export const ERROR_CATEGORY_FALLBACK = {
	'coordinateurs-cles': 'sonoff-zbdongle-e',
	'box-passerelles': 'home-assistant-green',
	'capteurs-detecteurs': 'sonoff-zbdongle-e',
	'micromodules-relais': 'sonoff-zbdongle-e',
	'tetes-thermostatiques': 'sonoff-zbdongle-e',
	'robots-educatifs': 'mbot2',
};

/** Map slugs modèles Makeblock / erreurs → id products.json ou productGoByMarket. */
export const ERROR_PRODUCT_SLUG_TO_CATALOG = {
	'sonoff-zbmini-l2': 'sonoff-zbdongle-e',
	'sonoff-zigbee-bridge-pro': 'home-assistant-green',
	'aqara-hub-m3': 'home-assistant-green',
	'aqara-door-window-p2': 'sonoff-zbdongle-e',
	'aqara-motion-p2': 'sonoff-zbdongle-e',
	'homey-pro-2023': 'home-assistant-green',
	'homey-pro-2026': 'home-assistant-green',
	'homey-mini': 'home-assistant-green',
	'shelly-1-mini-gen3': 'sonoff-zbdongle-e',
	'shelly-plus-2pm': 'sonoff-zbdongle-e',
	'shelly-pro-3em': 'sonoff-zbdongle-e',
	'tapo-p110': 'sonoff-zbdongle-e',
	'philips-hue-bridge': 'sonoff-zbdongle-e',
};

export function resolveErrorCatalogProductId(productSlug, categorySlug) {
	if (!productSlug) {
		return ERROR_CATEGORY_FALLBACK[categorySlug] || 'sonoff-zbdongle-e';
	}
	const meta = ERROR_CATALOG_PRODUCT_META[productSlug];
	if (meta?.catalogId) return meta.catalogId;
	if (ERROR_PRODUCT_SLUG_TO_CATALOG[productSlug]) return ERROR_PRODUCT_SLUG_TO_CATALOG[productSlug];
	if (productSlug.startsWith('makeblock-')) {
		return ERROR_CATALOG_PRODUCT_META[productSlug]?.catalogId || 'mbot2';
	}
	return productSlug;
}