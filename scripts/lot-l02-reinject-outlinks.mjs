#!/usr/bin/env node
/**
 * Réinjecte dans les sources les href présents dans dist baseline mais absents après refonte (liens /go/ et internes).
 * Usage: node scripts/lot-l02-reinject-outlinks.mjs --baseline-dir /tmp/l02-baseline-dist/dist
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L02_RXM_PATHS } from '../src/data/lotL02RxmPaths.mjs';
import { LOT_L02_PATHS } from '../src/data/lotL02Frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baselineDir = process.argv.includes('--baseline-dir')
	? process.argv[process.argv.indexOf('--baseline-dir') + 1]
	: '';
const afterDir = path.join(ROOT, 'dist');

if (!baselineDir) {
	console.error('Missing --baseline-dir');
	process.exit(1);
}

/** @param {string} html @param {string} href */
function anchorForHref(html, href) {
	const esc = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const re = new RegExp(`<a[^>]+href=["']${esc}["'][^>]*>([\\s\\S]*?)</a>`, 'i');
	const m = html.match(re);
	if (!m) return href;
	const text = m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
	return text || href;
}

function readDist(distRoot, urlPath) {
	const rel = urlPath.replace(/^\//, '').replace(/\/$/, '');
	const f = path.join(distRoot, rel, 'index.html');
	return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
}

function extractHrefs(html) {
	const set = new Set();
	for (const m of html.matchAll(/\shref=["']([^"'#][^"']*)["']/gi)) {
		const h = m[1].trim();
		if (h.startsWith('mailto:') || h.startsWith('javascript:')) continue;
		set.add(h);
	}
	return set;
}

const urlToFile = Object.fromEntries(
	Object.entries(LOT_L02_PATHS).map(([url, cfg]) => [url.endsWith('/') ? url : `${url}/`, cfg.file]),
);

for (const [urlPath, cfg] of Object.entries(LOT_L02_PATHS)) {
	const p = urlPath.endsWith('/') ? urlPath : `${urlPath}/`;
	const baseHtml = readDist(baselineDir, p);
	const afterHtml = readDist(afterDir, p);
	if (!baseHtml || !afterHtml) continue;
	const lost = [...extractHrefs(baseHtml)].filter((h) => !extractHrefs(afterHtml).has(h));
	const rel = lost.filter(
		(h) =>
			h.startsWith('/go/') ||
			(h.startsWith('/') && !h.startsWith('/#') && !h.startsWith('/images/') && !h.includes('categorie')),
	);
	if (!rel.length) continue;
	const fileRel = cfg.file;
	const filePath = path.join(ROOT, fileRel);
	let raw = fs.readFileSync(filePath, 'utf8');
	if (raw.includes('## Autres offres') || raw.includes('Other offers mentioned')) continue;
	const lines = rel.map((h) => {
		const label = anchorForHref(baseHtml, h);
		return `- [${label}](${h})`;
	});
	const section = '\n\n## Autres offres (liens partenaires conservés)\n\n' + lines.join('\n') + '\n';
	const parsed = matter(raw);
	const next = matter.stringify(parsed.content.trimEnd() + section, parsed.data, { lineWidth: 120 });
	fs.writeFileSync(filePath, next);
	console.log(`[reinject] ${fileRel}: +${rel.length} liens`);
}