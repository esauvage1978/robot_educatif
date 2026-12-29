#!/usr/bin/env node
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('verify-go-table-awin : table courante OK', () => {
	const r = spawnSync(process.execPath, ['scripts/verify-go-table-awin.mjs'], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	assert.equal(r.status, 0, r.stderr || r.stdout);
});