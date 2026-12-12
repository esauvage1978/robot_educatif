#!/usr/bin/env node
import { chromium } from 'playwright';
import fs, { mkdirSync } from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-phase1/screenshots-l02-v1';
const DIST = process.env.DIST_DIR || path.join(process.cwd(), 'dist');

const PAGES = [
	{ path: '/mbot3-date-sortie-rumeurs-mbot2-rover-alternatives/', file: 'mbot3-fr.png' },
	{ path: '/en/mbot-vs-lego-robot/', file: 'mbot-vs-lego-en.png' },
	{ path: '/de/robotik-geschenkideen-nach-alter/', file: 'gifts-de.png' },
	{ path: '/en/educational-robot-age-6/', file: 'age6-en.png' },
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

function staticServer(root) {
	return http.createServer((req, res) => {
		const u = new URL(req.url || '/', 'http://localhost');
		let p = decodeURIComponent(u.pathname);
		if (p.endsWith('/')) p += 'index.html';
		const file = path.join(root, p.replace(/^\//, ''));
		if (!file.startsWith(root) || !fs.existsSync(file)) {
			res.statusCode = 404;
			res.end('not found');
			return;
		}
		res.setHeader('Content-Type', file.endsWith('.html') ? 'text/html' : 'application/octet-stream');
		res.end(fs.readFileSync(file));
	});
}

const useDist = process.env.USE_DIST === '1';
let server;
let baseUrl = BASE;

if (useDist) {
	server = staticServer(DIST);
	await new Promise((r) => server.listen(4322, '127.0.0.1', r));
	baseUrl = 'http://127.0.0.1:4322';
}

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: { width: 1280, height: 900 },
	deviceScaleFactor: 1,
});
await context.addInitScript((key) => {
	try {
		localStorage.setItem(key, JSON.stringify({ analytics: false, ts: Date.now() }));
	} catch {}
}, COOKIE_CONSENT_STORAGE_KEY);

for (const { path: pagePath, file } of PAGES) {
	const page = await context.newPage();
	const url = new URL(pagePath, baseUrl).href;
	await page.goto(url, { waitUntil: 'networkidle', timeout: 120000 });
	await waitImages(page);
	await scrollToBottom(page);
	await page.waitForTimeout(400);
	const full = await page.screenshot({ fullPage: true });
	fs.writeFileSync(path.join(OUT, file), full);
	console.log('saved', file);
	await page.close();
}

await browser.close();
if (server) server.close();
console.log('OUT', OUT);