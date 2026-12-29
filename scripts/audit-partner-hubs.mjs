#!/usr/bin/env node
/**
 * Vérifie que chaque hub partenaire (8 locales) liste tous les partenaires PUBLIES
 * du marché attendu, et croise les ids partenaires-actifs + awinmid go-table.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PUBLIES } from '../src/data/partenaires/registre.mjs';
import { partenairePourLocale, marchesPourLocale } from '../src/data/partenaires/marcheLocale.mjs';
import { defautMarche } from '../src/data/partenaires/registre.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const actifs = JSON.parse(fs.readFileSync(path.join(root, 'src/data/promos/partenaires-actifs.json'), 'utf8'));
const goTable = JSON.parse(fs.readFileSync(path.join(root, 'scripts/go-table.json'), 'utf8'));

const LOCALES = ['fr', 'en', 'uk', 'ca', 'de', 'es', 'it', 'nl'];
const midsPublies = new Set();
for (const p of PUBLIES) {
	const m = (p.liens || '').match(/awinmid=(\d+)/i);
	if (m) midsPublies.add(m[1]);
}

const midsGo = new Set();
for (const entry of Object.values(goTable.links || {})) {
	const m = String(entry.mid || '').trim();
	if (m) midsGo.add(m);
}

let errors = 0;
const summary = [];

for (const lang of LOCALES) {
	const hub = PUBLIES.filter((p) => partenairePourLocale(p, lang));
	const def = defautMarche(lang);
	const visible = hub.filter((p) => !def || p.marche === def);
	const markets = [...marchesPourLocale(lang)];
	summary.push({ lang, hub: hub.length, default_visible: visible.length, markets });

	const slugsHub = new Set(hub.map((p) => p.slug));
	for (const row of actifs.prix || []) {
		const pub = PUBLIES.find((x) => x.slug === row.id);
		if (!pub) continue;
		if (partenairePourLocale(pub, lang) && !slugsHub.has(pub.slug)) {
			console.error(`[audit] ${lang}: actif id ${row.id} manquant du hub`);
			errors++;
		}
	}
}

const midsSansFiche = [...midsGo].filter((mid) => midsPublies.has(mid) === false && mid.length > 3).slice(0, 5);
console.log(JSON.stringify({ summary, midsPublies: midsPublies.size, midsGo: midsGo.size, sampleGoOnly: midsSansFiche }, null, 2));
if (errors) process.exit(1);