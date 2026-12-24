/**
 * Prix Amazon affichables : relevé frais (< 24 h), sinon dernier snapshot, sinon catalogue products.json.
 */
import productsData from '../data/products.json' with { type: 'json' };
import { amazonOffer, amazonSnapshot, priceMarket } from './amazonPriceStore.mjs';
import { fmtMarketPrice, MARKET_CONFIG } from './amazonMarket.mjs';
import { hasNumericPriceLabel } from './productDisplayPrice.mjs';

export function releveJour(value) {
	const s = String(value || '').trim();
	if (!s) return '';
	return s.split(/\s+/)[0];
}

/**
 * @returns {{ label: string; date: string; source: 'live' | 'snapshot' | 'catalog' } | null}
 */
export function resolveAmazonPriceForAsin(market, asin, catalogRow = null) {
	if (!asin) return null;
	const live = amazonOffer(market, asin);
	if (live?.label && hasNumericPriceLabel(live.label)) {
		return { label: live.label, date: releveJour(live.releve), source: 'live' };
	}

	const key = priceMarket(market);
	const snap = key ? amazonSnapshot(key) : null;
	const cfg = MARKET_CONFIG[key] || MARKET_CONFIG[market] || MARKET_CONFIG.fr;
	const row = snap?.items?.[String(asin).toUpperCase()];
	if (row && row.dispo !== false && row.prix != null && cfg.showPrices && market !== 'us') {
		const currencyOk = !row.devise || row.devise === cfg.currency;
		if (currencyOk) {
			const label = fmtMarketPrice(row.prix, key);
			if (hasNumericPriceLabel(label)) {
				return {
					label,
					date: releveJour(snap.releveAffichage),
					source: 'snapshot',
				};
			}
		}
	}

	const cat =
		catalogRow ||
		Object.values(productsData).find(
			(r) => r && String(r.asin || '').toUpperCase() === String(asin).toUpperCase(),
		);
	const staticPrice = cat?.priceRange ? String(cat.priceRange) : '';
	if (staticPrice && hasNumericPriceLabel(staticPrice)) {
		if (market !== 'fr' && staticPrice.includes('€')) return null;
		return {
			label: staticPrice,
			date: releveJour(cat.prixReleveLe || ''),
			source: 'catalog',
		};
	}
	return null;
}

export function resolveAmazonPriceForProduct(market, productKey) {
	const cat = productsData[productKey];
	if (!cat?.asin) return null;
	return resolveAmazonPriceForAsin(market, cat.asin, cat);
}