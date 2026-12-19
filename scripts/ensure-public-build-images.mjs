#!/usr/bin/env node
/**
 * Copie ou lie des images publiques manquantes référencées par le build (public/images/…).
 * Idempotent — relancer avant build si de nouveaux alias sont ajoutés au tableau ALIASES.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** dest sous public/ → source existante sous ROOT */
const ALIASES = [
	['public/images/blog-heroes/hero-scratch-mblock.webp', 'src/assets/blog-heroes/hero-scratch-mblock.webp'],
	['public/images/blog-thumbnails/prime-automatisations-domotique.webp', 'public/images/blog-thumbnails/premieres-automatisations-domotique.webp'],
	['public/images/blog-thumbnails/python-listes-et-boucles-for.webp', 'public/images/blog-thumbnails/python-boucles-for-while.webp'],
	['public/images/blog-thumbnails/smart-home-protocoles.webp', 'public/images/blog-thumbnails/protocoles-domotique-zigbee-wifi-thread-matter.webp'],
	['public/images/domotique/esp32/esp32-c6-devkitc.webp', 'public/images/products/esp32-c6-devkitc.webp'],
	['public/images/domotique/smart-home-starter.webp', 'public/images/debutant/smart-home-devices.webp'],
	// Snapshots UK/CA (live-import) : anciens chemins vignette / SEO
	[
		'public/images/blog-thumbnails/educational-robots-2026-2027-calendar-en.webp',
		'public/images/blog-thumbnails/robots-educatifs-2026-2027-nouveautes-calendrier-comparatif.webp',
	],
	['public/images/seo/architecture-matter-thread-zigbee-wifi-2027.png', 'public/images/seo/architecture-matter-thread-zigbee-wifi-2027.svg'],
];

let created = 0;
let skipped = 0;

for (const [destRel, srcRel] of ALIASES) {
	const dest = path.join(ROOT, destRel);
	const src = path.join(ROOT, srcRel);
	if (!fs.existsSync(src)) {
		console.error(`ensure-public-build-images: source missing ${srcRel}`);
		process.exit(1);
	}
	if (fs.existsSync(dest)) {
		skipped++;
		continue;
	}
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.copyFileSync(src, dest);
	console.log(`created ${destRel} ← ${srcRel}`);
	created++;
}

console.log(`ensure-public-build-images: ${created} created, ${skipped} already present`);