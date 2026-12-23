#!/usr/bin/env node
/**
 * Remplace les pages pilotes catalogue owner (HTML figé) dans dist/.
 * Ex-massxf/postbuild.mjs — aucune transformation visuelle générique.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.resolve(process.argv[2] || path.join(root, "dist"));

const py = process.env.MASSXF_PYTHON || (process.platform === "win32" ? "python" : "python3");
const script = path.join(massxfDir, "apply_owner_pilots.py");
const r = spawnSync(py, [script, dist], { cwd: root, stdio: "inherit", encoding: "utf-8", shell: false });
if (r.status !== 0) {
	console.error(`apply-owner-pilots-dist: ${py} ${script} failed (${r.status ?? r.signal})`);
	process.exit(r.status ?? 1);
}