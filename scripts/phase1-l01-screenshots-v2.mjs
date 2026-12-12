#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';

const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4321';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-phase1/screenshots-apres-v2';

const PAGES = [
	{ path: '/quel-robot-acheter-enfant-5-ans-guide-achat/', file: 'modele-5ans.png' },
	{ path: '/c-arduino-boucles-timing/', file: 'tutoriel-c-arduino-boucles.png' },
	{ path: '/mbot2-vs-cyberpi-comparatif/', file: 'mbot2-vs-cyberpi-comparatif.png' },
	{
		path: '/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
		file: 'smart-home-2027-en.png',
	},
];

mkdirSync(OUT, { recursive: true });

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
	await page.goto(url, { waitUntil: 'networkidle', timeout: 120_000 });
	const reject = page.locator('#cookie-consent-reject');
	if (await reject.isVisible().catch(() => false)) await reject.click();
	const accept = page.locator('#cookie-consent-accept');
	if (await accept.isVisible().catch(() => false)) await accept.click();
	await page.waitForTimeout(400);
	const dest = path.join(OUT, file);
	await page.screenshot({ path: dest, fullPage: true });
	console.log('  ->', dest);
}
await browser.close();
console.log('done', OUT);