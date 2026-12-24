/**
 * Règles RewriteRule partenaires (301) — servent de source pour public/.htaccess
 * sans pages stub Astro (meta-refresh).
 */
import { redirectsPartenairesRetires } from './partenairesRetiresRedirects.mjs';
import { redirectsPartenairesVersMarche } from './partenairesMarcheRedirects.mjs';
import { PREFIX } from './site.mjs';

const AOSU_DA_SLUG = 'aosu-da';
const AOSU_SLUG = 'aosu';

function stripLeadingSlash(path) {
	return path.replace(/^\//, '').replace(/\/$/, '');
}

/** @returns {string[]} lignes RewriteRule (sans RewriteEngine). */
export function partnerRedirectHtaccessRules() {
	const rules = new Map();

	const add = (fromPath, toPath) => {
		const from = stripLeadingSlash(fromPath);
		const to = stripLeadingSlash(toPath);
		if (!from || from === to) return;
		rules.set(from, to);
	};

	for (const [from, to] of Object.entries(redirectsPartenairesRetires())) add(from, to);
	for (const [from, to] of Object.entries(redirectsPartenairesVersMarche())) add(from, to);

	for (const hub of Object.values(PREFIX)) {
		add(`${hub}${AOSU_DA_SLUG}/`, `${hub}${AOSU_SLUG}/`);
	}
	add('/uk/partners/aosu-da/', '/uk/partners/aosu/');
	add('/ca/partners/aosu-da/', '/ca/partners/aosu/');

	const lines = [];
	for (const [from, to] of [...rules.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
		lines.push(`RewriteRule ^${from}/?$ /${to}/ [R=301,L,NC]`);
	}
	return lines;
}