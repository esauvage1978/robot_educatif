#!/usr/bin/env node
/**
 * Compare dist/ vs https://robot-educatif.info — ~200 URLs, classify residual diffs.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const BASE = "https://robot-educatif.info";
const LIMIT = Number(process.env.COMPARE_LIVE_LIMIT || 200);
const REPORT = process.env.COMPARE_LIVE_REPORT || path.join(root, "scripts/live-sync/compare-live-report.json");

const HUBS = [
	"/domotique/rubrique/esp32/",
	"/domotique/rubrique/robots-aspirateurs/",
	"/domotique/rubrique/home-assistant/",
	"/domotique/rubrique/guides-achat/",
	"/domotique/rubrique/debuter/",
	"/categorie/mbot/",
	"/en/smart-home/esp32-projects/",
	"/uk/smart-home/esp32-projects/",
	"/de/smart-home/",
	"/nl/smart-home/",
	"/nl/smart-home/esp32-projects/",
];

function stripNoise(html) {
	return html
		.replace(/\?nc=\d+/g, "")
		.replace(/<lastmod>[^<]+<\/lastmod>/g, "<lastmod></lastmod>")
		.replace(/<!-- [a-f0-9]{8,16} -->/g, "")
		.replace(/<meta name="generator" content="[^"]*">/g, "")
		.replace(/dateModified":"[^"]+"/g, 'dateModified":""')
		.replace(/<time datetime="[^"]+"/g, '<time datetime=""')
		.replace(/\s+/g, " ");
}

function distPath(u) {
	if (u.endsWith(".xml")) return path.join(dist, u.slice(1));
	if (u === "/") return path.join(dist, "index.html");
	return path.join(dist, u.slice(1), "index.html");
}

function sampleFromSitemap() {
	const sm = path.join(dist, "sitemap-0.xml");
	if (!fs.existsSync(sm)) return [];
	const urls = [...fs.readFileSync(sm, "utf8").matchAll(/<loc>https:\/\/robot-educatif\.info([^<]*)<\/loc>/g)].map(
		(m) => m[1],
	);
	const byLang = { fr: [], en: [], uk: [], ca: [], de: [], es: [], it: [], nl: [] };
	for (const p of urls) {
		if (p === "/" || p.startsWith("/domotique/") || p.startsWith("/categorie/") || (!p.match(/^\/(en|uk|ca|de|es|it|nl)\//) && !p.startsWith("/blog"))) {
			byLang.fr.push(p);
		} else if (p.startsWith("/en/")) byLang.en.push(p);
		else if (p.startsWith("/uk/")) byLang.uk.push(p);
		else if (p.startsWith("/ca/")) byLang.ca.push(p);
		else if (p.startsWith("/de/")) byLang.de.push(p);
		else if (p.startsWith("/es/")) byLang.es.push(p);
		else if (p.startsWith("/it/")) byLang.it.push(p);
		else if (p.startsWith("/nl/")) byLang.nl.push(p);
	}
	const perLang = Math.max(8, Math.floor((LIMIT - HUBS.length - 10) / 8));
	const pick = (arr, n) => {
		const step = Math.max(1, Math.floor(arr.length / n));
		const out = [];
		for (let i = 0; i < arr.length && out.length < n; i += step) out.push(arr[i]);
		return out;
	};
	const out = ["/", "/en/", "/uk/", "/blog/", "/sitemap-0.xml", ...HUBS];
	for (const lang of Object.keys(byLang)) out.push(...pick(byLang[lang], perLang));
	return [...new Set(out)].slice(0, LIMIT);
}

async function fetchLive(u) {
	const nc = Math.floor(Math.random() * 1e12);
	const url = u.includes(".xml") ? `${BASE}${u}?nc=${nc}` : `${BASE}${u}?nc=${nc}`;
	const r = await fetch(url, {
		headers: { "Cache-Control": "no-cache", "User-Agent": "robot-educatif-live-sync-compare" },
		redirect: "follow",
	});
	if (!r.ok) throw new Error(`HTTP ${r.status}`);
	return Buffer.from(await r.arrayBuffer());
}

function classify(local, live, u) {
	const loc = typeof local === "string" ? local : local.toString("utf8");
	const liv = typeof live === "string" ? live : live.toString("utf8");
	const ls = stripNoise(loc);
	const lv = stripNoise(liv);
	if (createHash("sha256").update(ls).digest("hex") === createHash("sha256").update(lv).digest("hex")) {
		return { status: "ok", cause: null };
	}
	const rawL = loc;
	const rawV = liv;
	const delta = rawL.length - rawV.length;
	const causes = [];
	if (/rubrique-hub-page|main\.rh/.test(rawL) && /guide-tpl--refonte|gt-wrap/.test(rawV)) {
		causes.push("rubrique_template_mismatch");
	}
	if (rawL.includes("/go/az-gb-25c2c071a9") && rawV.includes("/go/az-gb-66bbcf27c4")) {
		causes.push("amazon_go_id_v3");
	}
	if (Math.abs(delta) < 4096) {
		if (rawL.match(/hreflang/)?.length !== rawV.match(/hreflang/)?.length) causes.push("hreflang_head");
		if (rawL.match(/<meta name="description"/)?.length !== rawV.match(/<meta name="description"/)?.length)
			causes.push("meta_description");
		if (rawL.includes("rxm-hd-v1") !== rawV.includes("rxm-hd-v1")) causes.push("rxm_css_bundle");
		const sl = (rawL.match(/<style>/g) || []).length;
		const sv = (rawV.match(/<style>/g) || []).length;
		if (sl !== sv) causes.push("inline_style_block_count");
		if (causes.length === 0) causes.push("residual_head_or_body_whitespace");
	}
	if (delta > 20000) causes.push("large_body_or_section_missing");
	if (u.startsWith("/categorie/") && rawV.length < 500) causes.push("live_404_dist_only");
	if (causes.length === 0) causes.push("content_or_layout_drift");
	return { status: "diff", cause: causes.join(", "), delta };
}

const urls = sampleFromSitemap();
const results = [];
let ok = 0;
for (const u of urls) {
	const localPath = distPath(u);
	if (!fs.existsSync(localPath)) {
		results.push({ u, status: "missing_local", cause: "no dist file" });
		continue;
	}
	try {
		const live = await fetchLive(u);
		const loc = fs.readFileSync(localPath);
		const verdict = classify(loc, live, u);
		if (verdict.status === "ok") ok++;
		results.push({
			u,
			status: verdict.status,
			cause: verdict.cause,
			localKb: Math.round(loc.length / 1024),
			liveKb: Math.round(live.length / 1024),
			deltaKb: Math.round((loc.length - live.length) / 1024),
		});
	} catch (e) {
		results.push({ u, status: "error", cause: String(e).slice(0, 120) });
	}
}

const summary = { total: results.length, ok, diff: results.filter((r) => r.status === "diff").length };
const byCause = {};
for (const r of results.filter((r) => r.cause && r.status === "diff")) {
	const c = r.cause.split(", ")[0];
	byCause[c] = (byCause[c] || 0) + 1;
}
const report = { summary, byCause, rows: results };
fs.writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
console.log("byCause", byCause);
console.table(results.filter((r) => r.status !== "ok").slice(0, 40));
if (summary.diff) process.exit(1);