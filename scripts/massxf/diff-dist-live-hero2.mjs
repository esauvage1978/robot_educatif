#!/usr/bin/env node
/**
 * Compare dist vs live (robot-educatif.info) — ignore prix / dates.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const SITE = "https://robot-educatif.info";

const CORE = [
	"/",
	"/quel-robot-acheter-enfant-8-ans-guide-achat/",
	"/quel-robot-acheter-enfant-10-ans-guide-achat/",
	"/quel-robot-acheter-enfant-12-ans-guide-achat/",
	"/meilleur-robot-programmable-enfant-2026/",
	"/domotique/test-heatzy-pilote-pro-fil-pilote-homey/",
	"/black-friday/",
];

function norm(html) {
	return html
		.replace(/\d{1,2}[/.]\d{1,2}[/.]\d{2,4}/g, "DATE")
		.replace(/\d{1,2}\s+\w+\s+\d{4}/gi, "DATE")
		.replace(/Prix relevé[^<]*/gi, "PRIX")
		.replace(/[€$£]\s*[\d\s,.]+/g, "PRIX")
		.replace(/\s+/g, " ")
		.trim();
}

function fingerprint(html) {
	const h = norm(html);
	const tags = [];
	for (const k of [
		'class="hero2',
		"rh rh--visual",
		"cultura-article-ads",
		"gt-points__list",
		"gt-points__grid",
		"rx-t2",
		"rxm-concl-card",
		"rxm-concl",
	]) {
		tags.push(`${k}:${h.includes(k)}`);
	}
	const hash = [...h].reduce((a, c) => ((a * 31 + c.charCodeAt(0)) >>> 0), 0);
	return { tags: tags.join(" "), hash };
}

async function fetchLive(p) {
	const url = `${SITE}${p === "/" ? "/" : p}?nc=${Date.now()}-${Math.random()}`;
	const r = await fetch(url, {
		headers: {
			"cache-control": "no-cache",
			"user-agent": "robot-educatif-hero2-diff/1.0 (+https://robot-educatif.info)",
		},
	});
	if (!r.ok) throw new Error(`${r.status} ${url}`);
	return r.text();
}

function readDist(p) {
	const rel = p === "/" ? "index.html" : `${p.replace(/^\//, "").replace(/\/$/, "")}/index.html`;
	const f = path.join(dist, rel);
	return fs.readFileSync(f, "utf-8");
}

function pickRandom(list, n) {
	const a = [...list];
	const out = [];
	while (a.length && out.length < n) {
		out.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]);
	}
	return out;
}

const reportPath = path.join(root, "hero2-fix-rapport.json");
let dedupeSlugs = [];
if (fs.existsSync(reportPath)) {
	const rep = JSON.parse(fs.readFileSync(reportPath, "utf-8"));
	if (rep.sample_dedupe) dedupeSlugs = rep.sample_dedupe;
}
if (!dedupeSlugs.length) {
	// fallback: scan dist for pages that had grid (no list)
	function walk(dir, base = "") {
		const out = [];
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const rel = `${base}/${ent.name}`.replace(/\/+/g, "/");
			if (ent.isDirectory()) out.push(...walk(path.join(dir, ent.name), rel));
			else if (ent.name === "index.html") {
				const h = fs.readFileSync(path.join(dir, ent.name), "utf-8");
				if (h.includes("gt-points__grid") && !h.includes('<div class="gt-points__list">'))
					out.push(base ? `${base}/` : "/");
			}
		}
		return out;
	}
	dedupeSlugs = pickRandom(walk(dist).filter((p) => !CORE.includes(p)), 10);
}

const paths = [...new Set([...CORE, ...dedupeSlugs.slice(0, 10)])];

const rows = [];
for (const p of paths) {
	try {
		const [live, local] = await Promise.all([fetchLive(p), Promise.resolve(readDist(p))]);
		const fl = fingerprint(live);
		const fd = fingerprint(local);
		rows.push({
			path: p,
			matchHash: fl.hash === fd.hash,
			live: fl,
			dist: fd,
		});
	} catch (e) {
		rows.push({ path: p, error: String(e.message || e) });
	}
}

const out = path.join(root, "rapport-diff-dist-live-hero2.json");
fs.writeFileSync(out, JSON.stringify({ rows, paths }, null, 2));
for (const r of rows) {
	if (r.error) console.log("ERR", r.path, r.error);
	else
		console.log(
			r.matchHash ? "MATCH" : "DIFF",
			r.path,
			"| live:",
			r.live.tags,
			"| dist:",
			r.dist.tags,
		);
}