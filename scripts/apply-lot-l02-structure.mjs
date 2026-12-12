#!/usr/bin/env node
/** Raccourci lot L02 → apply-lot-structure.mjs */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
spawnSync(process.execPath, [path.join(here, 'apply-lot-structure.mjs'), '--lot=l02', ...args], {
	stdio: 'inherit',
});