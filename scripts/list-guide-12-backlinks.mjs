#!/usr/bin/env node
/**
 * Liste les fichiers qui citent déjà une URL du guide 12 ans (8 marchés).
 */
import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const GUIDE_PATHS = {
	fr: '/quel-robot-acheter-enfant-12-ans-guide-achat/',
	en: '/en/best-robot-for-a-12-year-old/',
	uk: '/uk/best-robot-for-a-12-year-old/',
	ca: '/ca/best-robot-for-a-12-year-old/',
	de: '/de/lernroboter-12-jahre/',
	it: '/it/robot-programmabile-12-anni/',
	es: '/es/robot-programable-12-anos/',
};

for (const [lang, href] of Object.entries(GUIDE_PATHS)) {
	const pattern = href.replace(/\//g, '[/\\\\]');
	let out = '';
	try {
		out = execSync(`git grep -l "${href}" -- src public 2>nul || git grep -l "${href}" -- src public`, {
			cwd: ROOT,
			encoding: 'utf8',
			shell: true,
		});
	} catch (e) {
		out = (e.stdout || '').trim();
	}
	const files = out
		.split(/\r?\n/)
		.map((f) => f.trim())
		.filter(Boolean)
		.filter((f) => !f.includes('list-guide-12-backlinks'));
	console.log(`\n=== ${lang} ${href} (${files.length} fichiers) ===`);
	for (const f of files.sort()) console.log(f);
}