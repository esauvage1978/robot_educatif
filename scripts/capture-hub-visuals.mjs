#!/usr/bin/env node
/**
 * Captures pleine page (segments ~1200px) pour revue visuelle hubs domotique.
 * Usage: node scripts/capture-hub-visuals.mjs --base http://127.0.0.1:4321 --out /opt/cursor/artifacts
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const SEGMENT_H = 1200;

function parseArgs(argv) {
	const out = { base: 'http://127.0.0.1:4321', outDir: '/opt/cursor/artifacts', tag: 'build' };
	for (let i = 2; i < argv.length; i++) {
		if (argv[i] === '--base') out.base = argv[++i];
		else if (argv[i] === '--out') out.outDir = argv[++i];
		else if (argv[i] === '--tag') out.tag = argv[++i];
	}
	return out;
}

/** @param {import('playwright').Page} page */
async function captureSegmented(page, fileBase) {
	await page.evaluate(() => window.scrollTo(0, 0));
	const total = await page.evaluate(() => document.documentElement.scrollHeight);
	const viewport = page.viewportSize();
	const w = viewport?.width ?? 1440;
	let y = 0;
	let part = 0;
	while (y < total) {
		await page.evaluate((yy) => window.scrollTo(0, yy), y);
		await page.waitForTimeout(120);
		const shot = `${fileBase}-part${String(part).padStart(2, '0')}.png`;
		await page.screenshot({ path: shot, fullPage: false });
		y += SEGMENT_H;
		part++;
	}
	return part;
}

const { base, outDir, tag } = parseArgs(process.argv);
fs.mkdirSync(outDir, { recursive: true });

const jobs = [
	{ slug: 'domotique-fr-desktop', path: '/domotique/', width: 1440 },
	{ slug: 'domotique-fr-mobile', path: '/domotique/', width: 390 },
	{ slug: 'domotique-en-desktop', path: '/en/smart-home/', width: 1440 },
	{ slug: 'domotique-de-desktop', path: '/de/smart-home/', width: 1440 },
	{ slug: 'domotique-it-desktop', path: '/it/domotica/', width: 1440 },
	{ slug: 'domotique-es-desktop', path: '/es/domotica/', width: 1440 },
	{ slug: 'domotique-nl-desktop', path: '/nl/smart-home/', width: 1440 },
	{ slug: 'domotique-uk-desktop', path: '/uk/smart-home/', width: 1440 },
	{ slug: 'domotique-ca-desktop', path: '/ca/smart-home/', width: 1440 },
	{ slug: 'domotique-fr-ca-desktop', path: '/fr-ca/domotique/', width: 1440 },
	{
		slug: 'ref-guide-5ans-desktop',
		path: '/quel-robot-acheter-enfant-5-ans-guide-achat/',
		width: 1440,
	},
];

const browser = await chromium.launch();
try {
	for (const job of jobs) {
		const context = await browser.newContext({
			viewport: { width: job.width, height: Math.min(SEGMENT_H, 900) },
			deviceScaleFactor: 1,
		});
		const page = await context.newPage();
		const url = `${base.replace(/\/$/, '')}${job.path}`;
		await page.goto(url, { waitUntil: 'networkidle', timeout: 120_000 });
		const fileBase = path.join(outDir, `${job.slug}-${tag}`);
		const parts = await captureSegmented(page, fileBase);
		console.log(JSON.stringify({ url, width: job.width, parts, tag }));
		await context.close();
	}
} finally {
	await browser.close();
}