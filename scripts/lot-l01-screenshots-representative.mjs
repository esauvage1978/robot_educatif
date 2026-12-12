#!/usr/bin/env node
/** 4 pages L01 (langues différentes) — défilement lazy, sans bandeau cookies. */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT =
	process.env.OUT_DIR ||
	'/cursor/stores/self/modele-5ans-phase1/screenshots-l01-comparatif-v1';

const PAGES = [
	{ path: '/de/vergleiche/', file: 'l01-de-vergleiche.png' },
	{ path: '/en/comparisons/', file: 'l01-en-comparisons.png' },
	{
		path: '/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa/',
		file: 'l01-es-smart-home-2027.png',
	},
	{
		path: '/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa/',
		file: 'l01-it-smart-home-2027.png',
	},
];

mkdirSync(OUT, { recursive: true });

async function scrollToBottom(page) {
	await page.evaluate(async () => {
		await new Promise((resolve) => {
			let y = 0;
			const step = () => {
				const max = document.documentElement.scrollHeight - window.innerHeight;
				if (y >= max) {
					window.scrollTo(0, 0);
					resolve();
					return;
				}
				y += Math.min(520, max - y);
				window.scrollTo(0, y);
				requestAnimationFrame(step);
			};
			step();
		});
	});
}

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: { width: 1280, height: 900 },
	deviceScaleFactor: 1,
});
await context.addInitScript(
	({ key }) => {
		try {
			localStorage.setItem(key, 'accepted');
		} catch {
			/* ignore */
		}
	},
	{ key: COOKIE_CONSENT_STORAGE_KEY },
);
const page = await context.newPage();

for (const { path: p, file } of PAGES) {
	const url = `${BASE}${p}`;
	console.log('capture', url);
	await page.goto(url, { waitUntil: 'networkidle', timeout: 180_000 });
	await page.evaluate(() => {
		document.querySelectorAll('img').forEach((img) => {
			img.loading = 'eager';
			img.removeAttribute('loading');
		});
	});
	await scrollToBottom(page);
	await page.waitForTimeout(1200);
	const dest = path.join(OUT, file);
	await page.screenshot({ path: dest, fullPage: true });
	console.log('  ->', dest);
}

await browser.close();
console.log('done', OUT);