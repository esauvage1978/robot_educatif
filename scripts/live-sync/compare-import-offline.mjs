#!/usr/bin/env node
/** Compare dist HTML to committed live-import/full snapshots (no network). */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { equivalentAfterVolatile, pathFromFlat } from "./compare-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const fullDir = path.join(root, "src/content/live-import/full");

function distPath(p) {
	if (p === "/") return path.join(dist, "index.html");
	return path.join(dist, p.slice(1), "index.html");
}

function readGz(f) {
	return zlib.gunzipSync(fs.readFileSync(f)).toString("utf8");
}

let ok = 0;
let diff = 0;
let missing = 0;
const bad = [];

for (const name of fs.readdirSync(fullDir)) {
	if (!name.endsWith(".html.gz")) continue;
	const fl = name.slice(0, -".html.gz".length);
	const p = pathFromFlat(fl);
	const f = distPath(p);
	const live = readGz(path.join(fullDir, name));
	if (!fs.existsSync(f)) {
		missing++;
		bad.push({ p, why: "missing dist" });
		continue;
	}
	const loc = fs.readFileSync(f, "utf8");
	if (equivalentAfterVolatile(loc, live)) ok++;
	else {
		diff++;
		if (bad.length < 20) bad.push({ p, why: "diff" });
	}
}

const summary = { fullSnapshots: ok + diff + missing, ok, diff, missing };
console.log(JSON.stringify(summary, null, 2));
if (diff + missing) process.exit(1);