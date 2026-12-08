#!/usr/bin/env node
/**
 * Postbuild massxf : pilotes owner, assets rxm, transformation HTML in-place.
 * Appelé explicitement par npm run build (pas le lifecycle npm postbuild).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.join(root, "dist");

/** Windows GMKtec : `python` (3.12) ; Linux/CI : `python3`. */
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
run(py, "apply_owner_pilots.py", [dist]);
run(py, "build_assets.py", [], massxfDir);

const assets = path.join(massxfDir, "assets");
const distRxm = path.join(dist, "rxm");
fs.mkdirSync(distRxm, { recursive: true });
for (const f of ["rxm-v1.css", "rxm-v1.js", "rxm-sprite-v1.svg", "rxm-hd-v1.css", "rxm-fx-v1.css"]) {
	const srcPath = fs.existsSync(path.join(assets, f))
		? path.join(assets, f)
		: path.join(root, "public", "rxm", f);
	if (!fs.existsSync(srcPath)) continue;
	fs.copyFileSync(srcPath, path.join(distRxm, f));
}
const hero2Pub = path.join(root, "public", "rxm", "hero2");
const hero2Dist = path.join(distRxm, "hero2");
if (fs.existsSync(hero2Pub)) {
	fs.mkdirSync(hero2Dist, { recursive: true });
	for (const name of fs.readdirSync(hero2Pub)) {
		fs.copyFileSync(path.join(hero2Pub, name), path.join(hero2Dist, name));
	}
}

const jobs =
	process.env.MASSXF_JOBS ||
	String(Math.max(4, Math.min(16, os.cpus().length)));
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

run(py, "hero2_fix_postbuild.py", [dist], massxfDir);
run(py, "run_page_overrides.py", [dist], massxfDir);
run(py, "header_cultura_postbuild.py", [dist], massxfDir);
run(py, "hero2_home_postbuild.py", [dist], massxfDir);