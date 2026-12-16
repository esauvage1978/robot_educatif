#!/usr/bin/env node
/**
 * Inject US Amazon prices into dist/en HTML (live-import + generated).
 * Links unchanged; only product card price blocks when ASIN has prix + dispo in amazon-latest-us.json.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import { fmtMarketPrice } from '../src/lib/amazonMarket.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const US_JSON = path.join(ROOT, 'src/data/amazon-latest-us.json');
const GO_TABLE = path.join(ROOT, 'scripts/go-table.json');

const PRIX_JOUR_MS = 24 * 60 * 60 * 1000;
function releveFrais(iso) {
	const age = Date.now() - Date.parse(iso || '');
	return Number.isFinite(age) && age >= 0 && age <= PRIX_JOUR_MS;
}

function gitFileCommitDateIso(relPath) {
	const r = spawnSync('git', ['log', '-1', '--format=%cI', '--', relPath], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	const iso = (r.stdout || '').trim();
	return iso || null;
}

function formatUsPriceAsOf(iso, releveAffichage) {
	const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	let d;
	if (iso) d = new Date(iso);
	else if (releveAffichage) {
		const [datePart] = releveAffichage.split(/\s+/);
		const [dd, mm, yy] = (datePart || '').split('/');
		if (dd && mm && yy) d = new Date(Date.UTC(Number(yy), Number(mm) - 1, Number(dd), 12));
	}
	if (!d || Number.isNaN(d.getTime())) return 'Price as of (date unavailable)';
	return `Price as of ${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function loadUsSnapshot() {
	const snap = JSON.parse(fs.readFileSync(US_JSON, 'utf8'));
	const releveIso = snap.releve || gitFileCommitDateIso('src/data/amazon-latest-us.json');
	const asOf = formatUsPriceAsOf(releveIso, snap.releveAffichage);
	const fresh = releveFrais(snap.releve || releveIso);
	return { snap, asOf, fresh };
}

function loadGoLinks() {
	const data = JSON.parse(fs.readFileSync(GO_TABLE, 'utf8'));
	return data.links || data;
}

function asinFromHref(href, goLinks) {
	if (!href) return null;
	const dp = href.match(/amazon\.com\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
	if (dp) return dp[1].toUpperCase();
	const go = href.match(/\/go\/(az-us-[a-f0-9]{10})\//i);
	if (go) {
		const url = goLinks[go[1]]?.url || '';
		const m = url.match(/\/dp\/([A-Z0-9]{10})/i);
		if (m) return m[1].toUpperCase();
	}
	return null;
}

function offerForAsin(snap, fresh, asin) {
	if (!asin || !fresh) return null;
	const row = snap.items?.[asin];
	if (!row || row.dispo === false || row.prix == null || Number.isNaN(Number(row.prix))) return null;
	if (row.devise && row.devise !== 'USD') return null;
	return { label: fmtMarketPrice(row.prix, 'us'), prix: row.prix };
}

function findCardAmazonHref($, el) {
	const $el = $(el);
	const anchors = $el.find('a[href*="amazon.com"], a[href*="/go/az-us-"]').toArray();
	for (const a of anchors) {
		const h = $(a).attr('href') || '';
		if (h.includes('amazon.com') || h.includes('/go/az-us-')) return h;
	}
	const self = $el.attr('href');
	if (self && (self.includes('amazon.com') || self.includes('/go/az-us-'))) return self;
	return null;
}

function injectProductBox($, article, goLinks, snap, fresh, asOf, stats) {
	const href = findCardAmazonHref($, article);
	const asin = asinFromHref(href, goLinks);
	const offer = offerForAsin(snap, fresh, asin);
	if (!offer) return;
	const $price = $(article).find('.product-price').first();
	if (!$price.length) return;
	const cur = $price.find('.product-price-value').first().text();
	if (cur && /\$\s*\d/.test(cur) && $price.attr('data-mode') === 'amount') return;

	$price.attr('data-mode', 'amount');
	$price.empty();
	$price.append('<span class="product-price-kicker">Indicative price</span>');
	$price.append($('<strong class="product-price-value"></strong>').text(offer.label));
	$price.append($('<span class="product-price-date"></span>').text(asOf));
	stats.cards += 1;
}

function injectCmpCard($, article, goLinks, snap, fresh, asOf, stats) {
	const href =
		findCardAmazonHref($, article) ||
		($(article).find('a.rx-pick-img').attr('href') || '');
	const asin = asinFromHref(href, goLinks);
	const offer = offerForAsin(snap, fresh, asin);
	if (!offer) return;
	const $foot = $(article).find('.cmp-foot').first();
	if (!$foot.length) return;
	if ($foot.find('.price b').length && /\$\s*\d/.test($foot.find('.price b').text())) return;

	$foot.find('span.when.rxm-noprice, span.when.rxm-noprice strong').remove();
	let $priceSpan = $foot.find('span.price').first();
	if (!$priceSpan.length) {
		$priceSpan = $('<span class="price sm"></span>');
		$foot.prepend($priceSpan);
	}
	$priceSpan.empty();
	$priceSpan.append($('<b></b>').text(offer.label));
	const $when = $foot.find('span.when').first();
	if ($when.length) {
		$when.html(`Indicative price<br>${asOf}`);
	} else {
		$foot.prepend($(`<span class="when">Indicative price<br>${asOf}</span>`));
	}
	stats.cards += 1;
}

function injectTutorialBox($, box, goLinks, snap, fresh, asOf, stats) {
	const href = findCardAmazonHref($, box);
	const asin = asinFromHref(href, goLinks);
	const offer = offerForAsin(snap, fresh, asin);
	if (!offer) return;
	const $p = $(box).find('.tutorial-product-price').first();
	if ($p.length && /\$\s*\d/.test($p.text())) return;
	if ($p.length) {
		$p.text(`${offer.label} — ${asOf}`);
	} else {
		$(box).find('.tutorial-product-info').first().append(
			$('<p class="tutorial-product-price"></p>').text(`${offer.label} — ${asOf}`),
		);
	}
	stats.cards += 1;
}

function processFile(file, goLinks, snap, fresh, asOf, stats) {
	const html = fs.readFileSync(file, 'utf8');
	const $ = cheerio.load(html, { decodeEntities: false });
	let touched = false;
	const before = stats.cards;

	$('article.product-box').each((_, el) => {
		injectProductBox($, el, goLinks, snap, fresh, asOf, stats);
	});
	$('article.cmp-c').each((_, el) => {
		if ($(el).find('.cmp-foot').length || $(el).hasClass('rxm-prod') || $(el).hasClass('rx-pick')) {
			injectCmpCard($, el, goLinks, snap, fresh, asOf, stats);
		}
	});
	$('.tutorial-product-box').each((_, el) => {
		injectTutorialBox($, el, goLinks, snap, fresh, asOf, stats);
	});

	if (stats.cards > before) {
		fs.writeFileSync(file, $.html(), 'utf8');
		stats.pages += 1;
		touched = true;
	}
	return touched;
}

function walkEnHtml(dir, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkEnHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

function main() {
	const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
	const enRoot = path.join(dist, 'en');
	const { snap, asOf, fresh } = loadUsSnapshot();
	const goLinks = loadGoLinks();
	const stats = { pages: 0, cards: 0, files: 0 };

	for (const file of walkEnHtml(enRoot)) {
		stats.files += 1;
		processFile(file, goLinks, snap, fresh, asOf, stats);
	}

	console.log(
		JSON.stringify(
			{
				enHtmlFiles: stats.files,
				pagesWithInjectedPrices: stats.pages,
				cardsWithPrice: stats.cards,
				priceAsOf: asOf,
				releveFresh: fresh,
			},
			null,
			2,
		),
	);
}

main();