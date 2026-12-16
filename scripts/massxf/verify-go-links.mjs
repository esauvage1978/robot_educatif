#!/usr/bin/env node
/** Vérifie slugs go-table.php + absence COLLISION + HTTP sur liens modifiés (stderr). */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const php = path.join(root, "dist", "go-table.php");

const SLUGS = [
	"az-fr-342eb0b054",
	"az-fr-306a2a4e4e",
	"az-us-5000ef32fc",
	"az-fr-c7ef6092fb",
	"az-gb-9c43754e8c",
];

const OUTBOUND = [
	["DE ESP32 hub", "https://robot-educatif.info/go/az-de-a088cd7919/"],
	["ES ESP32 hub", "https://robot-educatif.info/go/az-es-1bf9950098/"],
	["ES Roborock", "https://robot-educatif.info/go/az-es-580f2f2514/"],
	["FR mBot2 blog", "https://robot-educatif.info/installer-mblock-5-sous-windows-10/"],
];

function curlHead(url) {
	const r = spawnSync(
		"curl",
		["-fsSIL", "--compressed", "-A", "massxf-verify/1.0", "-o", "/dev/null", "-w", "%{http_code}", url],
		{ encoding: "utf-8" },
	);
	const code = (r.stdout || "").trim();
	if (r.status !== 0 && !code) return { url, status: "error", detail: (r.stderr || "").slice(0, 120) };
	if (code === "503" || code === "405") return { url, status: "inverifiable", http: code };
	return { url, status: code.startsWith("2") || code === "301" || code === "302" ? "ok" : "fail", http: code };
}

function goFinal(slug) {
	const u = `https://robot-educatif.info/go/${slug}/`;
	const r = spawnSync("curl", ["-fsSIL", "-A", "massxf-verify/1.0", "-o", "/dev/null", "-w", "%{url_effective}", u], {
		encoding: "utf-8",
	});
	return { slug, final: (r.stdout || "").trim(), ok: r.status === 0 };
}

if (!fs.existsSync(php)) {
	console.error("verify-go-links: dist/go-table.php absent");
	process.exit(1);
}
const body = fs.readFileSync(php, "utf-8");
if (/COLLISION/i.test(body)) {
	console.error("verify-go-links: COLLISION dans go-table.php");
	process.exit(1);
}
for (const slug of SLUGS) {
	if (!body.includes(`'${slug}'`) && !body.includes(`"${slug}"`)) {
		console.error("verify-go-links: slug absent", slug);
		process.exit(1);
	}
	const m = body.match(new RegExp(`['"]${slug}['"]\\s*=>\\s*['"]([^'"]+)`));
	console.log("go-table", slug, m ? m[1].slice(0, 80) : "?");
}

const report = [];
for (const slug of SLUGS) report.push(goFinal(slug));
for (const [label, url] of OUTBOUND) report.push({ label, ...curlHead(url) });

const out = path.join(root, "rapport-liens-http.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2));
console.log("written", out);