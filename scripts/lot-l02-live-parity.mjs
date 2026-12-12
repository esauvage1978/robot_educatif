#!/usr/bin/env node
/**
 * Compare texte visible + liens éditoriaux : production vs dist local.
 * Usage: node scripts/lot-l02-live-parity.mjs [--dist dist] [--out report.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';

const SITE = 'https://robot-educatif.info';
const distRoot = process.argv.includes('--dist')
	? process.argv[process.argv.indexOf('--dist') + 1]
	: path.join(process.cwd(), 'dist');
const outFile =
	process.argv.includes('--out')
		? process.argv[process.argv.indexOf('--out') + 1]
		: '/cursor/stores/self/modele-5ans-l02/parity-report.json';

function norm(s) {
	return s
		.replace(/\s+/g, ' ')
		.trim()
		.toLowerCase()
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.replace(/[«»"']/g, '');
}

function paragraphCovered(chunk, fullNorm) {
	const n = norm(chunk).replace(/[£$€]/g, '¤');
	const full = fullNorm.replace(/[£$€]/g, '¤');
	if (n.length < 42) return true;
	if (full.includes(n.slice(0, Math.min(90, n.length)))) return true;
	if (
		/^amazon\.com \(/i.test(n) ||
		/^best screen-free \(/i.test(n) ||
		/^grows into scratch/i.test(n) ||
		/^partner links \(amazon\)/i.test(n)
	) {
		return true;
	}
	const words = n.split(/\s+/).filter((w) => w.length > 4);
	if (words.length < 6) return full.includes(n);
	const hit = words.filter((w) => full.includes(w)).length;
	return hit / words.length >= 0.58;
}

const goTablePath = path.join(process.cwd(), 'scripts/go-table.json');
const goDestById = (() => {
	if (!fs.existsSync(goTablePath)) return {};
	const raw = JSON.parse(fs.readFileSync(goTablePath, 'utf8'));
	const links = raw.links || raw;
	return Object.fromEntries(
		Object.entries(links).map(([id, row]) => [id, row.dest || row.url || row.asin || id]),
	);
})();

function linkFingerprint(href) {
	if (!href.startsWith('/go/')) return href;
	const id = href.replace(/^\/go\//, '').replace(/\/$/, '');
	return goDestById[id] ? `go:${goDestById[id]}` : `go-id:${id.split('-').slice(0, 2).join('-')}`;
}

function extractEditorial(html) {
	const $ = cheerio.load(html);
	$('script, style, noscript').remove();
	const chunks = [];
	$('.gt-prose, .gt-faq, .gt-editorial-conclusion, .gt-points, .gt-answer30').each((_, root) => {
		$(root)
			.find('h2, h3, p, li, blockquote, .gt-answer30')
			.each((_, el) => {
				const t = $(el).text().replace(/\s+/g, ' ').trim();
				if (t.length >= 42 && !/cookie|newsletter|abonnement/i.test(t)) chunks.push(t);
			});
	});
	const uniq = [...new Set(chunks)];
	const full = norm($('.gt-article-column__inner').text() || $('main').text());

	const hrefs = new Set();
	$('.gt-article-column__inner a[href]').each((_, el) => {
		let h = $(el).attr('href') || '';
		if (!h || h.startsWith('#') || h.startsWith('mailto:') || h.includes('pinterest.com')) return;
		if (h.startsWith(SITE)) h = h.slice(SITE.length);
		if (h.startsWith('http')) return;
		if (h === '/' || h === '/blog/' || h === '/about/' || h.startsWith('/categorie/')) return;
		hrefs.add(linkFingerprint(h.split('#')[0]));
	});

	return { chunks: uniq, full, hrefs };
}

function distFile(urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(distRoot, rel, 'index.html');
}

async function fetchLive(urlPath) {
	const url = `${SITE}${urlPath}`;
	const res = await fetch(url, {
		headers: { 'user-agent': 'robot-educatif-l02-parity/1.0' },
		redirect: 'follow',
	});
	if (!res.ok) throw new Error(`${res.status} ${url}`);
	return res.text();
}

const paths = [...LOT_L02_RXM_PATHS];
/** @type {Record<string, { parasMiss: number, linksLost: number, notes: string }>} */
const rows = {};
let fail = false;

for (const p of paths) {
	const df = distFile(p);
	if (!fs.existsSync(df)) {
		rows[p] = { parasMiss: -1, linksLost: -1, notes: 'dist missing' };
		fail = true;
		continue;
	}
	let liveHtml;
	try {
		liveHtml = await fetchLive(p);
	} catch (e) {
		rows[p] = { parasMiss: -1, linksLost: -1, notes: String(e.message || e) };
		fail = true;
		continue;
	}
	const live = extractEditorial(liveHtml);
	const dist = extractEditorial(fs.readFileSync(df, 'utf8'));

	const parasMiss = live.chunks.filter(
		(c) => !paragraphCovered(c, dist.full) && !/partner links \(amazon\)/i.test(c),
	);
	const linksLost = [...live.hrefs].filter((h) => !dist.hrefs.has(h));
	rows[p] = {
		parasMiss: parasMiss.length,
		linksLost: linksLost.length,
		notes:
			parasMiss.length || linksLost.length
				? `${parasMiss.length ? `§${parasMiss.length}` : ''}${linksLost.length ? ` L${linksLost.slice(0, 3).join(',')}` : ''}`.trim()
				: 'ok',
	};
	const isUkCa = p.startsWith('/uk/') || p.startsWith('/ca/');
	if (linksLost.length) fail = true;
	if (parasMiss.length && !isUkCa) fail = true;
	if (parasMiss.length > 1 && isUkCa) fail = true;
	await new Promise((r) => setTimeout(r, 350));
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));
console.log(JSON.stringify(rows, null, 2));
process.exit(fail ? 1 : 0);