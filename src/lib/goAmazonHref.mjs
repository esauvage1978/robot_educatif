/**
 * ASIN + marché → href /go/az-…/ (table versionnée, sans fs — compatible build Astro).
 */
import crypto from 'node:crypto';
import goTable from '../../scripts/go-table.json' with { type: 'json' };
import tagCfg from '../../scripts/amazon-tags-par-site.json' with { type: 'json' };

const HOST_TO_MARKET = {
	'www.amazon.fr': 'fr',
	'www.amazon.de': 'de',
	'www.amazon.it': 'it',
	'www.amazon.es': 'es',
	'www.amazon.nl': 'nl',
	'www.amazon.com': 'us',
	'www.amazon.co.uk': 'uk',
	'www.amazon.ca': 'ca',
};

/** Aligné sur go-links.mjs / MARKET_CONFIG (tags boutique actifs, pas les alias legacy robotedu*). */
const tags = tagCfg.anciens_tags || tagCfg.sites?.robot_educatif?.tags || {};
const hosts = tagCfg.hotes || {};
const links = goTable.links || goTable;

const PREFIX_BY_MARKET = {
	fr: 'az-fr',
	de: 'az-de',
	it: 'az-it',
	es: 'az-es',
	nl: 'az-nl',
	us: 'az-us',
	uk: 'az-gb',
	ca: 'az-ca',
};

function idForCanonicalUrl(url) {
	const u = new URL(url);
	const host = u.hostname.toLowerCase();
	const market = HOST_TO_MARKET[host];
	const prefix = PREFIX_BY_MARKET[market] || 'az-xx';
	return `${prefix}-${crypto.createHash('sha1').update(url).digest('hex').slice(0, 10)}`;
}

export function canonicalAmazonDpUrl(market, asin) {
	const host = hosts[market];
	const tag = tags[market];
	if (!host || !tag || !asin) return null;
	return `https://${host}/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(tag)}`;
}

const asinHostToGo = new Map();
const storefrontMarketToGo = new Map();
for (const [id, e] of Object.entries(links)) {
	const rawUrl = (e?.url || '').replace(/&amp;/g, '&');
	try {
		const u = new URL(rawUrl);
		const hostKey = u.hostname.toLowerCase();
		if (rawUrl.includes('/dp/')) {
			const asin = u.pathname.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
			if (!asin) continue;
			const key = `${hostKey}\t${asin.toUpperCase()}`;
			if (!asinHostToGo.has(key)) asinHostToGo.set(key, `/go/${id}/`);
		}
		const marketFromHost = HOST_TO_MARKET[hostKey];
		if (
			marketFromHost &&
			(/\/gp\/browse\.html/i.test(rawUrl) || /node=340861031/.test(rawUrl)) &&
			!storefrontMarketToGo.has(marketFromHost)
		) {
			storefrontMarketToGo.set(marketFromHost, `/go/${id}/`);
		}
	} catch {
		/* skip */
	}
}

/** @param {string} asin @param {string} market fr|de|uk|us|… */
export function goPathForAsinMarket(asin, market) {
	const host = hosts[market];
	if (!host || !asin) return null;
	const canon = canonicalAmazonDpUrl(market, asin);
	if (canon) {
		const cid = idForCanonicalUrl(canon);
		if (links[cid]) return `/go/${cid}/`;
	}
	const key = `${host.toLowerCase()}\t${String(asin).toUpperCase()}`;
	return asinHostToGo.get(key) ?? null;
}

/** Vitrine affiliée robot-educatif (node 340861031) par marché. */
export function goPathForStorefront(market) {
	if (!market) return null;
	return storefrontMarketToGo.get(market) ?? null;
}