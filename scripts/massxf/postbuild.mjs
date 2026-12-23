#!/usr/bin/env node
/**
 * @deprecated Phase 1 : ne plus chaîner dans npm run build.
 * Utiliser scripts/build-pipeline.mjs (apply-owner-pilots-dist + apply-search-pagefind-dist après Pagefind).
 * Assets RXM : prebuild/scripts/sync-rxm-public.mjs → public/rxm. Visuel : layouts Astro + verify-rxm-dist.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.join(root, "dist");

function pythonCmd() {
	if (process.env.MASSXF_PYTHON) return process.env.MASSXF_PYTHON;
	return process.platform === "win32" ? "python" : "python3";
}

function run(py, scriptRel, scriptArgs = [], cwd = root) {
	const script = path.join(massxfDir, scriptRel);
	const r = spawnSync(py, [script, ...scriptArgs], {
		cwd,
		stdio: "inherit",
		encoding: "utf-8",
		shell: false,
	});
	if (r.status !== 0) {
		console.error(`postbuild: ${py} ${script} failed (${r.status ?? r.signal})`);
		process.exit(r.status ?? 1);
	}
}

const py = pythonCmd();

/** Pilotes catalogue owner (hors massxf) — conservés. */
run(py, "apply_owner_pilots.py", [dist]);

run(py, "build_assets.py", [], massxfDir);

const assets = path.join(massxfDir, "assets");
const distRxm = path.join(dist, "rxm");
fs.mkdirSync(distRxm, { recursive: true });
for (const f of [
	"rxm-v1.css",
	"rxm-v1.js",
	"rxm-sprite-v1.svg",
	"rxm-hd-v1.css",
	"rxm-fx-v1.css",
	"rxm-zoom-v1.css",
	"rxm-zoom-v1.js",
]) {
	fs.copyFileSync(path.join(assets, f), path.join(distRxm, f));
}
const distHero2 = path.join(distRxm, "hero2");
fs.mkdirSync(distHero2, { recursive: true });
const heroAssets = path.join(assets, "hero2");
if (fs.existsSync(heroAssets)) {
	for (const f of fs.readdirSync(heroAssets)) {
		fs.copyFileSync(path.join(heroAssets, f), path.join(distHero2, f));
	}
}

/**
 * Validation stricte uniquement : pages déjà transformées (meta+body+css) → massxf.py ne modifie pas.
 * Exit 1 si une page reste « laissee » hors allow-left.txt.
 */
const jobs = process.env.MASSXF_JOBS || String(Math.max(4, Math.min(16, os.cpus().length)));
run(py, "massxf.py", [
	"--src",
	dist,
	"--out",
	dist,
	"--strict",
	"--jobs",
	jobs,
	"--report",
	path.join(root, "massxf-rapport.json"),
]);

// Recherche : correctif pagefind (aucune mutation HTML du site)
run(py, "search_postbuild.py", [dist], massxfDir);

console.log("postbuild.mjs: visuel natif Astro — couches HTML catalog_fix/toptraffic/home_* désactivées");