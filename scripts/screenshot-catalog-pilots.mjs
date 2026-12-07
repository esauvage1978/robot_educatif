#!/usr/bin/env node
import { chromium, devices } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = '/opt/cursor/artifacts/catalog-pilot-screenshots';
fs.mkdirSync(outDir, { recursive: true });

const pages = [
	{
		name: 'robot-4ans',
		url: `file://${path.join(dist, 'robot-enfant-4-ans/index.html')}`,
		catalogCrop: '/workspace/re_audit/catalogue-blocs/crops/v4/comparaison-titres-v4.png',
	},
	{
		name: 'homey-a9',
		url: `file://${path.join(dist, 'domotique/test-homey-pro-deballage-installation/index.html')}`,
		catalogCrop: '/workspace/re_audit/catalogue-blocs/crops/v4/comparaison-a9-homey-head.png',
	},
];

async function shot(page, url, filepath, viewport) {
	await page.setViewportSize(viewport);
	await page.goto(url, { waitUntil: 'networkidle' });
	await page.waitForTimeout(400);
	await page.screenshot({ path: filepath, fullPage: false });
}

const browser = await chromium.launch();

for (const p of pages) {
	const contextDesktop = await browser.newContext();
	const pageD = await contextDesktop.newPage();
	await shot(pageD, p.url, path.join(outDir, `${p.name}-desktop-1440.png`), { width: 1440, height: 900 });
	// Header crop — top ~520px
	const headerBuf = await pageD.screenshot({ clip: { x: 0, y: 0, width: 1440, height: 520 } });
	fs.writeFileSync(path.join(outDir, `${p.name}-header-desktop.png`), headerBuf);
	const headerA2 = await pageD.screenshot({ clip: { x: 0, y: 0, width: 520, height: 88 } });
	fs.writeFileSync(path.join(outDir, `${p.name}-header-a2-desktop.png`), headerA2);
	await contextDesktop.close();

	const iphone = devices['iPhone 13'];
	const contextMobile = await browser.newContext({ ...iphone });
	const pageM = await contextMobile.newPage();
	await pageM.goto(p.url, { waitUntil: 'networkidle' });
	await pageM.waitForTimeout(400);
	await pageM.screenshot({ path: path.join(outDir, `${p.name}-mobile-390.png`), fullPage: false });
	const headerM = await pageM.screenshot({ clip: { x: 0, y: 0, width: 390, height: 640 } });
	fs.writeFileSync(path.join(outDir, `${p.name}-header-mobile.png`), headerM);
	const headerA2m = await pageM.screenshot({ clip: { x: 0, y: 0, width: 390, height: 72 } });
	fs.writeFileSync(path.join(outDir, `${p.name}-header-a2-mobile.png`), headerA2m);
	await contextMobile.close();

	if (fs.existsSync(p.catalogCrop)) {
		fs.copyFileSync(p.catalogCrop, path.join(outDir, `${p.name}-catalog-reference.png`));
	}
}

await browser.close();
console.log('Screenshots:', outDir, fs.readdirSync(outDir));