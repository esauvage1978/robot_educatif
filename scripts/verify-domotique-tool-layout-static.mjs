#!/usr/bin/env node
/**
 * Contrôle statique dist (sans navigateur) des pages DomotiqueToolLayout.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMOTIQUE_TOOL_LAYOUT_ROUTES } from './domotique-tool-layout-routes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

async function collectCss(dir) {
	let out = '';
	for (const ent of await readdir(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) out += await collectCss(p);
		else if (ent.name.endsWith('.css')) out += await readFile(p, 'utf8');
	}
	return out;
}

function routeToFile(route) {
	const p = route.endsWith('/') ? `${route}index.html` : route;
	return path.join(dist, p.replace(/^\//, ''));
}

async function main() {
	const failures = [];
	let css = '';
	try {
		css = await collectCss(path.join(dist, '_astro'));
	} catch {
		failures.push('dossier dist/_astro introuvable — lancez astro build avant.');
	}

	if (css && !/\.cmx-table\s*\{[^}]*min-width:\s*720px/.test(css.replace(/\s+/g, ' '))) {
		failures.push('CSS matrice : min-width 720px sur .cmx-table absent');
	}
	if (css && !/\.cmx-cards/.test(css)) {
		failures.push('CSS matrice : vue mobile .cmx-cards absente');
	}

	for (const route of DOMOTIQUE_TOOL_LAYOUT_ROUTES) {
		const file = routeToFile(route);
		let html;
		try {
			html = await readFile(file, 'utf8');
		} catch {
			failures.push(`${route} : fichier dist manquant`);
			continue;
		}
		if (!html.includes('article-refonte--on')) {
			failures.push(`${route} : article-refonte--on manquant`);
		}
		if (/\brxm-layout\b/.test(html) && html.includes('DomotiqueToolLayout') === false) {
			// corps page outil ne doit pas être rxm-layout seul
		}
		if (/\bclass="[^"]*rxm-layout[^"]*"/.test(html.replace(/article-refonte--on/g, ''))) {
			/* dist may inline — skip weak check */
		}
		const h1 = (html.match(/<h1\b/gi) || []).length;
		if (h1 !== 1) failures.push(`${route} : ${h1} balise(s) h1 (attendu 1)`);
		if (html.includes('gt-readalso') && (html.match(/class="[^"]*gt-readalso/g) || []).length > 1) {
			// allow 2 if product cards hideTitle - check readalso with st-band À lire aussi / Read also count
			const readAlsoBands = (html.match(/st-band">(À lire aussi|Read also|Lees ook|Weiterlesen)/g) || []).length;
			if (readAlsoBands > 1) failures.push(`${route} : ${readAlsoBands} blocs « à lire aussi » titrés`);
		}
	}

	if (failures.length) {
		console.error('[verify-domotique-tool-static] ÉCHEC :');
		for (const f of failures) console.error(' —', f);
		process.exit(1);
	}
	console.log(`[verify-domotique-tool-static] OK — ${DOMOTIQUE_TOOL_LAYOUT_ROUTES.length} routes`);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});