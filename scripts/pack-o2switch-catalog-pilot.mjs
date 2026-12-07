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

const deltaZip = path.join(outDir, 'o2switch-catalog-pilots-delta.zip');
const fullTar = path.join(outDir, 'o2switch-dist-full.tar.gz');
if (fs.existsSync(deltaZip)) fs.unlinkSync(deltaZip);

for (const p of include) {
	const abs = path.join(dist, p);
	if (!fs.existsSync(abs)) continue;
	if (fs.statSync(abs).isDirectory()) addDirToZip(deltaZip, p);
	else execSync(`cd "${dist}" && zip -q "${deltaZip}" "${p}"`, { stdio: 'inherit' });
}

// _astro : hashes nouveaux — inclure tout _astro si présent
if (fs.existsSync(path.join(dist, '_astro'))) {
	addDirToZip(deltaZip, '_astro');
}

for (const opt of ['pagefind', 'sitemap-index.xml', 'sitemap-0.xml']) {
	const abs = path.join(dist, opt);
	if (fs.existsSync(abs)) {
		if (fs.statSync(abs).isDirectory()) addDirToZip(deltaZip, opt);
		else execSync(`cd "${dist}" && zip -q "${deltaZip}" "${opt}"`, { stdio: 'inherit' });
	}
}

const tmpFull = '/tmp/o2switch-dist-full.tar.gz';
if (fs.existsSync(tmpFull)) fs.unlinkSync(tmpFull);
execSync(`tar -czf "${tmpFull}" --exclude=pagefind -C "${dist}" .`, { stdio: 'inherit' });
// Artifact store : fichiers > ~50 Mo échouent — découpage en parts 40 Mo
for (const f of fs.readdirSync(outDir)) {
	if (f.startsWith('o2switch-dist-full.tar.gz.part-')) fs.unlinkSync(path.join(outDir, f));
}
execSync(`split -b 40m "${tmpFull}" "${path.join(outDir, 'o2switch-dist-full.tar.gz.part-')}"`, {
	stdio: 'inherit',
});

const manifest = [...include, '_astro', 'pagefind', 'sitemap-index.xml'].filter((p) => fs.existsSync(path.join(dist, p)));
const manifestPath = path.join(outDir, 'o2switch-catalog-pilots-manifest.txt');
fs.writeFileSync(manifestPath, manifest.sort().join('\n') + '\n');

const stat = (p) => ({ path: p, bytes: fs.statSync(p).size });
const fullParts = fs
	.readdirSync(outDir)
	.filter((f) => f.startsWith('o2switch-dist-full.tar.gz.part-'))
	.sort()
	.map((f) => stat(path.join(outDir, f)));
console.log(
	JSON.stringify({ delta: stat(deltaZip), fullParts, manifest: manifestPath, files: manifest.length }, null, 2),
);