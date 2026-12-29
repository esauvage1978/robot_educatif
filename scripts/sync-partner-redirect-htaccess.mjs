#!/usr/bin/env node
/**
 * Injecte les redirections partenaires (301) dans public/.htaccess entre balises AUTO.
 * Évite les stubs HTML Astro.redirect pour ces URL.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { partnerRedirectHtaccessRules } from '../src/data/partenaires/partnerRedirectHtaccessRules.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htaccessPath = path.join(root, 'public/.htaccess');
const BEGIN = '# BEGIN partner-auto-redirects';
const END = '# END partner-auto-redirects';

const rules = partnerRedirectHtaccessRules();
const block = [
	BEGIN,
	'# Généré par scripts/sync-partner-redirect-htaccess.mjs — ne pas éditer à la main',
	...rules,
	END,
].join('\n');

let ht = fs.readFileSync(htaccessPath, 'utf8');
if (ht.includes(BEGIN) && ht.includes(END)) {
	ht = ht.replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}`), block);
} else {
	const anchor = '# Gotodirect (Awin 115128)';
	if (ht.includes(anchor)) {
		ht = ht.replace(anchor, `${block}\n\n\t${anchor}`);
	} else {
		ht += `\n\n${block}\n`;
	}
}
fs.writeFileSync(htaccessPath, ht);
console.log(`sync-partner-redirect-htaccess: ${rules.length} rule(s) in .htaccess`);