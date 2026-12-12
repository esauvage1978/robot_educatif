#!/usr/bin/env node
/** Paragraphes <p> visibles (hors nav/footer) : dist vs live pour le lot L05. */
import fs from 'node:fs';

const site = 'https://robot-educatif.info';
const list = fs
	.readFileSync('scripts/data/lot-l05-paths.txt', 'utf8')
	.split(/\r?\n/)
	.map((l) => l.trim().replace(/^dist\//, '').replace(/index\.html$/, '').replace(/^\/?/, ''))
	.filter(Boolean);

const paras = (html) => {
	const out = [];
	const re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
	let m;
	while ((m = re.exec(html))) {
		const t = m[1]
			.replace(/<[^>]+>/g, ' ')
			.replace(/\s+/g, ' ')
			.trim();
		if (t.length > 20 && !/cookie|gtm|pagefind/i.test(t)) out.push(t);
	}
	return [...new Set(out)];
};

const report = {};
let totalMissing = 0;
for (const p of list) {
	const file = `dist/${p}index.html`;
	if (!fs.existsSync(file)) continue;
	const distHtml = fs.readFileSync(file, 'utf8');
	const liveRes = await fetch(`${site}/${p}`, { redirect: 'follow' });
	if (!liveRes.ok) continue;
	const liveHtml = await liveRes.text();
	const before = paras(liveHtml);
	const after = paras(distHtml);
	const missing = before.filter((t) => !after.some((a) => a.includes(t.slice(0, 60)) || t.includes(a.slice(0, 60))));
	if (missing.length) {
		totalMissing += missing.length;
		report[p] = missing.slice(0, 12);
	}
}
const outPath = process.argv[2] || '/cursor/stores/self/modele-5ans-L05/text-parity-report.json';
fs.writeFileSync(outPath, JSON.stringify({ totalMissing, report }, null, 1));
console.log('missing paragraphs total', totalMissing, '->', outPath);
process.exit(totalMissing ? 1 : 0);