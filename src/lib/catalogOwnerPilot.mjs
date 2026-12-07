import { CATALOG_PILOT_FR_SLUGS } from './articleRefonte.mjs';

/** Pages pilotes : corps validé owner (full6 / homey7). */
export const OWNER_BUNDLE_BY_SLUG = {
	'robot-enfant-4-ans': 'full6',
	'test-homey-pro-deballage-installation': 'homey7',
};

export function ownerBundleForSlug(slug) {
	if (slug && OWNER_BUNDLE_BY_SLUG[slug]) return OWNER_BUNDLE_BY_SLUG[slug];
	return null;
}

export function slugFromPathname(pathname) {
	const parts = String(pathname || '')
		.replace(/^\/site_vitrine\/robot_educatif/, '')
		.replace(/\/$/, '')
		.split('/')
		.filter(Boolean);
	return parts[parts.length - 1] || '';
}

export function isCatalogOwnerPilot({ slug, pathname } = {}) {
	const s = slug || slugFromPathname(pathname);
	return s && OWNER_BUNDLE_BY_SLUG[s] != null;
}