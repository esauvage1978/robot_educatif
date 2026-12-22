/**
 * Ids go-table volontairement en URL /s?k= (audit partenaires 2026-12-12 + cas historiques).
 * apply-go-table-search-dp ne doit ni convertir ni supprimer ces entrées.
 */
export const KEEP_SEARCH_IDS = new Set([
	'az-de-a088cd7919',
	'az-es-1bf9950098',
	// Audit A — codes réinjectés depuis l’historique git
	'az-de-06cde53fe7',
	'az-de-a693911536',
	'az-es-337221a3e8',
	'az-es-4684743b04',
	'az-es-65e610f516',
	'az-es-9d5471b875',
	'az-fr-15efa3f318',
	'az-fr-204b5d4af8',
	'az-fr-3564f16787',
	'az-fr-373b67c1cf',
	'az-fr-649f8f9ae5',
	'az-fr-7228657cbb',
	'az-fr-7fea9543ad',
	'az-it-37cd0256df',
	'az-it-544bd1b424',
	'az-it-d25a16c0d2',
	'az-fr-4439507705',
	'az-fr-fae94acf84',
	// Heatzy Pilote Pro (recherche Amazon par marché)
	'az-ca-90067954a3',
	'az-de-0ae612aaec',
	'az-es-bbfa63a052',
	'az-fr-5ce2e26cc1',
	'az-gb-6fe3d1a426',
	'az-it-6c698728b6',
	'az-nl-ca6792aace',
	'az-us-78edf23d5b',
	// Configurateur kit classe (recherches Amazon Makeblock / consommables)
	'az-fr-030f5ab636',
	'az-fr-18bfe832cb',
	'az-fr-3c7a52e402',
	'az-fr-9ae03c9c6f',
	'az-fr-a3263ea38a',
	'az-fr-a911cf30d9',
	'az-fr-b826bc7566',
	'az-fr-f65a12f6f9',
	// Abacus ES (Awin) — pages robot programmable ES
	'aw-34819-e454838830',
]);