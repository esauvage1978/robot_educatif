#!/usr/bin/env node
/**
 * Compare dist index.html paths to prod sitemap URLs.
 * Usage: node scripts/massxf/compare-sitemap-dist.mjs [--sitemap url] [--dist ./dist] [--out report.json]
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const args = process.argv.slice(2);
let sitemapUrl = "https://robot-educatif.info/sitemap-index.xml";
let distDir = path.join(root, "dist");
let outFile = path.join(root, "rapport-sitemap-dist.json");

for (let i = 0; i < args.length; i++) {
	if (args[i] === "--sitemap") sitemapUrl = args[++i];
	else if (args[i] === "--dist") distDir = args[++i];
	else if (args[i] === "--out") outFile = args[++i];
}

function curl(url) {
	const r = spawnSync(
		"curl",
		["-fsSL", "--compressed", url],
		{ encoding: "utf-8", maxBuffer: 50 * 1024 * 1024 },
	);
	if (r.status !== 0) throw new Error(`curl ${url}`);
	return r.stdout;
}

function locsFromSitemap(xml) {
	const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
	return locs;
}

function allSitemapUrls(indexXml) {
	const indexLocs = locsFromSitemap(indexXml);
	const urls = new Set();
	for (const loc of indexLocs) {
		const child = curl(loc);
		if (child.includes("<sitemapindex")) {
			for (const u of allSitemapUrls(child)) urls.add(u);
		} else {
			for (const u of locsFromSitemap(child)) urls.add(u);
		}
	}
	return urls;
}

function distUrls(dist) {
	const out = new Set();
	const walk = (dir, prefix) => {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) walk(p, `${prefix}${ent.name}/`);
			else if (ent.name === "index.html") out.add(prefix || "/");
		}
	};
	walk(dist, "/");
	return out;
}

function pathname(url) {
	const u = new URL(url);
	let p = u.pathname;
	if (!p.endsWith("/")) p = p.replace(/\/[^/]+$/, "/");
	return p;
}

const indexXml = curl(sitemapUrl);
const prod = [...allSitemapUrls(indexXml)].map(pathname);
const prodSet = new Set(prod);

const distSet = distUrls(distDir);

const missing = [...prodSet].filter((u) => !distSet.has(u)).sort();
const extra = [...distSet].filter((u) => !prodSet.has(u)).sort();

const rxmPaths = ["rxm/rxm-v1.css", "rxm/rxm-v1.js", "rxm/rxm-sprite-v1.svg"];
const rxmMissing = rxmPaths.filter((f) => !fs.existsSync(path.join(distDir, f)));

const report = {
	sitemapUrl,
	prodCount: prodSet.size,
	distCount: distSet.size,
	missingCount: missing.length,
	extraCount: extra.length,
	missingSample: missing.slice(0, 50),
	extraSample: extra.slice(0, 50),
	rxmAssets: Object.fromEntries(
		rxmPaths.map((f) => [f, fs.existsSync(path.join(distDir, f))]),
	),
	generatedAt: new Date().toISOString(),
};

fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log("prod", prodSet.size, "dist", distSet.size);
console.log("missing in dist", missing.length, "extra in dist", extra.length);
console.log("rxm assets", report.rxmAssets);
console.log("written", outFile);
process.exit(missing.length || rxmMissing.length ? 1 : 0);