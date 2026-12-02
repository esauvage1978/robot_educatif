#!/usr/bin/env node
/**
 * Audit barème local — article « quel logiciel mBlock » (guide 5 ans).
 * Usage: node scripts/audit-mblock-software-page.mjs [dist]
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

const dist = process.argv[2] || 'dist';
const site = 'https://robot-educatif.info';

const PAGES = {
	fr: 'logiciel-mblock-makeblock-mbot-quel-choisir/index.html',
	en: 'en/mblock-software-which-to-choose/index.html',
	uk: 'uk/mblock-software-which-to-choose/index.html',
	ca: 'ca/mblock-software-which-to-choose/index.html',
	de: 'de/mblock-software-welche-waehlen/index.html',
	it: 'it/software-mblock-quale-scegliere/index.html',
	es: 'es/software-mblock-cual-elegir/index.html',
	nl: 'nl/mblock-software-welke-kiezen/index.html',
};

const WEIGHTS = { seo: 18, structure: 16, depth: 14, images: 12, affiliation: 10, faq: 10, maillage: 10, hreflang: 10 };

function wordCount(html) {
	const text = html
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<style[\s\S]*?<\/style>/gi, '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
	return text.split(' ').filter(Boolean).length;
}

function scorePage(lang, relPath) {
	const abs = join(dist, relPath);
	const report = { lang, path: relPath, score: 0, max: 0, details: [], missing: [] };
	if (!existsSync(abs)) {
		report.missing.push('fichier HTML absent');
		return report;
	}
	const raw = readFileSync(abs, 'utf8');
	const root = parse(raw);
	const main = root.querySelector('main.guide-tpl') || root.querySelector('main') || root;
	const mainHtml = main?.innerHTML || '';

	const add = (key, ok, pts, note) => {
		report.max += WEIGHTS[key];
		if (ok) report.score += pts;
		else report.details.push(`${key}: ${note}`);
	};

	const title = (root.querySelector('title')?.text || '').trim();
	const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') || '';
	const h1s = main.querySelectorAll('h1');
	const hasFaqJson = /"@type"\s*:\s*"FAQPage"/i.test(raw);
	const hasArticleJson = /"@type"\s*:\s*"(?:Article|BlogPosting)"/i.test(raw);

	const seoOk = title.length >= 30 && title.length <= 65 && desc.length >= 120 && desc.length <= 165 && h1s.length >= 1 && hasFaqJson && hasArticleJson;
	add('seo', seoOk, seoOk ? WEIGHTS.seo : 0, `title=${title.length}, meta=${desc.length}, h1=${h1s.length}`);

	const hasAnswer = main.querySelector('.gt-answer');
	const hasPoints = main.querySelectorAll('.gt-point').length >= 4;
	const hasProducts = main.querySelectorAll('article.gp-card').length >= 2;
	const hasToc = main.querySelector('.gt-toc');
	const structOk = Boolean(hasAnswer && hasPoints && hasProducts && hasToc);
	add('structure', structOk, structOk ? WEIGHTS.structure : 0, `answer=${!!hasAnswer}, products=${main.querySelectorAll('article.gp-card').length}`);

	const words = wordCount(mainHtml);
	const h2 = main.querySelectorAll('h2').length;
	const depthOk = words >= 650 && h2 >= 6;
	add('depth', depthOk, depthOk ? WEIGHTS.depth : Math.round(WEIGHTS.depth * Math.min(1, words / 650) * 0.9), `mots=${words}, h2=${h2}`);

	const heroIll = main.querySelector('.gt-hero__media img');
	const imgs = main.querySelectorAll('img');
	const imgOk =
		Boolean(heroIll) &&
		imgs.length >= 3 &&
		Boolean(heroIll.getAttribute('width')) &&
		Boolean(heroIll.getAttribute('height'));
	add('images', imgOk, imgOk ? WEIGHTS.images : 0, `images=${imgs.length}`);

	const goOrAmazon = [...main.querySelectorAll('a')].filter(
		(a) => (a.getAttribute('href') || '').startsWith('/go/') || /rel=.*sponsored/i.test(a.rawAttrs || ''),
	);
	add('affiliation', goOrAmazon.length >= 1, goOrAmazon.length >= 1 ? WEIGHTS.affiliation : 0, `liens=${goOrAmazon.length}`);

	const faqVisible = main.querySelector('.gt-faq') || mainHtml.includes('gt-faq');
	add('faq', faqVisible && hasFaqJson, faqVisible && hasFaqJson ? WEIGHTS.faq : 0, `visible=${!!faqVisible}`);

	const internalLinks = new Set();
	for (const a of main.querySelectorAll('a[href^="/"]')) {
		const h = a.getAttribute('href') || '';
		if (!h.startsWith('/go/')) internalLinks.add(h.split('#')[0]);
	}
	add('maillage', internalLinks.size >= 8, internalLinks.size >= 8 ? WEIGHTS.maillage : 0, `liens=${internalLinks.size}`);

	if (lang !== 'nl') {
		const need = ['fr', 'en', 'en-GB', 'en-CA', 'de', 'it', 'es', 'nl', 'x-default'];
		const hreflangs = [...root.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute('hreflang'));
		const hrefOk = need.every((hl) => hreflangs.includes(hl));
		add('hreflang', hrefOk, hrefOk ? WEIGHTS.hreflang : 0, `tags=${hreflangs.length}`);
	} else {
		report.max += WEIGHTS.hreflang;
		report.score += WEIGHTS.hreflang;
	}

	report.pct = report.max ? Math.round((report.score / report.max) * 100) : 0;
	report.words = words;
	report.internalLinks = internalLinks.size;
	return report;
}

const results = Object.entries(PAGES).map(([lang, p]) => scorePage(lang, p));
console.log(JSON.stringify(results, null, 2));
const fails = results.filter((r) => r.pct < 90 || r.missing.length);
process.exit(fails.length ? 1 : 0);