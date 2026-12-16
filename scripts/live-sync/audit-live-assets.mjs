#!/usr/bin/env node
/**
 * Spot-check static asset refs in live HTML (sample) vs dist files.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE } from "./compare-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const SAMPLE = Number(process.env.ASSET_AUDIT_SAMPLE || 120);
const REPORT = path.join(root, "scripts/live-sync/audit-live-assets-report.json");

const ASSET_PREFIX = /^\/(?:_astro\/|rxm\/|images\/|fonts\/|pagefind\/)/;

function samplePaths() {
	const sm = path.join(dist, "sitemap-0.xml");
	const all = [...fs.readFileSync(sm, "utf8").matchAll(/<loc>https:\/\/robot-educatif\.info([^<]*)<\/loc>/g)].map(
		(m) => m[1],
	);
	const step = Math.max(1, Math.floor(all.length / SAMPLE));
	const out = [];
	for (let i = 0; i < all.length && out.length < SAMPLE; i += step) out.push(all[i]);
	return out;
}

function extractRefs(html) {
	const refs = new Set();
	const re = /(?:src|href)=["'](\/[^"'#?]+)/gi;
	let m;
	while ((m = re.exec(html))) {
		const u = m[1];
		if (ASSET_PREFIX.test(u)) refs.add(u.split("?")[0]);
	}
	return refs;
}

async function fetchPage(p) {
	const r = await fetch(`${BASE}${p}?nc=1`, { redirect: "follow" });
	if (!r.ok) return null;
	return r.text();
}

const missing = new Map();
let pages = 0;
let refsChecked = 0;

for (const p of samplePaths()) {
	const html = await fetchPage(p);
	if (!html) continue;
	pages++;
	for (const ref of extractRefs(html)) {
		refsChecked++;
		const local = path.join(dist, ref.slice(1));
		if (!fs.existsSync(local)) {
			if (!missing.has(ref)) missing.set(ref, []);
			missing.get(ref).push(p);
		}
	}
}

const report = {
	pagesSampled: pages,
	refsChecked,
	missingCount: missing.size,
	missing: [...missing.entries()].map(([asset, from]) => ({ asset, examplePages: from.slice(0, 3) })),
};
fs.writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ pagesSampled: pages, missingCount: missing.size }, null, 2));