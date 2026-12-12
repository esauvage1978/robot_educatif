#!/usr/bin/env node
/**
 * Retire les blocs HTML re-dom-gear-2027 dupliqués (remplacés par SmartHome2027RxmCards).
 * Usage: node scripts/lot-l01-strip-dom-gear.mjs [fichier.md ...]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GEAR_RE = /<section class="re-dom-gear-2027">[\s\S]*?<\/section>\s*/gi;

const DEFAULT_FILES = [
	'src/pages/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa.md',
	'src/pages/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa.md',
	'src/pages/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa.md',
];

const files = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_FILES;

for (const rel of files) {
	const filePath = path.join(ROOT, rel);
	if (!fs.existsSync(filePath)) {
		console.warn(`[strip-gear] absent: ${rel}`);
		continue;
	}
	const raw = fs.readFileSync(filePath, 'utf8');
	const next = raw.replace(GEAR_RE, '');
	if (next === raw) {
		console.log(`[strip-gear] rien à retirer: ${rel}`);
		continue;
	}
	fs.writeFileSync(filePath, next);
	console.log(`[strip-gear] OK ${rel}`);
}