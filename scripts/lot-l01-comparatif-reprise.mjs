#!/usr/bin/env node
/**
 * Lot L01-comparatif-reprise-CD : chemins CSV → strip gear → frontmatter structure.
 * Usage: node scripts/lot-l01-comparatif-reprise.mjs
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function run(cmd, args) {
	const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: false });
	if (r.status !== 0) process.exit(r.status ?? 1);
}

run('node', ['scripts/generate-lot-l01-comparatif-paths.mjs']);
run('node', ['scripts/lot-l01-strip-dom-gear.mjs']);
run('node', ['scripts/apply-lot-l01-structure.mjs']);
console.log('[L01] lot-l01-comparatif-reprise terminé');