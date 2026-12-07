#!/usr/bin/env node
/**
 * ZIP o2switch : dist/ complet pour déploiement site entier + sha256.
 */
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = '/opt/cursor/artifacts';
const zipName = 'o2switch-robot-educatif-full-dist.zip';
let zipPath = path.join(outDir, zipName);

if (!fs.existsSync(dist)) {
	console.error('dist/ missing — run npm run build first');
	process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

try {
	execSync(`cd "${dist}" && zip -qr "${zipPath}" .`, { stdio: 'inherit' });
} catch {
	zipPath = path.join('/tmp', zipName);
	execSync(`cd "${dist}" && zip -qr "${zipPath}" .`, { stdio: 'inherit' });
}

const buf = fs.readFileSync(zipPath);
const sha256 = createHash('sha256').update(buf).digest('hex');
const shaPath = `${zipPath}.sha256`;
fs.writeFileSync(shaPath, `${sha256}  ${path.basename(zipPath)}\n`);
if (zipPath.startsWith('/tmp/')) {
	try {
		fs.copyFileSync(zipPath, path.join(outDir, zipName));
		fs.copyFileSync(shaPath, path.join(outDir, `${zipName}.sha256`));
	} catch {
		// artifacts volume may be read-only or full
	}
}

const mb = (buf.length / (1024 * 1024)).toFixed(2);
console.log(JSON.stringify({ zipPath, shaPath, sha256, sizeMb: mb }, null, 2));