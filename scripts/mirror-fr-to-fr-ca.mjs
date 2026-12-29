#!/usr/bin/env node
/**
 * Duplique les pages FR (racine du dist) vers /fr-ca/ — contenu FR réutilisé, marché Amazon.ca.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import {
	buildSearchAsinIndex,
	isGenericPythonBookQuery,
	resolveSearchQuery,
} from './lib/amazon-search-resolve.mjs';
import { PRODUCT_GO_BY_MARKET } from '../src/data/productGoByMarket.mjs';

const dist = process.argv[2] || 'dist';
const SEARCH_INDEX = buildSearchAsinIndex();

/** Dossiers racine déjà des locales ou assets — ne pas traiter comme contenu FR. */
const SKIP_TOP = new Set([
	'en',
	'de',
	'it',
	'es',
	'nl',
	'uk',
	'ca',
	'us',
	'fr-ca',
	'partenaires',
	'go',
	'pagefind',
	'downloads',
	'images',
	'fonts',
	'cron',
	'apercu',
	// Fiches : canonique /partenaires/ (301 .htaccess), pas de doublon fr-ca
	'partenaires',
]);

const MARKET = {
	lang: 'fr-CA',
	host: 'www.amazon.ca',
	tag: 'roboteducat03-20',
};

const EU_AMAZON_HOST =
	/(?<!media-)(?:www\.)?amazon\.(?:co\.uk|ca|com|fr|de|it|es|nl)(?![.\w-])/gi;
const AFFILIATE_TAGS =
	/\b(?:roboteducatif-2[01]|roboteducat03-20|manuso06-21|manuso0607-21|roboteducat00-21|roboteducat0f-21|roboteducat07-21)\b/g;

function walkFrHtml(dir, base = '', out = []) {
	for (const name of readdirSafe(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) {
			if (!base && SKIP_TOP.has(name)) continue;
			walkFrHtml(p, base ? `${base}/${name}` : name, out);
		} else if (name.endsWith('.html')) {
			out.push({ abs: p, rel: base ? `${base}/${name}` : name });
		}
	}
	return out;
}

function readdirSafe(dir) {
	try {
		return readdirSync(dir);
	} catch {
		return [];
	}
}

const ASSET_PREFIX = /^(?:(?:\.\.\/)+|\.\/)((?:images|_astro|fonts|capture|programmes)\/.*)$/;

/** Préfixe relatif depuis dist/ vers la racine (ex. fr-ca/foo/ → ../../). */
export function relBaseFromDistHtml(distRoot, htmlFile) {
	const rel = relative(distRoot, htmlFile).replace(/\\/g, '/');
	const dir = dirname(rel);
	const depth = dir === '.' ? 0 : dir.split('/').filter(Boolean).length;
	return depth === 0 ? './' : '../'.repeat(depth);
}

export function normalizeFrCaAssetUrl(url, relBase) {
	const m = String(url).match(ASSET_PREFIX);
	if (!m) return url;
	return `${relBase}${m[1]}`;
}

/** Réécrit images/_astro/fonts vers le bon nombre de ../ depuis dist/fr-ca/… */
export function normalizeFrCaAssetPaths(html, relBase) {
	let out = html.replace(
		/(["'(])((?:\.\.\/)+|\.\/)((?:images|_astro|fonts|capture|programmes)\/[^"'()]*)/g,
		(full, q, _rel, assetPath) => `${q}${relBase}${assetPath}`,
	);
	out = out.replace(/\b(srcset|imagesrcset)=["']([^"']+)["']/gi, (full, attr, value) => {
		const next = value
			.split(',')
			.map((part) => {
				const t = part.trim();
				const sp = t.lastIndexOf(' ');
				const url = sp === -1 ? t : t.slice(0, sp).trim();
				const rest = sp === -1 ? '' : t.slice(sp);
				return `${normalizeFrCaAssetUrl(url, relBase)}${rest}`;
			})
			.join(', ');
		return `${attr}="${next}"`;
	});
	return out;
}

function retargetAmazonAttrs(html) {
	const { host, tag } = MARKET;
	return html.replace(/=\s*(["'])([^"']*amazon\.[^"']*)\1/gi, (full, q, url) => {
		const next = url
			.replace(EU_AMAZON_HOST, (m) =>
				m.toLowerCase().startsWith('www.') ? host : host.replace(/^www\./, ''),
			)
			.replace(AFFILIATE_TAGS, tag)
			.replace(/#x26;tag=[^#&'"]*/gi, '');
		return `=${q}${next}${q}`;
	});
}

function frRelToPublicPath(rel) {
	if (rel === 'index.html') return '/';
	const dir = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
	return dir ? `/${dir}/` : '/';
}

const SKIP_HREF_TOP = new Set([
	'en',
	'uk',
	'ca',
	'de',
	'it',
	'es',
	'nl',
	'us',
	'partenaires',
	'go',
	'pagefind',
	'fr-ca',
	'_astro',
	'images',
	'fonts',
	'capture',
	'programmes',
	'cron',
	'apercu',
	'downloads',
	'recherche',
	'site_vitrine',
]);

/** href="/…" internes FR → /fr-ca/… sans toucher /en/, /go/, etc. */
function rewriteFrRootHrefs(html) {
	return html.replace(/href=(["'])\/([^"']*)\1/g, (m, q, rest) => {
		if (rest === '') return `href=${q}/fr-ca/${q}`;
		const top = rest.split('/')[0];
		if (SKIP_HREF_TOP.has(top)) return m;
		return `href=${q}/fr-ca/${rest}${q}`;
	});
}

function patchHtml(html, publicFrPath) {
	const frCaPath =
		publicFrPath === '/' ? '/fr-ca/' : `/fr-ca${publicFrPath}`;
	const site = 'https://robot-educatif.info';

	let out = html;
	out = out.replaceAll(`${site}${publicFrPath}`, `${site}${frCaPath}`);
	if (publicFrPath === '/') {
		out = rewriteFrRootHrefs(out);
	} else {
		out = out
			.replaceAll(`href="${publicFrPath}`, `href="${frCaPath}`)
			.replaceAll(`href='${publicFrPath}`, `href='${frCaPath}`);
	}
	out = out.replaceAll(`content="${publicFrPath}`, `content="${frCaPath}`);
	// Fichiers .mblock : canonique à la racine /programmes/, pas sous /fr-ca/programmes/
	out = out.replace(/href=(["'])\/fr-ca\/programmes\//g, 'href=$1/programmes/');

	out = out.replace(/<html\b([^>]*)\blang="fr"/i, `<html$1lang="${MARKET.lang}"`);
	out = out.replace(/("inLanguage"\s*:\s*")fr"/g, `$1${MARKET.lang}"`);
	out = out.replace(/og:locale" content="fr_FR"/g, 'og:locale" content="fr_CA"');

	const canonSelf = `${site}${frCaPath}`;
	out = out.replace(
		/<link\b([^>]*)\brel=["']canonical["'][^>]*>/i,
		`<link rel="canonical" href="${canonSelf}" />`,
	);
	out = out.replace(/<meta\b[^>]*property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonSelf}" />`);

	// Prix EUR FR → pas de prix inventé (même balise uniquement — ne pas traverser le DOM)
	out = out.replace(
		/<(p|span|td|b)\b([^>]*\sdata-amazon-price="1"[^>]*)>((?:(?!<\/\1>)[\s\S])*?)€[\d.,\s–-]+((?:(?!<\/\1>)[\s\S])*?)<\/\1>/gi,
		'<$1$2>Voir le prix du jour</$1>',
	);

	out = out.replace(/<a\b([^>]*?)>/gi, (full, attrs) => {
		if (!/amazon\.fr/i.test(attrs)) return full;
		const q = /data-amazon-query="([^"]*)"/.exec(attrs);
		if (!q || isGenericPythonBookQuery(q[1])) return full;
		const asin = resolveSearchQuery(q[1], SEARCH_INDEX);
		if (!asin) return full;
		const href = `https://${MARKET.host}/dp/${encodeURIComponent(asin)}?tag=${MARKET.tag}`;
		return `<a${attrs.replace(/href="[^"]*"/, `href="${href}"`)}>`;
	});

	out = retargetAmazonAttrs(out);
	for (const markets of Object.values(PRODUCT_GO_BY_MARKET)) {
		const frGo = markets.fr;
		const caGo = markets.ca;
		if (frGo && caGo && frGo !== caGo) out = out.replaceAll(frGo, caGo);
	}
	// Partenaires Cultura / Awin FR : hors marché Québec.
	out = out.replace(/<a class="cta" href="\/go\/aw-113876[^"]*"[^>]*>[\s\S]*?<\/a>\s*/gi, '');
	out = out
		.replace(/Amazon\.fr(?![.\w-])/g, 'Amazon.ca')
		.replace(/https:\/\/www\.amazon\.fr\//gi, `https://${MARKET.host}/`)
		.replace(/(?<!media-)\bamazon\.fr\b/gi, 'amazon.ca');

	return out;
}

const frCaRoot = join(dist, 'fr-ca');
mkdirSync(frCaRoot, { recursive: true });

let copied = 0;
let patched = 0;

for (const { abs, rel } of walkFrHtml(dist)) {
	if (rel.startsWith('stats-articles-interne')) continue;
	const destRel = rel;
	const dest = join(frCaRoot, destRel);
	mkdirSync(dirname(dest), { recursive: true });
	const publicFrPath = frRelToPublicPath(rel);
	let html = readFileSync(abs, 'utf8');
	if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html.split(/<\/head>/i)[0] || '')) {
		continue;
	}
	const distRoot = resolve(dist);
	const relBase = relBaseFromDistHtml(distRoot, dest);
	let next = patchHtml(html, publicFrPath);
	next = normalizeFrCaAssetPaths(next, relBase);
	writeFileSync(dest, next);
	copied++;
	if (next !== html) patched++;
}

console.log(
	`[mirror-fr-to-fr-ca] ${copied} pages → dist/fr-ca/ (${patched} patchées affiliation)`,
);