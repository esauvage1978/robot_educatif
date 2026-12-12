#!/usr/bin/env node
/** Raccourci lot L04 → apply-lot-structure.mjs */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
spawnSync(process.execPath, [path.join(here, 'apply-lot-structure.mjs'), '--lot=l04', ...args], {
	stdio: 'inherit',
});