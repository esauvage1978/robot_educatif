#!/usr/bin/env node
/**
 * Post-build live-sync: schema, SEO fusion relink, seo-groupe, Amazon v3 pin.
 * Runs on dist/ after massxf postbuild (HTML final).
 */
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const liveSync = path.join(root, "scripts", "live-sync");
const dist = path.join(root, "dist");
const ref = path.join(liveSync, "reference");

function py(script, args = []) {
	const cmd = process.env.LIVE_SYNC_PYTHON || (process.platform === "win32" ? "python" : "python3");
	const env = { ...process.env };
	const req = path.join(liveSync, "requirements.txt");
	if (!process.env.LIVE_SYNC_SKIP_PIP) {
		spawnSync(cmd, ["-m", "pip", "install", "-q", "-r", req], { cwd: root, stdio: "inherit" });
	}
	const r = spawnSync(cmd, [path.join(liveSync, script), ...args], {
		cwd: root,
		stdio: "inherit",
		env,
	});
	if (r.status !== 0) process.exit(r.status ?? 1);
}

function sha256File(f) {
	return createHash("sha256").update(fs.readFileSync(f)).digest("hex");
}

function pinFile(rel, expectedSha) {
	const src = path.join(ref, rel);
	const dest = path.join(dist, rel);
	if (!fs.existsSync(src)) {
		console.error(`live-sync: missing reference ${rel}`);
		process.exit(1);
	}
	const got = sha256File(src);
	if (expectedSha && got !== expectedSha) {
		console.error(`live-sync: reference ${rel} sha ${got} != ${expectedSha}`);
		process.exit(1);
	}
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.copyFileSync(src, dest);
	console.log(`live-sync: pinned dist/${rel} (${got.slice(0, 8)}…)`);
}

if (!fs.existsSync(dist)) {
	console.error("live-sync: dist/ missing — run npm run build:site && massxf first");
	process.exit(1);
}

console.log("live-sync: seo fusion relink…");
py("seo-relink-domotique.py", [dist]);

console.log("live-sync: seo-groupe…");
py("apply_seo_groupe.py", [dist]);

console.log("live-sync: apply committed live-import HTML…");
py("apply_imported_html_parity.py", [dist]);

console.log("live-sync: inject US Amazon prices on /en/…");
{
	const inject = path.join(root, "scripts", "inject-us-amazon-prices-dist.mjs");
	const r = spawnSync(process.execPath, [inject, dist], { cwd: root, stdio: "inherit" });
	if (r.status !== 0) process.exit(r.status ?? 1);
}

console.log("live-sync: prune category hubs 404 on live…");
{
	const prune = path.join(liveSync, "prune-live-404-categories.mjs");
	const r = spawnSync(process.execPath, [prune], { cwd: root, stdio: "inherit" });
	if (r.status !== 0) process.exit(r.status ?? 1);
}

{
	const dest = path.join(dist, "go-table.php");
	const src = path.join(ref, "go-table.php.live");
	const expected = "797a0902ebf447fadbfdaab3e3533472893f7211ce05a4d08db497de5deb52e2";
	if (fs.existsSync(dest) && fs.existsSync(src)) {
		const got = sha256File(dest);
		if (got !== expected) {
			console.log("live-sync: go-table.php drift after go-links — applying live reference (cumulative ids differ)");
			fs.copyFileSync(src, dest);
		} else {
			console.log("live-sync: go-table.php matches live reference");
		}
	}
}

console.log("live-sync: pin rxm CSS (points-mobile-v1)…");
for (const [rel, sha] of [
	["rxm/rxm-v1.css", "6f76555144dffc375f2199d8820d3ab6b6650307e2252afd8c5bf0d70344b7be"],
	["rxm/rxm-hd-v1.css", "1601ab0561f7967432f5630965c142adc8e4189c33f708e47084832039bfa7e0"],
]) {
	const src = path.join(ref, path.basename(rel));
	const got = sha256File(src);
	if (got !== sha) {
		console.error(`live-sync: ${rel} reference sha ${got}`);
		process.exit(1);
	}
	const dest = path.join(dist, rel);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.copyFileSync(src, dest);
}

console.log("live-sync: committed sitemap + robots (live parity, minus PDF 404s)…");
{
	const r = spawnSync(process.execPath, [path.join(liveSync, "apply-committed-sitemap.mjs")], {
		cwd: root,
		stdio: "inherit",
	});
	if (r.status !== 0) process.exit(r.status ?? 1);
}

console.log("live-sync: schema-maillage…");
py("schema_on_dist.py", [dist]);

console.log("live-sync: check Product JSON-LD…");
{
	const r = spawnSync(process.execPath, [path.join(root, "scripts", "check-product-jsonld.mjs"), dist], {
		cwd: root,
		stdio: "inherit",
	});
	if (r.status !== 0) process.exit(r.status ?? 1);
}

console.log("live-sync: done");