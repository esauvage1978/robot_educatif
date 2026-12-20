#!/usr/bin/env node
/**
 * Ajoute au sitemap les hreflang (xhtml:link) depuis src/lib/hreflangAlternates.mjs
 * (même source que le <head> après sync-hreflang-dist).
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { alternateLinksForPath } from '../src/lib/hreflangAlternates.mjs';

const dist = process.argv[2] || 'dist';
const site = 'https://robot-educatif.info';

const norm = (u) => {
	try {
		const url = new URL(u, site);
		if (url.host.replace(/^www\./, '') !== 'robot-educatif.info') return '';
		let p = url.pathname.replace(/\/index\.html$/, '/');
		if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
		return p;
	} catch {
		return '';
	}
};

function pageExists(pathname) {
	const p = pathname.replace(/^\//, '');
	if (p === '' || p.endsWith('/')) return existsSync(join(dist, p, 'index.html'));
	return (
		existsSync(join(dist, p, 'index.html')) ||
		existsSync(join(dist, `${p}.html`))
	);
}

function alternates(pathname) {
	const links = alternateLinksForPath(pathname, { site, pageExists });
	if (!links) return null;
	return links.map(({ hreflang, href }) => ({
		hl: hreflang,
		key: norm(href),
	}));
}

let urls = 0;
let withLinks = 0;
let links = 0;
for (const name of readdirSync(dist)) {
	if (!/^sitemap.*\.xml$/.test(name)) continue;
	const abs = join(dist, name);
	let xml = readFileSync(abs, 'utf8');
	if (!/<urlset\b/i.test(xml)) continue;
	if (!/xmlns:xhtml=/.test(xml)) {
		xml = xml.replace(
			/<urlset\b/,
			'<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml"',
		);
	}
	xml = xml.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
		urls += 1;
		const loc = (inner.match(/<loc>([^<]+)<\/loc>/) || [])[1];
		inner = inner.replace(/<xhtml:link\b[^>]*\/?>\s*/gi, '');
		const self = loc ? norm(loc) : '';
		const alts = self ? alternates(self) : null;
		if (!alts || alts.length < 2) return `<url>${inner}</url>`;
		const seen = new Set();
		const kept = [];
		for (const { hl, key } of alts) {
			if (!hl || !key || seen.has(hl)) continue;
			seen.add(hl);
			kept.push(
				`<xhtml:link rel="alternate" hreflang="${hl}" href="${site}${key}"/>`,
			);
		}
		if (kept.length < 2) return `<url>${inner}</url>`;
		withLinks += 1;
		links += kept.length;
		return `<url>${inner}${kept.join('')}</url>`;
	});
	writeFileSync(abs, xml);
}
console.log(`sitemap-hreflang : ${withLinks}/${urls} URL avec hreflang, ${links} liens`);