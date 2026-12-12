#!/usr/bin/env node
/**
 * Lot L05 — applique les champs structure (answer30, points, conclusion, FAQ)
 * aux fichiers data listés dans le CSV bot (hors fiches projet : structure dérivée du contenu).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {Record<string, import('../src/lib/articleFrontmatterBlocks.mjs').ArticleStructureFrontmatter>} */
export const LOT_L05_STANDALONE = {
	'src/data/scratchPython6Weeks.mjs': {
		exportName: 'PARCOURS_STRUCTURE',
		fields: {
			answer30:
				'En <strong>six semaines</strong>, alternez Scratch sans robot (semaine 1), mBlock + mBot (2–3), puis Python dans mBlock et au terminal (4–6). Cochez les cases : la progression reste dans le navigateur.',
			pointsIntro: 'Avant de lancer le parcours en classe ou en club :',
			points: [
				{ icon: 'child', title: 'Semaine 1 sans robot', text: 'Scratch seul pour poser boucles et variables avant le matériel.' },
				{ icon: 'tools', title: 'mBlock installé', text: 'Vérifier mBlock 5 sur les PC ou tablettes utilisés en séance.' },
				{ icon: 'cart', title: 'Robots en binôme', text: 'Prévoir un mBot ou mBot2 par binôme à partir de la semaine 2.' },
				{ icon: 'check', title: 'Python en fin', text: 'Les semaines 5–6 basculent vers le terminal : adapter le rythme si besoin.' },
			],
			conclusion:
				'À la fin des six semaines, les élèves ont vu Scratch, le robot Makeblock et les bases Python texte. Choisissez un <a href="/10-projets-mbot-gratuits-classe-faciles/">projet mBot</a> ou le <a href="/programmation/python/">parcours Python du site</a> pour la suite.',
			faq: 'PARCOURS_FAQ',
		},
	},
	'src/data/mbotSensorCalibration.mjs': {
		exportName: 'SENSOR_CALIB_STRUCTURE',
		fields: {
			answer30:
				'Filtrez par <strong>robot</strong> et par <strong>capteur</strong> : le tableau donne le symptôme, le réglage mBlock, des valeurs types et le matériel à prévoir. Testez sur tapis propre et batterie chargée.',
			pointsIntro: 'Les quatre familles de capteurs couvertes ici :',
			points: [
				{ icon: 'tools', title: 'Suiveur de ligne', text: 'Quad RGB (mBot2) ou RJ25 (mBot) — seuils et calibrage fond/ligne.' },
				{ icon: 'bolt', title: 'Ultrason', text: 'Distance bloquée ou incohérente : obstacle, câble, port dans mBlock.' },
				{ icon: 'check', title: 'Gyro CyberPi', text: 'Dérive d’orientation : calibration et surface plane.' },
				{ icon: 'child', title: 'Lumière', text: 'Seuils pour éviter faux positifs en salle trop sombre ou trop claire.' },
			],
			conclusion:
				'Si le capteur réagit après calibrage, reprenez l’<a href="/serie-capteur-ultrason-mbot-1-mesurer-distance/">série ultrason</a> ou le <a href="/mblock-depannage-codes-erreurs-mbot-arduino/">dépannage mBlock</a>. Sinon, vérifiez câble RJ25 et firmware CyberPi.',
		},
	},
};

const dryRun = process.argv.includes('--dry-run');

for (const [rel, cfg] of Object.entries(LOT_L05_STANDALONE)) {
	const filePath = path.join(ROOT, rel);
	if (!fs.existsSync(filePath)) {
		console.warn('[L05] absent:', rel);
		continue;
	}
	let raw = fs.readFileSync(filePath, 'utf8');
	const { fields, exportName } = cfg;
	const faqRef = fields.faq;
	const payload = { ...fields };
	if (typeof faqRef === 'string') delete payload.faq;

	const block = `export const ${exportName} = ${JSON.stringify(payload, null, '\t').replace(/"(\w+)":/g, '$1:')}${
		faqRef && typeof faqRef === 'string'
			? `;\n// FAQ : réutilise ${faqRef} dans le layout.\n`
			: ';\n'
	}`;

	if (raw.includes(`export const ${exportName}`)) {
		raw = raw.replace(new RegExp(`export const ${exportName}[\\s\\S]*?;\\n`), block);
	} else {
		raw = `${raw.trim()}\n\n${block}`;
	}

	if (dryRun) {
		console.log('[L05] dry-run', rel);
		continue;
	}
	fs.writeFileSync(filePath, raw);
	console.log('[L05] mis à jour', rel);
}