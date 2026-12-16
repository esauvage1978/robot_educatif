#!/usr/bin/env node
/**
 * Align scripts/go-table.json with scripts/live-sync/reference/go-table.php.live
 * (Amazon v3 / prod go-table). Idempotent; run before sanitize-go-table.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readF41GoTable } from './go-legacy-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TABLE = path.join(ROOT, 'scripts', 'go-table.json');
const LIVE_PHP = path.join(ROOT, 'scripts', 'live-sync', 'reference', 'go-table.php.live');

const ENTRY_RE =
	/"(az-[a-z]{2}-[a-f0-9]+)"\s*=>\s*\[([^\]]+)\]/gs;

function parseLivePhp(php) {
	const out = new Map();
	for (const m of php.matchAll(ENTRY_RE)) {
		const id = m[1];
		const chunk = m[2];
		const url = chunk.match(/'url'\s*=>\s*'([^']+)'/)?.[1];
		const tag = chunk.match(/'tag'\s*=>\s*'([^']+)'/)?.[1];
		const country = chunk.match(/'country'\s*=>\s*'([^']+)'/)?.[1];
		const merchant = chunk.match(/'merchant'\s*=>\s*'([^']+)'/)?.[1] || 'amazon';
		if (!url) continue;
		out.set(id, { url, merchant, country: country || '', tag: tag || '' });
	}
	return out;
}

if (!fs.existsSync(LIVE_PHP)) {
	console.warn('[go-table-live-ref] missing', LIVE_PHP);
	process.exit(0);
}

const live = parseLivePhp(fs.readFileSync(LIVE_PHP, 'utf8'));
let data = { links: {} };
if (fs.existsSync(TABLE)) {
	try {
		data = JSON.parse(fs.readFileSync(TABLE, 'utf8'));
	} catch {
		data = { links: {} };
	}
}
const links = data.links || data;
if (Object.keys(links).length < 100) {
	const f41 = readF41GoTable(ROOT);
	Object.assign(links, f41.links || f41);
}

let patched = 0;
let added = 0;
for (const [id, entry] of live) {
	const prev = links[id];
	if (!prev) {
		links[id] = { ...entry };
		added++;
		continue;
	}
	if (prev.url !== entry.url || prev.tag !== entry.tag) {
		links[id] = { ...prev, ...entry };
		patched++;
	}
}

if (!data.links) data = { links };
else data.links = links;
fs.writeFileSync(TABLE, `${JSON.stringify(data, null, 1)}\n`);
console.log(`[go-table-live-ref] live=${live.size} patched=${patched} added=${added} total=${Object.keys(links).length}`);