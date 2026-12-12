#!/usr/bin/env node
/** Badges prix cartes smart-home 2027 — par locale (dist). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { smartHome2027RxmCards } from '../src/data/smartHome2027RxmContent.mjs';
import { rxmDisplayPrice } from '../src/lib/rxmDisplayPrice.mjs';
import { priceMarket } from '../src/lib/amazonPriceStore.mjs';
import { smartHome2027Context } from '../src/lib/smartHome2027Page.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, process.env.DIST_DIR || 'dist');

const PATHS = [
	'/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/',
	'/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
	'/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa/',
	'/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa/',
	'/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
	'/uk/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
	'/ca/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
];

const report = {};
for (const urlPath of PATHS) {
	const ctx = smartHome2027Context(urlPath);
	const pm = priceMarket(ctx.market);
	const locale = ctx.locale;
	const items = smartHome2027RxmCards(locale);
	const withBadge = [];
	const withoutBadge = [];
	for (const item of items) {
		const disp = pm ? rxmDisplayPrice({ market: pm, asin: item.asin, amazonOnly: true }) : null;
		if (disp?.label && /\d/.test(disp.label)) {
			withBadge.push({ id: item.id, asin: item.asin, label: disp.label, date: disp.date });
		} else {
			withoutBadge.push({ id: item.id, asin: item.asin });
		}
	}
	report[urlPath] = { market: pm, locale, withBadge, withoutBadge };
}

const out = path.join(ROOT, 'smart-home-2027-price-badges.json');
fs.writeFileSync(out, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));