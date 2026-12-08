#!/usr/bin/env node
/**
 * Vérifs bloquantes post-build (résumé pass/fail).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CULTURA_BANNER_PATHS } from "../../src/lib/culturaBannerPaths.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const page12 = path.join(
	dist,
	"quel-robot-acheter-enfant-12-ans-guide-achat/index.html",
);

const checks = [];

function run(name, fn) {
	try {
		const detail = fn();
		checks.push({ name, ok: true, detail });
	} catch (e) {
		checks.push({ name, ok: false, detail: String(e.message || e) });
	}
}

run("dist/12ans: az-fr-10aa727b99 absent", () => {
	const h = fs.readFileSync(page12, "utf-8");
	if (h.includes("/go/az-fr-10aa727b99/")) throw new Error("encore présent");
	return "ok";
});

run("dist/12ans: mBot2 -> 1aa86e758c", () => {
	const h = fs.readFileSync(page12, "utf-8");
	if (!h.includes("/go/az-fr-1aa86e758c/")) throw new Error("slug mBot2 manquant");
	return `count ${(h.match(/\/go\/az-fr-1aa86e758c\//g) || []).length}`;
});

run("dist: ancres mBot2 -> 10aa727b99", () => {
	const bad = [];
	const anchorRe =
		/<a\b[^>]*href="\/go\/az-fr-10aa727b99\/"[^>]*>([\s\S]*?)<\/a>/gi;
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "rxm" || ent.name === "_astro" || ent.name === "pagefind") continue;
				walk(p);
			} else if (ent.name === "index.html") {
				const h = fs.readFileSync(p, "utf-8");
				let m;
				anchorRe.lastIndex = 0;
				while ((m = anchorRe.exec(h))) {
					const text = m[1].replace(/<[^>]+>/g, "").trim();
					if (/mBot\s*2/i.test(text) || /fiche Amazon mBot2/i.test(text)) {
						bad.push(`${path.relative(dist, p)}: « ${text.slice(0, 40)} »`);
					}
				}
			}
		}
	}
	walk(dist);
	if (bad.length) throw new Error(bad.slice(0, 10).join("; "));
	return "0 ancre";
});

run("hook 12 ans (assertions dist)", () => {
	const h = fs.readFileSync(page12, "utf-8");
	if (h.includes("/go/az-fr-10aa727b99/")) throw new Error("CyberPi slug");
	const n = (h.match(/\/go\/az-fr-1aa86e758c\//g) || []).length;
	if (n < 3) throw new Error(`mBot2 count ${n} < 3`);
	if (!h.includes("/go/az-fr-7dc730fd5d/")) throw new Error("Pi comparatif 7dc730fd5d");
	if (h.includes('<div class="gt-points__list">'))
		throw new Error("gt-points__list present");
	return `mBot2 links=${n}, hook OK`;
});

run("verify-go-legacy-dist", () => {
	const r = spawnSync(process.execPath, ["scripts/verify-go-legacy-dist.mjs", "dist"], {
		cwd: root,
		encoding: "utf-8",
	});
	if (r.status !== 0) throw new Error((r.stderr || r.stdout).slice(0, 500));
	return "exit 0";
});

run("verify-gsc-publication (dist)", () => {
	const r = spawnSync(process.execPath, ["scripts/verify-gsc-publication.mjs", "dist"], {
		cwd: root,
		encoding: "utf-8",
	});
	if (r.status !== 0) throw new Error((r.stderr || r.stdout).slice(0, 500));
	return "exit 0";
});

run("cultura 0 sur 17 pages", () => {
	let bad = 0;
	for (const p of CULTURA_BANNER_PATHS) {
		const rel = p === "/" ? "index.html" : `${p.replace(/^\//, "").replace(/\/$/, "")}/index.html`;
		const h = fs.readFileSync(path.join(dist, rel), "utf-8");
		if (
			h.includes("data-cultura-article-ads") ||
			h.includes('<div class="cultura-article-ads') ||
			h.includes("cultura-season cultura-season")
		)
			bad++;
	}
	if (bad) throw new Error(`${bad} pages Cultura`);
	return `ok ${CULTURA_BANNER_PATHS.size}`;
});

run("pas de gt-points__list doublon (grid)", () => {
	const bad = [];
	function walk(dir, base = "") {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const rel = base ? `${base}/${ent.name}` : ent.name;
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (["rxm", "_astro", "pagefind"].includes(ent.name)) continue;
				walk(p, rel);
			} else if (ent.name === "index.html") {
				const h = fs.readFileSync(p, "utf-8");
				if (h.includes("gt-points__grid") && h.includes('<div class="gt-points__list">'))
					bad.push(rel);
			}
		}
	}
	walk(dist);
	if (bad.length) throw new Error(bad.slice(0, 8).join(", "));
	return "0";
});

run("hero2 present sur /", () => {
	const h = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
	if (!h.includes('class="hero2')) throw new Error("hero2 absent");
	if (h.includes("rh rh--visual")) throw new Error("rh--visual encore la");
	if (!h.includes("/rxm/rxm-fx-v1.css")) throw new Error("rxm-fx css");
	return "ok";
});

run("B1 rx-t2 page 8 ans", () => {
	const h = fs.readFileSync(
		path.join(dist, "quel-robot-acheter-enfant-8-ans-guide-achat/index.html"),
		"utf-8",
	);
	if (!h.includes("rtable rx-t2")) throw new Error("rx-t2 absent");
	return "ok";
});

run("cultura rapport (exit 0)", () => {
	const r = spawnSync(process.execPath, ["scripts/massxf/rapport-pr148-cultura.mjs"], {
		cwd: root,
		encoding: "utf-8",
	});
	if (r.status !== 0) throw new Error(r.stderr || r.stdout);
	return "noel/script 0";
});

run("check-rxm-dist", () => {
	const r = spawnSync(process.execPath, ["scripts/massxf/check-rxm-dist.mjs"], {
		cwd: root,
		encoding: "utf-8",
	});
	if (r.status !== 0) throw new Error(r.stdout);
	return r.stdout.trim();
});

run("GA4 page_view apres consent (home)", () => {
	const h = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
	if (!h.includes("__ga4PageViewAfterConsent")) throw new Error("flag absent");
	if (!h.includes("gtag('event', 'page_view'")) throw new Error("page_view absent");
	return "ok";
});

const out = path.join(root, "rapport-blocking-assertions.json");
fs.writeFileSync(out, JSON.stringify({ checks }, null, 2));
for (const c of checks) console.log(c.ok ? "PASS" : "FAIL", c.name, c.detail);
process.exit(checks.some((c) => !c.ok) ? 1 : 0);