#!/usr/bin/env node
import { chromium, devices } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = '/opt/cursor/artifacts/robot-4ans-sections';
fs.mkdirSync(outDir, { recursive: true });
const url = `file:///workspace/dist/robot-enfant-4-ans/index.html`;

const sections = [
	{ id: 'header', sel: '.site-header', height: 120 },
	{ id: 'poster', sel: '.ph-head', height: 420 },
	{ id: 'toc-answer', sel: '#cat-answer', height: 520 },
	{ id: 'points', sel: '#cat-points', height: 520 },
	{ id: 'modeles', sel: '#modeles', height: 900 },
	{ id: 'prices', sel: '#cat-prices', height: 700 },
	{ id: 'conclusion', sel: '.gsc-intent-conclusion--catalog', height: 560 },
	{ id: 'faq', sel: '#cat-faq', height: 520 },
	{ id: 'engage', sel: '.catalog-engage', height: 900 },
];

async function capture(page, width, tag) {
	await page.setViewportSize({ width, height: 1000 });
	await page.goto(url, { waitUntil: 'networkidle' });
	for (const s of sections) {
		const el = await page.$(s.sel);
		if (!el) {
			console.warn('missing', s.id, width);
			continue;
		}
		await el.scrollIntoViewIfNeeded();
		await page.waitForTimeout(200);
		const box = await el.boundingBox();
		if (!box || box.width < 2 || box.height < 2) continue;
		const clip = {
			x: Math.max(0, box.x - 8),
			y: Math.max(0, box.y - 4),
			width: Math.min(width, box.width + 16),
			height: Math.min(s.height, box.height + 12),
		};
		await page.screenshot({ path: path.join(outDir, `${s.id}-${tag}.png`), clip });
	}
}

const browser = await chromium.launch();
const page = await browser.newPage();
await capture(page, 1440, '1440');
await capture(page, 1920, '1920');
await page.close();
const ctx = await browser.newContext({ ...devices['iPhone 13'] });
const pageM = await ctx.newPage();
await capture(pageM, 390, '390');
await browser.close();
console.log('saved to', outDir);