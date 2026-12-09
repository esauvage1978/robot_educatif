#!/usr/bin/env node
/**
 * Vérifs bloquantes post-build (résumé pass/fail).
 */
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RXM_V1_JS_SHA256 =
	"9a65e0c949e7767703438365b0c10eda1fd507277122e90dc16afcb4c5a34d56";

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
	if ((h.match(/\/go\/az-fr-4b367caf26\//g) || []).length < 2)
		throw new Error("Pi 5 8 Go 4b367caf26 count < 2");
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

run("dist/rxm/rxm-v1.js sha256 (RELightbox V2 : loupe + chargeur, épinglé)", () => {
	const p = path.join(dist, "rxm", "rxm-v1.js");
	if (!fs.existsSync(p)) throw new Error("fichier absent");
	const sha = crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
	if (sha !== RXM_V1_JS_SHA256) throw new Error(`got ${sha}`);
	return `${fs.statSync(p).size} bytes`;
});

run("dist: pages rxm chargent /rxm/rxm-v1.js", () => {
	const missing = [];
	const noScriptOk = new Set([
		"/robot-enfant-4-ans/",
		"/domotique/test-homey-pro-deballage-installation/",
		"/quel-robot-acheter-enfant-5-ans-guide-achat/",
	]);
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "rxm" || ent.name === "_astro" || ent.name === "pagefind") continue;
				walk(p);
			} else if (ent.name === "index.html") {
				const rel = path.relative(dist, dir).replace(/\\/g, "/");
				const url = rel ? `/${rel}/` : "/";
				const h = fs.readFileSync(p, "utf-8");
				if (noScriptOk.has(url)) continue;
				if (h.includes('<meta http-equiv="refresh"')) continue;
				if (!h.includes('name="rxm"')) continue;
				if (!h.includes('src="/rxm/rxm-v1.js"'))
					missing.push(url);
			}
		}
	}
	walk(dist);
	if (missing.length) throw new Error(missing.slice(0, 12).join(", "));
	return `rxm pages=${missing.length === 0 ? "ok" : 0} script tag`;
});

run("content: pas de slug en .md et .mdx", () => {
	const contentRoot = path.join(root, "src", "content");
	const slugs = new Map();
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) walk(p);
			else if (/\.(md|mdx)$/i.test(ent.name)) {
				const base = ent.name.replace(/\.(md|mdx)$/i, "");
				const rel = path.relative(contentRoot, p).replace(/\\/g, "/");
				const dirRel = path.dirname(rel);
				const key = `${dirRel}/${base}`;
				const ext = path.extname(ent.name).toLowerCase();
				if (!slugs.has(key)) slugs.set(key, new Set());
				slugs.get(key).add(ext);
			}
		}
	}
	walk(contentRoot);
	const dups = [...slugs.entries()].filter(([, exts]) => exts.has(".md") && exts.has(".mdx"));
	if (dups.length) throw new Error(dups.map(([k]) => k).join(", "));
	return "0";
});

run("resolveSearchQuery: snapshot 43b247b (hors DE/IT water)", () => {
	const r = spawnSync(process.execPath, ["scripts/massxf/verify-amazon-search-resolve-snapshot.mjs"], {
		cwd: root,
		encoding: "utf-8",
	});
	if (r.status !== 0) throw new Error((r.stderr || r.stdout).trim().slice(0, 500));
	return (r.stdout || "").trim();
});

run("dist: projets fuite eau IT/DE sans go erroné (ES inchangé)", () => {
	const checks = [
		[
			"it/domotica/progetti/sensore-perdita-acqua/index.html",
			"az-it-040f0257e0",
			false,
		],
		[
			"de/smart-home/projekte/wasserleckagesensor/index.html",
			"az-de-0c9497fd55",
			false,
		],
		[
			"es/domotica/proyectos/detector-fuga-agua/index.html",
			"az-es-057f2cb2c6",
			true,
		],
	];
	for (const [rel, slug, want] of checks) {
		const p = path.join(dist, rel);
		if (!fs.existsSync(p)) throw new Error(`absent ${rel}`);
		const h = fs.readFileSync(p, "utf-8");
		const has = h.includes(`/go/${slug}/`);
		if (want && !has) throw new Error(`${slug} manquant sur ${rel}`);
		if (!want && has) throw new Error(`${slug} encore sur ${rel}`);
	}
	return "3 pages OK";
});

run("maillage-plan: prebuild identique au fichier versionné", () => {
	const r = spawnSync(
		process.execPath,
		["scripts/generate-maillage-plan.mjs", "--check"],
		{ cwd: root, encoding: "utf-8" },
	);
	if (r.status !== 0) throw new Error((r.stderr || r.stdout).slice(0, 400));
	return "check OK";
});

run("dist: aucun tag Amazon manuso06-21", () => {
	const hits = [];
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "pagefind") continue;
				walk(p);
			} else if (/\.(html|php|json|xml|txt|js|mjs|css)$/i.test(ent.name)) {
				const t = fs.readFileSync(p, "utf-8");
				if (t.includes("manuso06-21")) hits.push(path.relative(dist, p));
			}
		}
	}
	walk(dist);
	if (hits.length) throw new Error(`${hits.length} fichiers: ${hits.slice(0, 8).join(", ")}`);
	return "0";
});

run("dist: 0 doublon gt-answer__title dans #cat-answer", () => {
	const bad = [];
	const secRe = /<section id="cat-answer">([\s\S]*?)<\/section>/;
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "rxm" || ent.name === "_astro" || ent.name === "pagefind") continue;
				walk(p);
			} else if (ent.name === "index.html") {
				const h = fs.readFileSync(p, "utf-8");
				const m = h.match(secRe);
				if (!m) continue;
				const inner = m[1];
				if (inner.includes("gt-answer__title") && inner.includes('class="st '))
					bad.push(path.relative(dist, p));
			}
		}
	}
	walk(dist);
	if (bad.length) throw new Error(`${bad.length}: ${bad.slice(0, 10).join("; ")}`);
	return "0";
});

run("zoom: rxm-zoom-v1.css/js sha256 (RELightbox V2 épinglés)", () => {
	const pins = {
		"rxm-zoom-v1.css": "0f0aa189b63d897ae3afc0bc110240eecc7f3dee95783e76708dc15cf62ce550",
		"rxm-zoom-v1.js": "01823be8e870326e9d5463270bb4a2d319dbd0047abc8e7c51e69fbba12f0d2f",
	};
	const out = [];
	for (const [f, want] of Object.entries(pins)) {
		const p = path.join(dist, "rxm", f);
		if (!fs.existsSync(p)) throw new Error(f + " absent de dist/rxm");
		const sha = crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
		if (sha !== want) throw new Error(`${f} got ${sha}`);
		out.push(`${f} ${fs.statSync(p).size}`);
	}
	const js = fs.readFileSync(path.join(dist, "rxm", "rxm-v1.js"), "utf-8");
	if (!js.includes("/rxm/rxm-zoom-v1.css") || !js.includes("/rxm/rxm-zoom-v1.js")) throw new Error("chargeur absent de rxm-v1.js");
	return out.join(", ");
});

run("GA4 page_view apres consent (home)", () => {
	const h = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
	if (!h.includes("__ga4PageViewAfterConsent")) throw new Error("flag absent");
	if (!h.includes("gtag('event', 'page_view'")) throw new Error("page_view absent");
	return "ok";
});

const PAGEFIND_UI_JS_SHA256 =
	"db4cfae237d80f52c7442f0a12f2c6d5aa9556f1368950078e66b63fe2eb0c23";

run("recherche: correctif pagefind-ui.js + images", () => {
	const uiPath = path.join(dist, "pagefind", "pagefind-ui.js");
	const uiJs = fs.readFileSync(uiPath, "utf-8");
	const uiSha = crypto.createHash("sha256").update(fs.readFileSync(uiPath)).digest("hex");
	if (uiSha !== PAGEFIND_UI_JS_SHA256) throw new Error(`pagefind-ui.js sha ${uiSha}`);
	if (uiJs.split("/*rx-search-v1*/").length !== 2) throw new Error("correctif rx-search absent ou en double");
	if (!uiJs.includes("window.PagefindUI=")) throw new Error("pagefind-ui.js inattendu");
	const map = JSON.parse(fs.readFileSync(path.join(dist, "pagefind", "rx-search-images.json"), "utf-8"));
	const keys = Object.keys(map);
	if (keys.length < 300) throw new Error(`rx-search-images.json trop court (${keys.length})`);
	const bad = keys.filter((k) => /authors\/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)/i.test(map[k]));
	if (bad.length) throw new Error(`image auteur/logo dans la carte : ${bad[0]}`);
	return `${keys.length} pages`;
});


const HOME_FILES = ["index.html", ...["en", "de", "es", "it", "nl", "uk", "ca"].map((l) => `${l}/index.html`)];

run("accueil 8 langues: titres sur fond sombre en blanc (labo domotique, derniers guides, Maker Lab)", () => {
	const out = [];
	for (const f of HOME_FILES) {
		const h = fs.readFileSync(path.join(dist, f), "utf-8");
		const m = h.match(/<style id="rxm-lab-fix">([^<]*)<\/style>/);
		if (!m) throw new Error(`${f}: style rxm-lab-fix absent`);
		for (const sel of [".hpv2-lab .hpv2-lab__body h2", ".rnews .rnews__title", ".hpv2-further__card--smart h3"]) {
			if (!m[1].includes(sel)) throw new Error(`${f}: sélecteur ${sel} absent`);
		}
		if (!/\{color:#fff\}/.test(m[1])) throw new Error(`${f}: couleur #fff absente`);
		if (!h.includes("hpv2-lab__body")) throw new Error(`${f}: bandeau labo absent`);
		out.push(f.split("/")[0].replace("index.html", "fr"));
	}
	return out.join(",");
});

run("accueil 8 langues: coups de coeur = fiches A12 (mêmes liens /go/)", () => {
	const out = [];
	for (const f of HOME_FILES) {
		const h = fs.readFileSync(path.join(dist, f), "utf-8");
		const i = h.indexOf('id="rp-hearts-title"');
		if (i < 0) throw new Error(`${f}: section absente`);
		const a = h.lastIndexOf("<section", i);
		const sec = h.slice(a, h.indexOf("</section>", i));
		if (!sec.includes("rx-hearts")) throw new Error(`${f}: fiches A12 absentes`);
		if (/pc--visual|pc__buy|rp__flag/.test(sec)) throw new Error(`${f}: ancienne carte produit encore présente`);
		const cards = (sec.match(/<article class="cmp-c/g) || []).length;
		const go = (sec.match(/class="cta v" href="\/go\/az-[a-z]{2}-[0-9a-f]{10}\/"/g) || []).length;
		const aff = (sec.match(/class="when rx-affl"/g) || []).length;
		if (cards < 3 || cards !== go || cards !== aff) throw new Error(`${f}: ${cards} fiches, ${go} boutons /go/, ${aff} mentions affilié`);
		if (/tag=manuso06-21/.test(sec)) throw new Error(`${f}: ancien tag`);
		out.push(`${f.split("/")[0].replace("index.html", "fr")}:${cards}`);
	}
	return out.join(",");
});

run("categorie: pages au format catalogue (cartes C5 avec vraie image, sans colonne sommaire)", () => {
	const dir = path.join(dist, "categorie");
	let n = 0;
	const bad = /authors\/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)/i;
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		if (!ent.isDirectory()) continue;
		const h = fs.readFileSync(path.join(dir, ent.name, "index.html"), "utf-8");
		if (!h.includes('id="rxm-lists"') || !h.includes("rx-cat")) throw new Error(`${ent.name}: gabarit catalogue absent`);
		if (/<[a-z0-9]+\s[^>]*class="[^"]*\b(post-list|guide-sidebar)\b/.test(h)) throw new Error(`${ent.name}: ancienne liste ou colonne sommaire`);
		const cards = h.match(/<a class="ac" href="[^"]+"><div class="ac-cover[^"]*">(?:<img src="[^"]*"|<svg)/g) || [];
		const total = (h.match(/<a class="ac" href=/g) || []).length;
		const want = Number((h.match(/(\d+) articles? dans cette/) || [])[1]);
		if (!total || total !== want) throw new Error(`${ent.name}: ${total} cartes pour ${want} articles`);
		for (const c of cards) {
			const src = (c.match(/<img src="([^"]*)"/) || [])[1];
			if (src && bad.test(src)) throw new Error(`${ent.name}: image auteur/logo ${src}`);
		}
		if (/tag=manuso06-21/.test(h)) throw new Error(`${ent.name}: ancien tag`);
		n++;
	}
	if (n < 60) throw new Error(`seulement ${n} pages catégorie`);
	return `${n} pages`;
});

run("dist: aucune phrase interne (déjà présent dans l'article, reprennent la sélection, lien /go/, TODO, ancien lien…)", () => {
	// Règle Emmanuel 09/12/2026 : aucune phrase écrite pour l'équipe sur le site.
	const patterns = [
		/reprennent la sélection|reprend la sélection|sélection déjà publiée/i,
		/déjà (présent|présente|présents|présentes|liée?s?|cité?e?s?|publiée?s?|indiquée?s?)s? (dans|sur) (l['’]|cet |cette )?(article|page|texte)/i,
		/renvoie déjà|renvoient déjà/i,
		/lien \/go\/ déjà/i,
		/ASINs? (déjà vérifiés|already verified)|bereits geprüft sind|ya verificados|già verificati|al voor Amazon\.nl op deze site zijn gecontroleerd/i,
		/ancien (lien|bouton)|bouton Amazon anciennement|old button on this page|no longer offered here/i,
		/\bTODO\b|\bFIXME\b|note interne|internal note|usage interne/,
		/déjà (été )?(publiée?s?|écrite?s?|mentionnée?s?|citée?s?) (dans|sur|en tête d[eu']e? ?) ?(l['’]|cet |cette )?(article|page|texte)|ceux déjà écrits|la page (les |l'|l’)?avait déjà/i,
		// 09/12/2026 (Manu « corrige ») : traductions EN cassées + TBD visible dans les calendriers.
		/snapshot-year|snapshot\.m\.|\bTBD\b/,
		// 09/12/2026 : casse « snapshot(ASIN » (FAQ JSON-LD en/uk/ca educational-robot-500-1000).
		/snapshot\(/,
	];
	const hits = [];
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "pagefind" || ent.name === "_astro" || ent.name === "rxm") continue;
				walk(p);
			} else if (ent.name.endsWith(".html")) {
				let h = fs.readFileSync(p, "utf-8");
				// JSON-LD conservé : certaines casses n'existent que dans le balisage FAQPage.
				const ld = [...h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map((x) => x[1]).join(" ");
				h = h.replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ");
				const txt = h.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
				const ldTxt = ld.replace(/<[^>]+>/g, " ").replace(/\\u003c/g, "<").replace(/\s+/g, " ");
				for (const re of patterns) {
					for (const [where, txt2] of [["", txt], [" [JSON-LD]", ldTxt]]) {
						const m = txt2.match(re);
						if (m) hits.push(`${path.relative(dist, p)}${where}: « ${txt2.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40)} »`);
					}
				}
			}
		}
	}
	walk(dist);
	if (hits.length) throw new Error(`${hits.length} occurrence(s): ${hits.slice(0, 12).join(" ; ")}`);
	return "0";
});

// 09/12/2026 : tableaux Markdown nus (« tableaux bancals ») : enveloppés dans .rx-tscroll, feuille #rxm-tables présente,
// et la page « langues radio » (Zigbee, Matter, Wi-Fi) doit être corrigée.
run("tableaux : .rx-tscroll + feuille rxm-tables", () => {
	let pages = 0;
	let tables = 0;
	const bad = [];
	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				if (ent.name === "pagefind" || ent.name === "_astro" || ent.name === "rxm") continue;
				walk(p);
			} else if (ent.name.endsWith(".html")) {
				const h = fs.readFileSync(p, "utf-8");
				if (!h.includes('class="rx-tscroll')) continue;
				const open = (h.match(/<div class="rx-tscroll[^"]*" tabindex="0">/g) || []).length;
				const wrapped = (h.match(/<div class="rx-tscroll[^"]*" tabindex="0"><table/g) || []).length;
				pages++;
				tables += open;
				if (open !== wrapped || !h.includes('<style id="rxm-tables">')) bad.push(path.relative(dist, p));
			}
		}
	}
	walk(dist);
	const radio = path.join(dist, "domotique", "debuter-domotique-par-ou-commencer", "index.html");
	if (!fs.existsSync(radio) || (fs.readFileSync(radio, "utf-8").match(/class="rx-tscroll/g) || []).length < 2) bad.push("domotique/debuter-domotique-par-ou-commencer (langues radio)");
	if (bad.length) throw new Error(`${bad.length} page(s) : ${bad.slice(0, 8).join(" ; ")}`);
	return `${tables} tableaux sur ${pages} pages`;
});

const out = path.join(root, "rapport-blocking-assertions.json");
fs.writeFileSync(out, JSON.stringify({ checks }, null, 2));
for (const c of checks) console.log(c.ok ? "PASS" : "FAIL", c.name, c.detail);
process.exit(checks.some((c) => !c.ok) ? 1 : 0);