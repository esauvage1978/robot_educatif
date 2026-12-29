/**
 * Cartes « guides publiés » du hub : paires i18n + collection domotique FR.
 * Titres/descriptions lus sur la page dans la langue cible (fichier source).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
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
		if (p === blocked || p.startsWith(blocked) && blocked !== '/domotique/') return false;
	}
	if (p === '/domotique/') return false;
	return true;
}

/** @param {Record<string, string>} pair @param {string} lang */
function hrefForLang(pair, lang) {
	const ex = expandLangPair(pair);
	if (lang === 'fr') return ex.fr;
	if (lang === 'nl') return ex.nl || ex.en || ex.de || null;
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

/**
 * @param {string} href
 * @param {import('astro:content').CollectionEntry<'domotique'>['data'] | undefined} frCol
 */
function metaForPage(href, frCol) {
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
				/* frontmatter optionnel sur certains brouillons */
			}
		}
	}
	if (href.startsWith('/domotique/') && frCol) {
		title = frCol.title;
		desc = frCol.description || desc;
		pubDate = frCol.pubDate;
	}
	return { title: title.trim(), desc, pubDate };
}

/** @param {import('astro:content').CollectionEntry<'domotique'>[]} collectionPosts @param {string} lang @param {Set<string>} excludeHrefs @param {number} limit */
export function hubGuideCardsForLang(collectionPosts, lang, excludeHrefs, limit = 12) {
	/** @type {Map<string, import('astro:content').CollectionEntry<'domotique'>['data']>} */
	const byFrSlug = new Map();
	for (const post of collectionPosts) {
		byFrSlug.set(post.id.replace(/\.mdx?$/, ''), post.data);
	}

	const seenFr = new Set();
	/** @type {Array<{href: string, label: string, desc?: string, pubDate: Date}>} */
	const rows = [];

	for (const pair of LANG_PAIRS) {
		if (!pair?.fr || !isPublishedFrGuide(pair.fr)) continue;
		const fr = normHref(pair.fr);
		if (seenFr.has(fr)) continue;
		seenFr.add(fr);

		const href = hrefForLang(pair, lang);
		if (!href) continue;
		const h = normHref(href);
		if (excludeHrefs.has(h)) continue;

		const frSlug = fr.replace(/^\/domotique\/|\/$/g, '');
		const frCol = byFrSlug.get(frSlug);
		const meta = metaForPage(h, frCol);
		if (!meta.title) continue;
		const pubDate = frCol?.pubDate ? safePubDate(frCol.pubDate) : safePubDate(meta.pubDate);
		rows.push({ href: h, label: meta.title, desc: meta.desc || undefined, pubDate });
	}

	for (const frSlug of Object.keys(DOMOTIQUE_SLUGS)) {
		const fr = frDomotiquePath(frSlug);
		if (seenFr.has(fr) || !isPublishedFrGuide(fr)) continue;
		const href =
			lang === 'fr' ? fr : domotiquePath(lang, frSlug) || domotiquePath('en', frSlug) || null;
		if (!href) continue;
		seenFr.add(fr);
		const h = normHref(href);
		if (excludeHrefs.has(h)) continue;
		const frCol = byFrSlug.get(frSlug);
		const meta = metaForPage(h, frCol);
		if (!meta.title) continue;
		const pubDate = frCol?.pubDate ? safePubDate(frCol.pubDate) : safePubDate(meta.pubDate);
		rows.push({ href: h, label: meta.title, desc: meta.desc || undefined, pubDate });
	}

	if (lang === 'fr') {
		for (const [slug, data] of byFrSlug) {
			const h = `/domotique/${slug}/`;
			if (seenFr.has(h) || excludeHrefs.has(h) || !isPublishedFrGuide(h)) continue;
			rows.push({
				href: h,
				label: data.title,
				desc: data.description,
				pubDate: safePubDate(data.pubDate),
			});
		}
	}

	rows.sort(
		(a, b) =>
			b.pubDate.getTime() - a.pubDate.getTime() ||
			a.label.localeCompare(b.label, lang === 'fr' ? 'fr' : 'en'),
	);
	const out = rows.slice(0, limit);
	return out.map(({ href, label, desc }) => ({ href, label, desc }));
}

/** Secours si aucune paire ne matche (ne doit pas arriver en prod). */
export function fallbackHubGuideCards(lang) {
	const fallbacks = {
		fr: [
			{ href: '/domotique/debuter-domotique-par-ou-commencer/', label: 'Par où commencer en domotique' },
			{ href: '/domotique/meilleur-dongle-zigbee-home-assistant/', label: 'Meilleur dongle Zigbee' },
			{ href: '/domotique/home-assistant-green-vs-raspberry-pi-5/', label: 'Home Assistant Green vs Raspberry Pi 5' },
		],
		en: [
			{ href: '/en/smart-home/getting-started/', label: 'Smart home for beginners' },
			{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', label: 'Best Zigbee dongle' },
			{ href: '/en/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Raspberry Pi 5' },
		],
		de: [
			{ href: '/de/smart-home/einstieg/', label: 'Smart Home für Einsteiger' },
			{ href: '/de/smart-home/bester-zigbee-stick-home-assistant/', label: 'Zigbee-Stick Vergleich' },
			{ href: '/de/smart-home/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
		],
		it: [
			{ href: '/it/domotica/come-iniziare/', label: 'Domotica per principianti' },
			{ href: '/it/domotica/miglior-chiavetta-zigbee-home-assistant/', label: 'Chiavetta Zigbee' },
			{ href: '/it/domotica/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
		],
		es: [
			{ href: '/es/domotica/como-empezar/', label: 'Domótica para principiantes' },
			{ href: '/es/domotica/mejor-dongle-zigbee-home-assistant/', label: 'Dongle Zigbee' },
			{ href: '/es/domotica/home-assistant-green-vs-raspberry-pi-5/', label: 'Green vs Pi 5' },
		],
		nl: [
			{ href: '/nl/smart-home/topics/', label: 'Smart-home onderwerpen' },
			{ href: '/en/smart-home/getting-started/', label: 'Startgids smart home', desc: 'Uitgebreide gids in het Engels (type F-stekkers).' },
			{ href: '/en/smart-home/best-zigbee-dongle-home-assistant/', label: 'Zigbee-dongle vergelijken', desc: 'Vergelijking in het Engels.' },
		],
	};
	return fallbacks[lang] || fallbacks.en;
}