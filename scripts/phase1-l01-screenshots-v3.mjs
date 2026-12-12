#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-phase1/screenshots-apres-v3';
const DIST = process.env.DIST_DIR || path.join(process.cwd(), 'dist');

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

async function waitImages(page) {
	await page.evaluate(async () => {
		const imgs = [...document.querySelectorAll('img[src]')];
		await Promise.all(
			imgs.map(
				(img) =>
					new Promise((res) => {
						if (img.complete && img.naturalWidth > 0) return res();
						img.loading = 'eager';
						const done = () => res();
						img.addEventListener('load', done, { once: true });
						img.addEventListener('error', done, { once: true });
						setTimeout(done, 8000);
					}),
			),
		);
	});
}

async function verifyDistAssets(page, pageUrl, report) {
	const srcs = await page.evaluate(() =>
		[...document.querySelectorAll('.gt-readalso__card img, .editorial-read-also img, .gt-readalso img')]
			.map((i) => i.getAttribute('src'))
			.filter(Boolean),
	);
	for (const src of srcs) {
		const resolved = new URL(src, pageUrl).pathname;
		const clean = resolved.split('?')[0].replace(/^\//, '');
		const local = path.join(DIST, clean);
		try {
			const ok = await import('node:fs').then((fs) => fs.existsSync(local));
			if (!ok) report.push({ src, status: 'missing-dist' });
		} catch {
			report.push({ src, status: 'error' });
		}
	}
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
const imgReport = [];

for (const { path: p, file } of PAGES) {
	const url = `${BASE}${p}`;
	console.log('capture', url);
	await page.goto(url, { waitUntil: 'networkidle', timeout: 180_000 });
	const reject = page.locator('#cookie-consent-reject');
	if (await reject.isVisible().catch(() => false)) await reject.click();
	const accept = page.locator('#cookie-consent-accept');
	if (await accept.isVisible().catch(() => false)) await accept.click();
	await page.evaluate(() => {
		document.querySelectorAll('img').forEach((img) => {
			img.loading = 'eager';
			img.removeAttribute('loading');
		});
	});
	await scrollToBottom(page);
	await page.waitForTimeout(1500);
	await waitImages(page);
	await verifyDistAssets(page, url, imgReport);
	const dest = path.join(OUT, file);
	await page.screenshot({ path: dest, fullPage: true });
	console.log('  ->', dest);
}

await browser.close();
if (imgReport.length) {
	console.warn('image checks:', imgReport);
	process.exitCode = 1;
}
console.log('done', OUT);