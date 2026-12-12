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
	const illustrationWebp = `/images/illustrations/${frSlug}.webp`;
	if (publicExists(illustrationWebp)) {
		return { src: withImageVersion(illustrationWebp), alt: title, real: true };
	}
	// Ne pas réutiliser les vignettes blog : titres FR incrustés (illisibles hors /fr/).
	return null;
}