import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { rewriteOwnerHtml, ownerHtmlPart } from './catalogOwnerHtml.mjs';

const OWNER_DIR = path.join(process.cwd(), 'src/catalog-owner');

function read(bundle, part) {
	return fs.readFileSync(path.join(OWNER_DIR, `${bundle}-${part}.html`), 'utf8');
}

/**
 * HTML owner canonique d’un bloc (outerHTML), chemins réécrits pour le dist.
 * @param {'full6'|'homey7'} bundle
 * @param {string} selector CSS (cheerio)
 * @param {string} pathname chemin public de la page (ex. /robot-enfant-4-ans/)
 * @param {'main'|'engage'|'footer'} [source]
 */
export function ownerBlockOuterHtml(bundle, selector, pathname, source = 'main') {
	if (source === 'footer') return ownerHtmlPart(bundle, 'footer', pathname);
	let raw = '';
	if (source === 'engage') raw = read(bundle, 'engage');
	else raw = read(bundle, 'main');

	const $ = cheerio.load(raw, { decodeEntities: false }, false);
	const el = $(selector).first();
	if (!el.length) return '';
	const outer = $.html(el);
	return rewriteOwnerHtml(outer, pathname);
}

export const PILOT_BLOCKS = {
	'4ans': {
		bundle: 'full6',
		pathname: '/robot-enfant-4-ans/',
		builtUrl: '/robot-enfant-4-ans/',
		blocks: [
			{ id: 'a22-footer', built: 'footer.rx-footer', owner: 'footer.rx-footer', source: 'footer' },
			{ id: 'a10-reponse30s', built: '#cat-answer', owner: '#cat-answer', source: 'main' },
			{ id: 'a12-modeles', built: '#modeles', owner: '#modeles', source: 'main' },
			{ id: 'b1-comparer-prix', built: '#cat-prices', owner: '#cat-prices', source: 'main' },
			{ id: 'a12-conclusion', built: '.gsc-intent-conclusion', owner: '.gsc-intent-conclusion', source: 'main' },
			{ id: 'c5-a-lire-aussi', built: '.gt-readalso.rx', owner: '.gt-readalso.rx', source: 'main' },
			{ id: 'c1-question', built: 'section.aqf', owner: 'section.aqf', source: 'engage' },
			{ id: 'c4-c2-partager-vote', built: '.gt-engage.rx', owner: '.gt-engage.rx', source: 'engage' },
		],
	},
	homey: {
		bundle: 'homey7',
		pathname: '/domotique/test-homey-pro-deballage-installation/',
		builtUrl: '/domotique/test-homey-pro-deballage-installation/',
		blocks: [
			{ id: 'a22-footer', built: 'footer.rx-footer', owner: 'footer.rx-footer', source: 'footer' },
			{ id: 'a10-produit', built: '#cat-produit', owner: '#cat-produit', source: 'main' },
			{ id: 'c5-a-lire-aussi', built: '.gt-readalso.rx', owner: '.gt-readalso.rx', source: 'main' },
			{ id: 'c1-question', built: 'section.aqf', owner: 'section.aqf', source: 'engage' },
			{ id: 'c4-c2-partager-vote', built: '.gt-engage.rx', owner: '.gt-engage.rx', source: 'engage' },
		],
	},
};