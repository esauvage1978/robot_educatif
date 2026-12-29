#!/usr/bin/env node
/**
 * Contrôle statique dist des pages RobotToolLayout (gabarit guide RXM).
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROBOT_TOOL_LAYOUT_ROUTES } from './robot-tool-layout-routes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

function routeToFile(route) {
	const p = route.endsWith('/') ? `${route}index.html` : route;
	return path.join(dist, p.replace(/^\//, ''));
}

async function main() {
	const failures = [];
	for (const route of ROBOT_TOOL_LAYOUT_ROUTES) {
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
		if (html.includes('rxm-layout') && !html.includes('guide-tpl-body')) {
			failures.push(`${route} : ancien rxm-layout sans guide-tpl-body`);
		}
		if (/\bclass="[^"]*article-header[^"']*"/.test(html) && /\bcategory-badge\b/.test(html)) {
			failures.push(`${route} : ancien article-header hors ph-head`);
		}
		const h1 = (html.match(/<h1\b/gi) || []).length;
		if (h1 !== 1) failures.push(`${route} : ${h1} balise(s) h1 (attendu 1)`);
		if (html.includes('nav class="rfp-toc"') || html.includes('nav aria-label="Sommaire" class="tool-toc"')) {
			failures.push(`${route} : sommaire liste à puces legacy`);
		}
		const readAlsoBands = (html.match(/st-band">(À lire aussi|Read also|Further reading|Lees ook|Das könnte Sie auch interessieren|Leggi anche|También te puede interesar)/g) || [])
			.length;
		if (readAlsoBands > 1) failures.push(`${route} : ${readAlsoBands} blocs « à lire aussi » titrés`);
	}

	if (failures.length) {
		console.error('[verify-robot-tool-static] ÉCHEC :');
		for (const f of failures) console.error(' —', f);
		process.exit(1);
	}
	console.log(`[verify-robot-tool-static] OK — ${ROBOT_TOOL_LAYOUT_ROUTES.length} routes`);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});