#!/usr/bin/env node
/**
 * Duplique les pages FR (racine du dist) vers /fr-ca/ — contenu FR réutilisé, marché Amazon.ca.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import {
	buildSearchAsinIndex,
	isGenericPythonBookQuery,
	resolveSearchQuery,
} from './lib/amazon-search-resolve.mjs';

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

const SHARED_TOP =
	'(?:images|_astro|fonts|rxm|capture|downloads|pagefind|cron|apercu|programmes)';
const ROOT_LINK_SKIP =
	/^(?:en|de|it|es|nl|uk|ca|us|fr-ca|go|partenaires|recherche|site_vitrine|sitemap|favicon|rss|robots\.txt|site\.webmanifest|llms(?:-full)?\.txt)(?:\/|$|[?#])/i;

/** Chemins relatifs (../) vers assets dist partagés → URL absolues à la racine. */
function absolutizeSharedAssets(html) {
	return html
		.replace(
			new RegExp(
				`(\\b(?:src|href|content|srcset|imagesrcset)=["'])(?:\\.\\./)+(${SHARED_TOP}/[^"']*)`,
				'gi',
			),
			'$1/$2',
		)
		.replace(
			new RegExp(
				`(\\b(?:src|href|content|srcset|imagesrcset)=["'])\\./(${SHARED_TOP}/[^"']*)`,
				'gi',
			),
			'$1/$2',
		)
		.replace(
			new RegExp(`url\\(\\s*["']?(?:\\.\\./)+(${SHARED_TOP}/[^"')]+)`, 'gi'),
			'url(/$1',
		)
		.replace(
			/(\bhref=["'])(?:\.\.\/)+sitemap/gi,
			'$1/sitemap',
		)
		.replace(/\/fr-ca\/(favicon[^/"']*)/gi, '/$1')
		.replace(/\/fr-ca\/(sitemap[^/"']*|rss\.xml)/gi, '/$1')
		.replace(
			/\/fr-ca\/(images|_astro|fonts|rxm|capture|downloads|pagefind|go|cron|apercu)\b/gi,
			'/$1',
		)
		.replace(
			new RegExp(`(?:\\.\\.\\/|\\.\\/)+(${SHARED_TOP})/`, 'gi'),
			'/$1/',
		);
}

/** Liens internes FR racine → préfixe /fr-ca/ (pas les assets /go /images …). */
function rewriteInternalRootLinks(html) {
	return html.replace(
		/(\b(?:href|content)=["'])\/([^"']*)/gi,
		(full, prefix, rest) => {
			if (!rest) return `${prefix}/fr-ca/`;
			if (ROOT_LINK_SKIP.test(rest)) return full;
			if (rest.startsWith('fr-ca/')) return full;
			return `${prefix}/fr-ca/${rest}`;
		},
	);
}

function patchHtml(html, publicFrPath) {
	const frCaPath =
		publicFrPath === '/' ? '/fr-ca/' : `/fr-ca${publicFrPath}`;
	const site = 'https://robot-educatif.info';

	let out = html;
	out = out
		.replaceAll(`${site}${publicFrPath}`, `${site}${frCaPath}`)
		.replaceAll(`href="${publicFrPath}`, `href="${frCaPath}`)
		.replaceAll(`href='${publicFrPath}`, `href='${frCaPath}`)
		.replaceAll(`content="${publicFrPath}`, `content="${frCaPath}`);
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
	out = out
		.replace(/Amazon\.fr(?![.\w-])/g, 'Amazon.ca')
		.replace(/https:\/\/www\.amazon\.fr\//gi, `https://${MARKET.host}/`)
		.replace(/(?<!media-)\bamazon\.fr\b/gi, 'amazon.ca');

	out = absolutizeSharedAssets(out);
	out = rewriteInternalRootLinks(out);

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
	const next = patchHtml(html, publicFrPath);
	writeFileSync(dest, next);
	copied++;
	if (next !== html) patched++;
}

console.log(
	`[mirror-fr-to-fr-ca] ${copied} pages → dist/fr-ca/ (${patched} patchées affiliation)`,
);