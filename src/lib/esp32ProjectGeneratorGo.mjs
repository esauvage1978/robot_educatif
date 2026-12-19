import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const goTable = JSON.parse(readFileSync(join(process.cwd(), 'scripts/go-table.json'), 'utf8'));

function marketFromLang(lang) {
	if (lang === 'en') return 'us';
	if (lang === 'uk') return 'uk';
	if (lang === 'ca') return 'ca';
	return lang;
}

function mktFromSlug(slug) {
	if (slug.startsWith('az-fr-')) return 'fr';
	if (slug.startsWith('az-gb-')) return 'uk';
	if (slug.startsWith('az-de-')) return 'de';
	if (slug.startsWith('az-it-')) return 'it';
	if (slug.startsWith('az-es-')) return 'es';
	if (slug.startsWith('az-nl-')) return 'nl';
	if (slug.startsWith('az-ca-')) return 'ca';
	if (slug.startsWith('az-us-')) return 'us';
	return null;
}

/** @type {Record<string, Partial<Record<string, string>>>} */
const GO_BY_ASIN = {};
for (const [slug, meta] of Object.entries(goTable.links || {})) {
	const m = /\/dp\/([A-Z0-9]{10})/i.exec(meta.url || '');
	if (!m) continue;
	const asin = m[1].toUpperCase();
	const mkt = mktFromSlug(slug);
	if (!mkt) continue;
	if (!GO_BY_ASIN[asin]) GO_BY_ASIN[asin] = {};
	if (!GO_BY_ASIN[asin][mkt]) GO_BY_ASIN[asin][mkt] = `/go/${slug}/`;
}

export function goLinkForAsin(asin, lang) {
	if (!asin) return null;
	const mkt = marketFromLang(lang);
	return GO_BY_ASIN[asin]?.[mkt] ?? GO_BY_ASIN[asin]?.fr ?? null;
}

export { marketFromLang };