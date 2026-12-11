#!/usr/bin/env node
/**
 * Vérifie les liens entrants/sortants ajoutés pour le guide 11 ans (par langue).
 * Usage: node scripts/verify-guide-11-maillage.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const PAGES = {
	fr: '/quel-robot-acheter-enfant-11-ans-guide-achat/',
	en: '/en/best-robot-for-an-11-year-old/',
	uk: '/uk/best-robot-for-an-11-year-old/',
	ca: '/ca/best-robot-for-an-11-year-old/',
	de: '/de/lernroboter-11-jahre/',
	it: '/it/robot-programmabile-11-anni/',
	es: '/es/robot-programable-11-anos/',
	nl: '/nl/leerrobot-11-jaar/',
};

const OUTBOUND = {
	fr: [
		'/quel-robot-acheter-enfant-10-ans-guide-achat/',
		'/quel-robot-acheter-enfant-12-ans-guide-achat/',
		'/meilleur-robot-programmable-enfant-2026/',
	],
	en: ['/en/best-robot-for-a-10-year-old/', '/en/best-robot-for-a-12-year-old/'],
	de: ['/de/lernroboter-10-jahre/', '/de/lernroboter-12-jahre/'],
	it: ['/it/robot-programmabile-10-anni/', '/it/robot-programmabile-12-anni/'],
	es: ['/es/robot-programable-10-anos/', '/es/robot-programable-12-anos/'],
	nl: ['/en/best-robot-for-a-10-year-old/', '/en/best-robot-for-a-12-year-old/', PAGES.fr],
};

const INBOUND = {
	fr: [
		'src/content/blog/quel-robot-acheter-enfant-10-ans-guide-achat.mdx',
		'src/content/blog/quel-robot-acheter-enfant-12-ans-guide-achat.mdx',
	],
	en: ['src/pages/en/best-robot-for-a-10-year-old.md', 'src/pages/en/best-robot-for-a-12-year-old.md'],
	de: ['src/pages/de/lernroboter-10-jahre.md', 'src/pages/de/lernroboter-12-jahre.md'],
	it: ['src/pages/it/robot-programmabile-10-anni.md', 'src/pages/it/robot-programmabile-12-anni.md'],
	es: ['src/pages/es/robot-programable-10-anos.md', 'src/pages/es/robot-programable-12-anos.md'],
	nl: [],
};

function fileContains(relPath, needle) {
	const full = join(ROOT, relPath);
	const text = readFileSync(full, 'utf8');
	return text.includes(needle);
}

function walk(dir, files = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) {
			if (name === 'node_modules' || name === 'dist') continue;
			walk(p, files);
		} else files.push(p);
	}
	return files;
}

console.log('=== Guide 11 ans — maillage attendu ===\n');

for (const [lang, pagePath] of Object.entries(PAGES)) {
	console.log(`## ${lang} ${pagePath}`);
	const src =
		lang === 'fr'
			? 'src/content/blog/quel-robot-acheter-enfant-11-ans-guide-achat.mdx'
			: lang === 'en' || lang === 'uk' || lang === 'ca'
				? 'src/pages/en/best-robot-for-an-11-year-old.md'
				: lang === 'de'
					? 'src/pages/de/lernroboter-11-jahre.md'
					: lang === 'it'
						? 'src/pages/it/robot-programmabile-11-anni.md'
						: lang === 'es'
							? 'src/pages/es/robot-programable-11-anos.md'
							: 'src/pages/nl/leerrobot-11-jaar.md';
	console.log('  Sortants:');
	for (const href of OUTBOUND[lang] ?? OUTBOUND.en) {
		const ok = fileContains(src, href);
		console.log(`    ${ok ? 'OK' : 'MANQUE'} ${href}`);
	}
	console.log('  Entrants (fichiers voisins):');
	for (const rel of INBOUND[lang] ?? []) {
		const ok = fileContains(rel, pagePath);
		console.log(`    ${ok ? 'OK' : 'MANQUE'} ${rel}`);
	}
	console.log('');
}

const distRoot = join(ROOT, 'dist');
try {
	const htmlFiles = walk(distRoot).filter((f) => f.endsWith('.html'));
	for (const [lang, pagePath] of Object.entries(PAGES)) {
		const expect = pagePath.replace(/^\//, '').replace(/\/$/, '');
		const found = htmlFiles.some((f) => relative(distRoot, f).replace(/\\/g, '/').includes(expect));
		console.log(`dist ${lang}: ${found ? 'présent' : 'absent (build requis)'} — ${expect}`);
	}
} catch {
	console.log('dist/ non trouvé — lancer npm run build pour vérifier les HTML.');
}