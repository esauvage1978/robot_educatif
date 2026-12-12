#!/usr/bin/env node
/**
 * Retire du corps markdown (pas du frontmatter) les blocs legacy du lot L03.
 * Usage: node scripts/strip-lot-l03-legacy-blocks.mjs [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { LOT_L03_PATHS } from '../src/data/lotL03Frontmatter.mjs';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function stripBody(body, { isSpheroMdx = false } = {}) {
	let out = body;

	if (isSpheroMdx) {
		out = out.replace(/^import AffiliateDisclosure[^\n]*\n+/m, '');
		out = out.replace(/^<AffiliateDisclosure[\s\S]*?\/>\s*\n+/m, '');
	}

	out = out.replace(
		/^> \*\*(?:Réponse directe|Direct answer|Kurzantwort|Respuesta directa|Risposta diretta|Short answer)[^\n]*\n\n/m,
		'',
	);

	out = out.replace(/^## ⚡[^\n]*\n+<div class="tableau empile">[\s\S]*?<\/div>\s*\n+/m, '');

	out = out.replace(/<div class="article-toc"[\s\S]*?<\/div>\s*\n*/gi, '');

	const affiliateTop = [
		/^\*Affiliate[^\n]*\*\s*\n+/im,
		/^\*Hinweis: Amazon-Links[^\n]*\n+/im,
		/^\*Aviso:[^\n]*\n+/im,
		/^\*Informativa:[^\n]*\n+/im,
		/^Some links on this page are affiliate links\.[^\n]*\n+/im,
		/^Alcuni link di questa pagina sono di affiliazione\.[^\n]*\n+/im,
		/^Les liens vers Amazon sont des \*\*liens affiliés\*\*[^\n]*\n+/im,
		/^Amazon links below are \*\*affiliate links\*\*[^\n]*\n+/im,
		/^Amazon-Links sind \*\*Partnerlinks\*\*[^\n]*\n+/im,
		/^I link Amazon sono \*\*link di affiliazione\*\*[^\n]*\n+/im,
		/^Los enlaces de Amazon son \*\*enlaces de afiliado\*\*[^\n]*\n+/im,
	];
	for (const re of affiliateTop) {
		out = out.replace(re, '');
	}

	return out.replace(/^\n{3,}/, '\n\n');
}

for (const [urlPath, cfg] of Object.entries(LOT_L03_PATHS)) {
	const filePath = path.join(ROOT, cfg.file);
	if (!fs.existsSync(filePath)) {
		console.warn(`[L03 strip] manquant: ${cfg.file}`);
		continue;
	}
	const raw = fs.readFileSync(filePath, 'utf8');
	const parsed = matter(raw);
	const isSpheroMdx = cfg.file.endsWith('sphero-blueprint-robotics-presentation-avis-robot-modulaire.mdx');
	const nextBody = stripBody(parsed.content, { isSpheroMdx });
	if (nextBody === parsed.content) {
		console.log(`[L03 strip] inchangé ${cfg.file}`);
		continue;
	}
	const next = matter.stringify(nextBody, parsed.data, { lineWidth: 120 });
	if (dryRun) {
		console.log(`[L03 strip] dry-run ${cfg.file} (${urlPath})`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[L03 strip] nettoyé ${cfg.file} (${urlPath})`);
}