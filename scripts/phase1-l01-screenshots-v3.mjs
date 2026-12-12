#!/usr/bin/env node
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const COOKIE_CONSENT_STORAGE_KEY = 'robot-educatif-cookie-consent';
const BASE = process.env.PREVIEW_URL || 'http://127.0.0.1:4322';
const OUT = process.env.OUT_DIR || '/cursor/stores/self/modele-5ans-phase1/screenshots-apres-v3';
const DIST = process.env.DIST_DIR || path.join(process.cwd(), 'dist');

const PAGES = [
	{ path: '/quel-robot-acheter-enfant-5-ans-guide-achat/', file: 'modele-5ans.png' },
	{ path: '/c-arduino-boucles-timing/', file: 'tutoriel-c-arduino-boucles.png' },
	{ path: '/mbot2-vs-cyberpi-comparatif/', file: 'mbot2-vs-cyberpi-comparatif.png' },
	{
		path: '/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/',
		file: 'smart-home-2027-en.png',
	},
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

async function verifyDistAssets(page, pageUrl, report) {
	const srcs = await page.evaluate(() =>
		[...document.querySelectorAll('.gt-readalso__card img, .editorial-read-also img, .gt-readalso img')]
			.map((i) => i.getAttribute('src'))
			.filter(Boolean),
	);
	for (const src of srcs) {
		const resolved = new URL(src, pageUrl).pathname;
		const clean = resolved.split('?')[0].replace(/^\//, '');
		const local = path.join(DIST, clean);
		try {
			const ok = await import('node:fs').then((fs) => fs.existsSync(local));
			if (!ok) report.push({ src, status: 'missing-dist' });
		} catch {
			report.push({ src, status: 'error' });
		}
	}
}

const browser = await chromium.launch();
const context = await browser.newContext({
	viewport: { width: 1280, height: 900 },
	deviceScaleFactor: 1,
});
await context.addInitScript(
	({ key }) => {
		try {
			localStorage.setItem(key, 'accepted');
		} catch {
			/* ignore */
		}
	},
	{ key: COOKIE_CONSENT_STORAGE_KEY },
);

const page = await context.newPage();
const imgReport = [];

for (const { path: p, file } of PAGES) {
	const url = `${BASE}${p}`;
	console.log('capture', url);
	await page.goto(url, { waitUntil: 'networkidle', timeout: 180_000 });
	const reject = page.locator('#cookie-consent-reject');
	if (await reject.isVisible().catch(() => false)) await reject.click();
	const accept = page.locator('#cookie-consent-accept');
	if (await accept.isVisible().catch(() => false)) await accept.click();
	await page.evaluate(() => {
		document.querySelectorAll('img').forEach((img) => {
			img.loading = 'eager';
			img.removeAttribute('loading');
		});
	});
	await scrollToBottom(page);
	await page.waitForTimeout(1500);
	await waitImages(page);
	await verifyDistAssets(page, url, imgReport);
	const dest = path.join(OUT, file);
	await page.screenshot({ path: dest, fullPage: true });
	console.log('  ->', dest);
}

const LIVE =
	process.env.LIVE_URL || 'https://robot-educatif.info/quel-robot-acheter-enfant-5-ans-guide-achat/';
const LOCAL = `${BASE}/quel-robot-acheter-enfant-5-ans-guide-achat/`;
for (const [label, url] of [
	['live', LIVE],
	['local', LOCAL],
]) {
	await page.goto(url, { waitUntil: 'networkidle', timeout: 180_000 });
	await page.evaluate(() => {
		document.querySelectorAll('img').forEach((img) => {
			img.loading = 'eager';
		});
	});
	await scrollToBottom(page);
	await page.locator('#botley-2, article#botley-2').first().scrollIntoViewIfNeeded();
	await page.waitForTimeout(800);
	const cardShot = path.join(OUT, `product-card-${label}.png`);
	await page.locator('#botley-2, article#botley-2').first().screenshot({ path: cardShot });
	console.log('  card', label, '->', cardShot);
}

const liveCard = path.join(OUT, 'product-card-live.png');
const localCard = path.join(OUT, 'product-card-local.png');
const comboOut = path.join(OUT, 'product-card-live-vs-local.png');
try {
	const { spawnSync } = await import('node:child_process');
	const py = `from PIL import Image, ImageDraw, ImageFont
import sys
live, local, out = sys.argv[1:4]
a, b = Image.open(live).convert('RGB'), Image.open(local).convert('RGB')
w = max(a.width, b.width)
def scale(im):
    if im.width == w: return im
    h = int(im.height * w / im.width)
    return im.resize((w, h), Image.Resampling.LANCZOS)
a, b = scale(a), scale(b)
pad, label_h = 12, 36
canvas_h = label_h + a.height + pad * 2
canvas = Image.new('RGB', (w * 2 + pad * 3, canvas_h), '#f0f4f8')
draw = ImageDraw.Draw(canvas)
draw.text((pad, 8), 'Live — robot-educatif.info', fill='#101c32')
draw.text((w + pad * 2, 8), 'Build local (dist)', fill='#101c32')
y = label_h + pad
canvas.paste(a, (pad, y))
canvas.paste(b, (w + pad * 2, y))
canvas.save(out, 'PNG')
`;
	const r = spawnSync('python3', ['-c', py, liveCard, localCard, comboOut], { encoding: 'utf8' });
	if (r.status !== 0) throw new Error(r.stderr || 'PIL composite failed');
	console.log('  combo ->', comboOut);
} catch (e) {
	console.warn('PIL composite skipped:', e.message || e);
}

await browser.close();
if (imgReport.length) {
	console.warn('image checks:', imgReport);
	process.exitCode = 1;
}
console.log('done', OUT);