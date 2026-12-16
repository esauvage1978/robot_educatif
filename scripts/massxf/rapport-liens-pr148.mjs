#!/usr/bin/env node
/** Rapport PR148 : go-table slugs + curl /go/ + pages touchées (stdout + JSON). */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const php = path.join(root, "dist", "go-table.php");

const SLUGS = [
	{ slug: "az-fr-342eb0b054", label: "Creality FR (12 ans)", expect: /B09WR8L93B/ },
	{ slug: "az-fr-306a2a4e4e", label: "mBot2 FR (mblock)", expect: /B0919F9CKS/ },
	{ slug: "az-us-5000ef32fc", label: "LEGO SPIKE Essential US", expect: /B09LMS9YXX/ },
	{ slug: "az-fr-c7ef6092fb", label: "ESP32-C6 FR", expect: /B0F18J6G4C/ },
	{ slug: "az-gb-9c43754e8c", label: "ELEGOO UK V4", expect: /B078Y9RYM2/ },
	{ slug: "az-de-a088cd7919", label: "ESP32-C6 DE (Amazon.de)", expect: /^https:\/\/www\.amazon\.de\// },
	{ slug: "az-es-1bf9950098", label: "ESP32-C6 ES (Amazon.es)", expect: /^https:\/\/www\.amazon\.es\// },
	{ slug: "az-es-580f2f2514", label: "Roborock Q7 M5 ES (Amazon.es)", expect: /^https:\/\/www\.amazon\.es\// },
];

const FORBIDDEN_HOST = /espressif\.com|roborock\.com/i;

function curlTarget(url) {
	const r = spawnSync(
		"curl",
		["-fsSIL", "--compressed", "-A", "rapport-pr148/1.0", "-o", "/dev/null", "-w", "%{http_code}", url],
		{ encoding: "utf-8", maxBuffer: 2e6 },
	);
	const http = (r.stdout || "").trim();
	let status = "ok";
	if (http === "503" || http === "405" || r.status !== 0) status = "inverifiable";
	else if (http === "404") status = "fail";
	else if (!/^2/.test(http) && !/^3/.test(http)) status = "fail";
	return { url, http, status };
}

function readUrlFromPhp(slug, body) {
	const m = body.match(new RegExp(`"${slug}"\\s*=>\\s*\\[\\s*'url'\\s*=>\\s*'([^']+)'`));
	return m ? m[1] : null;
}

const out = { generated: new Date().toISOString(), collision: false, slugs: [], curls: [] };
if (!fs.existsSync(php)) {
	console.error("dist/go-table.php absent");
	process.exit(1);
}
const body = fs.readFileSync(php, "utf-8");
out.collision = /COLLISION/i.test(body);
for (const row of SLUGS) {
	const url = readUrlFromPhp(row.slug, body);
	const affiliate = url && row.expect.test(url) && !FORBIDDEN_HOST.test(url);
	out.slugs.push({ ...row, url, tableOk: Boolean(affiliate) });
	if (!affiliate) process.exitCode = 1;
}
for (const row of out.slugs) {
	if (row.url) out.curls.push({ slug: row.slug, ...curlTarget(row.url) });
}

const pages = [
	["EN LEGO (pas B09LYTM5BC UK search)", "dist/en/lego-education-computer-science-ai-2026-spike-prime-alternatives/index.html", /B09LYTM5BC/],
	["Shelly (pas B0CN2X9JV2 carte Gen3)", "dist/domotique/piloter-chauffage-electrique-fil-pilote-zigbee-shelly-home-assistant/index.html", /B0CN2X9JV2/],
];
out.pageChecks = [];
for (const [label, rel, bad] of pages) {
	const f = path.join(root, rel);
	const h = fs.existsSync(f) ? fs.readFileSync(f, "utf-8") : "";
	out.pageChecks.push({ label, rel, badPatternFound: bad.test(h) });
	if (bad.test(h)) process.exitCode = 1;
}

const jsonPath = path.join(root, "rapport-liens-pr148.json");
fs.writeFileSync(jsonPath, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
console.log("written", jsonPath);
if (out.collision) process.exit(1);