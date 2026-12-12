/**
 * Sur pages rxm avec conclusion éditoriale : carte RxmConclusionPick dans la carte blanche,
 * pas dans un bloc GscIntent séparé avant la pastille.
 */
export function rxmEmbeddedConclusionPick({ rxmVisual, gscIntent, hasEditorialConclusion }) {
	if (!rxmVisual || !gscIntent || gscIntent.skipInjectConclusion || !hasEditorialConclusion) {
		return null;
	}
	const c = gscIntent.conclusion;
	if (!c?.id) return null;
	return {
		productId: c.id,
		badge: c.badge || '',
		lang: gscIntent.locale,
		market: gscIntent.market,
	};
}

export function showGscIntentConclusionCta({ rxmVisual, gscIntent, hasEditorialConclusion }) {
	if (!gscIntent || gscIntent.skipInjectConclusion) return false;
	if (rxmVisual && hasEditorialConclusion && gscIntent.conclusion?.id) return false;
	return true;
}