#!/usr/bin/env node
/**
 * Mesure bbox + diff pixels par bloc vs owner (full6 / homey7) @ 390/1280/1440/1920.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const viewports = [390, 1280, 1440, 1920];
const outRoot = process.env.CATALOG_AUDIT_OUT || '/cursor/stores/self/artifacts/sec9';
const cmpDir = path.join(outRoot, 'compare');
fs.mkdirSync(cmpDir, { recursive: true });

const pages = [
	{
		key: '4ans',
		ref: '/home/ubuntu/.cursor/projects/workspace/uploads/full6-index_64f5.html',
		built: 'file:///workspace/dist/robot-enfant-4-ans/index.html',
		blocks: [
			{ id: 'a22-footer', ref: 'footer.rx-footer', built: 'footer.rx-footer' },
			{ id: 'a10-reponse30s', ref: '#cat-answer', built: '#cat-answer' },
			{ id: 'a12-modeles', ref: '#modeles', built: '#modeles' },
			{ id: 'b1-comparer-prix', ref: '#cat-prices', built: '#cat-prices' },
			{ id: 'a12-conclusion', ref: '.gsc-intent-conclusion', built: '.gsc-intent-conclusion' },
			{ id: 'c5-a-lire-aussi', ref: '.gt-readalso.rx', built: '.gt-readalso.rx' },
			{ id: 'c1-question', ref: 'section.aqf', built: 'section.aqf' },
			{ id: 'c4-c2-partager-vote', ref: '.gt-engage.rx', built: '.gt-engage.rx' },
		],
	},
	{
		key: 'homey',
		ref: '/home/ubuntu/.cursor/projects/workspace/uploads/homey7-index_086a.html',
		built: 'file:///workspace/dist/domotique/test-homey-pro-deballage-installation/index.html',
		blocks: [
			{ id: 'a22-footer', ref: 'footer.rx-footer', built: 'footer.rx-footer' },
			{ id: 'a10-produit', ref: '#cat-produit', built: '#cat-produit' },
			{ id: 'c5-a-lire-aussi', ref: '.gt-readalso.rx', built: '.gt-readalso.rx' },
			{ id: 'c1-question', ref: 'section.aqf', built: 'section.aqf' },
			{ id: 'c4-c2-partager-vote', ref: '.gt-engage.rx', built: '.gt-engage.rx' },
		],
	},
];

async function bbox(page, sel) {
	for (const s of sel.split(',').map((x) => x.trim())) {
		const el = await page.$(s);
		if (!el) continue;
		await el.scrollIntoViewIfNeeded().catch(() => {});
		const box = await el.boundingBox();
		if (box) return { sel: s, ...box };
	}
	return null;
}

async function shot(page, url, sel) {
	await page.goto(url, { waitUntil: 'load', timeout: 120_000 });
	await page.waitForTimeout(600);
	await page.evaluate(async () => {
		if (document.fonts?.ready) await document.fonts.ready;
	});
	const el = await page.$(sel.split(',')[0].trim());
	if (el) {
		await el.scrollIntoViewIfNeeded().catch(() => {});
		return el.screenshot({ type: 'png' });
	}
	return page.screenshot({ type: 'png' });
}

async function sideBySide(left, right, outPath) {
	const mL = await sharp(left).metadata();
	const mR = await sharp(right).metadata();
	const h = Math.max(mL.height || 0, mR.height || 0);
	const wL = mL.width || 0;
	const wR = mR.width || 0;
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
			{ input: await sharp(left).resize({ width: wL, height: h, fit: 'contain', background: '#fff' }).png().toBuffer(), left: pad, top: pad },
			{ input: await sharp(right).resize({ width: wR, height: h, fit: 'contain', background: '#fff' }).png().toBuffer(), left: pad * 2 + wL, top: pad },
		])
		.png()
		.toFile(outPath);
}

async function diffRatio(aBuf, bBuf) {
	const a = sharp(aBuf).resize({ width: 800 }).png();
	const b = sharp(bBuf).resize({ width: 800 }).png();
	const [rawA, rawB] = await Promise.all([a.raw().toBuffer({ resolveWithObject: true }), b.raw().toBuffer({ resolveWithObject: true })]);
	const len = Math.min(rawA.data.length, rawB.data.length);
	let diff = 0;
	for (let i = 0; i < len; i += 4) {
		if (Math.abs(rawA.data[i] - rawB.data[i]) > 8) diff++;
	}
	return diff / (len / 4);
}

const report = [];

const browser = await chromium.launch();
for (const pageDef of pages) {
	for (const vw of viewports) {
		const context = await browser.newContext({ viewport: { width: vw, height: 900 } });
		const refPage = await context.newPage();
		const builtPage = await context.newPage();
		const refUrl = `file://${pageDef.ref}`;
		for (const block of pageDef.blocks) {
			const refBox = await (async () => {
				await refPage.goto(refUrl, { waitUntil: 'load' });
				await refPage.waitForTimeout(400);
				return bbox(refPage, block.ref);
			})();
			await builtPage.goto(pageDef.built, { waitUntil: 'load' });
			await builtPage.waitForTimeout(400);
			const builtBox = await bbox(builtPage, block.built);
			const refBuf = await shot(refPage, refUrl, block.ref);
			const builtBuf = await shot(builtPage, pageDef.built, block.built);
			const name = `cmp-${pageDef.key}-${block.id}-${vw}.png`;
			const outPath = path.join(cmpDir, name);
			await sideBySide(refBuf, builtBuf, outPath);
			let pixelDiff = null;
			try {
				pixelDiff = await diffRatio(refBuf, builtBuf);
			} catch {
				pixelDiff = null;
			}
			report.push({
				page: pageDef.key,
				block: block.id,
				viewport: vw,
				refBox,
				builtBox,
				dw: refBox && builtBox ? Math.round(builtBox.width - refBox.width) : null,
				dh: refBox && builtBox ? Math.round(builtBox.height - refBox.height) : null,
				pixelDiff,
				compare: name,
			});
		}
		await context.close();
	}
}
await browser.close();

const reportPath = path.join(outRoot, 'block-audit-report.json');
fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), report }, null, 2));
console.log(JSON.stringify({ reportPath, compares: report.length, cmpDir }, null, 2));