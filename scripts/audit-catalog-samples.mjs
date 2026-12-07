#!/usr/bin/env node
/**
 * Sample pages: horizontal overflow + serif fallback (Georgia).
 */
import { chromium } from 'playwright';
import fs from 'node:fs';

const samples = [
	'/',
	'/robot-enfant-4-ans/',
	'/domotique/test-homey-pro-deballage-installation/',
	'/meilleur-robot-programmable-enfant-2026/',
	'/programmation/python/',
	'/partenaires/',
	'/categorie/',
	'/domotique/',
	'/en/',
	'/en/best-programmable-robot-for-kids/',
	'/de/',
];

const widths = [1920, 1440, 1280, 390, 360];
const base = 'file:///workspace/dist';
const out = '/tmp/catalog-sample-audit.json';

const browser = await chromium.launch();
const results = [];

for (const p of samples) {
	const url = `${base}${p === '/' ? '/index.html' : p.endsWith('/') ? p + 'index.html' : p + '/index.html'}`;
	for (const w of widths) {
		const page = await browser.newPage({ viewport: { width: w, height: 900 } });
		await page.goto(url, { waitUntil: 'load' });
		const metrics = await page.evaluate(() => {
			const doc = document.documentElement;
			const overflow = doc.scrollWidth > doc.clientWidth + 1;
			const georgia = [...document.querySelectorAll('*')].some((el) => {
				const ff = getComputedStyle(el).fontFamily || '';
				return /georgia/i.test(ff) && el.textContent?.trim();
			});
			return { overflow, georgia };
		});
		results.push({ path: p, width: w, ...metrics });
		await page.close();
	}
}
await browser.close();
fs.writeFileSync(out, JSON.stringify(results, null, 2));
console.log(out);