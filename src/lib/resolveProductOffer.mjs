import productsData from '../data/products.json';
import { MARKET_CONFIG, amazonListingUrl, marketFromPathname } from './amazonMarket.mjs';
import { amazonOffer, amazonSnapshot, priceMarket } from './amazonPriceStore.mjs';
import { withBase } from './siteUrl';
import { productAffiliateHref } from './productGoUrl.mjs';
import { productCutoutRel } from './productCutout.mjs';

const UI = {
	fr: {
		indicative: 'Prix indicatif',
		unavailable: 'Indisponible sur Amazon',
		seePrice: 'Consulter le prix',
		amazon: 'Voir le prix du jour sur Amazon',
		pros: 'Points forts',
		checked: (d) => `Relevé le ${d}`,
	},
	en: {
		indicative: 'Indicative price',
		unavailable: 'Unavailable on Amazon',
		seePrice: "See today's price",
		amazon: "See today's price on Amazon",
		pros: 'Strengths',
		checked: (d) => `Checked on ${d}`,
	},
	de: {
		indicative: 'Richtpreis',
		unavailable: 'Bei Amazon nicht verfügbar',
		seePrice: 'Tagespreis ansehen',
		amazon: 'Tagespreis bei Amazon ansehen',
		pros: 'Stärken',
		checked: (d) => `Stand ${d}`,
	},
	it: {
		indicative: 'Prezzo indicativo',
		unavailable: 'Non disponibile su Amazon',
		seePrice: 'Vedi il prezzo',
		amazon: 'Vedi il prezzo del giorno su Amazon',
		pros: 'Punti di forza',
		checked: (d) => `Rilevato il ${d}`,
	},
	es: {
		indicative: 'Precio orientativo',
		unavailable: 'No disponible en Amazon',
		seePrice: 'Consultar el precio',
		amazon: 'Ver el precio del día en Amazon',
		pros: 'Puntos fuertes',
		checked: (d) => `Consultado el ${d}`,
	},
	nl: {
		indicative: 'Richtprijs',
		unavailable: 'Niet beschikbaar op Amazon',
		seePrice: 'Bekijk de prijs',
		amazon: 'Bekijk de prijs van vandaag op Amazon',
		pros: 'Pluspunten',
		checked: (d) => `Gecontroleerd op ${d}`,
	},
};

function uiLocale(pathname, explicit) {
	if (explicit && explicit in UI) return explicit;
	const p = String(pathname || '').replace(/^\/site_vitrine\/robot_educatif/, '');
	if (p.startsWith('/de/')) return 'de';
	if (p.startsWith('/it/')) return 'it';
	if (p.startsWith('/es/')) return 'es';
	if (p.startsWith('/nl/')) return 'nl';
	if (/^\/(en|uk|ca|us)\//.test(p)) return 'en';
	return 'fr';
}

function shortDate(releve, locale) {
	const datePart = String(releve || '').split(/\s+/)[0];
	const [d, m, y] = datePart.split('/');
	const day = parseInt(d, 10);
	const month = parseInt(m, 10);
	if (!day || !month || !y) return datePart;
	if (locale === 'en') {
		const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
		return `${day} ${months[month - 1]} ${y}`;
	}
	if (locale === 'de') return `${day}.${month}.${y}`;
	return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${y}`;
}

function placeholderPrice(value) {
	return !value || /vérifier|voir prix|see today|to check|tagespreis|precio del día|prezzo del giorno|consultar el precio|consulter le prix/i.test(value);
}

/**
 * Données produit + prix pour les cartes catalogue (A11 / prod-compact).
 */
export function resolveProductOffer({
	pathname,
	lang,
	id,
	productId,
	name,
	asin,
	image,
	priceRange: propPriceRange,
	pros: propPros,
	badge: propBadge,
	description: propDescription,
	ages: propAges,
	preferLocalImage = true,
	culturaUrl: propCulturaUrl,
	partnerUrl: propPartnerUrl,
}) {
	const lookupId = id || productId || '';
	const catalogMap = productsData || {};
	const fromCatalog = catalogMap[lookupId] || Object.values(catalogMap).find((p) => p && p.id === lookupId);
	if (!fromCatalog && !name) {
		throw new Error(`Product with id "${lookupId}" not found in products.json`);
	}
	const product = fromCatalog || {
		id: lookupId,
		name,
		asin: asin || '',
		pros: propPros || [],
		image: image || '',
		description: '',
		badge: propBadge || '',
	};
	const locale = uiLocale(pathname, lang);
	const ui = UI[locale] || UI.fr;
	const affiliateMarket = marketFromPathname(pathname);
	const priceCatalogMarket = priceMarket(affiliateMarket) || affiliateMarket;
	const finalAsin = String(asin || product.asin || '').trim();
	const offer = finalAsin ? amazonOffer(priceCatalogMarket, finalAsin) : null;
	const snap = finalAsin ? amazonSnapshot(priceCatalogMarket) : null;
	const listing = snap?.items?.[finalAsin.toUpperCase()] || null;
	const unavailable = !!(listing && listing.dispo === false);
	const amazonUrlRaw = amazonListingUrl({
		asin: finalAsin,
		query: product.amazonSearchQuery || product.shortName || product.name || '',
		market: affiliateMarket,
	});
	const amazonUrl = productAffiliateHref({
		productId: product.id || lookupId,
		market: affiliateMarket,
		fallbackHref: amazonUrlRaw,
	});
	const explicitPrice = !placeholderPrice(propPriceRange || '') ? propPriceRange : '';
	const catalogPrice =
		affiliateMarket === 'fr' && !placeholderPrice(product.priceRange || '') ? product.priceRange : '';
	let priceMode = 'phrase';
	let priceValue = ui.seePrice;
	if (offer) {
		priceMode = 'amount';
		priceValue = offer.label;
	} else if (unavailable) {
		priceMode = 'unavailable';
		priceValue = '';
	} else if (explicitPrice) {
		priceMode = /\d/.test(explicitPrice) && explicitPrice.length <= 24 ? 'amount' : 'phrase';
		priceValue = explicitPrice;
	} else if (catalogPrice) {
		priceMode = 'amount';
		priceValue = catalogPrice;
	}
	let checkedOn =
		(offer || unavailable) && snap?.releveAffichage ? ui.checked(shortDate(snap.releveAffichage, locale)) : '';
	if (!checkedOn && priceMode === 'amount' && product.prixReleveLe) {
		checkedOn = ui.checked(shortDate(product.prixReleveLe, locale));
	}
	const cutoutRel = productCutoutRel(product.id || lookupId);
	const localImg = image || product.image || product.imageUrl || '';
	const imageSrc = (() => {
		if (cutoutRel) return withBase(cutoutRel);
		if (preferLocalImage && localImg && !localImg.endsWith('.svg')) return withBase(localImg);
		if (localImg && !localImg.endsWith('.svg')) return withBase(localImg);
		if (!unavailable && product.imageAmazon && !String(product.imageAmazon).endsWith('.svg')) return product.imageAmazon;
		return withBase('/images/products/mbot2.webp');
	})();
	return {
		ui,
		locale,
		displayName: name || product.name,
		badge: propBadge || product.badge || '',
		description: propDescription ?? product.description ?? product.shortDescription ?? '',
		pros: propPros || product.pros || [],
		ageText: propAges ?? product.ages ?? product.ageRange ?? '',
		imageSrc,
		imageAlt: name || product.name,
		priceMode,
		priceValue,
		checkedOn,
		amazonHref: amazonUrl.startsWith('/') ? withBase(amazonUrl) : amazonUrl,
		ctaLabel: unavailable ? ui.seePrice : ui.amazon,
		sponsored: true,
	};
}