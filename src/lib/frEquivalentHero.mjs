import fs from 'node:fs';
import path from 'node:path';
import { getIllustration } from './illustration';
import { withImageVersion } from './imageVersion';

function publicExists(urlPath) {
	const clean = urlPath.split('?')[0].replace(/^\//, '');
	try {
		return fs.existsSync(path.join(process.cwd(), 'public', clean));
	} catch {
		return false;
	}
}

/** Vignette FR / illustration pour un article traduit sans hero dédié. */
export function heroFromFrenchSlug(frSlug, title) {
	if (!frSlug) return null;
	const ill = getIllustration(frSlug);
	if (ill && publicExists(ill.src)) {
		return { src: withImageVersion(ill.src), alt: ill.alt || title, real: !ill.alt };
	}
	const webp = `/images/blog-thumbnails/${frSlug}.webp`;
	const png = `/images/blog-thumbnails/${frSlug}.png`;
	const src = publicExists(webp) ? webp : publicExists(png) ? png : null;
	if (!src) return null;
	return { src: withImageVersion(src), alt: title, real: true };
}