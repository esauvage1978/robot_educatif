#!/usr/bin/env node
/**
 * QA unifié L01–L03 : dist locale + parité live. Lit lots.csv (3 lots validés).
 * Usage: node scripts/lots-l01-l03-qa-all.mjs [--csv path] [--dist dist] [--out report.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SITE = 'https://robot-educatif.info';
const LOTS = new Set([
	'L01-comparatif-reprise-CD',
	'L02-comparatif-reprise-CD',
	'L03-test-reprise-CD',
]);

const args = process.argv.slice(2);
const csvPath =
	args.includes('--csv') ? args[args.indexOf('--csv') + 1] : '/cursor/stores/bot/re-modele-5ans/lots.csv';
const distRoot = args.includes('--dist') ? args[args.indexOf('--dist') + 1] : path.join(process.cwd(), 'dist');
const outFile =
	args.includes('--out')
		? args[args.indexOf('--out') + 1]
		: '/cursor/stores/self/modele-5ans-fusion/qa-ecarts.json';

const FR_UI = [
	'Tarif indicatif',
	'Relevé le',
	'Voir le prix',
	'Lien affilié',
	'Notre choix',
	'Comparatif rapide',
	'Produit du test',
	'Points forts',
];
const EN_UI = ['Affiliate link', 'Our pick', 'Quick comparison', 'Indicative price', 'Checked on', 'See price', "See today's"];
const INTERNAL_RE = [
	/products\.json/i,
	/amazon-latest/i,
	/gscIntent/i,
	/\brxmVisual\b/i,
	/\bTODO\b/,
	/<a\b[^>]*href="\/go\/[^"]*"[^>]*>\s*\/go\//i,
];

function parseCsv(file) {
	const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
	const rows = [];
	for (let i = 1; i < lines.length; i++) {
		const parts = lines[i].split(',');
		const lot = parts[0];
		const url = parts[2];
		const lang = parts[3];
		if (!LOTS.has(lot) || !url?.startsWith('http')) continue;
		const u = new URL(url);
		const p = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
		rows.push({ lot, urlPath: p, lang });
	}
	return rows;
}

function localeFromPath(urlPath, langCol) {
	if (langCol && langCol.length === 2) {
		if (langCol === 'uk' || langCol === 'ca') return 'en';
		return langCol;
	}
	if (urlPath.startsWith('/de/')) return 'de';
	if (urlPath.startsWith('/es/')) return 'es';
	if (urlPath.startsWith('/it/')) return 'it';
	if (urlPath.startsWith('/nl/')) return 'nl';
	if (urlPath.startsWith('/en/') || urlPath.startsWith('/uk/') || urlPath.startsWith('/ca/')) return 'en';
	return 'fr';
}

function distFile(urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	return path.join(distRoot, rel, 'index.html');
}

const imgSrcRe = /<img\b[^>]*\ssrc=["']([^"']+)["']/gi;

function localAssetPath(src) {
	if (!src || src.startsWith('data:')) return null;
	if (src.startsWith('http://') || src.startsWith('https://')) return null;
	const cleaned = src.replace(/^\/+/, '').replace(/^(?:\.\.\/)+/g, '');
	const abs = path.normalize(path.join(distRoot, cleaned));
	if (!abs.startsWith(path.normalize(distRoot))) return null;
	return abs;
}

async function remoteImageOk(src) {
	try {
		const url = src.startsWith('http') ? src : `${SITE}${src.startsWith('/') ? src : `/${src}`}`;
		const res = await fetch(url, { method: 'HEAD', headers: { 'user-agent': 'lots-l01-l03-qa/1.0' } });
		return res.ok;
	} catch {
		return false;
	}
}

function stripForVisible(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]*\bhidden\b[^>]*>[\s\S]*?<\/[^>]+>/gi, '');
}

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
	const full = norm($('main').text() || $('.gt-article-column__inner').text());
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

async function fetchLive(urlPath) {
	const res = await fetch(`${SITE}${urlPath}`, {
		headers: { 'user-agent': 'lots-l01-l03-qa/1.0' },
		redirect: 'follow',
	});
	if (!res.ok) throw new Error(`${res.status}`);
	return res.text();
}

/** @returns {{ voluntary: boolean, reason: string } | null} */
function classifyVoluntaryParagraph(text, urlPath) {
	const t = text.trim();
	if (/^Amazon\.(com|ca|co\.uk)\b/i.test(t)) {
		return { voluntary: true, reason: 'mention prix marché miroir UK/CA (format live obsolète)' };
	}
	if (
		/Matériel recommandé|Offres en stock|Recommended gear|Empfohlenes Material|Material recomendado|Materiale consigliato/i.test(
			t,
		)
	) {
		return { voluntary: true, reason: 'encart matériel hérité remplacé par cartes rxm / tableau' };
	}
	if (/Sélection testée pour Matter|Prix et stock à vérifier|Edition 2026|edición 2026|edizione 2026/i.test(t)) {
		return { voluntary: true, reason: 'légende encart matériel retirée (offres dans cartes)' };
	}
	if (/2027 im Vergleich: Home Assistant|HA = flexibel, Homey = einfach/i.test(t)) {
		return { voluntary: true, reason: 'chapeau comparatif live (refondu en answer30 / cartes)' };
	}
	if (
		/Partner links \(Amazon\)|affiliate disclosure|Affiliate-Links:|affiliate links on this page|link di affiliazione|link di questa pagina sono di affiliazione/i.test(
			t,
		)
	) {
		return { voluntary: true, reason: 'mention affiliée en tête (note consolidée en bas ou locale)' };
	}
	if (/Amazon links below are affiliate|button opens Amazon so you can check/i.test(t)) {
		return { voluntary: true, reason: 'notice affiliée live (/go/) remplacée par mention locale' };
	}
	if (/ElectroHobby\.es link is a direct|ElectroHobby\.es es un enlace directo|ElectroHobby\.es ist ein direkter/i.test(t)) {
		return { voluntary: true, reason: 'notice affiliée unboxing (doublon pied de page)' };
	}
	if (/Amazon-Links sind Partnerlinks \(\/go\/\)/i.test(t)) {
		return { voluntary: true, reason: 'notice affiliée DE (/go/) consolidée' };
	}
	if (/Aviso: los enlaces|Informativa: i link|Hinweis: Amazon-Links|liens affiliés \(/i.test(t)) {
		return { voluntary: true, reason: 'doublon notice affiliée i18n' };
	}
	if (/Amazon\.(com|ca|co\.uk) is the default shop/i.test(t)) {
		return { voluntary: true, reason: 'phrase miroir anglophone (marché local dans cartes)' };
	}
	if (/Thymio 3 \(around|Partner links \(Amazon\): Makeblock/i.test(t)) {
		return { voluntary: true, reason: 'ligne produit / liens partenaires live (tableau rxm)' };
	}
	if (/Kurzantwort — Am 19\. November|Short answer — On 19 November/i.test(t)) {
		return { voluntary: true, reason: 'chapeau unboxing dupliqué (corps rxm conserve le récit)' };
	}
	if (/Liens affiliés Amazon\. En tant que partenaire/i.test(t)) {
		return { voluntary: true, reason: 'note affiliée consolidée (une mention par article)' };
	}
	if (/^mBot2 Makeblock — .*€ le \d+/i.test(t)) {
		return { voluntary: true, reason: 'ligne prix carte live (remplacée par rxmDisplayPrice)' };
	}
	if (/^Partenaire Amazon — commission possible/i.test(t)) {
		return { voluntary: true, reason: 'doublon mention partenaire (note affiliée consolidée)' };
	}
	if (/^Liens affiliés Amazon\. En tant que partenaire/i.test(t) && /rx-affiliate-note|affiliés Amazon/i.test(urlPath)) {
		return { voluntary: true, reason: 'doublon pied affilié (une seule mention en bas d’article)' };
	}
	if (/Repères et liens utiles|article-inpage-nav/i.test(t)) {
		return { voluntary: true, reason: 'sommaire / Repères retirés (gabarit guide)' };
	}
	if (/products\.json|amazon-latest|gscIntent/i.test(t)) {
		return { voluntary: true, reason: 'texte technique interne' };
	}
	if ((urlPath.startsWith('/uk/') || urlPath.startsWith('/ca/')) && /partner links \(amazon\)/i.test(t)) {
		return { voluntary: true, reason: 'phrase miroir UK/CA' };
	}
	return null;
}

function auditDist(urlPath, lang) {
	const ecarts = [];
	const df = distFile(urlPath);
	if (!fs.existsSync(df)) {
		ecarts.push('dist: fichier HTML absent');
		return ecarts;
	}
	const html = fs.readFileSync(df, 'utf8');
	const main = html.split('<main')[1]?.split('</main>')[0] || html;
	const visible = stripForVisible(main);
	const plain = visible.replace(/<[^>]+>/g, ' ');

	for (const re of INTERNAL_RE) {
		if (re.test(visible) || re.test(plain)) {
			ecarts.push(`interne: ${re.source.slice(0, 40)}`);
			break;
		}
	}

	const loc = localeFromPath(urlPath, lang);
	if (loc === 'fr') {
		for (const en of EN_UI) {
			if (plain.includes(en)) ecarts.push(`i18n: anglais « ${en} »`);
		}
	} else if (loc === 'en') {
		for (const fr of FR_UI) {
			if (plain.includes(fr)) ecarts.push(`i18n: français « ${fr} »`);
		}
	} else {
		for (const fr of FR_UI) {
			if (plain.includes(fr)) ecarts.push(`i18n: français « ${fr} »`);
		}
		for (const en of EN_UI) {
			if (plain.includes(en)) ecarts.push(`i18n: anglais « ${en} »`);
		}
	}

	const rxTables = (main.match(/class="rtable rx-t2"/g) || []).length;
	const hasRxmPick = main.includes('rxm-pick-block') || main.includes('gt-compare');
	if (hasRxmPick && rxTables > 1) ecarts.push('table: plusieurs rx-t2');
	if (hasRxmPick && rxTables === 0 && main.includes('rxm-prod')) {
		ecarts.push('table: rx-t2 attendu après cartes');
	}

	if (main.includes('suivre ce tutoriel') || main.includes('Quel robot pour suivre')) {
		ecarts.push('legacy: bloc tutoriel');
	}
	if (main.includes('article-inpage-nav') || /Repères et liens utiles/i.test(main)) {
		ecarts.push('nav: sommaire / Repères');
	}

	const hero = main.match(/hero-desc[^>]*>[\s\S]*?<\/p>/i)?.[0] || '';
	if (hero && (/\u2026/.test(hero) || /\.{3}/.test(hero))) ecarts.push('chapeau: tronqué (…)');

	const bodyProbe = main.replace(/gsc-intent|rxm-pick|gt-faq|gt-readalso/gi, '');
	if (/<h2[^>]*id=/i.test(bodyProbe) && !main.includes('st-band') && !main.includes('rxm-card')) {
		ecarts.push('rxm: corps sans cartes (rehype)');
	}

	const imgSrcs = new Set();
	let im;
	imgSrcRe.lastIndex = 0;
	while ((im = imgSrcRe.exec(main))) imgSrcs.add(im[1]);
	for (const src of imgSrcs) {
		const local = localAssetPath(src);
		if (local) {
			if (!fs.existsSync(local)) ecarts.push(`img absente (dist): ${src}`);
		} else if (src.startsWith('http')) {
			// vérifié en lot après la boucle dist
		} else if (src.includes('..') || src.startsWith('/')) {
			const alt = path.join(distRoot, src.replace(/^\//, ''));
			if (!fs.existsSync(alt)) ecarts.push(`img absente (dist): ${src}`);
		}
	}

	return ecarts;
}

const urls = parseCsv(csvPath);
/** @type {Record<string, string[]>} */
const byUrl = {};
/** @type {Record<string, { missingContent: object[], voluntaryRemoved: object[], linksLost: string[] }>} */
const parityDetail = {};

for (const row of urls) {
	byUrl[row.urlPath] = [];
	parityDetail[row.urlPath] = { missingContent: [], voluntaryRemoved: [], linksLost: [] };
}

console.log(`URLs à contrôler: ${urls.length}`);

/** @type {Map<string, Set<string>>} */
const remoteImgByUrl = new Map();

for (const { urlPath, lang } of urls) {
	const ec = auditDist(urlPath, lang);
	byUrl[urlPath].push(...ec.filter((e) => !e.startsWith('img remote:')));
	const df = distFile(urlPath);
	if (!fs.existsSync(df)) continue;
	const main = fs.readFileSync(df, 'utf8').split('<main')[1]?.split('</main>')[0] || '';
	const remotes = new Set();
	let im;
	imgSrcRe.lastIndex = 0;
	while ((im = imgSrcRe.exec(main))) {
		const src = im[1];
		if (src.startsWith('http://') || src.startsWith('https://')) remotes.add(src);
		else if (!localAssetPath(src) && src.startsWith('/')) {
			const alt = path.join(distRoot, src.replace(/^\//, ''));
			if (!fs.existsSync(alt)) remotes.add(src);
		}
	}
	if (remotes.size) remoteImgByUrl.set(urlPath, remotes);
}

console.log('Images (dist + live)…');
for (const [urlPath, srcs] of remoteImgByUrl) {
	for (const src of srcs) {
		const local = localAssetPath(src);
		if (local && fs.existsSync(local)) continue;
		const ok = await remoteImageOk(src);
		if (!ok) byUrl[urlPath].push(`img absente: ${src}`);
	}
}

console.log('Parité live…');
let contentLost = 0;
for (const { urlPath } of urls) {
	const df = distFile(urlPath);
	if (!fs.existsSync(df)) continue;
	try {
		const liveHtml = await fetchLive(urlPath);
		const live = extractEditorial(liveHtml);
		const dist = extractEditorial(fs.readFileSync(df, 'utf8'));
		const parasMiss = live.chunks.filter((c) => !paragraphCovered(c, dist.full));
		for (const text of parasMiss) {
			const cls = classifyVoluntaryParagraph(text, urlPath);
			if (cls) {
				parityDetail[urlPath].voluntaryRemoved.push({ text, reason: cls.reason });
			} else {
				parityDetail[urlPath].missingContent.push({ text });
				contentLost += 1;
				byUrl[urlPath].push(`contenu manquant: ${text.slice(0, 100)}…`);
			}
		}
		const linksLost = [...live.hrefs].filter((h) => !dist.hrefs.has(h));
		if (linksLost.length) {
			parityDetail[urlPath].linksLost = linksLost;
			byUrl[urlPath].push(`parité liens: ${linksLost.length} perdus (${linksLost.slice(0, 3).join(', ')})`);
		}
	} catch (e) {
		byUrl[urlPath].push(`parité: fetch live ${e.message}`);
	}
	await new Promise((r) => setTimeout(r, 200));
}

const report = {
	generatedAt: new Date().toISOString(),
	urlCount: urls.length,
	contentParagraphsLost: contentLost,
	parityByUrl: parityDetail,
	onlyIssues: Object.fromEntries(
		Object.entries(byUrl)
			.map(([u, e]) => [u, [...new Set(e)]])
			.filter(([, e]) => e.length > 0),
	),
};

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));

const issueUrls = Object.keys(report.onlyIssues).length;
console.log(
	`Écarts ${issueUrls}/${urls.length}, contenu perdu ${contentLost} § — ${outFile}`,
);
process.exit(issueUrls || contentLost ? 1 : 0);