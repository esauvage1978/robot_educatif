#!/usr/bin/env node
/** Dist-relative index.html paths backed by src/content/live-import/full/*.html.gz */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));

export function flatToDistRel(flat) {
	if (flat === 'home') return 'index.html';
	return `${flat.replace(/__/g, '/')}/index.html`;
}

export function loadLiveImportFullDistRels(root = path.join(SCRIPT_DIR, '..')) {
	const fullDir = path.join(root, 'src/content/live-import/full');
	const rels = new Set();
	if (!fs.existsSync(fullDir)) return rels;
	for (const name of fs.readdirSync(fullDir)) {
		if (!name.endsWith('.html.gz')) continue;
		rels.add(flatToDistRel(name.slice(0, -'.html.gz'.length)));
	}
	return rels;
}

/** Pinned production sitemap: pages expected to match live (tag check, not go-link rewrite). */
export function loadSitemapDistRels(root = path.join(SCRIPT_DIR, '..')) {
	const xmlPath = path.join(root, 'src/content/live-import/sitemap/sitemap-0.xml');
	const rels = new Set();
	if (!fs.existsSync(xmlPath)) return rels;
	const xml = fs.readFileSync(xmlPath, 'utf8');
	for (const m of xml.matchAll(/<loc>https?:\/\/[^/]+\/([^<]*)<\/loc>/g)) {
		const loc = m[1].replace(/\/$/, '');
		rels.add(flatToDistRel(loc === '' ? 'home' : loc.replace(/\//g, '__')));
	}
	return rels;
}

export function loadLiveParityAmazonDistRels(root = path.join(SCRIPT_DIR, '..')) {
	const rels = new Set(loadLiveImportFullDistRels(root));
	for (const r of loadSitemapDistRels(root)) rels.add(r);
	for (const r of GENERATED_LIVE_PARITY_HUB) rels.add(r);
	return rels;
}

/** Page market from dist-relative html path (for affiliate tag expectations). */
export function marketFromDistRel(rel) {
	const first = rel.split('/')[0];
	const locales = new Set(['en', 'uk', 'ca', 'de', 'es', 'it', 'nl']);
	if (locales.has(first)) return first === 'en' ? 'us' : first;
	return 'fr';
}

/** Astro hubs aligned with live DOMOTIQUE guides (not yet in full snapshots). */
export const GENERATED_LIVE_PARITY_HUB = new Set([
	'en/smart-home/begin-smart-home-complete-guide/index.html',
	'es/domotica/empezar-domotica-guia-completa/index.html',
	'it/domotica/iniziare-domotica-guida-completa/index.html',
]);

export function skipStrictAmazonDistChecks(rel) {
	return GENERATED_LIVE_PARITY_HUB.has(rel);
}