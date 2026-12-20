#!/usr/bin/env node
/**
 * Réécrit les balises hreflang du <head> à partir de src/lib/hreflangAlternates.mjs
 * (même source que BaseHead + sitemap). À lancer après les miroirs uk/ca/fr-ca.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { alternateLinkTagsForPath } from '../src/lib/hreflangAlternates.mjs';

const dist = process.argv[2] || 'dist';
const SITE = 'https://robot-educatif.info';

function walkHtml(dir, out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walkHtml(p, out);
		else if (name.endsWith('.html')) out.push(p);
	}
	return out;
}

function publicPath(file) {
	let rel = relative(dist, file).split(sep).join('/');
	if (rel === 'index.html') return '/';
	if (rel.endsWith('/index.html')) return `/${rel.slice(0, -10)}`;
	return `/${rel}`;
}

function pageExists(pathname) {
	const p = pathname.replace(/^\//, '');
	if (p === '' || p.endsWith('/')) return existsSync(join(dist, p, 'index.html'));
	return (
		existsSync(join(dist, p, 'index.html')) ||
		existsSync(join(dist, `${p}.html`))
	);
}

const ALT_STRIP_RE = /<link\b[^>]*\brel=["']alternate["'][^>]*>/gi;

let updated = 0;
let skipped = 0;

for (const file of walkHtml(dist)) {
	const pathname = publicPath(file);
	let raw = readFileSync(file, 'utf8');
	const end = raw.search(/<\/head>/i);
	if (end < 0) continue;
	const head = raw.slice(0, end);
	if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(head)) continue;

	const tags = alternateLinkTagsForPath(pathname, {
		site: SITE,
		pageExists,
	});
	if (!tags) {
		skipped++;
		continue;
	}

	let newHead = head.replace(ALT_STRIP_RE, '');
	if (/<link rel="canonical"/i.test(newHead)) {
		newHead = newHead.replace(
			/(<link rel="canonical"[^>]*>)/i,
			`$1\n\t\t${tags}`,
		);
	} else {
		newHead = `${newHead}\n\t\t${tags}`;
	}
	if (newHead === head) continue;

	writeFileSync(file, newHead + raw.slice(end));
	updated++;
}

console.log(`[sync-hreflang-dist] ${updated} pages mises à jour, ${skipped} sans groupe i18n`);