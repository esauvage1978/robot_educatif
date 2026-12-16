#!/usr/bin/env node
/**
 * Manual: fetch full live HTML for paths in compare-live-diff-paths.json → live-import/full/*.html.gz
 * Updates manifest.json fullDocumentPaths.
 */
import { createGzip } from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { BASE, flatPath } from "./compare-lib.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const IMPORT_DIR = path.join(ROOT, "src", "content", "live-import");
const FULL_DIR = path.join(IMPORT_DIR, "full");
const DIFF_LIST = path.join(ROOT, "scripts/live-sync/compare-live-diff-paths.json");
const CONCURRENCY = Number(process.env.IMPORT_CONCURRENCY || 20);

async function fetchHtml(url) {
	const u = `${BASE}${url}${url.includes("?") ? "&" : "?"}nc=${Date.now()}`;
	const r = await fetch(u, {
		headers: { "Cache-Control": "no-cache", "User-Agent": "robot-educatif-live-import-full/1.0" },
		redirect: "follow",
	});
	if (!r.ok) throw new Error(`HTTP ${r.status}`);
	return r.text();
}

async function writeGz(file, text) {
	await fs.promises.mkdir(path.dirname(file), { recursive: true });
	const gz = createGzip({ level: 9 });
	await pipeline(Readable.from([text], { encoding: "utf8" }), gz, fs.createWriteStream(file));
}

async function pool(items, n, fn) {
	let i = 0;
	await Promise.all(
		Array.from({ length: n }, async () => {
			for (;;) {
				const idx = i++;
				if (idx >= items.length) break;
				await fn(items[idx], idx);
			}
		}),
	);
}

async function main() {
	if (!fs.existsSync(DIFF_LIST)) {
		console.error("Run COMPARE_LIVE_FULL=1 npm run compare:live first");
		process.exit(1);
	}
	const { paths } = JSON.parse(fs.readFileSync(DIFF_LIST, "utf8"));
	const unique = [...new Map(paths.map((p) => [p.path, p])).values()];
	let imported = 0;
	let failed = 0;
	let bytes = 0;

	await pool(unique, CONCURRENCY, async (row, idx) => {
		const p = row.path;
		const fl = row.flat || flatPath(p);
		try {
			const html = await fetchHtml(p);
			const out = path.join(FULL_DIR, `${fl}.html.gz`);
			await writeGz(out, html);
			imported++;
			bytes += Buffer.byteLength(html, "utf8");
			if ((idx + 1) % 100 === 0) console.error(`import-full: ${idx + 1}/${unique.length}`);
		} catch (e) {
			failed++;
			console.error("import-full fail", p, String(e).slice(0, 80));
		}
	});

	const fullPaths = fs
		.readdirSync(FULL_DIR)
		.filter((f) => f.endsWith(".html.gz"))
		.map((f) => {
			const fl = f.slice(0, -".html.gz".length);
			if (fl === "home") return "/";
			return `/${fl.replace(/__/g, "/")}/`;
		})
		.sort();

	const manifestPath = path.join(IMPORT_DIR, "manifest.json");
	let manifest = {};
	if (fs.existsSync(manifestPath)) manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
	manifest.fullDocumentPaths = fullPaths;
	manifest.fullImportAt = new Date().toISOString();
	manifest.fullCounts = { files: fullPaths.length, lastBatchImported: imported, lastBatchFailed: failed };
	fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

	let maxFile = 0;
	for (const f of fs.readdirSync(FULL_DIR)) {
		maxFile = Math.max(maxFile, fs.statSync(path.join(FULL_DIR, f)).size);
	}

	console.log(
		JSON.stringify(
			{
				imported,
				failed,
				totalFullFiles: fullPaths.length,
				uncompressedBytesThisBatch: bytes,
				maxFileBytes: maxFile,
			},
			null,
			2,
		),
	);
	if (maxFile > 50 * 1024 * 1024) process.exit(1);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});