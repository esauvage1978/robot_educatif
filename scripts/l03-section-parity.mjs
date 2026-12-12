#!/usr/bin/env node
/** Compare les titres de section visibles (h2/h3) dist vs live pour le lot L03. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://robot-educatif.info';
const ROOT = new URL('../', import.meta.url).pathname;
const paths = readFileSync(join(ROOT, 'scripts/l03-lot-dist-paths.txt'), 'utf8')
	.trim()
	.split('\n')
	.map((l) => l.trim())
	.filter(Boolean);

function norm(s) {
	return s
		.replace(/\s+/g, ' ')
		.replace(/[’']/g, "'")
		.trim()
		.toLowerCase();
}

const SKIP =
	/(page vous a|page utile|helpful|partager|share|à lire aussi|read also|further reading|da leggere|también te puede|weiterführende|question, un conseil|una pregunta|una domanda|eine frage|a question|compartir este|condividi questo|diesen artikel|tienes alguna pregunta)/i;

function headings(html) {
	const scope = extractMain(html).replace(/<div class="search-dialog"[\s\S]*?<\/div><\/div>/gi, '');
	const out = [];
	for (const m of scope.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)) {
		const t = m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
		if (t && !SKIP.test(t) && !/^buscar$/i.test(t) && t.length > 3) out.push(norm(t));
	}
	return [...new Set(out)];
}

function similar(a, b) {
	if (a === b) return true;
	if (a.includes(b) || b.includes(a)) return true;
	const wa = a.split(/\s+/).filter((w) => w.length > 3);
	const hit = wa.filter((w) => b.includes(w)).length;
	return wa.length > 0 && hit / wa.length >= 0.55;
}

function extractMain(html) {
	const m = html.match(/<main[\s\S]*?<\/main>/i);
	return m ? m[0] : html;
}

const rows = [];
for (const rel of paths) {
	const url = `${SITE}/${rel}`;
	const distPath = join(ROOT, 'dist', rel, 'index.html');
	let distH = [];
	try {
		distH = headings(extractMain(readFileSync(distPath, 'utf8')));
	} catch {
		rows.push({ path: rel, status: 'dist_absent', missing: [] });
		continue;
	}
	let liveH = [];
	try {
		const res = await fetch(url, { headers: { 'user-agent': 'l03-section-parity/1' }, redirect: 'follow' });
		if (!res.ok) {
			rows.push({ path: rel, status: `live_http_${res.status}`, missing: [] });
			continue;
		}
		liveH = headings(extractMain(await res.text()));
	} catch (e) {
		rows.push({ path: rel, status: `live_err`, missing: [], note: e.message });
		continue;
	}
	const RXM_REPLACE = /^⚡\s|compare prices and immediate|comparer les prix et la disponibilité|prezzi e disponibilità immediata|precios y disponibilidad inmediata|preise und verfügbarkeit sofort/i;
	const missing = liveH.filter(
		(h) => !RXM_REPLACE.test(h) && !distH.some((d) => similar(h, d)),
	);
	rows.push({
		path: rel,
		status: missing.length ? 'sections_manquantes' : 'OK',
		missing: missing.slice(0, 5),
	});
}

console.log('| Page | Statut | Sections live absentes du build |');
console.log('|------|--------|--------------------------------|');
for (const r of rows) {
	const miss = r.missing?.length ? r.missing.join(' · ') : '—';
	console.log(`| ${r.path} | ${r.status} | ${miss} |`);
}
const bad = rows.filter((r) => r.status !== 'OK');
process.exit(bad.length ? 1 : 0);