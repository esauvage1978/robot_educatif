#!/usr/bin/env node
/**
 * Compare dist/ vs live site on a representative URL sample. Ignores ?nc= and minor timestamp diffs.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const BASE = "https://robot-educatif.info";

const SAMPLE = [
	"/",
	"/domotique/rubrique/esp32/",
	"/nl/smart-home/",
	"/domotique/debuter-domotique-par-ou-commencer/",
	"/en/",
	"/uk/",
	"/ca/",
	"/de/",
	"/es/",
	"/it/",
	"/nl/",
	"/robot-enfant-4-ans/",
	"/domotique/test-homey-pro-deballage-installation/",
	"/en/smart-home/getting-started/",
	"/uk/smart-home/error/shelly-overpower/",
	"/blog/",
	"/partenariat/",
	"/sitemap-0.xml",
];

function stripNoise(html) {
	return html
		.replace(/\?nc=\d+/g, "")
		.replace(/<lastmod>[^<]+<\/lastmod>/g, "<lastmod></lastmod>")
		.replace(/<!-- [a-f0-9]{16} -->/g, "");
}

function distPath(u) {
	if (u === "/sitemap-0.xml") return path.join(dist, "sitemap-0.xml");
	if (u === "/") return path.join(dist, "index.html");
	return path.join(dist, u.slice(1), "index.html");
}

async function fetchLive(u) {
	const nc = Math.floor(Math.random() * 1e12);
	const url = u === "/sitemap-0.xml" ? `${BASE}/sitemap-0.xml?nc=${nc}` : `${BASE}${u}?nc=${nc}`;
	const r = await fetch(url, {
		headers: { "Cache-Control": "no-cache", "User-Agent": "robot-educatif-live-sync-compare" },
		redirect: "follow",
	});
	if (!r.ok) throw new Error(`${url} HTTP ${r.status}`);
	return Buffer.from(await r.arrayBuffer());
}

const langs = ["fr", "en", "uk", "ca", "de", "es", "it", "nl"];
for (const lang of langs) {
	if (lang === "fr") continue;
	SAMPLE.push(lang === "en" ? "/en/blog/" : `/${lang}/blog/`);
}
while (SAMPLE.length < 60) {
	SAMPLE.push(`/categorie/mbot/`);
	break;
}

const results = [];
for (const u of [...new Set(SAMPLE)].slice(0, 65)) {
	const local = distPath(u);
	if (!fs.existsSync(local)) {
		results.push({ u, status: "missing_local" });
		continue;
	}
	try {
		const live = await fetchLive(u);
		const loc = fs.readFileSync(local);
		const a = stripNoise(loc.toString("utf8", 0, Math.min(loc.length, 500000)));
		const b = stripNoise(live.toString("utf8", 0, Math.min(live.length, 500000)));
		const ok = createHash("sha256").update(a).digest("hex") === createHash("sha256").update(b).digest("hex");
		results.push({ u, status: ok ? "ok" : "diff", local: loc.length, live: live.length });
	} catch (e) {
		results.push({ u, status: "error", error: String(e) });
	}
}

const bad = results.filter((r) => r.status !== "ok");
console.log(JSON.stringify({ total: results.length, ok: results.length - bad.length, bad }, null, 2));
if (bad.length) process.exit(1);