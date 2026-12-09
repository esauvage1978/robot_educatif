#!/usr/bin/env node
/** Vérifie meta rxm-v1 et assets sur les pages HTML (hors pilotes owner exclus). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const EXCLUDE = new Set([
	"/robot-enfant-4-ans/",
	"/domotique/test-homey-pro-deballage-installation/",
]);
/** Pas de meta rxm attendue (allow-list massxf). */
const NO_RXM_OK = new Set(["/quel-robot-acheter-enfant-5-ans-guide-achat/"]);

function urlOf(dir, base) {
	const rel = path.relative(base, dir).replace(/\\/g, "/");
	return rel ? `/${rel}/` : "/";
}

function walk(dir, base, out) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walk(p, base, out);
		else if (ent.name === "index.html") out.push({ url: urlOf(dir, base), file: p });
	}
}

const pages = [];
walk(dist, dist, pages);
const missing = [];
for (const { url, file } of pages) {
	if (NO_RXM_OK.has(url)) continue;
	if (EXCLUDE.has(url)) {
		const h = fs.readFileSync(file, "utf-8");
		if (!h.includes('name="rxm"') && !h.includes('id="hotfix-full"'))
			missing.push({ url, why: "pilote sans marque owner/rxm" });
		continue;
	}
	const h = fs.readFileSync(file, "utf-8");
	if (h.includes('<meta http-equiv="refresh"')) continue;
	if (!h.includes('name="rxm"')) missing.push({ url, why: "pas de meta rxm" });
}

const rxmOk = ["rxm-v1.css", "rxm-v1.js", "rxm-sprite-v1.svg", "rxm-zoom-v1.css", "rxm-zoom-v1.js"].every((f) =>
	fs.existsSync(path.join(dist, "rxm", f)),
);

console.log("pages", pages.length, "sans rxm", missing.length, "assets rxm", rxmOk);
if (missing.length) console.log(missing.slice(0, 15));
process.exit(!rxmOk || missing.length ? 1 : 0);