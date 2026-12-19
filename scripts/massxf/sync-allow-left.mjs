#!/usr/bin/env node
/**
 * Met à jour allow-left.txt à partir de massxf-rapport.json (pages laissee).
 * Règles conservatrices : gabarits modernes déjà complets (duels, hubs âge, esp32, C5 multilingue).
 *
 * Usage:
 *   node scripts/massxf/sync-allow-left.mjs [--dry-run] [--write]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const reportPath = path.join(ROOT, 'massxf-rapport.json');
const allowPath = path.join(ROOT, 'scripts/massxf/allow-left.txt');

const dryRun = process.argv.includes('--dry-run');
const write = process.argv.includes('--write');

const READ_ALSO_HEADING =
	/^(?:further reading|meer lezen|read also|à lire aussi|a lire aussi|leggi anche|leer también|lesen sie auch|weiterführende|weiterfuhrende|da anche leggere|también te puede interesar|también interesar puede te|tambien interesar puede te|aussi lire)/i;

const URL_ALLOW_PATTERNS = [
	/\/mbot-vs-/i,
	/-vs-/i,
	/\/quel-robot-acheter-enfant-\d+-ans/i,
	/\/best-robot-for-a-\d+-year-old/i,
	/\/best-robot-for-an-\d+-year-old/i,
	/\/robot-gift-for-a(n)?-\d+-year-old/i,
	/\/educational-robots-ages-\d+-\d+/i,
	/\/educatieve-robots-\d+-\d+-jaar/i,
	/\/bildungsroboter-\d+-\d+-jahre/i,
	/\/mblock-software-/i,
	/\/software-mblock-/i,
	/\/heatzy-pilote-pro-/i,
	/\/rubrique\/robots-aspirateurs/i,
	/\/smart-home\/robot-vacuums/i,
	/^\/about\/$/i,
	/\/bester-roboter-fuer-/i,
	/\/mejor-robot-para/i,
	/\/mejor-robot-educativo-/i,
	/\/miglior-robot-per-/i,
	/robot-programmable-\d+-14-ans/i,
	/programmable-robot.*kids/i,
	/\/esp32-projects\//i,
	/\/projets-esp32\//i,
	/\/proyectos\//i,
	/\/progetti\//i,
	/\/projekte\//i,
];

function isReadAlsoLost(entry) {
	const reason = entry.raison || '';
	if (!reason.startsWith('texte perdu')) return false;
	const lost = entry.mots_perdus || [];
	if (!lost.length) {
		const tail = reason.replace(/^texte perdu\s*:\s*/i, '').trim();
		return READ_ALSO_HEADING.test(tail);
	}
	const joined = lost.join(' ').trim();
	if (READ_ALSO_HEADING.test(joined)) return true;
	return lost.every((w) => READ_ALSO_HEADING.test(String(w).trim()) || /^(meer|lezen|further|reading|da|anche|leggere|weiterführende|weiterfuhrende)$/i.test(String(w).trim()));
}

function shouldAllow(entry) {
	const url = entry.url || '';
	const reason = entry.raison || '';
	if (URL_ALLOW_PATTERNS.some((re) => re.test(url))) return 'pattern';
	if (reason.includes('gabarit guide sans hero') && /esp32|projets-esp32|esp32-projects/i.test(url)) {
		return 'esp32-hub';
	}
	if (isReadAlsoLost(entry)) return 'c5-i18n';
	if (reason.includes('prix/dates/notes') || reason.includes('non équilibré')) {
		if (URL_ALLOW_PATTERNS.some((re) => re.test(url))) return 'pattern-controls';
	}
	return null;
}

const rep = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
const left = rep.filter((r) => r.statut === 'laissee');

const existing = new Set();
const header = [];
for (const line of fs.readFileSync(allowPath, 'utf8').split('\n')) {
	if (!line.trim() || line.startsWith('#')) {
		header.push(line);
		continue;
	}
	existing.add(line.trim());
}

const proposed = new Map();
for (const entry of left) {
	const why = shouldAllow(entry);
	if (why) proposed.set(entry.url, why);
}

const merged = new Set([...existing, ...proposed.keys()]);
const added = [...proposed.keys()].filter((u) => !existing.has(u));

console.log(
	JSON.stringify(
		{ laissee: left.length, proposed: proposed.size, newUrls: added.length, sample: added.slice(0, 15) },
		null,
		2,
	),
);

if (!write || dryRun) {
	if (!write) console.log('(dry) passez --write pour écrire allow-left.txt');
	process.exit(0);
}

const lines = [...header, ...[...merged].sort(), ''];
fs.writeFileSync(allowPath, lines.join('\n'));
console.log(`wrote ${allowPath} (${merged.size} URLs)`);