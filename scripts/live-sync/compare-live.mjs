#!/usr/bin/env node
/**
 * Compare dist/ vs https://robot-educatif.info (verification only — uses network).
 * COMPARE_LIVE_FULL=1 → all HTML URLs in dist sitemap-0.xml (~3369).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, classifyResidual, equivalentAfterVolatile, flatPath } from "./compare-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const LIMIT = Number(process.env.COMPARE_LIVE_LIMIT || 0);
const FULL = process.env.COMPARE_LIVE_FULL === "1" || process.env.COMPARE_LIVE_FULL === "true";
const CONCURRENCY = Number(process.env.COMPARE_LIVE_CONCURRENCY || 12);
const REPORT = process.env.COMPARE_LIVE_REPORT || path.join(root, "scripts/live-sync/compare-live-report.json");
const DIFF_LIST = process.env.COMPARE_LIVE_DIFF_LIST || path.join(root, "scripts/live-sync/compare-live-diff-paths.json");

function distPath(u) {
	if (u.endsWith(".xml")) return path.join(dist, u.slice(1));
	if (u === "/") return path.join(dist, "index.html");
	return path.join(dist, u.slice(1), "index.html");
}

function urlsFromSitemap() {
	const sm = path.join(dist, "sitemap-0.xml");
	if (!fs.existsSync(sm)) return [];
	return [
		...new Set(
			[...fs.readFileSync(sm, "utf8").matchAll(/<loc>https:\/\/robot-educatif\.info([^<]*)<\/loc>/g)].map((m) => {
				const p = m[1].split("#")[0].split("?")[0];
				return p.endsWith("/") ? p : `${p}/`;
			}),
		),
	].filter((p) => !p.endsWith(".xml"));
}

function sampleUrls(all) {
	if (FULL || LIMIT <= 0) return all;
	return all.slice(0, LIMIT);
}

async function fetchLive(u) {
	const nc = Math.floor(Math.random() * 1e12);
	const url = `${BASE}${u}${u.includes("?") ? "&" : "?"}nc=${nc}`;
	let last = null;
	for (let k = 0; k < 5; k++) {
		const r = await fetch(url, {
			headers: { "Cache-Control": "no-cache", "User-Agent": "robot-educatif-live-sync-compare" },
			redirect: "follow",
		});
		if (r.ok) return Buffer.from(await r.arrayBuffer());
		last = `HTTP ${r.status}`;
		if (r.status !== 503 && r.status !== 429) break;
		await new Promise((res) => setTimeout(res, 800 * (k + 1)));
	}
	throw new Error(last || "fetch failed");
}

async function pool(items, n, fn) {
	let i = 0;
	const workers = Array.from({ length: n }, async () => {
		for (;;) {
			const idx = i++;
			if (idx >= items.length) break;
			await fn(items[idx], idx);
		}
	});
	await Promise.all(workers);
}

const urls = sampleUrls(urlsFromSitemap());
const results = [];
let done = 0;

await pool(urls, CONCURRENCY, async (u) => {
	const localPath = distPath(u);
	if (!fs.existsSync(localPath)) {
		results.push({ u, status: "missing_local", cause: "no dist file" });
		done++;
		if (done % 200 === 0) console.error(`compare: ${done}/${urls.length}`);
		return;
	}
	try {
		const [live, loc] = await Promise.all([fetchLive(u), fs.promises.readFile(localPath)]);
		const verdict = classifyResidual(loc, live, u);
		results.push({
			u,
			status: verdict.status,
			cause: verdict.cause,
			flat: flatPath(u),
			localKb: Math.round(loc.length / 1024),
			liveKb: Math.round(live.length / 1024),
			deltaKb: Math.round((loc.length - live.length) / 1024),
		});
	} catch (e) {
		results.push({ u, status: "error", cause: String(e).slice(0, 120), flat: flatPath(u) });
	}
	done++;
	if (done % 200 === 0) console.error(`compare: ${done}/${urls.length}`);
});

results.sort((a, b) => a.u.localeCompare(b.u));

const ok = results.filter((r) => r.status === "ok").length;
const diff = results.filter((r) => r.status === "diff").length;
const missing = results.filter((r) => r.status === "missing_local").length;
const errors = results.filter((r) => r.status === "error").length;

const byCause = {};
for (const r of results.filter((r) => r.cause && r.status === "diff")) {
	const c = r.cause.split(", ")[0];
	byCause[c] = (byCause[c] || 0) + 1;
}

const summary = { total: results.length, ok, diff, missing_local: missing, errors };
const report = { summary, byCause, rows: results };
fs.writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);

const needFull = results
	.filter((r) => r.status === "diff" || r.status === "missing_local")
	.map((r) => ({ path: r.u, flat: r.flat || flatPath(r.u), status: r.status, cause: r.cause }));
fs.writeFileSync(DIFF_LIST, `${JSON.stringify({ generatedAt: new Date().toISOString(), paths: needFull }, null, 2)}\n`);

console.log(JSON.stringify(summary, null, 2));
console.log("byCause", byCause);
if (!FULL && !LIMIT) console.error("Hint: COMPARE_LIVE_FULL=1 for entire sitemap");
if (summary.diff + summary.missing_local + summary.errors) process.exit(1);