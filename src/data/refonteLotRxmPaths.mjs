import { LOT_L02_RXM_PATHS } from './lotL02RxmPaths.mjs';
import { LOT_L04_RXM_PATHS } from './lotL04RxmPaths.mjs';

/** Union des lots refonte rxm (L02, L04, …). */
export const REFONTE_LOT_RXM_PATHS = new Set([...LOT_L02_RXM_PATHS, ...LOT_L04_RXM_PATHS]);

/** Dernier segment d’URL pour rehypeRxmProseSections. */
export const REFONTE_LOT_RXM_SLUGS = new Set(
	[...REFONTE_LOT_RXM_PATHS].map((urlPath) => {
		const tail = urlPath.replace(/^\/|\/$/g, '').split('/').pop() || '';
		return tail;
	}).filter(Boolean),
);