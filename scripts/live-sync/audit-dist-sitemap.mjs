#!/usr/bin/env node
/**
 * Audit dist HTML vs live sitemap + live 404 for dist-only pages. Verification (network).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, flatPath } from "./compare-lib.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const REPORT = path.join(root, "scripts/live-sync/audit-dist-sitemap-report.json");
const CONCURRENCY = 16;

function urlsFromSitemap() {
	const sm = path.join(dist, "sitemap-0.xml");
	const xml = fs.readFileSync(sm, "utf8");
	return new Set(
		[...xml.matchAll(/<loc>https:\/\/robot-educatif\.info([^<]*)<\/loc>/g)].map((m) => {
			const p = m[1].split("#")[0].split("?")[0];
			return p.endsWith("/") ? p : `${p}/`;
		}),
	);
}

function allDistHtmlPaths() {
	const out = [];
	function walk(dir, prefix) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const full = path.join(dir, ent.name);
			if (ent.isDirectory()) walk(full, `${prefix}/${ent.name}`);
			else if (ent.name === "index.html") {
				const p = prefix === "" ? "/" : `${prefix}/`;
				out.push(p);
			}
		}
	}
	walk(dist, "");
	return out;
}

async function headStatus(u) {
	try {
		const r = await fetch(`${BASE}${u}`, { method: "HEAD", redirect: "follow" });
		return r.status;
	} catch {
		return 0;
	}
}

async function pool(items, fn) {
	let i = 0;
	await Promise.all(
		Array.from({ length: CONCURRENCY }, async () => {
			for (;;) {
				const n = i++;
				if (n >= items.length) break;
				await fn(items[n]);
			}
		}),
	);
}

const sitemap = urlsFromSitemap();
const distPages = allDistHtmlPaths().filter((p) => !p.includes("/pagefind/") && !p.startsWith("/_astro/"));

const missingInDist = [...sitemap].filter((u) => {
	if (u.endsWith(".xml")) return false;
	const f = u === "/" ? path.join(dist, "index.html") : path.join(dist, u.slice(1), "index.html");
	return !fs.existsSync(f);
});

const distNotInSitemap = distPages.filter((p) => !sitemap.has(p) && p !== "/404/" && !p.includes("go-legacy"));

const live404 = [];
await pool(distNotInSitemap, async (p) => {
	const st = await headStatus(p);
	if (st === 404) live404.push({ path: p, flat: flatPath(p) });
});

const report = {
	sitemapUrls: sitemap.size,
	distHtmlPages: distPages.length,
	missingInDist,
	distNotInSitemapCount: distNotInSitemap.length,
	live404DistOnly: live404,
};
fs.writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ ...report, missingInDist: missingInDist.length, live404: live404.length }, null, 2));