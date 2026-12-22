/**
 * Télécharge les logos officiels des partenaires publiés et les enregistre en WebP.
 * Usage : node scripts/fetch-partner-logos.mjs [--dry-run] [--only=slug1,slug2]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import sharp from 'sharp';
import { PUBLIES } from '../src/data/partenaires/registre.mjs';
import { srcLogoPartenaire } from '../src/data/partenaires/partnerLogo.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'public', 'images', 'partenaires');
const UA = 'Mozilla/5.0 (compatible; RobotEducatifLogoBot/1.0; +https://robot-educatif.info/)';

/** Pages d’accueil quand le lien Awin est absent ou inutilisable. */
const HOME_OVERRIDE = {
	anycubic: 'https://www.anycubic.com/',
	'aosu-life': 'https://www.aosu.com/',
	atomstack: 'https://www.atomstack.com/',
	'carverall-laser-engraving': 'https://carverall.com/',
	circuitmess: 'https://circuitmess.com/',
	'creality-falcon': 'https://www.crealityfalcon.com/',
	elegoo: 'https://www.elegoo.com/',
	enabot: 'https://www.enabot.com/',
	'eompos-com': 'https://www.eompos.com/',
	'esseeffe-it': 'https://www.esseeffe.com/',
	esseeffe: 'https://www.esseeffe.com/',
	growatt: 'https://www.growatt.com/',
	'hifi-regler': 'https://www.hifi-regler.de/',
	ikier: 'https://www.ikier.com/',
	'mondo-robotics-beni': 'https://www.officinafutura.org/',
	nexters: 'https://nexters.com/',
	'paj-gps-es-pt': 'https://www.paj-gps.com/',
	'paj-gps-france': 'https://www.paj-gps.com/',
	'paj-gps-italy': 'https://www.paj-gps.com/',
	phrozen: 'https://phrozen3d.com/',
	'shining-3d': 'https://www.shining3d.com/',
	ubuy: 'https://www.ubuy.com/',
	'ubuy-be': 'https://www.ubuy.com/en/',
	amazon: 'https://www.amazon.fr/',
};

/** Origine « marque » en plus du domaine boutique (store.* → www.*). */
const BRAND_ORIGIN_EXTRA = {
	'store.creality.com': ['https://www.creality.com'],
	'www.creality.com': ['https://www.creality.com'],
};

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyArg = args.find((a) => a.startsWith('--only='));
const onlySet = onlyArg ? new Set(onlyArg.replace('--only=', '').split(',')) : null;

function partnerGroups() {
	const byGroupe = new Map();
	for (const p of PUBLIES) {
		const g = p.groupe || p.slug;
		if (!byGroupe.has(g)) byGroupe.set(g, p);
	}
	return byGroupe;
}

async function followAffiliate(url) {
	if (!url) return '';
	try {
		const res = await fetch(url, {
			redirect: 'follow',
			headers: { 'User-Agent': UA },
			signal: AbortSignal.timeout(25_000),
		});
		return res.url || '';
	} catch {
		return '';
	}
}

function originsForLanding(landing) {
	if (!landing) return [];
	let u;
	try {
		u = new URL(landing);
	} catch {
		return [];
	}
	const origin = u.origin;
	const list = [origin];
	const host = u.hostname.toLowerCase();
	if (host.startsWith('store.')) {
		const base = host.slice('store.'.length);
		list.push(`https://www.${base}`, `https://${base}`);
	}
	if (BRAND_ORIGIN_EXTRA[host]) list.push(...BRAND_ORIGIN_EXTRA[host]);
	return [...new Set(list)];
}

function absolutize(base, href) {
	if (!href || href.startsWith('data:')) return '';
	try {
		return new URL(href, base).href;
	} catch {
		return '';
	}
}

async function headOk(url) {
	try {
		const res = await fetch(url, {
			method: 'HEAD',
			headers: { 'User-Agent': UA },
			signal: AbortSignal.timeout(12_000),
		});
		if (res.ok) return true;
		if (res.status === 405 || res.status === 403) {
			const g = await fetch(url, { method: 'GET', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12_000) });
			return g.ok;
		}
		return false;
	} catch {
		return false;
	}
}

function scoreCandidate(url, hint = '') {
	let s = 0;
	const l = url.toLowerCase();
	if (/logo/.test(l)) s += 40;
	if (/brand/.test(l)) s += 25;
	if (/apple-touch/.test(l)) s += 20;
	if (/\.svg(\?|$)/.test(l)) s += 15;
	if (/\.png(\?|$)/.test(l)) s += 12;
	if (/\.webp(\?|$)/.test(l)) s += 10;
	if (/favicon\.ico/.test(l)) s += 5;
	if (/og:image|social|share|banner|hero|product|slide/.test(l)) s -= 25;
	if (hint === 'og') s -= 10;
	if (hint === 'icon') s += 8;
	return s;
}

async function collectFromHtml(origin) {
	const candidates = [];
	const staticPaths = [
		'/logo.svg',
		'/logo.png',
		'/logo.webp',
		'/assets/logo.svg',
		'/assets/logo.png',
		'/images/logo.svg',
		'/images/logo.png',
		'/apple-touch-icon.png',
		'/apple-touch-icon-precomposed.png',
		'/favicon.png',
		'/favicon.ico',
	];
	for (const p of staticPaths) {
		const url = origin + p;
		if (await headOk(url)) candidates.push({ url, score: scoreCandidate(url, 'static') });
	}
	try {
		const res = await fetch(origin, {
			headers: { 'User-Agent': UA },
			signal: AbortSignal.timeout(20_000),
		});
		if (!res.ok) return candidates;
		const html = await res.text();
		const $ = cheerio.load(html);
		$('link[rel*="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"]').each((_, el) => {
			const href = absolutize(origin, $(el).attr('href'));
			if (href) candidates.push({ url: href, score: scoreCandidate(href, 'icon') });
		});
		$('meta[property="og:image"], meta[property="og:logo"], meta[name="twitter:image"]').each((_, el) => {
			const c = absolutize(origin, $(el).attr('content'));
			if (c) candidates.push({ url: c, score: scoreCandidate(c, 'og') });
		});
		$('img').each((_, el) => {
			const src = absolutize(origin, $(el).attr('src'));
			if (!src) return;
			const cls = `${$(el).attr('class') || ''} ${$(el).attr('id') || ''} ${$(el).attr('alt') || ''}`;
			const inHeader = $(el).parents('header').length > 0;
			if (!/logo|brand|site-title/i.test(cls) && !inHeader) return;
			candidates.push({ url: src, score: scoreCandidate(src) + (inHeader ? 15 : 0) });
		});
	} catch {
		/* ignore */
	}
	const byUrl = new Map();
	for (const c of candidates) {
		const prev = byUrl.get(c.url);
		if (!prev || c.score > prev.score) byUrl.set(c.url, c);
	}
	return [...byUrl.values()].sort((a, b) => b.score - a.score);
}

function bufferFromDataUrl(url) {
	const m = String(url).match(/^data:image\/([\w+.-]+);base64,(.+)$/);
	if (!m) return null;
	return Buffer.from(m[2], 'base64');
}

async function downloadBuffer(url) {
	const data = bufferFromDataUrl(url);
	if (data) {
		if (data.length < 80) throw new Error('too small');
		return data;
	}
	const res = await fetch(url, {
		headers: { 'User-Agent': UA },
		signal: AbortSignal.timeout(25_000),
	});
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length < 120) throw new Error('too small');
	return buf;
}

async function saveWebp(buf, dest) {
	const img = sharp(buf, { failOn: 'none' });
	const meta = await img.metadata();
	if (!meta.width || meta.width < 12) throw new Error('invalid dimensions');
	const pipeline = img.resize({ width: 320, withoutEnlargement: true });
	if (meta.format === 'png' || meta.hasAlpha) {
		await pipeline.webp({ quality: 82, alphaQuality: 85 }).toFile(dest);
	} else {
		await pipeline.webp({ quality: 82 }).toFile(dest);
	}
	const st = fs.statSync(dest);
	if (st.size < 150) throw new Error('output too small');
}

async function resolveHome(partner, groupe) {
	if (HOME_OVERRIDE[groupe]) return HOME_OVERRIDE[groupe];
	if (partner.amazon) {
		const map = {
			fr: 'https://www.amazon.fr/',
			de: 'https://www.amazon.de/',
			it: 'https://www.amazon.it/',
			es: 'https://www.amazon.es/',
			uk: 'https://www.amazon.co.uk/',
			us: 'https://www.amazon.com/',
			ca: 'https://www.amazon.ca/',
			nl: 'https://www.amazon.nl/',
		};
		return map[partner.marche] || 'https://www.amazon.com/';
	}
	const landed = await followAffiliate(partner.bouton);
	return landed || HOME_OVERRIDE[groupe] || '';
}

async function fetchLogoForGroup(groupe, partner) {
	const existing = srcLogoPartenaire(partner.slug, groupe);
	if (existing) return { groupe, status: 'skipped', reason: 'already exists', src: existing };

	const home = await resolveHome(partner, groupe);
	if (!home) return { groupe, status: 'failed', reason: 'no homepage' };

	const origins = [...originsForLanding(home)];
	if (!origins.length) {
		try {
			origins.push(new URL(home).origin);
		} catch {
			return { groupe, status: 'failed', reason: 'bad homepage', home };
		}
	}

	let candidates = [];
	for (const origin of origins) {
		const found = await collectFromHtml(origin);
		candidates = candidates.concat(found);
	}
	candidates.sort((a, b) => b.score - a.score);
	const seen = new Set();
	candidates = candidates.filter((c) => {
		if (seen.has(c.url)) return false;
		seen.add(c.url);
		return true;
	});

	const dest = path.join(outDir, `${groupe}.webp`);
	for (const cand of candidates.slice(0, 12)) {
		try {
			if (dryRun) {
				return { groupe, status: 'dry-run', home, candidate: cand.url, score: cand.score };
			}
			const buf = await downloadBuffer(cand.url);
			fs.mkdirSync(outDir, { recursive: true });
			await saveWebp(buf, dest);
			return { groupe, status: 'ok', home, source: cand.url, bytes: fs.statSync(dest).size };
		} catch (e) {
			continue;
		}
	}
	return { groupe, status: 'failed', reason: 'no usable logo', home, tried: candidates.slice(0, 5).map((c) => c.url) };
}

async function pool(items, concurrency, fn) {
	const results = [];
	let i = 0;
	async function worker() {
		while (i < items.length) {
			const idx = i++;
			results[idx] = await fn(items[idx][0], items[idx][1], idx);
		}
	}
	await Promise.all(Array.from({ length: concurrency }, () => worker()));
	return results;
}

const groups = partnerGroups();
const entries = [...groups.entries()].filter(([g]) => !onlySet || onlySet.has(g));

console.log(`Partner groups to process: ${entries.length}${dryRun ? ' (dry-run)' : ''}`);

const report = await pool(entries, 6, fetchLogoForGroup);

const ok = report.filter((r) => r.status === 'ok');
const skipped = report.filter((r) => r.status === 'skipped');
const failed = report.filter((r) => r.status === 'failed');

console.log(JSON.stringify({ ok: ok.length, skipped: skipped.length, failed: failed.length }, null, 2));
if (failed.length) {
	console.log('Failures:');
	for (const f of failed) console.log(JSON.stringify(f));
}

const reportPath = path.join(root, 'scripts', 'data', 'partner-logos-fetch-report.json');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(
	reportPath,
	JSON.stringify({ at: new Date().toISOString(), dryRun, ok, skipped, failed, all: report }, null, 2),
);