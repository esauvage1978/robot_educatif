#!/usr/bin/env node
/**
 * Compare structural markers: dist vs hero2-fix reference zip (132 pages).
 * Allowed diff: price/date/rating text only (markers must match).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const zipPath =
	process.env.HERO2_ZIP ||
	path.join(
		"/cursor/stores/bc-855c6b3e-d70e-5538-914b-633d4dab239b/hero2-zip-scripts/hero2-fix-20261208.zip",
	);
const refDir = path.join(root, ".hero2-zip-ref");

function bodyHtml(h) {
	const i = h.lastIndexOf("</style>");
	return i >= 0 ? h.slice(i) : h;
}

function markers(h) {
	const b = bodyHtml(h);
	return {
		hero_h2_in: b.includes("h2-in") || /class="hero2/.test(b),
		cultura_dom:
			b.includes("data-cultura-article-ads") ||
			b.includes('<div class="cultura-article-ads'),
		gt_points_list: (b.match(/<div class="gt-points__list"/g) || []).length,
		rxm_concl: b.includes("rxm-concl"),
		rx_t2: (b.match(/class="rtable rx-t2"/g) || []).length,
		comparison_container: b.includes("comparison-container"),
		gsc_intent_table: b.includes("gsc-intent-table"),
		brand_logo: b.includes("brand--logo-official"),
		fx_css: h.includes("/rxm/rxm-fx-v1.css"),
		go: [...new Set([...h.matchAll(/href="(\/go\/[^"]+)"/g)].map((m) => m[1]))].sort(),
	};
}

function eq(a, b) {
	return JSON.stringify(a) === JSON.stringify(b);
}

if (!fs.existsSync(refDir)) {
	fs.mkdirSync(refDir, { recursive: true });
	execSync(`unzip -q -o ${JSON.stringify(zipPath)} -d ${JSON.stringify(refDir)}`, {
		stdio: "inherit",
	});
}

const list = [];
function walkRef(dir, base = "") {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const rel = base ? `${base}/${ent.name}` : ent.name;
		if (ent.isDirectory()) walkRef(path.join(dir, ent.name), rel);
		else if (ent.name === "index.html") list.push(`${rel.slice(0, -"/index.html".length)}/`);
	}
}
walkRef(refDir);

let match = 0;
const bad = [];
for (const rel of list.sort()) {
	const zipFile = path.join(refDir, rel, "index.html");
	const distFile = path.join(dist, rel, "index.html");
	if (!fs.existsSync(distFile)) {
		bad.push({ rel, err: "missing dist" });
		continue;
	}
	const mz = markers(fs.readFileSync(zipFile, "utf-8"));
	const md = markers(fs.readFileSync(distFile, "utf-8"));
	if (eq(mz, md)) match++;
	else bad.push({ rel, zip: mz, dist: md });
}

const out = { total: list.length, match, bad: bad.slice(0, 30) };
fs.writeFileSync(path.join(root, "rapport-cmp-zip-markers.json"), JSON.stringify(out, null, 2));
console.log(`markers match ${match}/${list.length}`);
for (const b of bad.slice(0, 15)) {
	if (b.err) console.log("MISSING", b.rel);
	else
		console.log(
			"DIFF",
			b.rel,
			JSON.stringify(
				Object.fromEntries(
					Object.keys(b.zip).filter((k) => !eq(b.zip[k], b.dist[k])).map((k) => [
						k,
						{ zip: b.zip[k], dist: b.dist[k] },
					]),
				),
			),
		);
}
process.exit(match === list.length ? 0 : 1);