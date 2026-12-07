#!/usr/bin/env node
/**
 * QA matrix: overflow, serif, owner vs built block compares → agent store.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const STORE = '/cursor/stores/self/artifacts';
const REF = '/home/ubuntu/.cursor/projects/workspace/uploads';
fs.mkdirSync(STORE, { recursive: true });

const samples = [
	{ path: '/', type: 'home' },
	{ path: '/robot-enfant-4-ans/', type: 'guide', ref: `${REF}/full6-index_64f5.html`, builtSel: '#cat-answer', refSel: '#cat-answer' },
	{ path: '/domotique/test-homey-pro-deballage-installation/', type: 'guide', ref: `${REF}/homey7-index_086a.html`, builtSel: '.ph-head,.ph2', refSel: '.ph-head,.ph2' },
	{ path: '/meilleur-robot-programmable-enfant-2026/', type: 'guide' },
	{ path: '/10-projets-mbot-gratuits-classe-faciles/', type: 'tutorial' },
	{ path: '/partenaires/', type: 'partner' },
	{ path: '/categorie/', type: 'category' },
	{ path: '/outil-quel-robot-enfant/', type: 'tool' },
	{ path: '/de/', type: 'home-de' },
	{ path: '/en/', type: 'home-en' },
	{ path: '/en/best-programmable-robot-for-kids/', type: 'guide-en' },
];

const widths = [1920, 1440, 1280, 390, 360];
const distBase = 'file:///workspace/dist';
const audit = [];

async function shot(page, url, sel) {
	await page.goto(url, { waitUntil: 'load', timeout: 120_000 });
	await page.waitForTimeout(350);
	for (const s of (sel || 'body').split(',').map((x) => x.trim())) {
		const el = await page.$(s);
		if (el) {
			await el.scrollIntoViewIfNeeded();
			return el.screenshot({ type: 'png' });
		}
	}
	return page.screenshot({ type: 'png', fullPage: false });
}

async function sideBySide(a, b, out) {
	const m1 = await sharp(a).metadata();
	const m2 = await sharp(b).metadata();
	const h = Math.max(m1.height || 0, m2.height || 0);
	const w1 = m1.width || 0;
	const w2 = m2.width || 0;
	const pad = 10;
	await sharp({
		create: { width: w1 + w2 + pad * 3, height: h + pad * 2, channels: 4, background: '#eef2f7' },
	})
		.composite([
			{ input: await sharp(a).resize({ width: w1, height: h, fit: 'contain', background: '#fff' }).png().toBuffer(), left: pad, top: pad },
			{ input: await sharp(b).resize({ width: w2, height: h, fit: 'contain', background: '#fff' }).png().toBuffer(), left: w1 + pad * 2, top: pad },
		])
		.png()
		.toFile(out);
}

const browser = await chromium.launch();
for (const s of samples) {
	const slug = s.path.replace(/\//g, '_').replace(/_$/,'') || 'home';
	const compareDir = path.join(STORE, 'compare', slug);
	fs.mkdirSync(compareDir, { recursive: true });
	for (const w of widths) {
		const page = await browser.newPage({ viewport: { width: w, height: 900 } });
		const url = `${distBase}${s.path === '/' ? '/index.html' : s.path + 'index.html'}`;
		await page.goto(url, { waitUntil: 'load' });
		const metrics = await page.evaluate(() => ({
			overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
			georgia: [...document.querySelectorAll('*')].some((el) => /georgia/i.test(getComputedStyle(el).fontFamily || '') && el.textContent?.trim()),
		}));
		audit.push({ path: s.path, width: w, type: s.type, ...metrics });
		if (s.ref && (w === 1440 || w === 390)) {
			const refBuf = await shot(page, `file://${s.ref}`, s.refSel);
			const builtBuf = await shot(page, url, s.builtSel);
			await sideBySide(refBuf, builtBuf, path.join(compareDir, `owner-vs-built-${w}.png`));
		}
		await page.screenshot({ path: path.join(compareDir, `page-${w}.png`), fullPage: w <= 390 });
		await page.close();
	}
}
await browser.close();

fs.writeFileSync(path.join(STORE, 'catalog-qa-audit.json'), JSON.stringify(audit, null, 2));
console.log(JSON.stringify({ store: STORE, audit: path.join(STORE, 'catalog-qa-audit.json'), compares: path.join(STORE, 'compare') }, null, 2));