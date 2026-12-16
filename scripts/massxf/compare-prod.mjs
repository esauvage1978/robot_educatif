#!/usr/bin/env node
/**
 * Compare dist HTML visible text + price tokens vs prod (curl).
 * Usage: node scripts/massxf/compare-prod.mjs [--list urls.txt] [--dist ./dist] [--out rapport-comparaison.json]
 */
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROD = "https://robot-educatif.info";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

const args = process.argv.slice(2);
let listFile = null;
let distDir = path.join(root, "dist");
let outFile = path.join(root, "rapport-comparaison-prod.json");

for (let i = 0; i < args.length; i++) {
	if (args[i] === "--list") listFile = args[++i];
	else if (args[i] === "--dist") distDir = args[++i];
	else if (args[i] === "--out") outFile = args[++i];
}

function curl(url) {
	const r = spawnSync(
		"curl",
		["-fsSL", "--compressed", "-A", "massxf-compare/1.0", url],
		{ encoding: "utf-8", maxBuffer: 20 * 1024 * 1024 },
	);
	if (r.status !== 0) throw new Error(`curl ${url}: ${r.stderr || r.status}`);
	return r.stdout;
}

function visibleText(html) {
	return html
		.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
		.replace(/<style\b[\s\S]*?<\/style>/gi, " ")
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

const PRICE_RX =
	/(?:[€£$]|US\$|CA\$)\s?\d[\d\s\u00a0\u202f.,]*\d|\d(?:[\d\u00a0\u202f .,]*\d)?\s?(?:€|EUR|£|\$|CHF)/gi;

function prices(html) {
	const t = visibleText(html);
	const m = t.match(PRICE_RX) || [];
	return [...m].sort();
}

function localPath(url) {
	const u = url.replace(/^https?:\/\/[^/]+/, "") || "/";
	const rel = u.endsWith("/") ? u.slice(1) + "index.html" : u.slice(1);
	return path.join(distDir, rel);
}

let urls;
if (listFile) {
	urls = fs
		.readFileSync(listFile, "utf-8")
		.split("\n")
		.map((l) => l.trim())
		.filter(Boolean);
} else {
	urls = ["/", "/robot-enfant-4-ans/", "/domotique/test-homey-pro-deballage-installation/", "/quel-robot-acheter-enfant-8-ans-guide-achat/"];
}

const report = [];
for (const pathUrl of urls) {
	const prodUrl = PROD + (pathUrl.startsWith("/") ? pathUrl : "/" + pathUrl);
	const loc = localPath(pathUrl.startsWith("/") ? pathUrl : "/" + pathUrl);
	const row = { url: pathUrl, prodUrl, local: loc, ok: false };
	try {
		if (!fs.existsSync(loc)) {
			row.error = "local missing";
			report.push(row);
			continue;
		}
		const [prod, local] = [curl(prodUrl), fs.readFileSync(loc, "utf-8")];
		const vp = visibleText(prod);
		const vl = visibleText(local);
		row.sha_prod = crypto.createHash("sha256").update(vp).digest("hex").slice(0, 16);
		row.sha_local = crypto.createHash("sha256").update(vl).digest("hex").slice(0, 16);
		row.text_equal = vp === vl;
		const pp = prices(prod);
		const pl = prices(local);
		row.prices_prod = pp;
		row.prices_local = pl;
		row.prices_only_prod = pp.filter((x) => !pl.includes(x));
		row.prices_only_local = pl.filter((x) => !pp.includes(x));
		row.ok =
			row.text_equal ||
			(row.prices_only_prod.length + row.prices_only_local.length > 0 &&
				vp.replace(PRICE_RX, "€") === vl.replace(PRICE_RX, "€"));
	} catch (e) {
		row.error = String(e.message || e);
	}
	report.push(row);
	console.log(row.url, row.ok ? "OK" : "DIFF", row.error || "");
}

fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
const nok = report.filter((r) => !r.ok).length;
console.log("written", outFile, "failures", nok);
process.exit(nok ? 1 : 0);