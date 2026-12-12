#!/usr/bin/env node
/** Pleine page 1280px — lot L02 → /cursor/stores/self/modele-5ans-l02/ */
import { chromium } from 'playwright';
import fs, { mkdirSync } from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const OUT = '/cursor/stores/self/modele-5ans-l02/screenshots';
const DIST = path.join(process.cwd(), 'dist');
const PORT = 4323;

const PAGES = [
	{ path: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', file: 'mbot3-fr-full.png' },
	{ path: '/en/mbot3-release-date-rumors-mbot2-rover-alternatives/', file: 'mbot3-en-full.png' },
	{ path: '/de/mbot3-erscheinungstermin-geruechte-mbot2-rover-alternativen/', file: 'mbot3-de-full.png' },
	{ path: '/es/mbot3-fecha-lanzamiento-rumores-mbot2-rover-alternativas/', file: 'mbot3-es-full.png' },
];

mkdirSync(OUT, { recursive: true });

function startServe(root) {
	return spawn('npx', ['--yes', 'serve', root, '-l', String(PORT)], {
		stdio: 'ignore',
		cwd: process.cwd(),
	});
}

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

const server = startServe(DIST);
await new Promise((r) => setTimeout(r, 2500));
const base = `http://127.0.0.1:${PORT}`;

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: { width: 1280, height: 900 },
	localStorage: [{ name: 'robot-educatif-cookie-consent', value: 'accepted' }],
});
const page = await context.newPage();

for (const { path: p, file } of PAGES) {
	const url = `${base}${p}`;
	await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 });
	await page.waitForSelector('.guide-tpl .gt-wrap', { timeout: 60000 });
	await scrollToBottom(page);
	await page.waitForTimeout(400);
	const outPath = path.join(OUT, file);
	await page.screenshot({ path: outPath, fullPage: true });
	console.log('saved', outPath);
}

await browser.close();
server.kill('SIGTERM');