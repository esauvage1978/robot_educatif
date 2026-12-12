/**
 * Prix affichés sur les blocs rxm (pilote L01) : API fraîche puis fiche products.json.
 * Les montants/dates du live sont portés dans products.json et amazon-latest.json.
 */
import productsCatalog from '../data/products.json';
import { amazonOffer, amazonRecordedOffer, amazonSnapshot, priceMarket } from './amazonPriceStore.mjs';
import { fmtMarketPrice } from './amazonMarket.mjs';

const placeholderPrice = (value) =>
	!value ||
	/vérifier|voir prix|see today|to check|tagespreis|precio del día|prezzo del giorno|consultar el precio|consulter le prix/i.test(
		String(value),
	);

const releveJour = (s) => String(s || '').split(/\s+/)[0];

/**
 * @param {{ market?: string; productId?: string; asin?: string }} opts
 * @returns {{ label: string; date: string } | null}
 */
export function rxmDisplayPrice({
	market = 'fr',
	productId = '',
	asin = '',
	allowStaleAmazon = false,
	amazonOnly = false,
} = {}) {
	const pm = priceMarket(market) || market;
	if (asin && pm) {
		let offer = amazonOnly ? amazonRecordedOffer(pm, asin) : amazonOffer(pm, asin);
		if (!offer && allowStaleAmazon) {
			const snap = amazonSnapshot(pm);
			const row = snap?.items?.[String(asin).toUpperCase()];
			if (row && row.dispo !== false && row.prix != null && !Number.isNaN(Number(row.prix))) {
				offer = {
					label: fmtMarketPrice(row.prix, pm),
					releve: snap.releveAffichage || snap.releve || '',
					market: pm,
				};
			}
		}
		if (offer?.label && /\d/.test(offer.label) && (!offer.market || offer.market === pm)) {
			return { label: offer.label, date: releveJour(offer.releve) };
		}
	}
	if (amazonOnly) return null;
	const catalogMap = productsCatalog;
	let row =
		(productId && catalogMap[productId]) ||
		Object.values(catalogMap).find((p) => p && p.id === productId);
	if (!row && asin) {
		row = Object.values(catalogMap).find(
			(p) => p && String(p.asin || '').toUpperCase() === String(asin).toUpperCase(),
		);
	}
	const pmNorm = String(pm || market || 'fr').toLowerCase();
	if (row && !placeholderPrice(String(row.priceRange || '')) && pmNorm === 'fr') {
		const pr = String(row.priceRange).trim();
		if (String(row.priceRange || '').includes('£') || String(row.priceRange || '').includes('$')) {
			return null;
		}
		return {
			label: pr,
			date: releveJour(String(row.prixReleveLe || '')),
		};
	}
	return null;
}