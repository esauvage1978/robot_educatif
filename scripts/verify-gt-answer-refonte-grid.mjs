#!/usr/bin/env node
/**
 * Évite la régression PR #331 : `gt-answer--refonte` sans `guide-tpl--refonte`
 * applique la grille legacy 3 colonnes (auto | 1fr | auto) avec `display:contents`
 * sur __copy → texte une lettre par ligne.
 *
 * Les hubs et guides RXM doivent utiliser GuideRxmAnswer (#cat-answer > .rx-ans).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(root, process.argv[2] ?? 'dist');

/** @param {string} dir */
function walkHtml(dir, out = []) {
	for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, name.name);
		if (name.isDirectory()) walkHtml(p, out);
		else if (name.name.endsWith('.html')) out.push(p);
	}
	return out;
}

const bad = [];
for (const file of walkHtml(dist)) {
	const html = fs.readFileSync(file, 'utf8');
	const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html;
	const hasBrokenAnswer = /<section[^>]*\bid=["']cat-answer["'][^>]*\bgt-answer--refonte\b/i.test(main);
	if (!hasBrokenAnswer) continue;
	if (!/\bguide-tpl--refonte\b/.test(main)) {
		bad.push(path.relative(dist, file));
	}
}

if (bad.length) {
	console.error(
		'[verify-gt-answer-refonte-grid] gt-answer--refonte sans guide-tpl--refonte (grille cassée) :',
	);
	for (const p of bad.slice(0, 40)) console.error(' -', p);
	if (bad.length > 40) console.error(` … et ${bad.length - 40} autre(s)`);
	process.exit(1);
}

const HUB_WITNESS = [
	'domotique/index.html',
	'en/smart-home/index.html',
	'de/smart-home/index.html',
	'it/domotica/index.html',
	'es/domotica/index.html',
	'nl/smart-home/index.html',
	'uk/smart-home/index.html',
	'ca/smart-home/index.html',
	'fr-ca/domotique/index.html',
];

const missingRxm = [];
for (const rel of HUB_WITNESS) {
	const p = path.join(dist, rel);
	if (!fs.existsSync(p)) continue;
	const main = fs.readFileSync(p, 'utf8').match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';
	const sec = main.match(/<section[^>]*\bid=["']cat-answer["'][\s\S]*?<\/section>/i)?.[0] ?? '';
	if (!sec.includes('rx-ans')) missingRxm.push(rel);
}

if (missingRxm.length) {
	console.error('[verify-gt-answer-refonte-grid] hubs sans rx-ans dans #cat-answer:', missingRxm);
	process.exit(1);
}

console.log(
	JSON.stringify({ dist, gtAnswerRefonteWithoutGuideRefonte: 0, hubWitnessRxmOk: HUB_WITNESS.length }, null, 2),
);