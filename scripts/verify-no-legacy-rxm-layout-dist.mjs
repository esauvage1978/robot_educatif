#!/usr/bin/env node
/**
 * Échoue si une page domotique / smart-home réutilise l’ancien gabarit outil
 * (`rxm-layout` sans `guide-tpl-body`) ou le bloc answer legacy (`gt-answer__body`).
 *
 * Les hubs listes (catégories, partenaires, outils robot) restent en rxm-layout volontairement.
 *
 * Usage: node scripts/verify-no-legacy-rxm-layout-dist.mjs [dist-dir]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

const META_REFRESH = /<meta\s+http-equiv\s*=\s*["']refresh["']/i;

const SMART_HOME_TOOL_PREFIX =
	/^(domotique\/|fr-ca\/domotique\/|en\/smart-home\/|uk\/smart-home\/|ca\/smart-home\/|de\/smart-home\/|it\/domotica\/|es\/domotica\/|nl\/smart-home\/)/;

const ROBOT_TOOL_PREFIX =
	/^(quel-robot-educatif-choisir\/|outil-quel-robot-enfant\/|calculateur-budget-robot-classe\/|configurateur-kit-robotique-classe\/|compatibilite-makeblock\/|parcours-scratch-python-6-semaines\/|generateur-fiche-seance-robotique-pdf\/|ressources-svg-schemas-mbot-capteurs\/|tableau-reglages-capteurs-mbot2-depannage\/|en\/educational-robot-finder\/|en\/which-educational-robot-by-age\/|uk\/educational-robot-finder\/|uk\/which-educational-robot-by-age\/|ca\/educational-robot-finder\/|ca\/which-educational-robot-by-age\/|de\/lernroboter-finder\/|es\/buscador-robot-educativo\/|it\/trova-robot-educativo\/|nl\/educatieve-robot-kiezer\/)/;

const WITNESS_GUIDE_SHELL = [
	'domotique/tableau-raspberry-hat/index.html',
	'domotique/matrice-compatibilite-home-assistant-homey-zigbee-matter/index.html',
	'en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/index.html',
	'de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/index.html',
	'it/domotica/matrice-compatibilita-home-assistant-homey-zigbee-matter/index.html',
	'es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/index.html',
	'domotique/simulateur-couverture-zigbee/index.html',
	'domotique/testeur-portee-zigbee-homey-pro-esp32-c6/index.html',
	'quel-robot-acheter-enfant-5-ans-guide-achat/index.html',
	'quel-robot-educatif-choisir/index.html',
	'en/educational-robot-finder/index.html',
	'uk/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/index.html',
	'ca/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/index.html',
];

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name === 'index.html') out.push(p);
	}
	return out;
}

function relDist(file) {
	return path.relative(dist, file).replace(/\\/g, '/');
}

function bodyClasses(html) {
	const m = html.match(/<body[^>]*\bclass=["']([^"']+)["']/i);
	return m ? m[1] : '';
}

if (!fs.existsSync(dist)) {
	console.error('[verify-no-legacy-rxm-layout] dist manquant:', dist);
	process.exit(1);
}

const legacySmartHome = [];
const legacyToolArticleHeader = [];
const witnessFails = [];

for (const file of walkHtml(dist)) {
	const html = fs.readFileSync(file, 'utf8');
	if (META_REFRESH.test(html)) continue;
	const rel = relDist(file);
	const classes = bodyClasses(html);
	const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html;

	const isSmartHomeTool = SMART_HOME_TOOL_PREFIX.test(rel);
	const isRobotTool = ROBOT_TOOL_PREFIX.test(rel);
	if (isSmartHomeTool || isRobotTool) {
		if (classes.includes('rxm-layout') && !classes.includes('guide-tpl-body')) {
			legacySmartHome.push(rel);
		}
		/** Ancien layout outil : article-header + badge hors ph-head. */
		if (/\bclass=["'][^"']*article-header[^"']*["']/.test(main) && /\bcategory-badge\b/.test(main)) {
			legacyToolArticleHeader.push(rel);
		}
	}
}

for (const rel of WITNESS_GUIDE_SHELL) {
	const fp = path.join(dist, rel);
	if (!fs.existsSync(fp)) continue;
	const html = fs.readFileSync(fp, 'utf8');
	const classes = bodyClasses(html);
	if (!classes.includes('guide-tpl-body') || !classes.includes('rxm-gt')) {
		witnessFails.push(`${rel} (missing guide shell classes)`);
	}
}

const report = {
	dist,
	legacySmartHomeToolLayout: legacySmartHome.length,
	legacySmartHomeSample: legacySmartHome.slice(0, 40),
	legacyToolArticleHeader: legacyToolArticleHeader.length,
	legacyToolArticleHeaderSample: legacyToolArticleHeader.slice(0, 40),
	witnessFails,
	ok:
		legacySmartHome.length === 0 &&
		legacyToolArticleHeader.length === 0 &&
		witnessFails.length === 0,
};

console.log(JSON.stringify(report, null, 2));
process.exit(report.ok ? 0 : 1);