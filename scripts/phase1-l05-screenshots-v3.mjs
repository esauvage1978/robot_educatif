#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-L05/screenshots';

const PAGES = [
	{ path: '/domotique/projets/acces-distance-securise-home-assistant-vpn/', file: 'fr-projet-vpn.png' },
	{ path: '/domotique/projets-esp32/', file: 'fr-index-esp32.png' },
	{ path: '/parcours-scratch-python-6-semaines/', file: 'fr-parcours-scratch.png' },
	{ path: '/de/smart-home/projekte/', file: 'de-index-esp32.png' },
	{ path: '/es/domotica/proyectos/', file: 'es-index-esp32.png' },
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
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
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
	await page.evaluate(() => document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')));
	await scrollToBottom(page);
	await page.waitForTimeout(1200);
	const dest = path.join(OUT, file);
	await page.screenshot({ path: dest, fullPage: true });
	console.log(' ->', dest);
}
await browser.close();
console.log('done', OUT);