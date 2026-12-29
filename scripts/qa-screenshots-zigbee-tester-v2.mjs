#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.PREVIEW_BASE || 'http://127.0.0.1:4321';
const OUT = '/opt/cursor/artifacts/v2';
const CONSENT_KEY = 'robot-educatif-cookie-consent';

mkdirSync(OUT, { recursive: true });

const PAGES = {
	fr: '/domotique/testeur-portee-zigbee-homey-pro-esp32-c6/',
	en: '/en/smart-home/zigbee-range-tester-homey-pro-esp32-c6/',
	de: '/de/smart-home/zigbee-reichweiten-tester-homey-pro-esp32-c6/',
	es: '/es/domotica/probador-cobertura-zigbee-homey-pro-esp32-c6/',
	it: '/it/domotica/tester-portata-zigbee-homey-pro-esp32-c6/',
	nl: '/nl/zigbee-bereik-tester-homey-pro-esp32-c6/',
};

const SEG = 1200;

async function prepare(page) {
	await page.addInitScript((key) => {
		localStorage.setItem(key, 'accepted');
	}, CONSENT_KEY);
}

async function captureRegion(page, name) {
	const path = `${OUT}/${name}.png`;
	await page.screenshot({ path, fullPage: false });
	return path;
}

const browser = await chromium.launch();
const page = await browser.newPage();
await prepare(page);

// FR desktop segments top to bottom
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + PAGES.fr, { waitUntil: 'networkidle' });
await captureRegion(page, 'fr-1440-top');
const productGrid = page.locator('.re-buy-separate .rxm-prods').first();
await productGrid.scrollIntoViewIfNeeded();
await page.evaluate(() =>
	document.querySelectorAll('.re-buy-separate .rx-pick-img img').forEach((img) => {
		img.loading = 'eager';
		const s = img.getAttribute('src');
		if (s) img.src = s;
	}),
);
await page.waitForTimeout(600);
await captureRegion(page, 'fr-1440-products');
const measures = page.locator('.tableau.empile').first();
await measures.scrollIntoViewIfNeeded();
await captureRegion(page, 'fr-1440-measures-table');
let y = 0;
let scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
let seg = 0;
while (y < scrollHeight) {
	await page.evaluate((yy) => window.scrollTo(0, yy), y);
	await page.waitForTimeout(200);
	await page.screenshot({ path: `${OUT}/fr-1440-scroll-${String(seg).padStart(2, '0')}.png` });
	y += SEG;
	seg++;
}

// FR mobile
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(BASE + PAGES.fr, { waitUntil: 'networkidle' });
const productGridM = page.locator('.re-buy-separate .rxm-prods').first();
const measuresM = page.locator('.tableau.empile').first();
await captureRegion(page, 'fr-390-top');
await productGridM.scrollIntoViewIfNeeded();
await page.evaluate(() =>
	document.querySelectorAll('.re-buy-separate .rx-pick-img img').forEach((img) => {
		img.loading = 'eager';
		const s = img.getAttribute('src');
		if (s) img.src = s;
	}),
);
await page.waitForTimeout(600);
await captureRegion(page, 'fr-390-products');
await measuresM.scrollIntoViewIfNeeded();
await captureRegion(page, 'fr-390-measures-table');
y = 0;
scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
seg = 0;
while (y < scrollHeight) {
	await page.evaluate((yy) => window.scrollTo(0, yy), y);
	await page.waitForTimeout(200);
	await page.screenshot({ path: `${OUT}/fr-390-scroll-${String(seg).padStart(2, '0')}.png` });
	y += SEG;
	seg++;
}

// Other langs product grid only
for (const [key, pathSeg] of Object.entries(PAGES)) {
	if (key === 'fr') continue;
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto(BASE + pathSeg, { waitUntil: 'networkidle' });
	await captureRegion(page, `${key}-1440-top`);
	const grid = page.locator('.re-buy-separate .rxm-prods').first();
	await grid.scrollIntoViewIfNeeded();
	await page.evaluate(() =>
		document.querySelectorAll('.re-buy-separate .rx-pick-img img').forEach((img) => {
			img.loading = 'eager';
			const s = img.getAttribute('src');
			if (s) img.src = s;
		}),
	);
	await page.waitForTimeout(600);
	await captureRegion(page, `${key}-1440-products`);
}

await browser.close();
console.log('v2 screenshots in', OUT);