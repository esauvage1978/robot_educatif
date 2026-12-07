#!/usr/bin/env node
/**
 * Postbuild massxf : pilotes owner, assets rxm, transformation HTML in-place.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.join(root, "dist");

function run(cmd, args, cwd = root) {
	const r = spawnSync(cmd, args, { cwd, stdio: "inherit", encoding: "utf-8" });
	if (r.status !== 0) {
		console.error(`postbuild: ${cmd} ${args.join(" ")} failed (${r.status})`);
		process.exit(r.status ?? 1);
	}
}

run("python3", [path.join(massxfDir, "apply_owner_pilots.py"), dist]);

run("python3", [path.join(massxfDir, "build_assets.py")], massxfDir);

const assets = path.join(massxfDir, "assets");
const distRxm = path.join(dist, "rxm");
fs.mkdirSync(distRxm, { recursive: true });
for (const f of ["rxm-v1.css", "rxm-v1.js", "rxm-sprite-v1.svg"]) {
	fs.copyFileSync(path.join(assets, f), path.join(distRxm, f));
}

const jobs =
	process.env.MASSXF_JOBS ||
	String(Math.max(4, Math.min(16, os.cpus().length)));
run("python3", [
	path.join(massxfDir, "massxf.py"),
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
