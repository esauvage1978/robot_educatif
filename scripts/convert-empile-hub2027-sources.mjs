#!/usr/bin/env node
/** Convertit div.tableau.empile → rx rxm-b1 dans les sources hub 2027 (id comparatif-hub-2027). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GSC_INTENT_PATHS } from '../src/data/gscIntentPageConfig.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const HUB_PATHS = Object.entries(GSC_INTENT_PATHS)
	.filter(([, k]) => k === 'hub-best-robot-2027')
	.map(([p]) => p);

function cellInner(html) {
	const m = html.match(/<span class="td-val">([\s\S]*?)<\/span>/);
	return m ? m[1].trim() : html.replace(/<[^>]+>/g, '').trim();
}

function convertBlock(full, h2Id) {
	const tableM = full.match(/<table>[\s\S]*?<\/table>/);
	if (!tableM) return full;
	const table = tableM[0];
	const heads = [...table.matchAll(/<thead>[\s\S]*?<tr>([\s\S]*?)<\/tr>/g)][0]?.[1];
	const ths = heads ? [...heads.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => cellInner(m[1])) : [];
	const rows = [];
	for (const tr of table.matchAll(/<tbody>[\s\S]*?<tr>([\s\S]*?)<\/tr>/g)) {
		const tds = [...tr[1].matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)];
		if (!tds.length) continue;
		const firstAttr = tds[0][1];
		const dl = firstAttr.match(/data-label="([^"]+)"/);
		const rowLabel = dl ? ` data-label="${dl[1]}"` : '';
		rows.push({
			th: cellInner(tds[0][2]),
			rowLabel,
			cells: tds.slice(1).map((td) => ({
				dl: (td[1].match(/data-label="([^"]+)"/) || [])[1],
				inner: td[2].trim(),
			})),
		});
	}
	const bodyRows = rows
		.map(
			(r) =>
				`<tr><th scope="row"${r.rowLabel}>${r.th}</th>${r.cells
					.map((c) => `<td${c.dl ? ` data-label="${c.dl}"` : ''}>${c.inner}</td>`)
					.join('')}</tr>`,
		)
		.join('');
	const headCols = ths
		.slice(1)
		.map((h) => `<th scope="col"><b>${h}</b></th>`)
		.join('');
	return (
		`<div class="rx rxm-b1" id="${h2Id}"><div class="tbl-wrap"><table class="rtable rx-t2" aria-labelledby="${h2Id}">` +
		`<thead><tr><th scope="col" style="text-align:left;vertical-align:bottom"><span style="font:800 1rem var(--f-head);color:var(--ink)">${ths[0] || ''}</span></th>${headCols}</tr></thead>` +
		`<tbody>${bodyRows}</tbody></table></div></div>`
	);
}

function fileForUrl(urlPath) {
	const slug = urlPath.replace(/^\/|\/$/g, '');
	if (slug === 'meilleur-robot-programmable-enfant-2027') {
		return path.join(root, 'src/content/blog/meilleur-robot-programmable-enfant-2027.mdx');
	}
	const md = path.join(root, `src/pages/${slug}.md`);
	const mdx = path.join(root, `src/pages/${slug}.mdx`);
	if (fs.existsSync(md)) return md;
	if (fs.existsSync(mdx)) return mdx;
	const parts = slug.split('/');
	const blog = path.join(root, 'src/content/blog', `${parts[parts.length - 1]}.mdx`);
	if (fs.existsSync(blog)) return blog;
	return null;
}

let n = 0;
for (const urlPath of HUB_PATHS) {
	const fp = fileForUrl(urlPath);
	if (!fp) {
		console.warn('skip (no source)', urlPath);
		continue;
	}
	let s = fs.readFileSync(fp, 'utf8');
	if (!s.includes('tableau empile')) continue;
	s = s.replace(
		/<div class="tableau empile">[\s\S]*?<\/div>(\s*\n)/,
		(_m, nl) => convertBlock(_m, 'comparatif-hub-2027') + nl,
	);
	fs.writeFileSync(fp, s);
	n++;
	console.log('converted', path.relative(root, fp));
}
console.log('done', n);
process.exit(0);