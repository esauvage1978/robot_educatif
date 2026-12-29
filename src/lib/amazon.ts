import { AMAZON_AFFILIATE_TAG } from '../consts';
import { amazonDpUrl, amazonStorefrontUrl } from './amazonMarket.mjs';
import { buildSearchAsinIndex, isGenericPythonBookQuery, resolveSearchQuery } from './amazonSearchResolve.mjs';

export { AMAZON_AFFILIATE_TAG };

let _searchIndex: ReturnType<typeof buildSearchAsinIndex> | undefined;

function searchIndex() {
	if (!_searchIndex) _searchIndex = buildSearchAsinIndex();
	return _searchIndex;
}

/** Recherche Amazon.fr : résout en fiche /dp/ASIN et lien /go/ quand possible. */
export function amazonSearchUrl(keywords: string): string {
	if (!keywords || isGenericPythonBookQuery(keywords)) return amazonStorefrontUrl('fr');
	const asin = resolveSearchQuery(keywords, searchIndex());
	if (asin) return amazonDpUrl(asin, 'fr');
	return amazonStorefrontUrl('fr');
}

/**
 * Génère une URL produit Amazon.fr avec ASIN ou une recherche si ASIN absent.
 * @param asin - L'ASIN du produit (ex: "B07XR98YYQ") ou null
 * @param searchQuery - Mots-clés de recherche si pas d'ASIN
 */
export function amazonProductUrl(asin: string | null, searchQuery?: string): string {
	if (asin) {
		return amazonDpUrl(asin, 'fr');
	}
	if (searchQuery) {
		return amazonSearchUrl(searchQuery);
	}
	return amazonStorefrontUrl('fr');
}

const hasAffiliateTag = (url: string) =>
	/[?&]tag=/.test(url) || url.includes(`tag%3D${encodeURIComponent(AMAZON_AFFILIATE_TAG)}`);

/**
 * Ajoute le paramètre `tag` affilié aux liens amazon.fr / amzn.to s'il manque.
 * (Les liens courts amzn.to acceptent en général `?tag=…` en redirection.)
 */
export function affiliateAmazonUrl(url: string): string {
	const trimmed = url.trim();
	if (!trimmed.includes('amazon.') && !trimmed.includes('amzn.to')) return trimmed;
	if (hasAffiliateTag(trimmed)) return trimmed;
	return trimmed.includes('?') ? `${trimmed}&tag=${AMAZON_AFFILIATE_TAG}` : `${trimmed}?tag=${AMAZON_AFFILIATE_TAG}`;
}