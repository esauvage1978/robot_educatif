/**
 * Cartes « guides publiés » du hub : paires i18n + domotiqueI18n, métadonnées et couvertures par langue.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { existsSync } from 'node:fs';
import { DOMOTIQUE_SLUGS, domotiquePath, frDomotiquePath } from '../../lib/domotiqueI18n.mjs';
import { LANG_PAIRS, expandLangPair } from '../../lib/i18n.mjs';
import { titleFromSource } from '../../lib/maillagePageTitles.mjs';
import { DEBUTER_GUIDE_INTERNAL_REPLACEMENTS } from '../../lib/debuterGuideRedirectPaths.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const REDIRECT_FROM = new Set(
	DEBUTER_GUIDE_INTERNAL_REPLACEMENTS.map(([from]) => normHref(from)),
);

/** Pages outils / index, pas des articles « guide publié ». */
const FR_BLOCKLIST = [
	'/domotique/',
	'/domotique/rubrique/',
	'/domotique/code-erreur/',
	'/domotique/configurateur-projet-domotique/',
	'/domotique/simulateur-couverture-zigbee/',
	'/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/',
	'/domotique/matrice-protocoles-hubs-domotique/',
	'/domotique/diagnostic-par-symptome/',
	'/domotique/tableau-raspberry-hat/',
	'/domotique/codes-erreurs-depannage-zigbee-home-assistant-shelly/',
	'/domotique/pieces-detachees-capteurs-compatibles-moins-cher/',
	'/domotique/glossaire-domotique/',
	'/domotique/100-projets-domotique-utiles-2026/',
	'/domotique/automatiser-porte-garage-homey/',
];

function normHref(h) {
	if (!h || typeof h !== 'string') return '';
	let s = h.trim();
	if (!s.startsWith('/')) s = `/${s}`;
	if (!s.endsWith('/')) s = `${s}/`;
	return s;
}

/** @param {Date | string | undefined} d */
function safePubDate(d) {
	if (!d) return new Date(0);
	const x = d instanceof Date ? d : new Date(d);
	return Number.isNaN(x.getTime()) ? new Date(0) : x;
}

function isPublishedFrGuide(pathFr) {
	const p = normHref(pathFr);
	if (!p.startsWith('/domotique/')) return false;
	if (REDIRECT_FROM.has(p)) return false;
	for (const blocked of FR_BLOCKLIST) {
		if (p === blocked || (p.startsWith(blocked) && blocked !== '/domotique/')) return false;
	}
	if (p === '/domotique/') return false;
	return true;
}

/** @param {Record<string, string>} pair @param {string} lang */
function hrefForLang(pair, lang) {
	const ex = expandLangPair(pair);
	if (lang === 'fr') return ex.fr || null;
	return ex[lang] || null;
}

function resolveSourceFile(href) {
	const p = normHref(href);
	if (p.startsWith('/domotique/')) {
		const slug = p.replace(/^\/domotique\/|\/$/g, '');
		const base = path.join(ROOT, 'src/content/domotique', slug);
		for (const ext of ['.mdx', '.md']) {
			if (fs.existsSync(base + ext)) return base + ext;
		}
		return null;
	}
	const rel = p.replace(/^\//, '').replace(/\/$/, '');
	const base = path.join(ROOT, 'src/pages', rel);
	for (const ext of ['.mdx', '.md', '.astro']) {
		if (fs.existsSync(base + ext)) return base + ext;
	}
	return null;
}

/** Vignettes avec texte incrusté (titres générés) — on évite sur le hub. */
function isIncrustedTextCover(pathStr) {
	if (!pathStr || typeof pathStr !== 'string') return true;
	const bare = pathStr.split('?')[0];
	if (!bare.startsWith('/images/')) return true;
	if (bare.includes('/images/blog-thumbnails/')) return true;
	if (bare.includes('domotique-hub.png')) return true;
	return false;
}

function publicImageOk(pathStr) {
	if (!pathStr || typeof pathStr !== 'string') return false;
	const bare = pathStr.split('?')[0];
	if (!bare.startsWith('/')) return false;
	return existsSync(path.join(ROOT, 'public', bare.replace(/^\//, '')));
}

/** @param {string | undefined} rawPath */
function normalizeCoverPath(rawPath) {
	if (!rawPath || typeof rawPath !== 'string') return null;
	const trimmed = rawPath.trim();
	if (!trimmed.startsWith('/')) return null;
	const bare = trimmed.split('?')[0];
	if (isIncrustedTextCover(bare)) return null;
	if (!publicImageOk(bare)) return null;
	return bare;
}

/** @param {string | null | undefined} filePath */
function heroFromFile(filePath) {
	if (!filePath) return null;
	const raw = fs.readFileSync(filePath, 'utf8');
	if (filePath.endsWith('.mdx') || filePath.endsWith('.md')) {
		try {
			const fm = matter(raw);
			for (const key of ['heroImage', 'image', 'ogImage', 'thumbnail', 'cover']) {
				const cover = normalizeCoverPath(fm.data?.[key]);
				if (cover) return cover;
			}
		} catch {
			/* ignore */
		}
	}
	return null;
}

/**
 * @param {string} href
 * @param {string} frHref
 * @param {import('astro:content').CollectionEntry<'domotique'>['data'] | undefined} frCol
 */
export function hubGuideCoverFor(href, frHref, frCol) {
	const local = heroFromFile(resolveSourceFile(href));
	if (local) return local;
	const frFile = heroFromFile(resolveSourceFile(frHref));
	if (frFile) return frFile;
	if (frCol?.heroImage) {
		const fromCol = normalizeCoverPath(String(frCol.heroImage));
		if (fromCol) return fromCol;
	}
	if (frCol?.image) {
		const fromCol = normalizeCoverPath(String(frCol.image));
		if (fromCol) return fromCol;
	}
	return null;
}

/**
 * @param {string} href
 * @param {import('astro:content').CollectionEntry<'domotique'>['data'] | undefined} frCol
 * @param {boolean} isFrDomotiqueContent
 */
function metaForPage(href, frCol, isFrDomotiqueContent) {
	const file = resolveSourceFile(href);
	let title = '';
	let desc = '';
	let pubDate = frCol?.pubDate ? new Date(frCol.pubDate) : new Date('2020-01-01');
	if (file) {
		const raw = fs.readFileSync(file, 'utf8');
		title = titleFromSource(href, raw);
		if (file.endsWith('.mdx') || file.endsWith('.md')) {
			try {
				const fm = matter(raw);
				if (fm.data?.description) desc = String(fm.data.description).trim();
				if (fm.data?.pubDate) pubDate = new Date(fm.data.pubDate);
				else if (fm.data?.updatedDate) pubDate = new Date(fm.data.updatedDate);
				else if (fm.data?.updated) pubDate = new Date(fm.data.updated);
			} catch {
				/* frontmatter optionnel */
			}
		}
	}
	if (isFrDomotiqueContent && frCol) {
		title = frCol.title;
		desc = frCol.description || desc;
		pubDate = frCol.pubDate;
	}
	return { title: title.trim(), desc: desc.trim(), pubDate };
}

const MAX_GUIDES = 9;

/** @param {import('astro:content').CollectionEntry<'domotique'>[]} collectionPosts @param {string} lang @param {Set<string>} excludeHrefs @param {number} [limit] */
export function hubGuideCardsForLang(collectionPosts, lang, excludeHrefs, limit = MAX_GUIDES) {
	/** @type {Map<string, import('astro:content').CollectionEntry<'domotique'>['data']>} */
	const byFrSlug = new Map();
	for (const post of collectionPosts) {
		byFrSlug.set(post.id.replace(/\.mdx?$/, ''), post.data);
	}

	const seenFr = new Set();
	/** @type {Array<{href: string, label: string, desc: string, pubDate: Date, image: string | null}>} */
	const rows = [];

	const pushRow = (frHref, href) => {
		const h = normHref(href);
		const fr = normHref(frHref);
		if (excludeHrefs.has(h)) return;
		const frSlug = fr.replace(/^\/domotique\/|\/$/g, '');
		const frCol = byFrSlug.get(frSlug);
		const isFrContent = h.startsWith('/domotique/');
		const meta = metaForPage(h, frCol, isFrContent);
		if (!meta.title || !meta.desc) return;
		const image = hubGuideCoverFor(h, fr, frCol);
		if (!image) return;
		const pubDate = frCol?.pubDate ? safePubDate(frCol.pubDate) : safePubDate(meta.pubDate);
		rows.push({ href: h, label: meta.title, desc: meta.desc, pubDate, image });
	};

	for (const pair of LANG_PAIRS) {
		if (!pair?.fr || !isPublishedFrGuide(pair.fr)) continue;
		const fr = normHref(pair.fr);
		if (seenFr.has(fr)) continue;
		seenFr.add(fr);
		const href = hrefForLang(pair, lang);
		if (!href) continue;
		pushRow(fr, href);
	}

	for (const frSlug of Object.keys(DOMOTIQUE_SLUGS)) {
		const fr = frDomotiquePath(frSlug);
		if (seenFr.has(fr) || !isPublishedFrGuide(fr)) continue;
		const href = lang === 'fr' ? fr : domotiquePath(lang, frSlug);
		if (!href) continue;
		seenFr.add(fr);
		pushRow(fr, href);
	}

	if (lang === 'fr') {
		for (const [slug, data] of byFrSlug) {
			const h = `/domotique/${slug}/`;
			if (seenFr.has(h) || excludeHrefs.has(h) || !isPublishedFrGuide(h)) continue;
			if (!data.title || !data.description) continue;
			const image = hubGuideCoverFor(h, h, data);
			if (!image) continue;
			rows.push({
				href: h,
				label: data.title,
				desc: String(data.description).trim(),
				pubDate: safePubDate(data.pubDate),
				image,
			});
		}
	}

	rows.sort(
		(a, b) =>
			b.pubDate.getTime() - a.pubDate.getTime() ||
			a.label.localeCompare(b.label, lang === 'fr' ? 'fr' : 'en'),
	);

	const seenCovers = new Set();
	/** @type {typeof rows} */
	const unique = [];
	for (const row of rows) {
		const key = row.image;
		if (seenCovers.has(key)) continue;
		seenCovers.add(key);
		unique.push(row);
		if (unique.length >= Math.min(limit, MAX_GUIDES)) break;
	}

	return unique.map(({ href, label, desc, image }) => ({ href, label, desc, image }));
}