/**
 * Pages HTML dist indexables (sitemap + audit titres Bing).
 */
import fs from 'node:fs';
import path from 'node:path';
import { excludeFromSitemap } from '../../src/lib/sitemapExclude.mjs';
import { SITEMAP_REDIRECTED_PATHS } from '../../src/lib/sitemapRedirectedPaths.mjs';
import { isSearchPagePath } from '../../src/lib/siteSearch.mjs';
import { relPosix } from '../rel-posix.mjs';

const META_REFRESH_RE = /<meta\s+http-equiv\s*=\s*["']refresh["']/i;
const NOINDEX_RE = /<meta[^>]+name=["']robots["'][^>]*noindex/i;

const SKIP_REL_PREFIXES = ['pagefind/', 'go/'];
const SKIP_REL_CONTAINS = ['/go/'];
const SKIP_REL_EXACT = ['stats-articles-interne', '404.html', '404/index.html'];

export function normalizeUrlPath(rel) {
	if (rel === 'index.html') return '/';
	let p = rel.replace(/index\.html$/i, '');
	if (!p.endsWith('/')) p += '/';
	if (!p.startsWith('/')) p = `/${p}`;
	return p;
}

/** @param {string} distRelPath */
export function shouldSkipDistHtml(distRelPath) {
	const rel = distRelPath;
	for (const pref of SKIP_REL_PREFIXES) {
		if (rel === pref.slice(0, -1) || rel.startsWith(pref)) return true;
	}
	for (const frag of SKIP_REL_CONTAINS) {
		if (rel.includes(frag)) return true;
	}
	for (const pref of SKIP_REL_EXACT) {
		if (rel === pref || rel.startsWith(`${pref}/`)) return true;
	}
	const urlPath = normalizeUrlPath(rel);
	if (isSearchPagePath(urlPath)) return true;
	if (/\/apercu\//i.test(urlPath)) return true;
	if (urlPath.includes('go-legacy')) return true;
	return false;
}

function distRelFromUrlPath(urlPath) {
	if (urlPath === '/') return 'index.html';
	const inner = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return `${inner}/index.html`;
}

/** @param {string} urlPath */
export function shouldExcludeUrlFromSitemap(urlPath, headHtml = '') {
	if (shouldSkipDistHtml(distRelFromUrlPath(urlPath))) return true;
	const p = urlPath.endsWith('/') ? urlPath : `${urlPath}/`;
	if (SITEMAP_REDIRECTED_PATHS.has(p)) return true;
	if (p.startsWith('/apercu/')) return true;
	if (p.includes('/stats-articles-interne')) return true;
	if (isSearchPagePath(p)) return true;
	if (excludeFromSitemap(p)) return true;
	if (p.match(/^\/downloads\/mbot\/.*\.pdf$/)) return true;
	if (NOINDEX_RE.test(headHtml)) return true;
	return false;
}

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name === 'index.html') out.push(p);
	}
	return out;
}

/**
 * @param {string} distDir
 * @returns {{ urlPath: string; rel: string; head: string }[]}
 */
export function listIndexableDistPages(distDir) {
	const dist = path.resolve(distDir);
	const pages = [];
	for (const htmlFile of walkHtml(dist)) {
		const rel = relPosix(dist, htmlFile);
		if (shouldSkipDistHtml(rel)) continue;
		const html = fs.readFileSync(htmlFile, 'utf8');
		if (META_REFRESH_RE.test(html)) continue;
		const headEnd = html.search(/<\/head>/i);
		const head = headEnd >= 0 ? html.slice(0, headEnd) : html.slice(0, 8000);
		const urlPath = normalizeUrlPath(rel);
		if (shouldExcludeUrlFromSitemap(urlPath, head)) continue;
		pages.push({ urlPath, rel, head });
	}
	return pages;
}