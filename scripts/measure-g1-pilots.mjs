#!/usr/bin/env node
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const dist = '/workspace/dist';
const pages = [
	{ name: 'robot-4ans', file: 'robot-enfant-4-ans/index.html' },
	{ name: 'homey', file: 'domotique/test-homey-pro-deballage-installation/index.html' },
];
const viewports = [1440, 1920, 2560];

const browser = await chromium.launch();
const results = [];

for (const vp of viewports) {
	for (const p of pages) {
		const page = await browser.newPage();
		await page.setViewportSize({ width: vp, height: 900 });
		await page.goto(`file://${path.join(dist, p.file)}`, { waitUntil: 'networkidle' });
		const m = await page.evaluate(() => {
			const px = (el) => {
				if (!el) return null;
				const r = el.getBoundingClientRect();
				const cs = getComputedStyle(el);
				return {
					width: Math.round(r.width),
					maxWidth: cs.maxWidth,
					paddingLeft: cs.paddingLeft,
					paddingRight: cs.paddingRight,
				};
			};
			return {
				headerBar: px(document.querySelector('.header-bar')),
				christmas: px(document.querySelector('.christmas-banner-inner')),
				gtWrap: px(document.querySelector('.guide-tpl .gt-wrap')),
				phBanner: px(document.querySelector('.ph-head, .ph2-stack')),
				atocDemo: px(document.querySelector('.atoc-demo')),
				atocContent: px(document.querySelector('.atoc-content')),
				catalogEngage: px(document.querySelector('.catalog-engage')),
			};
		});
		results.push({ viewport: vp, page: p.name, ...m });
		await page.close();
	}
}
await browser.close();
const out = '/opt/cursor/artifacts/g1-width-measurements.json';
fs.writeFileSync(out, JSON.stringify(results, null, 2));
console.log(out);
console.log(JSON.stringify(results, null, 2));