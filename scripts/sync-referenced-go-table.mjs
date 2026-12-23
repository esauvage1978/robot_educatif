#!/usr/bin/env node
/**
 * Garde dans scripts/go-table.json les ids /go/ référencés dans dist/ mais retirés par apply-go-table-search-dp.
 * — entrées configurateur kit classe (recherches Amazon Makeblock)
 * — entrées présentes dans la référence live quand le dist les cite encore
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { KIT_ITEMS } from '../src/data/classKitConfigurator.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(process.argv[2] || 'dist');
const TABLE_FILE = path.join(ROOT, 'scripts', 'go-table.json');
const LIVE_PHP = path.join(ROOT, 'scripts', 'live-sync', 'reference', 'go-table.php.live');
const GO_LINKS_REPORT = path.join(ROOT, 'go-links-report.json');
const TAG_FR = 'manuso06-21';
const TAG_CA = 'roboteducat03-20';
const GO_ID_RE = /\/go\/([a-z0-9-]{4,40})\//gi;

function walkHtml(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walkHtml(p, out);
		else if (ent.name.endsWith('.html')) out.push(p);
	}
	return out;
}

function referencedIds() {
	const ids = new Set();
	for (const htmlFile of walkHtml(dist)) {
		const html = fs.readFileSync(htmlFile, 'utf8');
		GO_ID_RE.lastIndex = 0;
		let m;
		while ((m = GO_ID_RE.exec(html)) !== null) ids.add(m[1].toLowerCase());
	}
	return ids;
}

function amazonSearchUrl(keywords) {
	const params = new URLSearchParams({ k: keywords, tag: TAG_FR });
	return `https://www.amazon.fr/s?${params.toString()}`;
}

function amazonProductUrl(asin, searchQuery) {
	if (asin) return `https://www.amazon.fr/dp/${asin}?tag=${TAG_FR}`;
	if (searchQuery) return amazonSearchUrl(searchQuery);
	return `https://www.amazon.fr/gp/browse.html?node=340861031&tag=${TAG_FR}`;
}

function idForPrefix(prefix, url) {
	return `${prefix}-` + crypto.createHash('sha1').update(url).digest('hex').slice(0, 10);
}

function idFor(url) {
	return idForPrefix('az-fr', url);
}

function amazonCaProductUrl(asin, searchQuery) {
	if (asin) return `https://www.amazon.ca/dp/${asin}?tag=${TAG_CA}`;
	if (searchQuery) {
		const params = new URLSearchParams({ k: searchQuery, tag: TAG_CA });
		return `https://www.amazon.ca/s?${params.toString()}`;
	}
	return `https://www.amazon.ca/gp/browse.html?node=340861031&tag=${TAG_CA}`;
}

/** @type {Map<string, object>} */
const classKitById = new Map();
for (const it of KIT_ITEMS) {
	const url = it.asin ? amazonProductUrl(it.asin, null) : amazonProductUrl(null, it.search || it.label);
	const id = idFor(url);
	const row = {
		url,
		merchant: 'amazon',
		country: 'FR',
		tag: TAG_FR,
	};
	classKitById.set(id, row);
}

/** @type {Map<string, object>} */
const classKitCaById = new Map();
for (const it of KIT_ITEMS) {
	const url = it.asin ? amazonCaProductUrl(it.asin, null) : amazonCaProductUrl(null, it.search || it.label);
	const kid = idForPrefix('az-ca', url);
	classKitCaById.set(kid, {
		url,
		merchant: 'amazon',
		country: 'CA',
		tag: TAG_CA,
	});
}

function parseLivePhp(php) {
	const map = new Map();
	const re =
		/["']([a-z0-9-]{4,40})["']\s*=>\s*\[\s*'url'\s*=>\s*'((?:\\'|[^'])*)'/g;
	let m;
	while ((m = re.exec(php)) !== null) {
		const id = m[1];
		const url = m[2].replace(/\\'/g, "'");
		map.set(id, { url, merchant: 'amazon', country: 'FR', tag: '' });
		// enrich merchant from awin prefix
		if (id.startsWith('aw-')) {
			map.set(id, {
				url,
				merchant: 'awin',
				country: '',
				mid: id.split('-')[1] || '',
				dest: '',
				affid: '',
			});
		}
	}
	// second pass for awin fields — read simple patterns
	const blockRe =
		/["']([a-z0-9-]{4,40})["']\s*=>\s*\[([^\]]+)\]/g;
	while ((m = blockRe.exec(php)) !== null) {
		const id = m[1];
		const inner = m[2];
		const urlM = inner.match(/'url'\s*=>\s*'((?:\\'|[^'])*)'/);
		if (!urlM) continue;
		const url = urlM[1].replace(/\\'/g, "'");
		const row = { url };
		for (const key of ['merchant', 'country', 'mid', 'dest', 'affid', 'tag']) {
			const km = inner.match(new RegExp(`'${key}'\\s*=>\\s*'((?:\\\\'|[^'])*)'`));
			if (km) row[key] = km[1].replace(/\\'/g, "'");
		}
		if (!row.merchant && id.startsWith('aw-')) row.merchant = 'awin';
		if (!row.merchant && id.startsWith('az-')) row.merchant = 'amazon';
		map.set(id, row);
	}
	return map;
}

if (!fs.existsSync(TABLE_FILE)) {
	console.error('[sync-referenced-go-table] go-table.json absent');
	process.exit(1);
}

const data = JSON.parse(fs.readFileSync(TABLE_FILE, 'utf8'));
const links = data.links || data;
const needed = referencedIds();
const live = fs.existsSync(LIVE_PHP) ? parseLivePhp(fs.readFileSync(LIVE_PHP, 'utf8')) : new Map();
/** Entrées encore citées dans dist/ après apply-go-table-search-dp (dernier passage go-links). */
const fromReport = (() => {
	if (!fs.existsSync(GO_LINKS_REPORT)) return {};
	const raw = JSON.parse(fs.readFileSync(GO_LINKS_REPORT, 'utf8'));
	return raw.links || raw;
})();

let added = 0;
const addedIds = [];

for (const id of needed) {
	if (links[id]?.url) continue;
	let row = classKitById.get(id);
	if (!row) row = classKitCaById.get(id);
	if (!row && fromReport[id]?.url) row = { ...fromReport[id] };
	if (!row && live.has(id)) row = { ...live.get(id) };
	if (!row) continue;
	links[id] = row;
	addedIds.push(id);
	added++;
}

if (added) {
	data.links = links;
	data.count = Object.keys(links).length;
	data.updated = new Date().toISOString();
	fs.writeFileSync(TABLE_FILE, JSON.stringify(data, null, 1) + '\n');
}

console.log(
	JSON.stringify(
		{ referenced: needed.size, added, addedIds: addedIds.slice(0, 40), truncated: addedIds.length > 40 },
		null,
		2,
	),
);