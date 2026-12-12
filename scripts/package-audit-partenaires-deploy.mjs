#!/usr/bin/env node
/** Crée deploy.zip + rollback.zip + SHA256SUMS dans le store audit. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'crypto';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STORE = process.env.AUDIT_PARTENAIRES_STORE || '/cursor/stores/bc-855c6b3e-d70e-5538-914b-633d4dab239b/audit-partenaires-20261212';
const BASE = process.env.ROLLBACK_BASE || 'origin/cursor/gsc-audit-implementation-f5bd';

fs.mkdirSync(STORE, { recursive: true });

const changed = execSync(`git diff --name-only ${BASE}...HEAD`, { cwd: ROOT, encoding: 'utf8' })
	.trim()
	.split('\n')
	.filter(Boolean);
const deployFiles = [...changed];
if (fs.existsSync(path.join(ROOT, 'dist/go-table.php'))) deployFiles.push('dist/go-table.php');
const list = [...new Set(deployFiles)].filter((f) => fs.existsSync(path.join(ROOT, f)));

const deployZip = path.join(STORE, 'deploy-audit-partenaires-20261212.zip');
const rollbackZip = path.join(STORE, 'rollback-audit-partenaires-20261212.zip');

if (fs.existsSync(deployZip)) fs.unlinkSync(deployZip);
execSync(`zip -q -r ${JSON.stringify(deployZip)} ${list.map((f) => JSON.stringify(f)).join(' ')}`, { cwd: ROOT });

const rbListFile = path.join(ROOT, '.audit-partenaires-rollback-list.txt');
fs.writeFileSync(rbListFile, list.join('\n') + '\n');
if (fs.existsSync(rollbackZip)) fs.unlinkSync(rollbackZip);
execSync(
	`git archive ${BASE} -- ${list.map((f) => f.replace(/ /g, '\\ ')).join(' ')} | zip -q -X - ${JSON.stringify(rollbackZip)}`,
	{ cwd: ROOT, shell: '/bin/bash' },
);

const sums = ['deploy-audit-partenaires-20261212.zip', 'rollback-audit-partenaires-20261212.zip']
	.map((name) => {
		const p = path.join(STORE, name);
		const h = crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
		return `${h}  ${name}`;
	})
	.join('\n');
fs.writeFileSync(path.join(STORE, 'SHA256SUMS.txt'), sums + '\n');
const srcToUrl = (f) => {
	const site = 'https://robot-educatif.info';
	if (f.startsWith('src/pages/')) {
		const p = f.replace(/^src\/pages\/(en|uk|ca|de|es|it|nl)\//, '/$1/').replace(/^src\/pages\//, '/').replace(/\.(md|mdx|astro)$/, '/');
		return site + p.replace(/\/\//g, '/');
	}
	if (f.startsWith('src/content/')) {
		return site + '/' + f.replace(/^src\/content\//, '').replace(/\.(md|mdx)$/, '/');
	}
	if (f.includes('PageAccessoires')) return site + '/en/accessories/';
	if (f.includes('SmartHomeProjectDetail')) return site + '/domotique/projets/ (composant)';
	return '';
};
const urlLines = [...new Set(changed.map(srcToUrl).filter(Boolean))].sort();
fs.writeFileSync(path.join(STORE, 'urls-modifiees.txt'), urlLines.join('\n') + '\n');

console.log('deploy:', deployZip);
console.log('rollback:', rollbackZip);
console.log('fichiers:', list.length);