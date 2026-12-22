/**
 * Titres document par marché (miroirs UK/CA, fr-ca) — évite doublons Bing entre locales.
 */
const PAGE_TITLE_MAX = 65;

const MARKET_SUFFIX = {
	uk: ' — UK',
	ca: ' — Canada',
	'fr-ca': ' — Québec',
};

const ALREADY_MARKED =
	/\((?:UK|Canada|Québec|Quebec|FR)\)|(?:—|–|-)\s*(?:UK|Canada|Royaume-Uni|Québec|Quebec)\b/i;

/** @param {string} title */
function normalize(text) {
	return (text || '').replace(/\s+/g, ' ').trim();
}

/** @param {string} text @param {number} maxLen */
function truncateAtWord(text, maxLen) {
	if (text.length <= maxLen) return text;
	let cut = text.slice(0, maxLen);
	const lastSpace = cut.lastIndexOf(' ');
	if (lastSpace > maxLen - 20) cut = cut.slice(0, lastSpace);
	return cut.replace(/[\s,.;:!—–\-|/(«"']+$/u, '').trim();
}

const TRAILING_MARKET_SUFFIX =
	/\s+(?:—|–|-)\s*(?:UK|Canada|Royaume-Uni|Québec|Quebec)(?:\s*\(FR\))?\s*$/i;

/**
 * @param {string} rawTitle
 * @param {'uk' | 'ca' | 'fr-ca' | null | undefined} market
 */
export function disambiguateMarketTitle(rawTitle, market) {
	if (!market) return normalize(rawTitle);
	const title = normalize(rawTitle).replace(TRAILING_MARKET_SUFFIX, '').trim();
	if (!title) return normalize(rawTitle);
	const suffix = MARKET_SUFFIX[market];
	if (!suffix) return title;
	const room = PAGE_TITLE_MAX - suffix.length;
	const base = title.length > room ? truncateAtWord(title, room) : title;
	return `${base}${suffix}`;
}

export const PAGE_TITLE_MIN_BING = 35;

/**
 * Enrichit les titres trop courts pour Bing (cible ~45–60 car.) sans keyword stuffing.
 * @param {string} title
 * @param {{ description?: string; h1?: string; minLen?: number }} [ctx]
 */
export function enrichShortPageTitle(title, ctx = {}) {
	const minLen = ctx.minLen ?? PAGE_TITLE_MIN_BING;
	let t = normalize(title);
	if (t.length >= minLen) return t;

	const h1 = normalize(ctx.h1);
	if (h1 && h1.length > t.length + 8 && !/^accueil$/i.test(h1)) {
		const candidate =
			t.length < 12 ? truncateAtWord(h1, PAGE_TITLE_MAX) : truncateAtWord(`${t} — ${h1}`, PAGE_TITLE_MAX);
		if (candidate.length >= minLen) return candidate;
	}

	const desc = normalize(ctx.description || '');
	if (desc.length > 20) {
		const snippet = truncateAtWord(desc.replace(/\s*\.\s*$/, ''), 48);
		const candidate = truncateAtWord(t.length < 10 ? snippet : `${t} — ${snippet}`, PAGE_TITLE_MAX);
		if (candidate.length >= minLen) return candidate;
	}

	return t;
}

/**
 * @param {string} html
 * @param {'uk' | 'ca' | 'fr-ca'} market
 */
export function patchMarketTitleInHtml(html, market) {
	const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	if (!m) return html;
	const oldTitle = normalize(m[1].replace(/<[^>]+>/g, ''));
	let nextTitle = enrichShortPageTitle(disambiguateMarketTitle(oldTitle, market), {
		description: (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1],
		h1: (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, ''),
	});
	if (nextTitle === oldTitle) return html;

	const esc = (s) =>
		s
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;');

	let out = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${esc(nextTitle)}</title>`);
	const attrs = ['name="title"', 'property="og:title"', 'name="twitter:title"'];
	for (const attr of attrs) {
		const re = new RegExp(`(<meta[^>]+${attr}[^>]+content=)(["'])([^"']*)(\\2)`, 'i');
		out = out.replace(re, `$1$2${esc(nextTitle)}$4`);
		const re2 = new RegExp(`(<meta[^>]+content=)(["'])([^"']*)(\\2)([^>]+${attr}[^>]*>)`, 'i');
		out = out.replace(re2, `$1$2${esc(nextTitle)}$4$5`);
	}
	return out;
}