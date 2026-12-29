#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const OUT = '/opt/cursor/artifacts/v2';
mkdirSync(OUT, { recursive: true });

const BASE = process.env.CAPTURE_BASE || 'http://127.0.0.1:4322';

const shots = [
	{ file: 'hub-fr-desktop.png', url: '/domotique/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'hub-fr-mobile.png', url: '/domotique/', viewport: { width: 390, height: 844 }, fullPage: true },
	{ file: 'hub-en-desktop.png', url: '/en/smart-home/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'hub-de-desktop.png', url: '/de/smart-home/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'hub-es-desktop.png', url: '/es/domotica/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'hub-it-desktop.png', url: '/it/domotica/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'hub-nl-desktop.png', url: '/nl/smart-home/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{ file: 'stem-hub-6-9-fr-desktop.png', url: '/robots-educatifs-6-9-ans/', viewport: { width: 1280, height: 900 }, fullPage: true },
	{
		file: 'protocol-matrix-fr-desktop.png',
		url: '/domotique/matrice-protocoles-hubs-domotique/',
		viewport: { width: 1280, height: 900 },
		fullPage: true,
	},
];

async function dismissCookies(page) {
	await page.evaluate(() => {
		try {
			localStorage.setItem('robot-educatif-cookie-consent', 'accepted');
		} catch {
			/* ignore */
		}
		const b = document.getElementById('cookie-consent-banner');
		if (b) b.hidden = true;
	});
}

async function main() {
	const browser = await chromium.launch();
	for (const s of shots) {
		const ctx = await browser.newContext({ viewport: s.viewport });
		const page = await ctx.newPage();
		await page.goto(`${BASE}${s.url}`, { waitUntil: 'domcontentloaded', timeout: 120_000 });
		await page.waitForTimeout(800);
		await dismissCookies(page);
		await page.waitForTimeout(400);
		const path = resolve(OUT, s.file);
		await page.screenshot({ path, fullPage: s.fullPage });
		console.log('ok', s.file);
		await ctx.close();
	}
	await browser.close();
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});