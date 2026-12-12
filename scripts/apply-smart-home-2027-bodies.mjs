#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';
import { SMART_HOME_2027_BODIES } from './smart-home-2027-body-shared.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = {
	de: 'src/pages/de/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa.md',
	es: 'src/pages/es/domotica/hogar-inteligente-2027-home-assistant-homey-jeedom-alexa.md',
	it: 'src/pages/it/domotica/casa-intelligente-2027-home-assistant-homey-jeedom-alexa.md',
};

for (const [loc, rel] of Object.entries(FILES)) {
	const filePath = path.join(ROOT, rel);
	const raw = fs.readFileSync(filePath, 'utf8');
	const parsed = matter(raw);
	const body = SMART_HOME_2027_BODIES[loc].trim() + '\n';
	fs.writeFileSync(filePath, matter.stringify(body, parsed.data, { lineWidth: 120 }));
	console.log('[body]', rel);
}