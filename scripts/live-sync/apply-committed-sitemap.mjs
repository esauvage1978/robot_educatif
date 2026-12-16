#!/usr/bin/env node
/**
 * Copy committed live sitemap + robots into dist/ (offline). PDF 404 entries already omitted in source.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const srcDir = path.join(root, "src/content/live-import/sitemap");

const FILES = ["sitemap-0.xml", "sitemap-index.xml", "robots.txt"];

function sha(f) {
	return createHash("sha256").update(fs.readFileSync(f)).digest("hex");
}

if (!fs.existsSync(dist)) {
	console.error("apply-committed-sitemap: dist/ missing");
	process.exit(1);
}

const applied = [];
for (const name of FILES) {
	const src = path.join(srcDir, name);
	const dest = path.join(dist, name);
	if (!fs.existsSync(src)) {
		console.error(`apply-committed-sitemap: missing ${src}`);
		process.exit(1);
	}
	fs.copyFileSync(src, dest);
	applied.push({ file: name, sha256: sha(dest).slice(0, 16) });
}

const locs = (fs.readFileSync(path.join(dist, "sitemap-0.xml"), "utf8").match(/<loc>/g) || []).length;
console.log(JSON.stringify({ applied, sitemap0Locs: locs }, null, 2));