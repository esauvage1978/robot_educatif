#!/usr/bin/env node
/**
 * ZIP déploiement o2switch : delta pilotes catalogue + assets partagés (depuis dist/).
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = '/opt/cursor/artifacts';
fs.mkdirSync(outDir, { recursive: true });

const pilotPaths = [
	'robot-enfant-4-ans',
	'domotique/test-homey-pro-deballage-installation',
	'relightbox.js',
	'catalog-article.js',
];

/** Fichiers dist listés par git (src/public) pour _astro et assets. */
const changed = execSync('git diff --name-only origin/cursor/gsc-audit-implementation-f5bd...HEAD', {
	cwd: root,
	encoding: 'utf8',
})
	.split('\n')
	.filter(Boolean);

const extraDist = [];
for (const f of changed) {
	if (f.startsWith('public/')) {
		const rel = f.replace(/^public\//, '');
		if (fs.existsSync(path.join(dist, rel))) extraDist.push(rel);
	}
}

const include = new Set([...pilotPaths, ...extraDist]);

function addDirToZip(zipPath, dirRel) {
	const abs = path.join(dist, dirRel);
	if (!fs.existsSync(abs)) return;
	execSync(`cd "${dist}" && zip -qr "${zipPath}" "${dirRel}"`, { stdio: 'inherit' });
}

const deltaTmp = '/tmp/o2switch-catalog-pilots-delta.zip';
for (const f of fs.readdirSync(outDir)) {
	if (f.startsWith('o2switch-catalog-pilots-delta.zip')) fs.unlinkSync(path.join(outDir, f));
}
if (fs.existsSync(deltaTmp)) fs.unlinkSync(deltaTmp);

for (const p of include) {
	const abs = path.join(dist, p);
	if (!fs.existsSync(abs)) continue;
	if (fs.statSync(abs).isDirectory()) addDirToZip(deltaTmp, p);
	else execSync(`cd "${dist}" && zip -q "${deltaTmp}" "${p}"`, { stdio: 'inherit' });
}

if (fs.existsSync(path.join(dist, '_astro'))) {
	addDirToZip(deltaTmp, '_astro');
}

for (const opt of ['pagefind', 'sitemap-index.xml', 'sitemap-0.xml']) {
	const abs = path.join(dist, opt);
	if (fs.existsSync(abs)) {
		if (fs.statSync(abs).isDirectory()) addDirToZip(deltaTmp, opt);
		else execSync(`cd "${dist}" && zip -q "${deltaTmp}" "${opt}"`, { stdio: 'inherit' });
	}
}

const deltaBytes = fs.statSync(deltaTmp).size;
const DELTA_SPLIT = 38 * 1024 * 1024;
let deltaArtifacts = [];
if (deltaBytes > DELTA_SPLIT) {
	const prefix = path.join(outDir, 'o2switch-catalog-pilots-delta.zip.part-');
	execSync(`split -b 38m "${deltaTmp}" "${prefix}"`, { stdio: 'inherit' });
	deltaArtifacts = fs
		.readdirSync(outDir)
		.filter((f) => f.startsWith('o2switch-catalog-pilots-delta.zip.part-'))
		.sort();
} else {
	const single = path.join(outDir, 'o2switch-catalog-pilots-delta.zip');
	fs.copyFileSync(deltaTmp, single);
	deltaArtifacts = ['o2switch-catalog-pilots-delta.zip'];
}

const manifest = [...include, '_astro', 'pagefind', 'sitemap-index.xml'].filter((p) => fs.existsSync(path.join(dist, p)));
const manifestPath = path.join(outDir, 'o2switch-catalog-pilots-manifest.txt');
fs.writeFileSync(manifestPath, manifest.sort().join('\n') + '\n');

const stat = (p) => ({ path: p, name: path.basename(p), bytes: fs.statSync(p).size });
const deltaParts = deltaArtifacts.map((f) => stat(path.join(outDir, f)));
const downloadMd = path.join(outDir, 'o2switch-delta-DOWNLOAD.md');
const lines = [
	'# Delta o2switch — téléchargement',
	'',
	'Extraire à la **racine web** (`unzip -o … -d /chemin/site`).',
	'',
	...(deltaParts.length > 1
		? [
				'```bash',
				`cat ${deltaArtifacts.join(' ')} > o2switch-catalog-pilots-delta.zip`,
				'unzip -o o2switch-catalog-pilots-delta.zip -d /racine/web',
				'```',
				'',
			]
		: ['```bash', 'unzip -o o2switch-catalog-pilots-delta.zip -d /racine/web', '```', '']),
	'## Fichiers (artefacts Cursor)',
	'',
	...deltaParts.map((p) => `- **${p.name}** — ${(p.bytes / 1e6).toFixed(2)} Mo — \`${p.path}\``),
	'',
];
fs.writeFileSync(downloadMd, lines.join('\n'));
console.log(JSON.stringify({ deltaParts, manifest: manifestPath, downloadMd, files: manifest.length }, null, 2));