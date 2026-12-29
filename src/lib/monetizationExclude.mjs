import { normalizePath } from './gscIntentPages.mjs';
import { NVME_PI5_ARTICLE_PATHS } from './nvmePi5ArticlePaths.mjs';
import { MBOT2_SERIES_PATHS } from '../data/mbot2Series.mjs';

/** Pages institutionnelles / baisses de prix — pas d’injection automatique de cartes affiliées (manifeste re-audit bb38646b). */
const EXCLUDED = new Set([
	'/annoncer/',
	'/baisses-de-prix/',
	'/baisses-de-prix/comment-nous-mesurons/',
	'/ca/advertise/',
	'/ca/partnership/',
	'/ca/price-drops/',
	'/ca/price-drops/how-we-measure/',
	'/de/impressum/',
	'/de/preissenkungen/',
	'/de/preissenkungen/wie-wir-messen/',
	'/de/smart-home/preissenkungen/',
	'/de/werbung/',
	'/en/advertise/',
	'/en/partnership/',
	'/en/price-drops/',
	'/en/price-drops/how-we-measure/',
	'/es/anunciar/',
	'/es/colaboracion/',
	'/es/rebajas-precios/',
	'/es/rebajas-precios/como-medimos/',
	'/fr-ca/annoncer/',
	'/fr-ca/baisses-de-prix/',
	'/fr-ca/baisses-de-prix/comment-nous-mesurons/',
	'/fr-ca/partenaire/',
	'/gestion-des-cookies/',
	'/it/annunciare/',
	'/it/collaborazione/',
	'/it/ribassi-prezzi/',
	'/it/ribassi-prezzi/come-misuriamo/',
	'/mentions-legales/',
	'/nl/adverteren/',
	'/nl/aanbiedingen/',
	'/nl/partnership/',
	'/nl/prijsdalingen/',
	'/nl/prijsdalingen/hoe-we-meten/',
	'/partenaire/',
	'/politique-de-confidentialite/',
	'/uk/advertise/',
	'/uk/partnership/',
	'/uk/price-drops/',
	'/uk/price-drops/how-we-measure/',
	...NVME_PI5_ARTICLE_PATHS,
	// Série mBot2 : carte produit dédiée dans Mbot2Series.
	...MBOT2_SERIES_PATHS,
]);

export function isMonetizationExcluded(pathname) {
	return EXCLUDED.has(normalizePath(pathname));
}