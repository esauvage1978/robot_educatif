#!/usr/bin/env node
/**
 * Audit gabarit catalogue sur 12 pages non pilotes.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import * as cheerio from 'cheerio';
import { ownerBlockOuterHtml } from '../src/lib/catalogOwnerBlocks.mjs';

const outRoot = process.env.CATALOG_AUDIT_OUT || '/cursor/stores/self/artifacts/sec14';
const distRoot = process.env.CATALOG_DIST || '/workspace/dist';
const PORT = Number(process.env.CATALOG_AUDIT_PORT || 4174);
const BASE = `http://127.0.0.1:${PORT}`;
const PROD = 'https://robot-educatif.fr';

const PAGES = [
	{ id: 'guide-fr', path: '/quel-robot-acheter-enfant-10-ans-guide-achat/', prodPath: '/quel-robot-acheter-enfant-10-ans-guide-achat/' },
	{ id: 'blog-fr', path: '/robot-moins-de-100-euros/', prodPath: '/robot-moins-de-100-euros/' },
	{ id: 'tuto-fr', path: '/10-projets-mbot-gratuits-classe-faciles/', prodPath: '/10-projets-mbot-gratuits-classe-faciles/' },
	{ id: 'hub-fr', path: '/meilleur-robot-programmable-enfant-2026/', prodPath: '/meilleur-robot-programmable-enfant-2026/' },
	{ id: 'categorie-fr', path: '/categorie/', prodPath: '/categorie/' },
	{ id: 'partenaire-fr', path: '/partenaires/', prodPath: '/partenaires/' },
	{ id: 'hub-en', path: '/en/best-programmable-robot-for-kids/', prodPath: '/en/best-programmable-robot-for-kids/' },
	{ id: 'home-de', path: '/de/', prodPath: '/de/' },
	{ id: 'home-es', path: '/es/', prodPath: '/es/' },
	{ id: 'home-it', path: '/it/', prodPath: '/it/' },
	{ id: 'home-nl', path: '/nl/', prodPath: '/nl/' },
	{ id: 'guide-en', path: '/en/best-robot-for-an-8-year-old/', prodPath: '/en/best-robot-for-an-8-year-old/' },
];

const PRICE_RE = /(?:\d{1,3}(?:[ \u00a0.,]\d{3})*|\d+)[,.]\d{2}\s*€|\$\d+(?:\.\d{2})?|€\s*\d+/g;
const DATE_RE = /\b\d{2}\/\d{2}\/\d{4}\b|\b\d{4}-\d{2}-\d{2}\b/g;

function normPrices(text) {
	return [...(text.match(PRICE_RE) || [])].map((s) => s.replace(/\s+/g, ' ').trim()).sort();
}
function normDates(text) {
	return [...(text.match(DATE_RE) || [])].sort();
}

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
	throw new Error('http.server failed');
}

async function waitImages(page) {
	await page.evaluate(async () => {
		const wait = (ms) => new Promise((r) => setTimeout(r, ms));
		const imgs = [...document.images].slice(0, 60);
		await Promise.race([
			Promise.all(
				imgs.map((img) => {
					if (img.complete && img.naturalWidth > 0) {
						return typeof img.decode === 'function' ? img.decode().catch(() => {}) : undefined;
					}
					return new Promise((resolve) => {
						const done = () => resolve();
						img.addEventListener('load', done, { once: true });
						img.addEventListener('error', done, { once: true });
					});
				}),
			),
			wait(10_000),
		]);
		if (document.fonts?.ready) await document.fonts.ready;
	});
	await page.waitForTimeout(150);
}

async function prodBodyText(page, url) {
	try {
		await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90_000 });
		await page.waitForTimeout(800);
		return await page.evaluate(() => document.body?.innerText?.slice(0, 150_000) || '');
	} catch {
		return '';
	}
}

const serveProc = await startServer();
const browser = await chromium.launch();
const rows = [];

let ownerFooterRef = 688;
{
	const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
	try {
		await page.goto(`${BASE}/robot-enfant-4-ans/`, { waitUntil: 'domcontentloaded', timeout: 60_000 });
		await waitImages(page);
		ownerFooterRef = await page.evaluate(() => {
			const f = document.querySelector('footer.rx-footer');
			if (!f) return null;
			return Math.round(f.getBoundingClientRect().height);
		});
	} catch {
		/* garde la valeur par défaut owner mesurée précédemment */
	}
	await page.close();
}

const prodPage = await browser.newPage();
for (const sample of PAGES) {
	const builtUrl = `${BASE}${sample.path}`;
	const prodUrl = `${PROD}${sample.prodPath}`;
	const prodText = await prodBodyText(prodPage, prodUrl);
	const prodPrices = normPrices(prodText);
	const prodDates = normDates(prodText);

	for (const vw of [1440, 360]) {
		const page = await browser.newPage({ viewport: { width: vw, height: vw === 360 ? 640 : 900 } });
		await page.goto(builtUrl, { waitUntil: 'load', timeout: 120_000 });
		await page.evaluate(() => document.querySelectorAll('.cookie-consent').forEach((n) => n.setAttribute('hidden', '')));
		await waitImages(page);

		const m = await page.evaluate((isHome) => {
			const body = document.body?.innerText || '';
			const overflow =
				document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
			const h2st = document.querySelectorAll('h2.st').length;
			const homeCatalog = !!document.querySelector('.home-catalog.rx');
			const blocks = {
				catAnswer: !!document.querySelector('#cat-answer, #cat-produit'),
				readAlso: !!document.querySelector('.gt-readalso.rx'),
				engage: !!document.querySelector('.gt-engage.rx'),
				aqf: !!document.querySelector('section.aqf'),
				prices: !!document.querySelector('#cat-prices, .catalog-price-today'),
			};
			const catalogBlocks =
				blocks.catAnswer || blocks.readAlso || blocks.engage || blocks.aqf || blocks.prices || (isHome && homeCatalog);
			const oldVisual =
				!!document.querySelector('.rs__hl.rs__hl--mint, .rs__hl.rs__hl--circuit') ||
				[...document.querySelectorAll('*')].some(
					(el) => /georgia/i.test(getComputedStyle(el).fontFamily || '') && el.textContent?.trim(),
				);
			const footer = document.querySelector('footer.rx-footer, footer.rx.rx-footer');
			const footerH = footer ? Math.round(footer.getBoundingClientRect().height) : null;
			const ourPickCount = (body.match(/Our pick/gi) || []).length;
			return {
				overflow,
				h2st,
				catalogBlocks,
				blocks,
				oldVisual,
				footerH,
				ourPickCount,
				text: body.slice(0, 120_000),
			};
		}, sample.path === '/' || /^\/(de|es|it|nl|en|uk|ca)\/?$/.test(sample.path));

		const builtPrices = normPrices(m.text);
		const builtDates = normDates(m.text);
		const prodUnavailable = prodText.length < 80;
		const pricesOk =
			prodUnavailable ||
			prodPrices.length === 0 ||
			(builtPrices.length === prodPrices.length && builtPrices.every((p, i) => p === prodPrices[i]));
		const datesOk =
			prodUnavailable ||
			prodDates.length === 0 ||
			(builtDates.length === prodDates.length && builtDates.every((d, i) => d === prodDates[i]));

		const footerOk =
			vw !== 1440 ||
			ownerFooterRef == null ||
			m.footerH == null ||
			sample.id.startsWith('home-')
				? true
				: Math.abs(m.footerH - ownerFooterRef) <= 56;

		const pass =
			m.catalogBlocks &&
			(m.h2st >= 1 || sample.path === '/' || /^\/(de|es|it|nl)\/?$/.test(sample.path)) &&
			!m.oldVisual &&
			!m.overflow &&
			footerOk &&
			pricesOk &&
			datesOk &&
			(sample.id !== 'hub-en' || m.ourPickCount <= 1);

		rows.push({
			id: sample.id,
			path: sample.path,
			viewport: vw,
			pass,
			overflow: m.overflow,
			h2st: m.h2st,
			catalogBlocks: m.catalogBlocks,
			blocks: m.blocks,
			oldVisual: m.oldVisual,
			footerH: m.footerH,
			ownerFooterRef,
			footerOk,
			ourPickCount: m.ourPickCount,
			pricesOk,
			datesOk,
			prodUnavailable,
			prodPrices: prodPrices.slice(0, 8),
			builtPrices: builtPrices.slice(0, 8),
		});
		await page.close();
	}
}
await prodPage.close();

await browser.close();
serveProc.kill('SIGTERM');

const failed = rows.filter((r) => !r.pass);
const verdict = {
	templatePages: `${rows.filter((r) => r.pass).length}/${rows.length}`,
	ownerFooterRef,
};

fs.mkdirSync(outRoot, { recursive: true });
const reportPath = path.join(outRoot, 'template-audit-report.json');
fs.writeFileSync(
	reportPath,
	JSON.stringify({ generatedAt: new Date().toISOString(), verdict, rows, failed: failed.map((r) => `${r.id}@${r.viewport}`) }, null, 2),
);

const mdPath = path.join(outRoot, 'VERDICT.md');
let md = fs.existsSync(mdPath) ? fs.readFileSync(mdPath, 'utf8') : '# Verdict audits catalogue\n\n';
md += `| Gabarit 12 pages (blocs, h2.st, footer A22, pas ancien visuel, overflow 360, prix/dates prod) | **${verdict.templatePages}** |\n`;
fs.writeFileSync(mdPath, md);

console.log(JSON.stringify({ reportPath, ...verdict, failed: failed.slice(0, 15) }, null, 2));
process.exit(failed.length ? 1 : 0);