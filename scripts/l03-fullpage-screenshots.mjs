#!/usr/bin/env node
/** Captures pleine page 1280px — 4 URLs lot L03 vers /cursor/stores/self/modele-5ans-l03/ */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-l03';
const DIST = process.env.DIST_DIR || path.join(process.cwd(), 'dist');
const PORT = Number(process.env.PREVIEW_PORT || 4323);
const BASE = `http://127.0.0.1:${PORT}`;

const PAGES = [
	{ path: '/sphero-blueprint-robotics-presentation-avis-robot-modulaire/', file: 'fr-sphero-blueprint.png' },
	{ path: '/en/makeblock-cyberpi-overview/', file: 'en-cyberpi-overview.png' },
	{ path: '/de/sphero-blueprint-robotics-test-modularer-roboter/', file: 'de-sphero-blueprint.png' },
	{ path: '/es/mbot-opinion-vale-la-pena/', file: 'es-mbot-opinion.png' },
];

mkdirSync(OUT, { recursive: true });

const server = spawn('npx', ['--yes', 'serve', DIST, '-l', String(PORT), '--no-request-logging'], {
	stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 2500));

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
	const url = BASE + p;
	console.log('[l03-fullpage]', url);
	await page.goto(url, { waitUntil: 'load', timeout: 120_000 });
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
server.kill('SIGTERM');