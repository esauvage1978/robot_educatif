/**
 * Résolution ASIN + marché Amazon → slug /go/az-…/ (scripts/go-table.json).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TABLE_FILE = path.join(ROOT, 'scripts', 'go-table.json');
const TAGS_FILE = path.join(ROOT, 'scripts', 'amazon-tags-par-site.json');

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

const MARKET_COUNTRY = {
	fr: 'FR',
	de: 'DE',
	it: 'IT',
	es: 'ES',
	nl: 'NL',
	us: 'US',
	uk: 'GB',
	ca: 'CA',
};

const COUNTRY_PREFIX = {
	FR: 'az-fr',
	DE: 'az-de',
	IT: 'az-it',
	ES: 'az-es',
	NL: 'az-nl',
	US: 'az-us',
	GB: 'az-gb',
	CA: 'az-ca',
};

/** Liens Amazon /dp/ dans src (hors scripts/go-table.json). */
export const AMAZON_DP_RE =
	/https?:\/\/www\.amazon\.(?:fr|de|es|it|com|co\.uk|ca|nl)\/dp\/([A-Z0-9]{10})(?:\?[^"'\\\s<>)\]]*)?/gi;

function loadTags() {
	const cfg = JSON.parse(fs.readFileSync(TAGS_FILE, 'utf8'));
	const tags = cfg.sites?.robot_educatif?.tags;
	if (!tags) throw new Error('robot_educatif.tags missing in amazon-tags-par-site.json');
	return tags;
}

export function canonicalAmazonDpUrl(host, asin, tags = loadTags()) {
	const market = HOST_TO_MARKET[host.toLowerCase()];
	if (!market) return null;
	const tag = tags[market];
	if (!tag) return null;
	return `https://${host.toLowerCase()}/dp/${encodeURIComponent(asin)}?tag=${encodeURIComponent(tag)}`;
}

function amazonEntry(url) {
	const u = new URL(url);
	const host = u.hostname.toLowerCase();
	const market = HOST_TO_MARKET[host];
	return {
		url,
		merchant: 'amazon',
		country: MARKET_COUNTRY[market] || '',
		tag: u.searchParams.get('tag') || '',
	};
}

function goIdForCanonicalUrl(url) {
	const u = new URL(url);
	const host = u.hostname.toLowerCase();
	const market = HOST_TO_MARKET[host];
	const cc = MARKET_COUNTRY[market] || 'xx';
	const prefix = COUNTRY_PREFIX[cc] || `az-${cc.toLowerCase()}`;
	return prefix + '-' + crypto.createHash('sha1').update(url).digest('hex').slice(0, 10);
}

export class GoAmazonResolver {
	/** @param {boolean} mutateTable */
	constructor(mutateTable = true) {
		this.mutateTable = mutateTable;
		this.tags = loadTags();
		const raw = JSON.parse(fs.readFileSync(TABLE_FILE, 'utf8'));
		this.tableDoc = raw;
		this.links = raw.links || raw;
		this.urlToId = new Map();
		this.asinHostToId = new Map();
		for (const [id, e] of Object.entries(this.links)) {
			if (!e?.url) continue;
			if (!this.urlToId.has(e.url)) this.urlToId.set(e.url, id);
			try {
				const u = new URL(e.url);
				const asin = u.pathname.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
				if (!asin) continue;
				const key = `${u.hostname.toLowerCase()}\t${asin.toUpperCase()}`;
				if (!this.asinHostToId.has(key)) this.asinHostToId.set(key, id);
			} catch {
				/* skip */
			}
		}
		this.newEntries = 0;
	}

	/**
	 * @param {string} rawUrl
	 * @returns {{ goPath: string, id: string } | null}
	 */
	resolveDpUrl(rawUrl) {
		let u;
		try {
			u = new URL(rawUrl.replace(/&amp;/g, '&'));
		} catch {
			return null;
		}
		const host = u.hostname.toLowerCase();
		const asin = u.pathname.match(/\/dp\/([A-Z0-9]{10})/i)?.[1];
		if (!asin || !HOST_TO_MARKET[host]) return null;

		const key = `${host}\t${asin.toUpperCase()}`;
		let id = this.asinHostToId.get(key);
		if (id) return { goPath: `/go/${id}/`, id };

		const canonical = canonicalAmazonDpUrl(host, asin, this.tags);
		if (!canonical) return null;

		id = this.urlToId.get(canonical);
		if (!id) {
			id = goIdForCanonicalUrl(canonical);
			if (!this.links[id]) {
				if (this.mutateTable) {
					this.links[id] = amazonEntry(canonical);
					this.newEntries++;
				}
			}
			this.urlToId.set(canonical, id);
			this.asinHostToId.set(key, id);
		}
		return { goPath: `/go/${id}/`, id };
	}

	saveTableIfDirty() {
		if (!this.mutateTable || this.newEntries === 0) return false;
		this.tableDoc.links = this.links;
		this.tableDoc.count = Object.keys(this.links).length;
		this.tableDoc.updated = new Date().toISOString();
		fs.writeFileSync(TABLE_FILE, JSON.stringify(this.tableDoc, null, 1) + '\n');
		return true;
	}
}

let _readResolver;
function readResolver() {
	if (!_readResolver) _readResolver = new GoAmazonResolver(false);
	return _readResolver;
}

/** @param {string} asin @param {string} market fr|de|… */
export function goPathForAsinMarket(asin, market) {
	const hosts = JSON.parse(fs.readFileSync(TAGS_FILE, 'utf8')).hotes || {};
	const host = hosts[market];
	if (!host || !asin) return null;
	const canonical = canonicalAmazonDpUrl(host, asin);
	if (!canonical) return null;
	return readResolver().resolveDpUrl(canonical)?.goPath ?? null;
}