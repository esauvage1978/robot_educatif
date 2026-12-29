/**
 * Prix catalogue hub domotique — extraits de src/data/amazon-latest*.json (relevé 18/12/2026).
 * ASIN sans ligne de prix : signaler en build / rapport (esp32-c6 → B0C8HL2X9K).
 */
import { fmtMarketPrice } from '../../lib/amazonMarket.mjs';
import amazonLatestFr from '../../data/amazon-latest.json' with { type: 'json' };
import amazonLatestUk from '../../data/amazon-latest-uk.json' with { type: 'json' };
import amazonLatestDe from '../../data/amazon-latest-de.json' with { type: 'json' };
import amazonLatestIt from '../../data/amazon-latest-it.json' with { type: 'json' };
import amazonLatestEs from '../../data/amazon-latest-es.json' with { type: 'json' };
import amazonLatestUs from '../../data/amazon-latest-us.json' with { type: 'json' };

const SNAP = { fr: amazonLatestFr, uk: amazonLatestUk, de: amazonLatestDe, it: amazonLatestIt, es: amazonLatestEs, us: amazonLatestUs };

const PRODUCT_ASIN = {
	'home-assistant-green': 'B0CXVKSG19',
	'sonoff-zbdongle-e': 'B0B6P22YJC',
	'esp32-c6-devkitc': 'B0C8HL2X9K',
	'raspberry-pi-5-4gb': 'B0CK3L9WD3',
};

/** @param {string} productId @param {string} market */
export function hubCatalogPrice(productId, market) {
	const asin = PRODUCT_ASIN[productId];
	const snap = SNAP[market];
	if (!asin || !snap?.items) return null;
	const row = snap.items[asin];
	if (!row || row.dispo === false || row.prix == null) return null;
	return {
		label: fmtMarketPrice(row.prix, market),
		releveAffichage: snap.releveAffichage || '',
	};
}