#!/usr/bin/env node
/** Captures L01 correction — smart-home ES/DE/FR + comparatif mbot2 FR */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT =
	process.env.OUT_DIR ||
	'/cursor/stores/self/modele-5ans-phase1/screenshots-l01-comparatif-v2';

const PAGES = [
	{
		path: '/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa/',
		file: 'l01-v2-es-smart-home-2027.png',
	},
	{
		path: '/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
		file: 'l01-v2-de-smart-home-2027.png',
	},
	{
		path: '/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/',
		file: 'l01-v2-fr-domotique-smart-home-2027.png',
	},
	{ path: '/mbot2-vs-cyberpi-comparatif/', file: 'l01-v2-fr-mbot2-vs-cyberpi.png' },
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