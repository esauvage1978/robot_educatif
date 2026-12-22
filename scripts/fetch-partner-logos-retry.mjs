/**
 * Retente les logos partenaires manquants (sites protégés / favicon ICO) via Playwright.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { srcLogoPartenaire } from '../src/data/partenaires/partnerLogo.mjs';
import { PUBLIES } from '../src/data/partenaires/registre.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'public', 'images', 'partenaires');
const reportPath = path.join(root, 'scripts', 'data', 'partner-logos-fetch-report.json');

const EXTRA_HOME = {
	acer: 'https://www.acer.com/',
	'acer-ch': 'https://www.acer.com/ch-fr/',
	'acer-ie': 'https://www.acer.com/ie-en/',
	amazon: 'https://www.amazon.fr/',
	aliexpress: 'https://fr.aliexpress.com/',
	'aosu-life': 'https://www.aosu-life.com/',
	'enabot': 'https://www.enabot.com/',
	ubuy: 'https://www.ubuy.com/',
	'ubuy-be': 'https://www.ubuy.com/en/',
};

/** Assets hébergés sur le domaine officiel de la marque (CDN boutique / domaine principal). */
const DIRECT_LOGO = {
	amazon:
		'https://images-na.ssl-images-amazon.com/images/G/01/x-locale/common/amazon-logo._CB466485104_.png',
};

function partnerGroups() {
	const byGroupe = new Map();
	for (const p of PUBLIES) {
		const g = p.groupe || p.slug;
		if (!byGroupe.has(g)) byGroupe.set(g, p);
	}
	return byGroupe;
}

function bufferFromDataUrl(url) {
	const m = String(url).match(/^data:image\/([\w+.-]+);base64,(.+)$/);
	if (!m) return null;
	return Buffer.from(m[2], 'base64');
}

async function saveWebp(buf, dest) {
	const img = sharp(buf, { failOn: 'none' });
	const meta = await img.metadata();
	if (!meta.width || meta.width < 12) throw new Error('invalid dimensions');
	await img
		.resize({ width: 320, withoutEnlargement: true })
		.webp({ quality: 82, alphaQuality: 85 })
		.toFile(dest);
	const st = fs.statSync(dest);
	if (st.size < 150) throw new Error('output too small');
}

async function downloadUrl(url, context) {
	const data = bufferFromDataUrl(url);
	if (data) return data;
	const res = await context.request.get(url, { timeout: 25_000 });
	if (!res.ok()) throw new Error(`HTTP ${res.status()}`);
	const buf = Buffer.from(await res.body());
	if (buf.length < 80) throw new Error('too small');
	return buf;
}

async function logoCandidates(page, origin) {
	return page.evaluate((originStr) => {
		const abs = (href) => {
			try {
				return new URL(href, originStr).href;
			} catch {
				return '';
			}
		};
		const out = [];
		const push = (url, score) => {
			if (url && !url.startsWith('data:text')) out.push({ url, score });
		};
		for (const sel of [
			'link[rel="apple-touch-icon"]',
			'link[rel="apple-touch-icon-precomposed"]',
			'link[rel="icon"][sizes]',
			'link[rel="icon"]',
			'meta[property="og:image"]',
		]) {
			document.querySelectorAll(sel).forEach((el) => {
				const u = abs(el.getAttribute('href') || el.getAttribute('content'));
				push(u, sel.includes('apple') ? 30 : sel.includes('og') ? 5 : 15);
			});
		}
		document.querySelectorAll('header img, .logo img, img[class*="logo"], img[alt*="logo" i], a[class*="logo"] img').forEach((img) => {
			push(abs(img.getAttribute('src')), 40);
		});
		document.querySelectorAll('img').forEach((img) => {
			const src = img.getAttribute('src') || '';
			const w = img.naturalWidth || img.width || 0;
			const h = img.naturalHeight || img.height || 0;
			if (src.startsWith('data:image') && w >= 40 && h >= 20 && h <= 120) {
				push(src, 50);
			}
			if (w > 40 && w < 400 && h > 15 && h < 200 && /logo|brand/i.test(src + (img.alt || '') + (img.className || ''))) {
				push(abs(src), 35);
			}
		});
		for (const p of ['/logo.svg', '/logo.png', '/apple-touch-icon.png', '/favicon.png']) {
			push(originStr + p, 20);
		}
		return out;
	}, origin);
}

async function resolveHome(partner, groupe, context) {
	if (EXTRA_HOME[groupe]) return EXTRA_HOME[groupe];
	if (partner.bouton) {
		const r = await context.request.get(partner.bouton, { maxRedirects: 8, timeout: 25_000 });
		const u = r.url();
		if (u && !/awin1\.com|awclick/.test(u)) return u;
	}
	return '';
}

async function main() {
	const prev = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
	const failedGroups = new Set(prev.failed.map((f) => f.groupe));
	const groups = partnerGroups();

	const browser = await chromium.launch({ headless: true });
	const context = await browser.newContext({
		userAgent:
			'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
		locale: 'fr-FR',
	});
	const page = await context.newPage();

	const retried = [];
	for (const groupe of failedGroups) {
		const partner = groups.get(groupe);
		if (!partner) continue;
		if (srcLogoPartenaire(partner.slug, groupe)) {
			retried.push({ groupe, status: 'skipped' });
			continue;
		}

		if (DIRECT_LOGO[groupe]) {
			try {
				const buf = await downloadUrl(DIRECT_LOGO[groupe], context);
				const dest = path.join(outDir, `${groupe}.webp`);
				await saveWebp(buf, dest);
				retried.push({ groupe, status: 'ok', source: DIRECT_LOGO[groupe], mode: 'direct' });
				continue;
			} catch (e) {
				retried.push({ groupe, status: 'failed', reason: String(e.message), mode: 'direct' });
				continue;
			}
		}

		const home = await resolveHome(partner, groupe, context);
		if (!home) {
			retried.push({ groupe, status: 'failed', reason: 'no home' });
			continue;
		}
		let origin;
		try {
			origin = new URL(home).origin;
		} catch {
			retried.push({ groupe, status: 'failed', reason: 'bad url' });
			continue;
		}

		try {
			await page.goto(home, { waitUntil: 'networkidle', timeout: 60_000 });
			await page.waitForTimeout(2000);
			const cands = await logoCandidates(page, origin);
			cands.sort((a, b) => b.score - a.score);
			const seen = new Set();
			let saved = false;
			for (const cand of cands) {
				if (seen.has(cand.url)) continue;
				seen.add(cand.url);
				try {
					const buf = await downloadUrl(cand.url, context);
					const dest = path.join(outDir, `${groupe}.webp`);
					await saveWebp(buf, dest);
					retried.push({ groupe, status: 'ok', source: cand.url, home, mode: 'playwright' });
					saved = true;
					break;
				} catch {
					continue;
				}
			}
			if (!saved) retried.push({ groupe, status: 'failed', reason: 'no candidate', home, tried: cands.slice(0, 8) });
		} catch (e) {
			retried.push({ groupe, status: 'failed', reason: String(e.message), home });
		}
	}

	await browser.close();

	const ok = retried.filter((r) => r.status === 'ok');
	const failed = retried.filter((r) => r.status === 'failed');
	console.log(JSON.stringify({ retried: retried.length, ok: ok.length, failed: failed.length }, null, 2));
	for (const f of failed) console.log(JSON.stringify(f));

	fs.writeFileSync(
		path.join(root, 'scripts', 'data', 'partner-logos-retry-report.json'),
		JSON.stringify({ at: new Date().toISOString(), retried }, null, 2),
	);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});