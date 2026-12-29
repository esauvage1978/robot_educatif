#!/usr/bin/env node
/**
 * BaseHead injecte RxmAssets (<meta name="rxm"> + feuilles /rxm/) sur toutes les pages.
 * Ajoute la classe rxm sur <body> lorsqu’elle manque encore (promos, accessoires, miroirs fr-ca…).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(process.argv[2] || path.join(SCRIPT_DIR, '..', 'dist'));

const META_RXM = /<meta\s+name=["']rxm["']/i;
const BODY_RXM = /<body[^>]*\bclass="[^"]*\brxm\b/i;

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

function patchBodyRxm(html) {
	if (!META_RXM.test(html) || BODY_RXM.test(html)) return null;
	const next = html.replace(/<body(\s[^>]*)>/i, (full, attrs = '') => {
		const a = attrs || '';
		if (/\bclass\s*=/i.test(a)) {
			return full.replace(/\bclass\s*=\s*(["'])([^"']*)\1/i, (_m, q, classes) => {
				const trimmed = classes.trim();
				const merged = /\brxm\b/.test(trimmed) ? trimmed : `rxm catalog-pilot ${trimmed}`.trim();
				return `class=${q}${merged}${q}`;
			});
		}
		return `<body class="rxm catalog-pilot"${a}>`;
	});
	return next !== html ? next : null;
}

if (!fs.existsSync(dist)) {
	console.error(`[ensure-body-rxm-dist] Dossier introuvable : ${dist}`);
	process.exit(1);
}

let patched = 0;
for (const file of walkHtml(dist)) {
	const html = fs.readFileSync(file, 'utf8');
	const next = patchBodyRxm(html);
	if (next) {
		fs.writeFileSync(file, next);
		patched++;
	}
}
console.log(`[ensure-body-rxm-dist] ${patched} fichier(s) patché(s)`);