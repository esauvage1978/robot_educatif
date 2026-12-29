#!/usr/bin/env node
/**
 * Titres Bing : marchés UK/CA/fr-ca distincts + titres trop courts enrichis (H1 / meta).
 * Usage: node scripts/patch-market-titles-dist.mjs [dist]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	disambiguateMarketTitle,
	enrichShortPageTitle,
} from '../src/lib/pageTitleMarket.mjs';
import { listIndexableDistPages } from './lib/indexable-dist-pages.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

/** @param {string} urlPath */
function marketFromPath(urlPath) {
	if (urlPath === '/uk' || urlPath.startsWith('/uk/')) return 'uk';
	if (urlPath === '/ca' || urlPath.startsWith('/ca/')) return 'ca';
	if (urlPath === '/fr-ca' || urlPath.startsWith('/fr-ca/')) return 'fr-ca';
	return null;
}

function titleFromHead(head) {
	const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
}

function metaDescFromHead(head) {
	const m = head.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
	if (m) return m[1];
	const m2 = head.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
	return m2 ? m2[1] : '';
}

function h1FromHtml(html) {
	const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
	return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
}

function esc(s) {
	return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function patchTitleInHtml(html, nextTitle) {
	let out = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${esc(nextTitle)}</title>`);
	for (const attr of ['name="title"', 'property="og:title"', 'name="twitter:title"']) {
		const re = new RegExp(`(<meta[^>]+${attr}[^>]+content=)(["'])([^"']*)(\\2)`, 'i');
		out = out.replace(re, `$1$2${esc(nextTitle)}$4`);
		const re2 = new RegExp(`(<meta[^>]+content=)(["'])([^"']*)(\\2)([^>]+${attr}[^>]*>)`, 'i');
		out = out.replace(re2, `$1$2${esc(nextTitle)}$4$5`);
	}
	return out;
}

let patched = 0;
const pages = listIndexableDistPages(dist);

for (const { urlPath, rel } of pages) {
	const file = path.join(dist, rel);
	const html = fs.readFileSync(file, 'utf8');
	const headEnd = html.search(/<\/head>/i);
	const head = headEnd >= 0 ? html.slice(0, headEnd) : '';
	const oldTitle = titleFromHead(head);
	if (!oldTitle) continue;

	const market = marketFromPath(urlPath);
	let nextTitle = enrichShortPageTitle(disambiguateMarketTitle(oldTitle, market), {
		description: metaDescFromHead(head),
		h1: h1FromHtml(html),
	});

	if (nextTitle === oldTitle) continue;
	fs.writeFileSync(file, patchTitleInHtml(html, nextTitle));
	patched++;
}

console.log(`[patch-market-titles-dist] ${patched}/${pages.length} pages indexables mises à jour`);