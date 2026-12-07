#!/usr/bin/env node
/**
 * Mesure bbox + diff pixels par bloc vs owner (full6 / homey7) @ 390/1280/1440/1920.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import sharp from 'sharp';

const viewports = [390, 1280, 1440, 1920];
const outRoot = process.env.CATALOG_AUDIT_OUT || '/cursor/stores/self/artifacts/sec11';
const cmpDir = path.join(outRoot, 'compare');
const distRoot = process.env.CATALOG_DIST || '/workspace/dist';
const PORT = Number(process.env.CATALOG_AUDIT_PORT || 4173);
const BASE = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(cmpDir, { recursive: true });

function rewriteOwnerForDist(html) {
	let out = html;
	out = out.replace(/\b(src|href)="\/(images|fonts|go)\//g, '$1="../$2/');
	out = out.replace(/\b(src|href)="\/favicon/g, '$1="../favicon');
	out = out.replace(/#ti-/g, '#rxc-ti-');
	return out;
}

function writeOwnerRef(src, destRel) {
	const dest = path.join(distRoot, destRel);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.writeFileSync(dest, rewriteOwnerForDist(fs.readFileSync(src, 'utf8')));
}

writeOwnerRef(
	'/home/ubuntu/.cursor/projects/workspace/uploads/full6-index_64f5.html',
	'robot-enfant-4-ans/_owner-ref.html',
);
writeOwnerRef(
	'/home/ubuntu/.cursor/projects/workspace/uploads/homey7-index_086a.html',
	'domotique/test-homey-pro-deballage-installation/_owner-ref.html',
);

const pages = [
	{
		key: '4ans',
		ref: `${BASE}/robot-enfant-4-ans/_owner-ref.html`,
		built: `${BASE}/robot-enfant-4-ans/`,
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
		ref: `${BASE}/domotique/test-homey-pro-deballage-installation/_owner-ref.html`,
		built: `${BASE}/domotique/test-homey-pro-deballage-installation/`,
		blocks: [
			{ id: 'a22-footer', ref: 'footer.rx-footer', built: 'footer.rx-footer' },
			{ id: 'a10-produit', ref: '#cat-produit', built: '#cat-produit' },
			{ id: 'c5-a-lire-aussi', ref: '.gt-readalso.rx', built: '.gt-readalso.rx' },
			{ id: 'c1-question', ref: 'section.aqf', built: 'section.aqf' },
			{ id: 'c4-c2-partager-vote', ref: '.gt-engage.rx', built: '.gt-engage.rx' },
		],
	},
];

async function startServer() {
	const proc = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], {
		cwd: distRoot,
		stdio: 'pipe',
	});
	for (let i = 0; i < 40; i++) {
		try {
			const res = await fetch(`${BASE}/`);
			if (res.ok) return proc;
		} catch {
			await new Promise((r) => setTimeout(r, 250));
		}
	}
	proc.kill('SIGTERM');
	throw new Error('http.server failed to start');
}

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

async function stabilize(page) {
	await page.evaluate(() => {
		document.querySelectorAll('.cookie-consent').forEach((n) => n.setAttribute('hidden', ''));
	});
	await page.waitForTimeout(300);
	if (documentFonts(page)) {
		await page.evaluate(async () => {
			if (document.fonts?.ready) await document.fonts.ready;
		});
	}
	await page.waitForTimeout(400);
}

function documentFonts(page) {
	return page;
}

async function shot(page, url, sel) {
	await page.goto(url, { waitUntil: 'load', timeout: 120_000 });
	await stabilize(page);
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
	const metaA = await sharp(aBuf).metadata();
	const metaB = await sharp(bBuf).metadata();
	const h = Math.max(metaA.height || 0, metaB.height || 0);
	const w = Math.max(metaA.width || 0, metaB.width || 0);
	const a = sharp(aBuf).resize({ width: w, height: h, fit: 'contain', background: '#fff' }).png();
	const b = sharp(bBuf).resize({ width: w, height: h, fit: 'contain', background: '#fff' }).png();
	const [rawA, rawB] = await Promise.all([a.raw().toBuffer({ resolveWithObject: true }), b.raw().toBuffer({ resolveWithObject: true })]);
	const len = Math.min(rawA.data.length, rawB.data.length);
	let diff = 0;
	for (let i = 0; i < len; i += 4) {
		if (Math.abs(rawA.data[i] - rawB.data[i]) > 8) diff++;
	}
	return diff / (len / 4);
}

const report = [];
const serveProc = await startServer();
const browser = await chromium.launch();
try {
	for (const pageDef of pages) {
		for (const vw of viewports) {
			const context = await browser.newContext({ viewport: { width: vw, height: 900 } });
			const refPage = await context.newPage();
			const builtPage = await context.newPage();
			for (const block of pageDef.blocks) {
				await refPage.goto(pageDef.ref, { waitUntil: 'load', timeout: 120_000 });
				await stabilize(refPage);
				const refBox = await bbox(refPage, block.ref);
				await builtPage.goto(pageDef.built, { waitUntil: 'load', timeout: 120_000 });
				await stabilize(builtPage);
				const builtBox = await bbox(builtPage, block.built);
				const refBuf = await shot(refPage, pageDef.ref, block.ref);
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
} finally {
	await browser.close();
	serveProc.kill('SIGTERM');
}

const reportPath = path.join(outRoot, 'block-audit-report.json');
fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), report }, null, 2));
const fail = report.filter((x) => {
	const dw = Math.abs(x.dw ?? 0);
	const dh = Math.abs(x.dh ?? 0);
	const pd = x.pixelDiff ?? 1;
	return dw > 2 || dh > 2 || pd > 0.02;
});
console.log(JSON.stringify({ reportPath, compares: report.length, cmpDir, pass: report.length - fail.length, fail: fail.length }, null, 2));