#!/usr/bin/env node
/**
 * Échoue si le sitemap xhtml:link et hreflangAlternates.mjs divergent (dist requis pour l’existence des URLs).
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { alternateLinksForPath } from '../src/lib/hreflangAlternates.mjs';
import { expandLangPair, findPair } from '../src/lib/i18n.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const dist = process.env.HREFLANG_TEST_DIST || join(ROOT, 'dist');
const site = 'https://robot-educatif.info';

function pageExists(pathname) {
	if (!existsSync(dist)) return false;
	const p = pathname.replace(/^\//, '');
	if (p === '' || p.endsWith('/')) return existsSync(join(dist, p, 'index.html'));
	return existsSync(join(dist, p, 'index.html')) || existsSync(join(dist, `${p}.html`));
}

test('paires i18n : en-US même URL que en quand les deux existent', () => {
	const pair = expandLangPair(findPair('/en/'));
	assert.ok(pair?.en);
	assert.equal(pair.us, pair.en);
});

test('paires i18n : fr-CA dérivé du chemin FR', () => {
	const pair = expandLangPair(findPair('/quel-robot-acheter-enfant-5-ans-guide-achat/'));
	assert.equal(
		pair?.frCa,
		'/fr-ca/quel-robot-acheter-enfant-5-ans-guide-achat/',
	);
});

test('fiche partenaire EN seule : pas de miroir UK/CA (sélecteur / hreflang)', () => {
	const pair = expandLangPair(findPair('/en/partners/smtav/'));
	assert.equal(pair?.en, '/en/partners/smtav/');
	assert.equal(pair?.uk, undefined);
	assert.equal(pair?.ca, undefined);
});

test('sitemap hreflang aligné sur hreflangAlternates', {
	skip: !process.env.HREFLANG_TEST_DIST || !existsSync(dist),
}, () => {
	const errors = [];
	const norm = (u) => {
		const url = new URL(u, site);
		let p = url.pathname;
		if (!p.endsWith('/')) p += '/';
		return p;
	};

	function parseSitemap(file) {
		const xml = readFileSync(file, 'utf8');
		const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
		for (const [, inner] of blocks) {
			const loc = (inner.match(/<loc>([^<]+)<\/loc>/) || [])[1];
			if (!loc) continue;
			const path = norm(loc);
			const expected = alternateLinksForPath(path, { site, pageExists });
			if (!expected) continue;
			const inXml = new Map();
			for (const m of inner.matchAll(
				/<xhtml:link[^>]+hreflang=["']([^"']+)["'][^>]+href=["']([^"']+)["']/gi,
			)) {
				inXml.set(m[1].toLowerCase(), norm(m[2]));
			}
			for (const { hreflang, href } of expected) {
				const got = inXml.get(hreflang.toLowerCase());
				if (!got || got !== norm(href)) {
					errors.push(
						`${path} sitemap manque ou diverge pour ${hreflang} (attendu ${href}, vu ${got ?? '—'})`,
					);
				}
			}
			if (errors.length > 30) break;
		}
	}

	for (const name of readdirSync(dist)) {
		if (/^sitemap.*\.xml$/.test(name)) parseSitemap(join(dist, name));
	}
	assert.equal(errors.length, 0, errors.slice(0, 10).join('\n'));
});