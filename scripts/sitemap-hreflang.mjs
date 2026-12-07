#!/usr/bin/env node
/**
 * hreflang xhtml:link dans le sitemap — même source que le HTML (hreflangAlternates.mjs).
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
	return existsSync(join(dist, p, 'index.html')) || existsSync(join(dist, `${p}.html`));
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
		xml = xml.replace(/<urlset\b/, '<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml"');
	}
	xml = xml.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
		urls += 1;
		const loc = (inner.match(/<loc>([^<]+)<\/loc>/) || [])[1];
		const self = loc ? norm(loc) : '';
		const alts = self ? alternateLinksForPath(self, { site, pageExists }) : null;
		const withoutOld = inner.replace(/<xhtml:link\b[^>]*\/>/g, '');
		if (!alts || alts.length < 2) {
			return `<url>${withoutOld}</url>`;
		}
		const xhtml = alts.map(
			({ hreflang, href }) =>
				`<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`,
		);
		withLinks += 1;
		links += xhtml.length;
		return `<url>${withoutOld}${xhtml.join('')}</url>`;
	});
	writeFileSync(abs, xml);
}
console.log(`sitemap-hreflang : ${withLinks}/${urls} URL avec hreflang, ${links} liens`);