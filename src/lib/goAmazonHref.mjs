/**
 * ASIN + marché → href /go/az-…/ (table versionnée, sans fs — compatible build Astro).
 */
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

const tags = tagCfg.sites?.robot_educatif?.tags || {};
const hosts = tagCfg.hotes || {};
const links = goTable.links || goTable;

const asinHostToGo = new Map();
for (const [id, e] of Object.entries(links)) {
	if (!e?.url?.includes('/dp/')) continue;
	try {
		const u = new URL(e.url);
		const asin = u.pathname.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
		if (!asin) continue;
		const key = `${u.hostname.toLowerCase()}\t${asin.toUpperCase()}`;
		if (!asinHostToGo.has(key)) asinHostToGo.set(key, `/go/${id}/`);
	} catch {
		/* skip */
	}
}

/** @param {string} asin @param {string} market fr|de|uk|us|… */
export function goPathForAsinMarket(asin, market) {
	const host = hosts[market];
	if (!host || !asin) return null;
	const key = `${host.toLowerCase()}\t${String(asin).toUpperCase()}`;
	return asinHostToGo.get(key) ?? null;
}

export function canonicalAmazonDpUrl(market, asin) {
	const host = hosts[market];
	const tag = tags[market];
	if (!host || !tag || !asin) return null;
	return `https://${host}/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(tag)}`;
}