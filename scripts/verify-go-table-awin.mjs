#!/usr/bin/env node
/**
 * Échec build si go-table.json contient des liens Awin invalides :
 * - awinaffid / id / r / affid ≠ 3126073 lorsqu’ils sont présents
 * - un même mid ne pointe pas vers des domaines marchands non liés
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TABLE = path.join(ROOT, 'scripts', 'go-table.json');
const SITE_AFFID = '3126073';

/** Racine domaine grossière (suffisant pour détecter cultura vs imou, elv vs conrad). */
function domainRoot(host) {
	const h = String(host || '')
		.toLowerCase()
		.replace(/^www\./, '');
	const parts = h.split('.').filter(Boolean);
	if (parts.length <= 2) return h;
	const tld2 = `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
	if (['co.uk', 'com.br', 'com.au', 'co.jp', 'com.mx'].includes(tld2)) {
		return parts.length >= 3 ? `${parts[parts.length - 3]}.${tld2}` : h;
	}
	return `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
}

function awinAffidsFromEntry(id, entry) {
	const url = entry?.url || '';
	const found = new Set();
	if (entry?.affid) found.add(String(entry.affid));
	try {
		const u = new URL(url);
		for (const k of ['awinaffid', 'id']) {
			const v = u.searchParams.get(k);
			if (v) found.add(v);
		}
		const r = u.searchParams.get('r');
		if (r) found.add(r);
	} catch {
		/* ignore */
	}
	return [...found].filter(Boolean);
}

function destHost(entry) {
	const url = entry?.url || '';
	try {
		const u = new URL(url);
		const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
		if (ued) return new URL(ued).hostname.toLowerCase();
	} catch {
		/* ignore */
	}
	return String(entry?.dest || '').toLowerCase().replace(/^www\./, '');
}

if (!fs.existsSync(TABLE)) {
	console.error('[verify-go-table-awin] missing', TABLE);
	process.exit(1);
}

const { links = {} } = JSON.parse(fs.readFileSync(TABLE, 'utf8'));
const errors = [];

for (const [id, entry] of Object.entries(links)) {
	if (!id.startsWith('aw-') && entry?.merchant !== 'awin') continue;
	const affids = awinAffidsFromEntry(id, entry);
	for (const a of affids) {
		if (a !== SITE_AFFID) {
			errors.push(`affid: id=${id} affid=${a} url=${(entry.url || '').slice(0, 120)}`);
		}
	}
	if (/awinaffid=|(?:^|[?&])id=/.test(entry?.url || '') && affids.length === 0) {
		errors.push(`affid_missing: id=${id}`);
	}
}

const byMid = new Map();
for (const [id, entry] of Object.entries(links)) {
	if (!id.startsWith('aw-') && entry?.merchant !== 'awin') continue;
	const mid = String(entry?.mid || '').replace(/\D/g, '') || id.match(/^aw-(\d+)-/)?.[1] || '';
	if (!mid) continue;
	const host = destHost(entry);
	if (!host) continue;
	const root = domainRoot(host);
	if (!byMid.has(mid)) byMid.set(mid, new Map());
	const m = byMid.get(mid);
	if (!m.has(root)) m.set(root, []);
	m.get(root).push({ id, host });
}

for (const [mid, roots] of byMid) {
	if (roots.size <= 1) continue;
	const list = [...roots.entries()].map(([r, rows]) => `${r} (${rows.length})`);
	errors.push(`mid_domain_clash: mid=${mid} roots=${list.join(', ')}`);
}

if (errors.length) {
	console.error(`[verify-go-table-awin] ${errors.length} erreur(s):`);
	for (const e of errors.slice(0, 40)) console.error(' -', e);
	if (errors.length > 40) console.error(` - … +${errors.length - 40}`);
	process.exit(1);
}

console.log(`[verify-go-table-awin] OK — ${Object.keys(links).length} entrées, Awin affid ${SITE_AFFID}`);