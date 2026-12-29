import { domotiquePath } from '../../lib/domotiqueI18n.mjs';

/**
 * Cartes « guides récents » depuis la collection domotique (slug FR + traductions connues).
 * @param {import('astro:content').CollectionEntry<'domotique'>[]} posts
 * @param {string} lang
 * @param {Set<string>} excludeHrefs
 * @param {number} [limit]
 */
export function latestDomotiqueHubGuideCards(posts, lang, excludeHrefs, limit = 6) {
	const sorted = [...posts].sort(
		(a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.data.title.localeCompare(b.data.title, 'fr'),
	);
	/** @type {Array<{href: string, label: string, desc?: string}>} */
	const cards = [];
	const seen = new Set(excludeHrefs);

	for (const post of sorted) {
		if (cards.length >= limit) break;
		const frSlug = post.id.replace(/\.mdx?$/, '');
		let href = lang === 'fr' ? `/domotique/${frSlug}/` : domotiquePath(lang, frSlug);
		if (!href) continue;
		if (seen.has(href)) continue;
		seen.add(href);
		cards.push({
			href,
			label: post.data.title,
			desc: post.data.description,
		});
	}
	return cards;
}