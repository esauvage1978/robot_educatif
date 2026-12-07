#!/usr/bin/env node
/**
 * Side-by-side catalog (blocs HTML) | pilot page at same viewport width.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const outDir = '/opt/cursor/artifacts/robot-4ans-compare';
fs.mkdirSync(outDir, { recursive: true });

const catalogUrl = `file:///home/ubuntu/.cursor/projects/workspace/uploads/blocs-robot-educatif_55bf.html`;
const pilotUrl = `file:///workspace/dist/robot-enfant-4-ans/index.html`;

const sections = [
	{ id: 'header', catalogSel: '#a02 #hd-desk .hd-in', pilotSel: '.header-bar', height: 120 },
	{ id: 'poster', catalogSel: '#a09 .ph2', pilotSel: '.ph-head', height: 200 },
	{ id: 'answer', catalogSel: '#a10 .ans', pilotSel: '#cat-answer', height: 480 },
	{ id: 'points', catalogSel: '#a14 .points', pilotSel: '#cat-points', height: 480 },
	{ id: 'engage-follow', catalogSel: '#a07 .nl', pilotSel: '.catalog-follow-strip', height: 160 },
	{ id: 'modeles', catalogSel: '#a12 .cmp', pilotSel: '#modeles .catalog-cmp', height: 720 },
	{ id: 'conclusion', catalogSel: '#a11 .prod-card', pilotSel: '.gsc-intent-conclusion--catalog .prod-card', height: 520 },
	{ id: 'engage-share', catalogSel: '#c04 .share-bar', pilotSel: '.catalog-engage .catalog-share-bar', height: 120 },
	{ id: 'engage-vote', catalogSel: '#c02 .vote', pilotSel: '.catalog-vote-wrap', height: 140 },
	{ id: 'engage-form', catalogSel: '#c01 .cf', pilotSel: '.catalog-cf-wrap .aqf', height: 420 },
];

const viewports = [390, 1440, 1920];

async function shot(page, url, sel, width, height) {
	await page.setViewportSize({ width, height: 1000 });
	await page.goto(url, { waitUntil: 'networkidle' });
	const el = await page.$(sel);
	if (!el) return null;
	await el.scrollIntoViewIfNeeded();
	await page.waitForTimeout(250);
	const box = await el.boundingBox();
	if (!box) return null;
	const clip = {
		x: Math.max(0, box.x),
		y: Math.max(0, box.y),
		width: Math.min(width, box.width),
		height: Math.min(height, box.height),
	};
	return page.screenshot({ clip, type: 'png' });
}

async function sideBySide(leftBuf, rightBuf, outPath) {
	const metaL = await sharp(leftBuf).metadata();
	const metaR = await sharp(rightBuf).metadata();
	const h = Math.max(metaL.height || 0, metaR.height || 0);
	const wL = metaL.width || 0;
	const wR = metaR.width || 0;
	const pad = 12;
	const canvasW = wL + wR + pad * 3;
	const canvasH = h + pad * 2;
	const leftP = await sharp(leftBuf)
		.resize({ width: wL, height: h, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
		.png()
		.toBuffer();
	const rightP = await sharp(rightBuf)
		.resize({ width: wR, height: h, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
		.png()
		.toBuffer();
	await sharp({
		create: {
			width: canvasW,
			height: canvasH,
			channels: 4,
			background: { r: 238, g: 242, b: 247, alpha: 1 },
		},
	})
		.composite([
			{ input: leftP, left: pad, top: pad },
			{ input: rightP, left: wL + pad * 2, top: pad },
		])
		.png()
		.toFile(outPath);
}

const browser = await chromium.launch();

for (const vp of viewports) {
	for (const s of sections) {
		const catPage = await browser.newPage();
		const catBuf = await shot(catPage, catalogUrl, s.catalogSel, vp, s.height);
		await catPage.close();
		const pilPage = await browser.newPage();
		const pilBuf = await shot(pilPage, pilotUrl, s.pilotSel, vp, s.height);
		await pilPage.close();
		if (!catBuf || !pilBuf) {
			console.warn('skip', s.id, vp);
			continue;
		}
		const out = path.join(outDir, `${s.id}-${vp}.png`);
		await sideBySide(catBuf, pilBuf, out);
		console.log('wrote', out);
	}
}

await browser.close();