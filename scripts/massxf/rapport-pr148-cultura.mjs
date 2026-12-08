#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CULTURA_BANNER_PATHS } from "../../src/lib/culturaBannerPaths.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const ALLOW = "/quel-robot-acheter-enfant-5-ans-guide-achat/";

function walk(dir, out = []) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walk(p, out);
		else if (ent.name === "index.html") out.push(p);
	}
	return out;
}

const files = walk(dist);
let logoOfficial = 0;
let noel = 0;
let culturaScript = 0;
let ludoVisible = 0;
const ludoPaths = new Set([...CULTURA_BANNER_PATHS].map((u) => u.replace(/\/$/, "")));

for (const f of files) {
	const rel = "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/") + "/";
	const relNorm = rel === "//" ? "/" : rel;
	const h = fs.readFileSync(f, "utf-8");
	if (h.includes("brand--logo-official")) logoOfficial++;
	if (/cultura-season--noel/.test(h)) noel++;
	if (/function culturaSeason/.test(h)) culturaScript++;
	if (h.includes("cultura-season--ludo") && !/cultura-season--ludo"[^>]*hidden/.test(h)) {
		const prefix = relNorm.replace(/\/$/, "");
		if ([...ludoPaths].some((p) => prefix === p || prefix.endsWith(p))) ludoVisible++;
	}
}

const report = {
	pagesHtml: files.length,
	brandLogoOfficial: logoOfficial,
	expectedLogoApprox: files.length,
	allowListNoLogo: ALLOW,
	culturaNoelBlocks: noel,
	culturaSeasonScript: culturaScript,
	ludoOnBannerPaths: ludoVisible,
	expectedLudoPaths: CULTURA_BANNER_PATHS.size,
	culturaPaths: [...CULTURA_BANNER_PATHS],
};
const outPath = path.join(root, "rapport-cultura-pr148.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
process.exit(noel || culturaScript ? 1 : 0);