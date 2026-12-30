import productsData from '../data/products.json' with { type: 'json' };
import {
	PRODUCT_PARTNER_BY_MARKET,
	ELEGOO_GO_BY_MARKET,
	elegooPartnerForMarket,
	isElegooProductId,
} from '../data/productPartnerByMarket.mjs';
import { MARKET_CONFIG, amazonListingUrl } from './amazonMarket.mjs';
import { amazonOffer, amazonSnapshot, priceMarket } from './amazonPriceStore.mjs';
import { productAffiliateHref } from './productGoUrl.mjs';

/** @typedef {{ href: string, label: string, sponsored?: boolean, go?: string }} ShopLink */

function normGo(href) {
	const h = String(href || '').trim();
	if (!h.startsWith('/go/')) return '';
	return h.endsWith('/') ? h : `${h}/`;
}

function sponsoredPartnerUrl(url) {
	return /\/go\/aw-|awin1\.com|awin\.com|[?&](tag|aff|awinaffid)=/i.test(url);
}

/**
 * Jusqu’à 2 liens partenaires /go/ pertinents pour le marché (jamais de lien direct partenaire hors /go/).
 * @param {string} productId
 * @param {string} market
 * @param {Record<string, unknown> | null | undefined} catalogRow
 * @returns {ShopLink[]}
 */
export function resolvePartnerShopLinks(productId, market, catalogRow) {
	const seen = new Set();
	const out = /** @type {ShopLink[]} */ ([]);

	function push(link) {
		const href = normGo(link.href);
		if (!href || seen.has(href)) return;
		seen.add(href);
		out.push({
			href,
			label: link.label || 'Shop',
			sponsored: link.sponsored ?? true,
			go: link.go || (href.includes('/go/aw-') ? 'awin' : undefined),
		});
	}

	const explicit = PRODUCT_PARTNER_BY_MARKET[productId]?.[market];
	if (explicit?.length) {
		for (const link of explicit) push(link);
	}

	const cfg = MARKET_CONFIG[market] || MARKET_CONFIG.fr;
	if (cfg.showCultura && market === 'fr' && catalogRow?.culturaUrl) {
		push({ href: String(catalogRow.culturaUrl), label: 'Cultura', go: 'awin' });
	}

	const partnerUrl = catalogRow?.partnerUrl ? String(catalogRow.partnerUrl) : '';
	if (partnerUrl.startsWith('/go/')) {
		push({
			href: partnerUrl,
			label: String(catalogRow.partnerLabel || 'Partenaire'),
			go: 'awin',
		});
	}

	if (isElegooProductId(productId) && !explicit?.length) {
		const elegoo = elegooPartnerForMarket(market);
		if (elegoo) push(elegoo);
	}

	return out.slice(0, 2);
}

function catalogRowFor(productId) {
	const map = productsData;
	if (map[productId]) return map[productId];
	return Object.values(map).find((p) => p && p.id === productId) || null;
}

/**
 * Offre Amazon + partenaires pour une fiche produit.
 * @param {{ productId: string, market: string, catalogRow?: Record<string, unknown> | null, asin?: string, searchQuery?: string }} opts
 */
export function resolveProductOffers(opts) {
	const { productId, market } = opts;
	const catalogRow = opts.catalogRow ?? catalogRowFor(productId);
	const finalAsin = String(opts.asin || catalogRow?.asin || '').trim();
	const marketCfg = MARKET_CONFIG[market] || MARKET_CONFIG.fr;
	const priceCatalogMarket = priceMarket(market) || market;

	const searchQuery =
		opts.searchQuery ||
		catalogRow?.amazonSearchQuery ||
		catalogRow?.shortName ||
		catalogRow?.name ||
		'';
	const amazonFallback = amazonListingUrl({
		asin: finalAsin,
		query: searchQuery,
		market,
	});
	const amazonHref = productAffiliateHref({
		productId,
		market,
		fallbackHref: amazonFallback,
	});

	const offer =
		marketCfg.showPrices && market !== 'us' && finalAsin
			? amazonOffer(priceCatalogMarket, finalAsin)
			: null;
	const snap = finalAsin ? amazonSnapshot(priceCatalogMarket) : null;
	const listing = snap?.items?.[finalAsin.toUpperCase()] || null;
	const unavailable = !!(listing && listing.dispo === false);

	const partners = resolvePartnerShopLinks(productId, market, catalogRow);

	return {
		productId,
		market,
		amazonHref: amazonHref || '',
		amazonUnavailable: unavailable,
		priceOffer: offer,
		priceSnapshot: snap,
		partners,
		catalogRow,
		partnerIsSponsored: (url) => sponsoredPartnerUrl(url),
	};
}