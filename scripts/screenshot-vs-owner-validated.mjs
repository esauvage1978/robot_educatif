#!/usr/bin/env node
/**
 * Side-by-side owner-validated HTML (full6 / homey7) vs built dist pilots.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const pairs = [
	{
		name: 'robot-4ans',
		ref: '/home/ubuntu/.cursor/projects/workspace/uploads/full6-index_64f5.html',
		built: 'file:///workspace/dist/robot-enfant-4-ans/index.html',
		sections: [
			{ id: 'header', refSel: '.header-bar', builtSel: '.header-bar', height: 120 },
			{ id: 'poster', refSel: '.ph-head', builtSel: '.ph-head', height: 220 },
			{ id: 'answer', refSel: '#cat-answer', builtSel: '#cat-answer', height: 520 },
			{ id: 'modeles', refSel: '#modeles', builtSel: '#modeles', height: 800 },
			{ id: 'engage', refSel: '.gt-engage.rx, .catalog-engage', builtSel: '.gt-engage.rx, .catalog-engage', height: 900 },
		],
	},
	{
		name: 'homey',
		ref: '/home/ubuntu/.cursor/projects/workspace/uploads/homey7-index_086a.html',
		built: 'file:///workspace/dist/domotique/test-homey-pro-deballage-installation/index.html',
		sections: [
			{ id: 'header', refSel: '.header-bar', builtSel: '.header-bar', height: 120 },
			{ id: 'poster', refSel: '.ph-head, .ph2', builtSel: '.ph-head, .ph2', height: 240 },
			{ id: 'steps', refSel: '#blk-steps-title', builtSel: '#blk-steps-title', height: 600 },
			{ id: 'engage', refSel: '.gt-engage.rx, .catalog-engage', builtSel: '.gt-engage.rx, .catalog-engage', height: 900 },
		],
	},
];

const viewports = [390, 1440];
const outRoot = '/cursor/stores/self/artifacts/validated-compare';
fs.mkdirSync(outRoot, { recursive: true });

async function pick(page, url, sel) {
	await page.goto(url, { waitUntil: 'load' });
	await page.waitForTimeout(400);
	for (const s of sel.split(',').map((x) => x.trim())) {
		const el = await page.$(s);
		if (el) {
			await el.scrollIntoViewIfNeeded();
			return el.screenshot({ type: 'png' });
		}
	}
	return page.screenshot({ type: 'png', fullPage: false });
}

async function sideBySide(leftBuf, rightBuf, outPath) {
	const metaL = await sharp(leftBuf).metadata();
	const metaR = await sharp(rightBuf).metadata();
	const h = Math.max(metaL.height || 0, metaR.height || 0);
	const wL = metaL.width || 0;
	const wR = metaR.width || 0;
	const pad = 12;
	await sharp({
		create: {
			width: wL + wR + pad * 3,
			height: h + pad * 2,
			channels: 4,
			background: { r: 238, g: 242, b: 247, alpha: 1 },
		},
	})
		.composite([
			{
				input: await sharp(leftBuf)
					.resize({ width: wL, height: h, fit: 'contain', background: '#fff' })
					.png()
					.toBuffer(),
				left: pad,
				top: pad,
			},
			{
				input: await sharp(rightBuf)
					.resize({ width: wR, height: h, fit: 'contain', background: '#fff' })
					.png()
					.toBuffer(),
				left: wL + pad * 2,
				top: pad,
			},
		])
		.png()
		.toFile(outPath);
}

const browser = await chromium.launch();
for (const pair of pairs) {
	const dir = path.join(outRoot, pair.name);
	fs.mkdirSync(dir, { recursive: true });
	for (const vp of viewports) {
		const page = await browser.newPage({ viewport: { width: vp, height: 1200 } });
		for (const sec of pair.sections) {
			const refBuf = await pick(
				page,
				`file://${pair.ref}`,
				sec.refSel,
			);
			const builtBuf = await pick(page, pair.built, sec.builtSel);
			const out = path.join(dir, `${sec.id}-${vp}.png`);
			await sideBySide(refBuf, builtBuf, out);
		}
		await page.close();
	}
}
await browser.close();
console.log(JSON.stringify({ outRoot, viewports }, null, 2));