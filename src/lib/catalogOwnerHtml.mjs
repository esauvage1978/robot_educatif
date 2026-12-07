import fs from 'node:fs';
import path from 'node:path';
const OWNER_DIR = path.join(process.cwd(), 'src/catalog-owner');

function depthFromPathname(pathname) {
	const p = String(pathname || '')
		.replace(/^\/site_vitrine\/robot_educatif/, '')
		.replace(/^\//, '')
		.replace(/\/$/, '');
	if (!p) return 0;
	return p.split('/').filter(Boolean).length;
}

/** Préfixe relatif vers la racine du site (dist) — identique au build Astro. */
export function relativeRootPrefix(pathname) {
	const depth = depthFromPathname(pathname);
	if (depth <= 0) return './';
	return `${'../'.repeat(depth)}`;
}

function readPart(bundle, part) {
	const file = path.join(OWNER_DIR, `${bundle}-${part}.html`);
	if (!fs.existsSync(file)) return '';
	return fs.readFileSync(file, 'utf8');
}

/**
 * Réécriture des URLs owner (racine absolue) pour le dist statique.
 * @param {string} html
 * @param {string} pathname
 */
export function rewriteOwnerHtml(html, pathname) {
	if (!html) return '';
	const prefix = relativeRootPrefix(pathname);
	let out = html;
	// Root-absolute internal links and assets → ../…
	out = out.replace(/\b(href|src)="\/(images|go|domotique|robot-enfant|categorie|pinterest|favicon|rss\.xml|sitemap[^"]*)"/g, `$1="${prefix}$2"`);
	out = out.replace(/\b(href|src)="\/([^":?#][^"]*)"/g, (m, attr, rest) => {
		if (/^(https?:|mailto:|tel:|#)/.test(rest)) return m;
		if (rest.startsWith('en/') || rest.startsWith('de/') || rest.startsWith('domotique/') || rest.includes('/')) {
			return `${attr}="${prefix}${rest}"`;
		}
		return `${attr}="${prefix}${rest}"`;
	});
	out = out.replace(/href="\/"/g, `href="${prefix}"`);
	out = out.replace(/#ti-/g, '#rxc-ti-');
	// Retire attributs build owner (astro cid)
	out = out.replace(/\s+data-astro-[a-z0-9-]+="[^"]*"/gi, '');
	return out;
}

const PART_NAMES = new Set(['main', 'engage', 'poster', 'breadcrumb', 'footer', 'toc']);

export function ownerHtmlPart(bundle, part, pathname) {
	if (!PART_NAMES.has(part)) return '';
	return rewriteOwnerHtml(readPart(bundle, part), pathname);
}

export function parseOwnerTocItems(bundle) {
	const raw = readPart(bundle, 'toc');
	const items = [];
	for (const m of raw.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)) {
		items.push({ href: m[1], label: m[2].trim() });
	}
	return items;
}

export function loadOwnerHotfixCss(bundle) {
	const full = fs.readFileSync(path.join(OWNER_DIR, 'hotfix-full.css'), 'utf8');
	if (bundle === 'homey7') {
		const homey = fs.readFileSync(path.join(OWNER_DIR, 'hotfix-homey.css'), 'utf8');
		return `${full}\n${homey}`;
	}
	return full;
}

export function loadOwnerSprite() {
	return fs.readFileSync(path.join(OWNER_DIR, 'rxc-sprite.svg'), 'utf8');
}