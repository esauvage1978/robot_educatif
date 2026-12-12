/**
 * Tags Amazon affiliés robot_educatif (source : scripts/amazon-tags-par-site.json).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'amazon-tags-par-site.json'), 'utf8'));

export const ROBOT_EDUCATIF_SITE_TAGS = cfg.sites.robot_educatif.tags;

/** Segment hostname amazon.<tld> → tag attendu pour robot-educatif.info */
const KNOWN_AFFILIATE_TAGS = new Set([
	...Object.values(cfg.anciens_tags),
	...Object.values(ROBOT_EDUCATIF_SITE_TAGS),
]);
export const ANY_SITE_AFFILIATE_TAG_RE = new RegExp(
	`\\b(${[...KNOWN_AFFILIATE_TAGS].map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
	'g',
);

export const AMAZON_TAG_BY_TLD = {
	fr: ROBOT_EDUCATIF_SITE_TAGS.fr,
	'co.uk': ROBOT_EDUCATIF_SITE_TAGS.uk,
	com: ROBOT_EDUCATIF_SITE_TAGS.us,
	ca: ROBOT_EDUCATIF_SITE_TAGS.ca,
	de: ROBOT_EDUCATIF_SITE_TAGS.de,
	it: ROBOT_EDUCATIF_SITE_TAGS.it,
	es: ROBOT_EDUCATIF_SITE_TAGS.es,
	nl: ROBOT_EDUCATIF_SITE_TAGS.nl,
};

const AMAZON_HOST_RE = /(^|\.)amazon\.(fr|co\.uk|com|ca|de|it|es|nl)$/i;

export function amazonTldFromUrl(url) {
	try {
		const u = new URL(url);
		const m = u.hostname.toLowerCase().match(AMAZON_HOST_RE);
		return m ? m[2].toLowerCase() : null;
	} catch {
		return null;
	}
}

export function expectedTagForAmazonUrl(url) {
	const tld = amazonTldFromUrl(url);
	return tld ? AMAZON_TAG_BY_TLD[tld] : null;
}

export function normalizeRobotEducatifAmazonUrl(url) {
	let u;
	try {
		u = new URL(url);
	} catch {
		return url;
	}
	const m = u.hostname.toLowerCase().match(/(^|\.)amazon\.(fr|co\.uk|com|ca|de|it|es|nl)$/);
	if (!m) return url;
	const want = AMAZON_TAG_BY_TLD[m[2].toLowerCase()];
	if (!want) return url;
	const cur = u.searchParams.get('tag');
	if (cur === want) return url;
	if (cur) return url.replace(/([?&]tag=)[^&#]*/, `$1${want}`);
	return url.replace(/^([^#]*?)(#.*)?$/, (_, a, h) => a + (a.includes('?') ? '&' : '?') + `tag=${want}` + (h || ''));
}

/**
 * @param {Map<string, { url?: string, tag?: string }>} table
 * @param {Map<string, string>} [urlToId]
 */
export function migrateAmazonUrlsInTable(table, urlToId) {
	let n = 0;
	for (const [id, entry] of table) {
		if (!entry?.url || !amazonTldFromUrl(entry.url)) continue;
		const fixed = normalizeRobotEducatifAmazonUrl(entry.url);
		let need = fixed !== entry.url;
		if (!need) {
			try {
				const want = expectedTagForAmazonUrl(fixed);
				const cur = new URL(fixed).searchParams.get('tag');
				need = !!(want && (cur !== want || entry.tag !== want));
			} catch {
				continue;
			}
		}
		if (!need) continue;
		const oldUrl = entry.url;
		if (urlToId) urlToId.delete(oldUrl);
		entry.url = fixed;
		try {
			entry.tag = new URL(fixed).searchParams.get('tag') || entry.tag;
		} catch {
			/* ignore */
		}
		if (urlToId) urlToId.set(fixed, id);
		n++;
	}
	return n;
}

/**
 * @param {Map<string, { url?: string }> | Record<string, { url?: string }>} tableOrLinks
 * @param {{ limitLog?: number }} [opts]
 */
export function assertAmazonUrlsTagged(tableOrLinks, opts = {}) {
	const entries =
		tableOrLinks instanceof Map
			? [...tableOrLinks.values()]
			: Object.values(tableOrLinks || {});
	let bad = 0;
	const limit = opts.limitLog ?? 12;
	for (const entry of entries) {
		const url = entry?.url;
		if (!url || !/amazon\./i.test(url)) continue;
		const want = expectedTagForAmazonUrl(url);
		if (!want) continue;
		let cur;
		try {
			cur = new URL(url).searchParams.get('tag');
		} catch {
			bad++;
			continue;
		}
		if (cur !== want) {
			bad++;
			if (bad <= limit) {
				console.error(`[amazon-tags] tag invalide want=${want} got=${cur || '(absent)'} ${url.slice(0, 120)}`);
			}
		}
	}
	if (bad) {
		console.error(`[amazon-tags] ${bad} URL Amazon sans le tag marché attendu`);
		process.exit(4);
	}
	return 0;
}

/** Réécrit scripts/go-table.json (--fix) ou vérifie seulement. */
export function migrateGoTableFile(tablePath, { fix = false } = {}) {
	const data = JSON.parse(fs.readFileSync(tablePath, 'utf8'));
	const links = data.links || data;
	let changed = 0;
	for (const entry of Object.values(links)) {
		if (!entry?.url || !amazonTldFromUrl(entry.url)) continue;
		const fixed = normalizeRobotEducatifAmazonUrl(entry.url);
		let need = fixed !== entry.url;
		if (!need) {
			try {
				const want = expectedTagForAmazonUrl(fixed);
				const cur = new URL(fixed).searchParams.get('tag');
				need = !!(want && (cur !== want || entry.tag !== want));
			} catch {
				continue;
			}
		}
		if (!need) continue;
		if (!fix) return { ok: false, wouldChange: true, changed: 0 };
		entry.url = fixed;
		try {
			entry.tag = new URL(fixed).searchParams.get('tag') || entry.tag;
		} catch {
			/* ignore */
		}
		changed++;
	}
	if (fix && changed) {
		data.updated = new Date().toISOString();
		fs.writeFileSync(tablePath, JSON.stringify(data, null, 1) + '\n');
	}
	return { ok: true, changed };
}