import { EN_PAGES, DE_PAGES, findPair } from './i18n.mjs';
import { detectContentLang, isSameContentLang } from './maillageLocales.mjs';
import { humanizeUrlPath, isInvalidAnchorTitle, normalizeMaillageHref } from './maillagePageTitles.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { resolveRelatedThumbs } from './sidebarRelatedThumb';

function publicExists(urlPath) {
	const clean = urlPath.split('?')[0].replace(/^\//, '');
	try {
		return fs.existsSync(path.join(process.cwd(), 'public', clean));
	} catch {
		return false;
	}
}

const LOCALE_PAGES = { en: EN_PAGES, uk: EN_PAGES, ca: EN_PAGES, de: DE_PAGES };

/** Titre d’ancre dans la langue de la page (évite les titres FR sur /en/…). */
export function localizedMaillageTitle(href, pagePath, fallback) {
	const lang = detectContentLang(pagePath);
	if (lang === 'fr') return fallback;
	const list = LOCALE_PAGES[lang] ?? EN_PAGES;
	const normalized = normalizeMaillageHref(href);
	let hit = list.find((p) => normalizeMaillageHref(p.href) === normalized);
	if (hit?.title) return hit.title;
	const pair = findPair(normalized);
	if (pair) {
		const altHref = pair[lang] || pair.en;
		if (altHref) {
			hit = list.find((p) => normalizeMaillageHref(p.href) === normalizeMaillageHref(altHref));
			if (hit?.title) return hit.title;
		}
	}
	if (isInvalidAnchorTitle(fallback)) return humanizeUrlPath(normalized);
	if (/\b(Glossaire|domotique|Notre |Mini-ordinateur|Processeur|Voir le prix)\b/i.test(fallback)) {
		return humanizeUrlPath(normalized);
	}
	return fallback;
}

function slugThumb(href) {
	const slug = href.replace(/^\/|\/$/g, '').split('/').pop() || '';
	if (!slug) return '';
	const thumb = `/images/blog-thumbnails/${slug}.webp`;
	return publicExists(thumb) ? thumb : '';
}

function categoryThumbFallback(href) {
	const slugThumbPath = slugThumb(href);
	if (slugThumbPath) return slugThumbPath;
	if (href.startsWith('/en/smart-home/') || href.startsWith('/domotique/') || href.startsWith('/uk/smart-home/')) {
		return '/images/products/home-assistant-green.webp';
	}
	if (href.startsWith('/en/') || href.startsWith('/uk/') || href.startsWith('/ca/')) {
		return '/images/blog-thumbnails/mbot2-vs-cyberpi-comparatif.webp';
	}
	return '/images/blog-thumbnails/mbot-vs-mbot2-comparatif.webp';
}

/**
 * Cartes « À lire aussi » : même langue que la page, image obligatoire (fallback catégorie).
 */
export function pickIllustratedReadAlsoCards(rawLinks, pagePath, posts, domPosts, max = 3) {
	const pageLang = detectContentLang(pagePath);
	const byLang = rawLinks
		.filter((link) => link.href?.startsWith('/'))
		.map((link) => {
			const href = normalizeMaillageHref(link.href);
			let title = link.title;
			if (isInvalidAnchorTitle(title)) title = humanizeUrlPath(href);
			title = localizedMaillageTitle(href, pagePath, title);
			return { href, title };
		})
		.filter((link) => isSameContentLang(link.href, pagePath));

	let candidates = byLang.length ? byLang : rawLinks.map((link) => ({
		href: normalizeMaillageHref(link.href),
		title: localizedMaillageTitle(normalizeMaillageHref(link.href), pagePath, link.title),
	}));

	if (pageLang !== 'fr') {
		candidates = candidates.filter((l) => isSameContentLang(l.href, pagePath));
	}

	const resolved = resolveRelatedThumbs(candidates, pagePath, posts, domPosts);
	const out = [];
	const usedImgs = new Set();
	for (const card of resolved) {
		let imgSrc = card.imgSrc;
		if (!imgSrc || !publicExists(imgSrc)) {
			const fb = categoryThumbFallback(card.href);
			imgSrc = fb && publicExists(fb) ? fb : '';
		}
		if (!imgSrc) continue;
		if (usedImgs.has(imgSrc)) {
			const alt = slugThumb(card.href);
			if (alt && !usedImgs.has(alt)) imgSrc = alt;
		}
		if (usedImgs.has(imgSrc)) continue;
		usedImgs.add(imgSrc);
		out.push({ ...card, imgSrc });
		if (out.length >= max) break;
	}
	return out;
}