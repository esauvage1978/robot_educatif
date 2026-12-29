#!/usr/bin/env node
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = '/opt/cursor/artifacts/v3';

const SHOTS = [
	{ name: 'fr-matrice-desktop', path: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/', w: 1280, h: 900 },
	{ name: 'fr-matrice-mobile', path: '/domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/', w: 390, h: 844 },
	{ name: 'fr-tableau-pi-mobile', path: '/domotique/tableau-raspberry-hat/', w: 390, h: 844 },
	{ name: 'fr-configurateur-desktop', path: '/domotique/configurateur-projet-domotique/', w: 1280, h: 900 },
	{ name: 'fr-diagnostic-desktop', path: '/domotique/diagnostic-par-symptome/', w: 1280, h: 900 },
	{ name: 'fr-simulateur-desktop', path: '/domotique/simulateur-couverture-zigbee/', w: 1280, h: 1100 },
	{ name: 'fr-pieces-desktop', path: '/domotique/pieces-detachees-capteurs-compatibles-moins-cher/', w: 1280, h: 900 },
	{ name: 'en-matrix-desktop', path: '/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/', w: 1280, h: 900 },
	{ name: 'de-simulator-desktop', path: '/de/smart-home/zigbee-reichweiten-simulator/', w: 1280, h: 1100 },
	{ name: 'nl-topics-desktop', path: '/nl/smart-home/topics/', w: 1280, h: 900 },
	{ name: 'fr-robot-choix-desktop', path: '/quel-robot-educatif-choisir/', w: 1280, h: 900 },
];

async function staticServer() {
	const mime = {
		'.html': 'text/html; charset=utf-8',
		'.js': 'text/javascript',
		'.css': 'text/css',
		'.webp': 'image/webp',
		'.png': 'image/png',
		'.svg': 'image/svg+xml',
		'.woff2': 'font/woff2',
	};
	return new Promise((resolve) => {
		const server = createServer(async (req, res) => {
			let urlPath = decodeURIComponent(req.url?.split('?')[0] || '/');
			if (urlPath.endsWith('/')) urlPath += 'index.html';
			const filePath = path.join(dist, urlPath.replace(/^\//, ''));
			try {
				const buf = await readFile(filePath);
				res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' });
				res.end(buf);
			} catch {
				res.writeHead(404);
				res.end('Not found');
			}
		});
		server.listen(0, '127.0.0.1', () => {
			const { port } = server.address();
			resolve({ server, base: `http://127.0.0.1:${port}` });
		});
	});
}

async function dismissCookies(page) {
	await page.evaluate(() => {
		try {
			localStorage.setItem('cookie_consent', 'accepted');
			localStorage.setItem('cookieConsent', 'true');
		} catch {
			/* ignore */
		}
	});
	const btn = page.locator('button:has-text("Accepter"), button:has-text("Accept")').first();
	if (await btn.isVisible({ timeout: 800 }).catch(() => false)) {
		await btn.click().catch(() => {});
		await page.waitForTimeout(300);
	}
}

async function main() {
	await mkdir(outDir, { recursive: true });
	const { server, base } = await staticServer();
	const browser = await chromium.launch({ headless: true });
	for (const s of SHOTS) {
		const ctx = await browser.newContext({
			viewport: { width: s.w, height: s.h },
		});
		const page = await ctx.newPage();
		await page.goto(`${base}${s.path}`, { waitUntil: 'networkidle', timeout: 90_000 });
		await dismissCookies(page);
		if (s.path.includes('simulateur') || s.path.includes('simulator') || s.path.includes('reichweiten')) {
			await page.waitForTimeout(1500);
		}
		await page.screenshot({ path: path.join(outDir, `${s.name}.png`), fullPage: true });
		await ctx.close();
		console.log('saved', s.name);
	}
	await browser.close();
	server.close();
}

main();