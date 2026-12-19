#!/usr/bin/env node
/**
 * Score structure (grille re-modele-5ans / audit.py) sur HTML déjà buildé dans dist/.
 * Usage: node scripts/audit-re-modele-lot.mjs dist/path/index.html [...]
 *        node scripts/audit-re-modele-lot.mjs --list scripts/re56-lot-paths.txt
 */
import fs from 'node:fs';
import path from 'node:path';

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
		follow: 3,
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

const R30 = /30\s*(secondes|seconds|sekunden|segundos|secondi|seconden)/i;
const RSUM =
	/\b(en bref|l.essentiel|in short|the short answer|kurz gesagt|in kürze|en resumen|in breve|kort samengevat|direct answer|réponse directe|risposta diretta)/i;
const RPTS =
	/(points? (à|a) vérifier|things to check|what to check|zu prüfen|puntos a (revisar|comprobar)|punti da verificare|punten om te controleren)/i;
const RCON =
	/(conclusion|verdict|notre avis|final thoughts|our verdict|fazit|conclusión|conclusione|conclusie|notre conclusion)/i;
const RFAQ =
	/(faq|questions? fréquentes|frequently asked|häufige fragen|preguntas frecuentes|domande frequenti|veelgestelde)/i;
const RDATE =
	/(\d{1,2}[/.]\d{1,2}[/.]\d{2,4}|relev[ée]|updated|stand:|actualizado|aggiornato|bijgewerkt)/i;
const RPRICE = /(\d[\d\s.,]*\s?(€|eur|£|\$)|(€|£|\$)\s?\d)/i;

function txt(s) {
	return s
		.replace(/<script[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function classifyType(slug, h1) {
	const t = `${slug} ${h1}`.toLowerCase();
	if (
		/(\d{1,2})[- ]?(ans|years?|jahre|años|anni)/.test(t) &&
		/(robot|enfant|child|kind|niñ|bambin|guide)/.test(t) &&
		!/(python|scratch|installer|mblock)/.test(t)
	) {
		return 'guide_age';
	}
	if (
		/(-vs-|comparatif|meilleur|\bbest\b|moins-de|under-|guide-achat|college|technologie|budget|cadeau|gift)/.test(t)
	) {
		return 'comparatif';
	}
	if (/(test|avis|review|unboxing|déballage|faq|questions-reponses)/.test(t)) return 'test';
	if (
		/(tutoriel|tutorial|activit|activity|aktivit|actividad|attivit|installer|sinscrire|create.*account|glossaire|glossary|glosario|station-meteo|weather-station|wetterstation)/.test(
			t,
		)
	) {
		return 'tutoriel';
	}
	return 'autre';
}

function scoreMain(main, fullHtml) {
	const h1m = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
	const h1 = h1m ? txt(h1m[1]) : '';
	const heads = [...main.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)].map((m) => txt(m[1]));
	const h2s = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => txt(m[1]));
	const words = txt(main).split(/\s+/).filter(Boolean).length;
	const b = {};

	b.breadcrumb =
		/<nav[^>]*class="[^"]*breadcrumb/i.test(main) || /class="gt-breadcrumb"/.test(main) ? 1 : 0;
	const sm = main.match(/<span class="sub">([\s\S]*?)<\/span>/);
	const lede = sm ? txt(sm[1]) : '';
	b.title_chapeau = (h1 ? 0.5 : 0) + (lede.length >= 60 ? 0.5 : lede.length >= 25 ? 0.25 : 0);

	b.hero = 0;
	if (/class="ans-i"[^>]*>\s*<img/.test(main) || /rxm-hero-fig[^>]*>[\s\S]*?<img/.test(main)) b.hero = 1;
	else if (/<img[^>]+data-pagefind-meta="image"/.test(main)) b.hero = 1;
	else {
		const pre = main.includes('<h2') ? main.slice(0, main.indexOf('<h2')) : main.slice(0, 6000);
		if (/<img[^>]+src="[^"]*\/images\//.test(pre)) b.hero = 1;
	}

	if (/id="cat-answer"/.test(main) || heads.some((x) => R30.test(x)) || RSUM.test(txt(main.slice(0, 2500)))) {
		b.answer30 = /id="cat-answer"/.test(main) || heads.some((x) => R30.test(x)) ? 1 : 0.7;
	} else if (h2s.slice(0, 3).some((x) => RSUM.test(x))) b.answer30 = 0.5;
	else b.answer30 = 0;

	b.points = /gt-points/.test(main) ? 1 : heads.some((x) => RPTS.test(x)) ? 0.7 : 0;

	const cards = [...main.matchAll(/<article class="cmp-c[^"]*"[\s\S]*?<\/article>/gi)].map((m) => m[0]);
	b.products = cards.length ? 1 : /product-box|tutorial-product-box/.test(main) ? 0.5 : 0;
	if (cards.length) {
		const n = cards.length;
		const hasPrice = cards.filter((c) => RPRICE.test(txt(c)) || /class="price/.test(c)).length;
		const hasDate = cards.filter((c) => RDATE.test(txt(c))).length;
		const hasAff = cards.filter((c) => /\/go\//.test(c) || /sponsored/.test(c)).length;
		b.offers_dated = Math.round(0.4 * (hasPrice / n) + 0.35 * (hasDate / n) + 0.25 * (hasAff / n), 2);
	} else b.offers_dated = 0;

	let bestTab = 0;
	for (const t of main.match(/<table[\s\S]*?<\/table>/gi) || []) {
		const rows = (t.match(/<tr/gi) || []).length;
		const cols = Math.max(
			...(t.match(/<tr[\s\S]*?<\/tr>/gi) || []).map((r) => (r.match(/<t[hd]/gi) || []).length),
			0,
		);
		bestTab = Math.max(bestTab, rows >= 3 && cols >= 3 ? 1 : rows >= 2 ? 0.5 : 0);
	}
	b.compare = bestTab;

	b.text = Math.round(0.5 * Math.min(h2s.length / 3, 1) + 0.5 * Math.min(words / 600, 1), 2);
	b.conclusion =
		/gsc-intent-conclusion|rxm-concl/.test(main) || h2s.some((x) => RCON.test(x)) ? 1 : 0;

	const nd = (main.match(/<details[^>]*class="[^"]*gt-fold/gi) || []).length;
	if (nd >= 3) b.faq = 1;
	else if (nd >= 1) b.faq = 0.6;
	else if (h2s.some((x) => RFAQ.test(x)) || /FAQPage/.test(fullHtml)) b.faq = 0.3;
	else b.faq = 0;

	const ra = main.match(/<section[^>]*gt-readalso[\s\S]*?<\/section>/i);
	if (ra) {
		const n3 = (ra[0].match(/<h3/gi) || []).length;
		const ni = (ra[0].match(/<img/gi) || []).length;
		b.readalso = n3 >= 3 && ni >= 3 ? 1 : n3 >= 3 ? 0.6 : 0.3;
	} else b.readalso = /gt-related[\s\S]*?<img/gi.test(main) ? 0.6 : 0;

	b.share = /rx-share|share-bar|gt-engage|sbv/.test(main) ? 1 : 0.5;
	b.follow = /rx-follow/.test(main) ? 1 : 0;
	b.engage = (fullHtml.includes('pr-widget') ? 0.5 : 0) + (fullHtml.includes('aqf-form') ? 0.5 : 0);

	return { h1, words, h2s: h2s.length, blocks: b };
}

function grade(slug, main, fullHtml) {
	if (!/"@type":"BlogPosting"|"@type": "BlogPosting"/.test(fullHtml)) {
		return { note: null, type: null, reason: 'no BlogPosting' };
	}
	const { h1, words, h2s, blocks: b } = scoreMain(main, fullHtml);
	const typ = classifyType(slug, h1);
	const w = W[typ];
	const tot = Object.values(w).reduce((a, c) => a + c, 0);
	const note = Math.round((100 * Object.entries(w).reduce((s, [k, wt]) => s + wt * (b[k] ?? 0), 0)) / tot);
	const manq = Object.keys(w).filter((k) => (b[k] ?? 0) < 0.5);
	return { note, type: typ, manq, words, h2s, blocks: b };
}

function distPathFromArg(p) {
	let fp = p;
	if (!fs.existsSync(fp) && fs.existsSync(path.join('dist', p))) fp = path.join('dist', p);
	return fp;
}

const args = process.argv.slice(2);
let files = [];
if (args[0] === '--list') {
	files = fs
		.readFileSync(args[1], 'utf8')
		.split('\n')
		.map((l) => l.trim())
		.filter(Boolean)
		.map((rel) => path.join('dist', rel.replace(/^\//, ''), 'index.html'));
} else {
	files = args.map(distPathFromArg);
}

let under = 0;
for (const fp of files) {
	if (!fs.existsSync(fp)) {
		console.log(`MISSING\t${fp}`);
		continue;
	}
	const html = fs.readFileSync(fp, 'utf8');
	const m = html.match(/<main[\s\S]*?<\/main>/i);
	if (!m) {
		console.log(`NO_MAIN\t${fp}`);
		continue;
	}
	const slug = fp.replace(/^dist\//, '').replace(/\/index\.html$/, '').split('/').pop();
	const r = grade(slug, m[0], html);
	if (r.note == null) {
		console.log(`SKIP\t${fp}\t${r.reason}`);
		continue;
	}
	const ok = r.note >= 90 ? 'OK' : 'LOW';
	if (r.note < 90) under++;
	console.log(`${ok}\t${r.note}\t${r.type}\t${fp}\tmissing=${r.manq.join(',')}`);
}

process.exit(under > 0 ? 1 : 0);