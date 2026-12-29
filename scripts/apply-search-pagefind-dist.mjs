#!/usr/bin/env node
/**
 * Correctif Pagefind (rx-search dans pagefind-ui.js + rx-search-images.json).
 * À lancer une seule fois après la dernière indexation Pagefind, sans réécrire le HTML du site.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.resolve(process.argv[2] || path.join(root, "dist"));

const py = process.env.MASSXF_PYTHON || (process.platform === "win32" ? "python" : "python3");
const script = path.join(massxfDir, "search_postbuild.py");
const r = spawnSync(py, [script, dist], { cwd: massxfDir, stdio: "inherit", encoding: "utf-8", shell: false });
if (r.status !== 0) {
	console.error(`apply-search-pagefind-dist: ${py} ${script} failed (${r.status ?? r.signal})`);
	process.exit(r.status ?? 1);
}