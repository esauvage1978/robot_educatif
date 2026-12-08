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
let culturaAds = 0;
let culturaPathsOk = 0;
const bad = [];

for (const f of files) {
	const rel = "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/") + "/";
	const relNorm = rel === "//" ? "/" : rel;
	const h = fs.readFileSync(f, "utf-8");
	if (h.includes("brand--logo-official")) logoOfficial++;
	if (CULTURA_BANNER_PATHS.has(relNorm)) {
		const ok =
			!h.includes("data-cultura-article-ads") &&
			!h.includes('<div class="cultura-article-ads') &&
			!h.includes("cultura-season cultura-season");
		if (ok) culturaPathsOk++;
		else bad.push(relNorm);
	}
	if (h.includes("data-cultura-article-ads") || h.includes('<div class="cultura-article-ads'))
		culturaAds++;
}

const report = {
	pagesHtml: files.length,
	brandLogoOfficial: logoOfficial,
	expectedLogoApprox: files.length,
	allowListNoLogo: ALLOW,
	culturaArticleAdsAnywhere: culturaAds,
	culturaPathsClean: culturaPathsOk,
	expectedCulturaPaths: CULTURA_BANNER_PATHS.size,
	badCulturaPaths: bad,
	culturaPaths: [...CULTURA_BANNER_PATHS],
};
const outPath = path.join(root, "rapport-cultura-pr148.json");
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
let offPathsAds = 0;
for (const f of files) {
	const rel = "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/") + "/";
	const relNorm = rel === "//" ? "/" : rel;
	if (CULTURA_BANNER_PATHS.has(relNorm)) continue;
	const h = fs.readFileSync(f, "utf-8");
	if (h.includes("cultura-article-ads")) offPathsAds++;
}
report.culturaAdsOffBannerPaths = offPathsAds;
fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
process.exit(culturaPathsOk !== CULTURA_BANNER_PATHS.size ? 1 : 0);