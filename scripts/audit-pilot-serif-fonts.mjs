#!/usr/bin/env node
import { chromium } from 'playwright';
import fs from 'node:fs';

const pages = [
	'dist/robot-enfant-4-ans/index.html',
	'dist/domotique/test-homey-pro-deballage-installation/index.html',
];
const serifRe = /(georgia|times|palatino|iowan|serif(?![\w-]))/i;

const browser = await chromium.launch();
const issues = [];

for (const rel of pages) {
	const page = await browser.newPage();
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(`file:///workspace/${rel}`, { waitUntil: 'networkidle' });
	const found = await page.evaluate((reSource) => {
		const re = new RegExp(reSource, 'i');
		const sel =
			'h1,h2,h3,h4,.st,.pname,.gp-card__title,.cmp-c .pname,.gt-title,.re-art__title';
		return [...document.querySelectorAll(sel)].flatMap((el) => {
			const ff = getComputedStyle(el).fontFamily;
			if (re.test(ff) && !/Baloo|Nunito|Montserrat|Space Grotesk/i.test(ff)) {
				return [
					{
						tag: el.tagName.toLowerCase(),
						className: el.className,
						fontFamily: ff,
						text: (el.textContent || '').trim().slice(0, 60),
					},
				];
			}
			return [];
		});
	}, serifRe.source);
	issues.push({ page: rel, count: found.length, found });
	await page.close();
}

await browser.close();
const out = '/opt/cursor/artifacts/pilot-serif-audit.json';
fs.writeFileSync(out, JSON.stringify(issues, null, 2));
console.log(out);
for (const row of issues) {
	console.log(row.page, row.count, 'serif fallbacks');
}