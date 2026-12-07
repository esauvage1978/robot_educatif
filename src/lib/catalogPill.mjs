import { isCatalogPilot } from './articleRefonte.mjs';

function norm(pathname = '') {
	return pathname.replace(/^\/site_vitrine\/robot_educatif/, '');
}

export function catalogHideBlockInnerTitle(pathname = '') {
	return isCatalogPilot({ pathname: norm(pathname) });
}

/** Pilules .st émises par les blocs MDX domotique (le guide les pose dans le layout). */
export function catalogEmitBlockPill(pathname = '') {
	const p = norm(pathname);
	return isCatalogPilot({ pathname: p }) && p.includes('/domotique/');
}

/** Défauts catalogue pour les titres de blocs article (pilotes FR). */
/** Ancres validées owner (homey7 / full6). */
export function catalogBlockAnchor(kind) {
	const map = {
		answer: 'blk-answer-title',
		tested: 'cat-produit',
		inbox: 'cat-boite',
		buy: 'cat-acheter-a-part',
		gallery: 'le-deballage',
		steps: 'cat-installation',
		faq: 'cat-faq',
		takeaways: 'cat-retenir',
		next: 'cat-suite',
	};
	return map[kind] || undefined;
}

export const CATALOG_PILL_DEFAULTS = {
	answer: { variant: 'y', icon: 'ti-watch' },
	tested: { variant: 'v', icon: 'ti-target' },
	inbox: { variant: 'bx', icon: 'ti-box' },
	buy: { variant: 'v', icon: 'ti-box' },
	protocols: { variant: 'v', icon: 'ti-target' },
	steps: { variant: 'v', icon: 'ti-target' },
	gallery: { variant: 'v', icon: 'ti-box' },
	trouble: { variant: 'v', icon: 'ti-chat' },
	faq: { variant: 'fq', icon: 'ti-faq' },
	takeaways: { variant: 'y', icon: 'ti-watch' },
	next: { variant: 'v', icon: 'ti-robot' },
	prose: { variant: 'v', icon: 'ti-target' },
};