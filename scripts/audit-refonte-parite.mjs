/**
 * Parité SEO/éditoriale avant ↔ après refonte visuelle (RRI-17).
 * Usage:
 *   node scripts/extract-refonte-ref.mjs dist   # sauvegarde ref-avant
 *   node scripts/audit-refonte-parite.mjs       # compare dist à ref-avant
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_REFONTE_WITNESS_PATHS } from '../src/lib/articleRefonte.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REF_DIR = path.resolve(ROOT, '..', 'ref-avant');

/** @type {string[]} */
export const WITNESS_PATHS = [
	'/index.html',
	'/en/index.html',
	'/uk/index.html',
	'/ca/index.html',
	'/de/index.html',
	'/es/index.html',
	'/it/index.html',
	'/nl/index.html',
	'/robot-enfant-4-ans/index.html',
	'/quel-robot-acheter-enfant-8-ans-guide-achat/index.html',
	'/meilleur-robot-programmable-enfant-2026/index.html',
	'/en/best-programmable-robot-for-kids/index.html',
	'/categorie/cadeaux/index.html',
	'/black-friday/index.html',
	'/codes-promo/index.html',
	'/codes-promo/soldes-noel-elegoo-2026/index.html',
	'/en/deals/elegoo-christmas-sale-2026/index.html',
	'/codes-promo/promotion-noel-ecovacs-2026/index.html',
	'/en/deals/ecovacs-christmas-promotion-2026/index.html',
	'/logiciel-mblock-makeblock-mbot-quel-choisir/index.html',
	'/domotique/rubrique/esp32/index.html',
	'/outil-quel-robot-enfant/index.html',
	...ARTICLE_REFONTE_WITNESS_PATHS,
];

/** Autres gabarits (non pilotes) — échantillon lisibilité après thème global. */
export const SAMPLE_OTHER_TEMPLATE_PATHS = [
	'/mbot-avis-faut-il-acheter-pour-un-enfant/index.html',
	'/en/mbot-review-worth-buying/index.html',
	'/meilleur-robot-programmable-enfant-2026/index.html',
	'/domotique/meilleur-dongle-zigbee-home-assistant/index.html',
	'/en/smart-home/best-zigbee-dongle-home-assistant/index.html',
	'/quel-robot-acheter-enfant-8-ans-guide-achat/index.html',
	'/en/best-robot-for-an-8-year-old/index.html',
	'/domotique/test-homey-pro-mini-deballage-installation/index.html',
	'/programmation/index.html',
	'/en/learn-to-code/index.html',
];

const INTERNAL_SKIP = /^(#|mailto:|tel:|javascript:)/i;

function readHtml(distRoot, rel) {
	const p = path.join(distRoot, rel.replace(/^\//, '').replace(/\//g, path.sep));
	if (!fs.existsSync(p)) return null;
	return fs.readFileSync(p, 'utf8');
}

function stripTags(html) {
	return html
		.replace(/<script[\s\S]*?<\/script>/gi, ' ')
		.replace(/<style[\s\S]*?<\/style>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function extract(html) {
	const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';
	const metaDesc =
		html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1] ??
		html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1] ??
		'';
	const canonical =
		html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] ??
		html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1] ??
		'';
	const hreflangs = [];
	for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
		const tag = m[0];
		if (!/rel=["']alternate["']/i.test(tag) || !/hreflang=/i.test(tag)) continue;
		const hreflang = tag.match(/hreflang=["']([^"']+)["']/i)?.[1];
		const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
		if (hreflang && href) hreflangs.push(`${hreflang}:${href}`);
	}
	hreflangs.sort();
	const h1raw = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '';
	const h1 = stripTags(h1raw);
	const goLinks = (html.match(/\/go\//g) || []).length;
	const affCount = (html.match(/lien affilié|affiliate link|affiliatelink|lien marchand affilié/gi) || []).length;
	const internal = new Set();
	for (const m of html.matchAll(/\shref=["']([^"']+)["']/gi)) {
		const href = m[1];
		if (INTERNAL_SKIP.test(href)) continue;
		if (href.startsWith('/go/') || href.includes('amazon.') || href.includes('awin')) continue;
		if (href.startsWith('/') || href.startsWith('https://robot-educatif')) {
			try {
				const u = href.startsWith('/') ? new URL(href, 'https://robot-educatif.info') : new URL(href);
				if (u.hostname === 'robot-educatif.info') internal.add(u.pathname.replace(/\/$/, '') || '/');
			} catch {
				/* ignore */
			}
		}
	}
	const visible = stripTags(html);
	return { title, metaDesc, canonical, hreflangs, h1, goLinks, affCount, internalHrefs: [...internal].sort(), visibleLen: visible.length };
}

export function extractWitness(distRoot, outDir = REF_DIR) {
	fs.mkdirSync(outDir, { recursive: true });
	const summary = {};
	for (const rel of WITNESS_PATHS) {
		const html = readHtml(distRoot, rel);
		if (!html) {
			summary[rel] = { error: 'missing' };
			continue;
		}
		summary[rel] = extract(html);
		const safe = rel.replace(/^\//, '').replace(/\//g, '__');
		fs.writeFileSync(path.join(outDir, `${safe}.json`), JSON.stringify(summary[rel], null, 2), 'utf8');
	}
	fs.writeFileSync(path.join(outDir, '_index.json'), JSON.stringify(summary, null, 2), 'utf8');
	return summary;
}

function compare(before, after, rel) {
	const errs = [];
	if (before.error || after.error) {
		errs.push(`fichier manquant (avant=${before.error ?? 'ok'}, après=${after.error ?? 'ok'})`);
		return errs;
	}
	for (const key of ['title', 'metaDesc', 'canonical', 'h1']) {
		if (before[key] !== after[key]) errs.push(`${key} diffère`);
	}
	if (JSON.stringify(before.hreflangs) !== JSON.stringify(after.hreflangs)) errs.push('hreflang diffère');
	if (before.goLinks !== after.goLinks) errs.push(`liens /go/ ${before.goLinks} → ${after.goLinks}`);
	if (before.affCount !== after.affCount) errs.push(`mentions affilié ${before.affCount} → ${after.affCount}`);
	const lost = before.internalHrefs.filter((h) => !after.internalHrefs.includes(h));
	if (lost.length) errs.push(`${lost.length} href internes perdus (ex. ${lost.slice(0, 3).join(', ')})`);
	const ratio = after.visibleLen / (before.visibleLen || 1);
	if (ratio < 0.98) errs.push(`texte visible ${before.visibleLen} → ${after.visibleLen} (${(ratio * 100).toFixed(1)} %)`);
	return errs;
}

export function auditParity(distRoot) {
	const indexPath = path.join(REF_DIR, '_index.json');
	if (!fs.existsSync(indexPath)) {
		console.error(`Référence absente : ${indexPath}. Lancez d’abord extract-refonte-ref.mjs`);
		process.exit(1);
	}
	const beforeAll = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
	let failed = 0;
	for (const rel of WITNESS_PATHS) {
		const html = readHtml(distRoot, rel);
		const after = html ? extract(html) : { error: 'missing' };
		const before = beforeAll[rel] ?? { error: 'missing' };
		const errs = compare(before, after, rel);
		if (errs.length) {
			failed++;
			console.error(`✗ ${rel}`);
			for (const e of errs) console.error(`    ${e}`);
		} else {
			console.log(`✓ ${rel}`);
		}
	}
	if (failed) {
		console.error(`\n${failed} page(s) témoin en échec.`);
		process.exit(1);
	}
	console.log('\nParité OK sur toutes les pages témoins.');
}

export function auditSamplePages(distRoot) {
	let missing = 0;
	for (const rel of SAMPLE_OTHER_TEMPLATE_PATHS) {
		const html = readHtml(distRoot, rel);
		if (!html) {
			missing++;
			console.error(`✗ échantillon manquant : ${rel}`);
			continue;
		}
		const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '';
		if (!h1.trim()) {
			missing++;
			console.error(`✗ H1 absent : ${rel}`);
		} else {
			console.log(`✓ échantillon OK ${rel}`);
		}
	}
	if (missing) {
		console.error(`\n${missing} page(s) échantillon en échec.`);
		process.exit(1);
	}
	console.log('\nÉchantillon autres gabarits OK.');
}

if (process.argv[1]?.endsWith('audit-refonte-parite.mjs')) {
	const dist = path.resolve(ROOT, process.argv[2] || 'dist');
	auditParity(dist);
	if (process.argv.includes('--sample')) auditSamplePages(dist);
}