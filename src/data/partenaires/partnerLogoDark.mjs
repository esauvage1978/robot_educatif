import data from './partnerLogoDark.json' with { type: 'json' };

const SLUGS = new Set(data.slugs || []);

/** Logo sur fond clair : boîte navy sur le hub partenaires. */
export function logoSurFondSombre({ slug, groupe, src }) {
	const base = src ? src.split('/').pop().replace(/\.[^.]+$/, '') : '';
	if (slug && SLUGS.has(slug)) return true;
	if (groupe && SLUGS.has(groupe)) return true;
	if (base && SLUGS.has(base)) return true;
	return false;
}