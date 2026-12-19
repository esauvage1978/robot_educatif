#!/usr/bin/env node
/**
 * Remplace des chemins /images/illustrations/*.webp inexistants par les visuels FR du dépôt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');

const REPLACEMENTS = [
	['/images/illustrations/arduino-c-sketch-structure-serial.webp', '/images/illustrations/c-arduino-environnement-structure-sketch.webp'],
	['/images/illustrations/arduino-c-sketch-aufbau-serial.webp', '/images/illustrations/c-arduino-environnement-structure-sketch.webp'],
	['/images/illustrations/python-battleship-4-shots.webp', '/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp'],
	['/images/illustrations/python-hangman-2-word-list.webp', '/images/illustrations/python-pendu-2-mots-depuis-fichier.webp'],
	['/images/illustrations/python-hangman-4-game-loop.webp', '/images/illustrations/python-pendu-4-boucle-partie.webp'],
	['/images/illustrations/python-hangman-6-complete.webp', '/images/illustrations/python-pendu-6-projet-complet.webp'],
	['/images/illustrations/python-intermediate-modules.webp', '/images/illustrations/python-inter-modules-imports.webp'],
	['/images/illustrations/python-lists-and-strings.webp', '/images/illustrations/python-listes-et-chaines.webp'],
	['/images/illustrations/python-packaging-pyproject.webp', '/images/illustrations/python-av-packaging-pyproject.webp'],
	['/images/illustrations/python-planner-cli-2-pathlib.webp', '/images/illustrations/projet-inter-agenda-2-donnees-pathlib.webp'],
];

function walk(dir, acc = []) {
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, e.name);
		if (e.isDirectory() && e.name !== 'node_modules') walk(p, acc);
		else if (/\.(md|mdx|astro)$/i.test(e.name)) acc.push(p);
	}
	return acc;
}

let filesTouched = 0;
let totalSubs = 0;

for (const file of walk(SRC)) {
	let text = fs.readFileSync(file, 'utf8');
	let changed = false;
	for (const [from, to] of REPLACEMENTS) {
		if (text.includes(from)) {
			const n = (text.split(from).length - 1);
			text = text.split(from).join(to);
			totalSubs += n;
			changed = true;
		}
	}
	if (changed) {
		fs.writeFileSync(file, text);
		filesTouched++;
	}
}

console.log(`fix-en-illustration-image-paths: ${totalSubs} replacements in ${filesTouched} files`);