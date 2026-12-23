#!/usr/bin/env node
/**
 * Construit les assets RXM (build_assets.py) et les copie dans public/rxm pour dev + build Astro.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "scripts", "massxf", "assets");
const dest = path.join(root, "public", "rxm");

const py = process.platform === "win32" ? "python" : "python3";
const r = spawnSync(py, [path.join(root, "scripts", "massxf", "build_assets.py")], {
	cwd: root,
	stdio: "inherit",
});
if (r.status !== 0) process.exit(r.status ?? 1);

fs.mkdirSync(dest, { recursive: true });
const files = [
	"rxm-v1.css",
	"rxm-v1.js",
	"rxm-sprite-v1.svg",
	"rxm-hd-v1.css",
	"rxm-fx-v1.css",
	"rxm-zoom-v1.css",
	"rxm-zoom-v1.js",
];
for (const f of files) {
	fs.copyFileSync(path.join(assets, f), path.join(dest, f));
}
const heroSrc = path.join(assets, "hero2");
const heroDest = path.join(dest, "hero2");
if (fs.existsSync(heroSrc)) {
	fs.mkdirSync(heroDest, { recursive: true });
	for (const f of fs.readdirSync(heroSrc)) {
		fs.copyFileSync(path.join(heroSrc, f), path.join(heroDest, f));
	}
}
console.log("sync-rxm-public:", dest, `(${files.length} fichiers)`);