#!/usr/bin/env node
/**
 * Audit re-modele-5ans (structure HTML dist) pour le lot RE-56 P2-08-2-bas-50-69-autre.
 * Usage: node scripts/verify-re56-lot.mjs [dist]
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = process.argv[2] || join(root, 'dist');

const LOT_SRC = readFileSync(join(root, 'scripts/re56-lot-paths.txt'), 'utf8')
	.trim()
	.split('\n')
	.filter(Boolean);

const W = {
	guide_age: {
		breadcrumb: 4,
		title_chapeau: 6,
		hero: 6,
		answer30: 10,
		points: 10,
		products: 10,
		offers_dated: 8,
		compare: 8,
		text: 8,
		conclusion: 6,
		faq: 8,
		readalso: 6,
		share: 5,
		follow: 5,
		engage: 2,
	},
	comparatif: {
		breadcrumb: 4,
		title_chapeau: 6,
		hero: 6,
		answer30: 10,
		points: 6,
		products: 12,
		offers_dated: 10,
		compare: 12,
		text: 8,
		conclusion: 6,
		faq: 6,
		readalso: 5,
		share: 4,
		follow: 3,
		engage: 2,
	},
	test: {
		breadcrumb: 4,
		title_chapeau: 6,
		hero: 6,
		answer30: 8,
		points: 6,
		products: 12,
		offers_dated: 10,
		text: 10,
		conclusion: 8,
		faq: 8,
		readalso: 6,
		share: 5,
		follow: 3,
		engage: 2,
	},
	tutoriel: {
		breadcrumb: 5,
		title_chapeau: 8,
		hero: 8,
		answer30: 8,
		text: 20,
		conclusion: 8,
		faq: 12,
		readalso: 10,
		share: 8,
		follow: 5,
		engage: 3,
	},
	autre: {
		breadcrumb: 5,
		title_chapeau: 8,
		hero: 8,
		answer30: 6,
		text: 15,
		conclusion: 6,
		faq: 10,
		readalso: 10,
		share: 8,
		follow: 5,
		engage: 3,
	},
};

function srcToDistRel(src) {
	if (src.startsWith('src/content/blog/')) {
		const slug = src.replace('src/content/blog/', '').replace(/\.(mdx?|md)$/, '');
		return `${slug}/index.html`;
	}
	if (src.startsWith('src/content/domotique/')) {
		const slug = src.replace('src/content/domotique/', '').replace(/\.(mdx?|md)$/, '');
		return `domotique/${slug}/index.html`;
	}
	if (src.startsWith('src/pages/')) {
		let p = src.replace('src/pages/', '').replace(/\.(astro|mdx?|md)$/, '');
		if (p.endsWith('/index')) p = p.slice(0, -'/index'.length);
		return `${p}/index.html`;
	}
	throw new Error(`unknown src: ${src}`);
}

function txt(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function classifyType(urlPath, h1) {
	const t = `${urlPath} ${h1}`.toLowerCase();
	if (
		/\d{1,2}[- ]?(ans|years?|year-old|jahre|años|anni|jaar|yo)\b/.test(t) &&
		/(robot|enfant|kind|child|niñ|bambin|ragazz|programm)/.test(t) &&
		!/python|scratch|installer|arduino-c/.test(t)
	) {
		return 'guide_age';
	}
	if (/(comparatif|comparison|meilleur|\bbest\b|guide-achat|buying-guide|kaufberatung|guia|guida|elegir|scegliere|budget|packs?)/.test(t))
		return 'comparatif';
	if (/(\btest\b|\bavis\b|review|unboxing|déballage|prueba|recensione)/.test(t)) return 'test';
	if (/(tutoriel|tutorial|how-to|installer|installation|esp32|esphome|homey|automation|domotique|smart-home|ota|matter|premier|first|primer|prime |erste |stem-lab|3d-printer|ultrason|capteur|serie-|stem)/.test(t))
		return 'tutoriel';
	return 'autre';
}

function analyse(relHtml) {
	const abs = join(dist, relHtml);
	if (!existsSync(abs)) return { relHtml, error: 'missing dist', note: 0 };
	const h = readFileSync(abs, 'utf8');
	const mainM = h.match(/<main[\s\S]*?<\/main>/i);
	if (!mainM) return { relHtml, error: 'no main', note: 0 };
	if (!/"@type":"BlogPosting"/.test(h) && !/"@type": "BlogPosting"/.test(h)) {
		return { relHtml, error: 'no BlogPosting', note: 0 };
	}
	const main = mainM[0];
	const h1m = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
	const h1 = h1m ? txt(h1m[1]) : '';
	const urlPath = '/' + relHtml.replace(/index\.html$/, '');
	const typ = classifyType(urlPath, h1);
	const w = W[typ];

	const heads = [...main.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)].map((m) => txt(m[1]));
	const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => txt(m[1]));
	const words = txt(main).split(/\s+/).filter(Boolean).length;

	const b = {};
	b.breadcrumb = /<nav[^>]*class="[^"]*breadcrumb/i.test(main) || /BreadcrumbList/.test(h) ? 1 : 0.3;
	const sm = main.match(/<span class="sub">([\s\S]*?)<\/span>/i);
	const lede = sm ? txt(sm[1]) : '';
	b.title_chapeau = (h1 ? 0.5 : 0) + (lede.length >= 60 ? 0.5 : lede.length >= 25 ? 0.25 : 0);

	let hero = 0;
	if (/class="ans-i"[^>]*>\s*<img/.test(main) || /rxm-hero-fig[^>]*>[\s\S]*?<img/.test(main)) hero = 1;
	else if (/<img[^>]+data-pagefind-meta="image"/.test(main)) hero = 1;
	else {
		const pre = main.includes('<h2') ? main.slice(0, main.indexOf('<h2')) : main.slice(0, 6000);
		if (/<img[^>]+src="[^"]*\/images\/(illustrations|blog|products|domotique)/.test(pre)) hero = 1;
	}
	b.hero = hero;

	if (/id="cat-answer"/.test(main) || /gt-answer-title/.test(main) || heads.some((x) => /30\s*(secondes|seconds|sekunden|segundos|secondi)/i.test(x)))
		b.answer30 = 1;
	else if (h2s.slice(0, 3).some((x) => /en bref|in short|kurz|in breve|en resumen/i.test(x))) b.answer30 = 0.5;
	else b.answer30 = 0;

	b.points = /gt-points/.test(main) ? 1 : heads.some((x) => /points? (à|a) vérifier|things to check|zu prüfen|puntos a|punti da/i.test(x)) ? 0.7 : 0;

	const cards = [...main.matchAll(/<article class="cmp-c[^"]*"[\s\S]*?<\/article>/gi)].map((m) => m[0]);
	b.products = cards.length ? 1 : /tutorial-product-box|product-box/.test(main) ? 0.5 : 0;

	if (cards.length) {
		const n = cards.length;
		const hasPrice = cards.filter((c) => /\d[\d\s.,]*(€|eur|£|\$)/i.test(c) || /class="price/.test(c)).length;
		const hasDate = cards.filter((c) => /\d{1,2}[./]\d{1,2}|relev|updated|stand vom|actualizado|aggiornato/i.test(c)).length;
		const hasAff = cards.filter((c) => /\/go\//.test(c) || /sponsored/.test(c)).length;
		b.offers_dated = Math.round(100 * (0.4 * (hasPrice / n) + 0.35 * (hasDate / n) + 0.25 * (hasAff / n))) / 100;
	} else b.offers_dated = 0;

	let bestTab = 0;
	for (const t of main.match(/<table[\s\S]*?<\/table>/gi) || []) {
		const rows = (t.match(/<tr/gi) || []).length;
		const cols = Math.max(...(t.match(/<tr[\s\S]*?<\/tr>/gi) || []).map((r) => (r.match(/<t[hd]/gi) || []).length), 0);
		bestTab = Math.max(bestTab, rows >= 3 && cols >= 3 ? 1 : 0.5);
	}
	b.compare = bestTab;

	b.text = Math.round((0.5 * Math.min(h2s.length / 3, 1) + 0.5 * Math.min(words / 600, 1)) * 100) / 100;
	b.conclusion =
		/gsc-intent-conclusion|rxm-concl/.test(main) || h2s.some((x) => /conclusion|verdict|fazit|veredicto|verdetto|notre avis/i.test(x)) ? 1 : 0;

	const nd = (main.match(/<details[^>]*class="[^"]*gt-fold/gi) || []).length;
	if (nd >= 3) b.faq = 1;
	else if (nd >= 1) b.faq = 0.6;
	else if (h2s.some((x) => /faq|questions? fréquentes|häufige fragen|preguntas frecuentes|domande frequenti/i.test(x)) || /FAQPage/.test(h))
		b.faq = 0.3;
	else b.faq = 0;

	const ra = main.match(/<section[^>]*gt-readalso[\s\S]*?<\/section>/i);
	if (ra) {
		const n3 = (ra[0].match(/<h3/gi) || []).length;
		const ni = (ra[0].match(/<img/gi) || []).length;
		b.readalso = n3 >= 3 && ni >= 3 ? 1 : n3 >= 3 ? 0.6 : 0.3;
	} else b.readalso = 0;

	b.share = /rx-share|share-bar|gt-engage/.test(main) ? 1 : 0.5;
	b.follow = /rx-follow/.test(main) ? 1 : 0;
	b.engage = (/pr-widget/.test(main) ? 0.5 : 0) + (/aqf-form/.test(main) ? 0.5 : 0);

	const tot = Object.values(w).reduce((a, c) => a + c, 0);
	const note = Math.round((100 * Object.entries(w).reduce((s, [k, wt]) => s + wt * (b[k] ?? 0), 0)) / tot);
	const manq = Object.keys(w).filter((k) => (b[k] ?? 0) < 0.5);

	return { relHtml, typ, note, words, h2: h2s.length, manq, faqDetails: nd, cards: cards.length };
}

const paths = LOT_SRC.map(srcToDistRel);
const rows = paths.map(analyse);
const fails = rows.filter((r) => !r.error && r.note < 90);
const missing = rows.filter((r) => r.error);

console.log(JSON.stringify({ dist, total: rows.length, ok: rows.filter((r) => !r.error && r.note >= 90).length, fails: fails.length, missing: missing.length }, null, 2));
for (const r of rows.sort((a, b) => (a.note ?? 0) - (b.note ?? 0))) {
	if (r.error) console.log('MISS', r.relHtml, r.error);
	else if (r.note < 90) console.log('FAIL', r.note, r.typ, r.relHtml, 'manq:', r.manq?.join(','));
}
process.exit(fails.length + missing.length ? 1 : 0);