#!/usr/bin/env node
/**
 * Postbuild massxf : pilotes owner, assets rxm, transformation HTML in-place.
 * Appelé explicitement par npm run build (pas le lifecycle npm postbuild).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const massxfDir = path.join(root, "scripts", "massxf");
const dist = path.join(root, "dist");

/** Windows GMKtec : `python` (3.12) ; Linux/CI : `python3`. */
function pythonCmd() {
	if (process.env.MASSXF_PYTHON) return process.env.MASSXF_PYTHON;
	return process.platform === "win32" ? "python" : "python3";
}

function run(py, scriptRel, scriptArgs = [], cwd = root) {
	const script = path.join(massxfDir, scriptRel);
	const r = spawnSync(py, [script, ...scriptArgs], {
		cwd,
		stdio: "inherit",
		encoding: "utf-8",
		shell: false,
	});
	if (r.status !== 0) {
		console.error(`postbuild: ${py} ${script} failed (${r.status ?? r.signal})`);
		process.exit(r.status ?? 1);
	}
}

const py = pythonCmd();
run(py, "apply_owner_pilots.py", [dist]);
run(py, "build_assets.py", [], massxfDir);

const assets = path.join(massxfDir, "assets");
const distRxm = path.join(dist, "rxm");
fs.mkdirSync(distRxm, { recursive: true });
for (const f of ["rxm-v1.css", "rxm-v1.js", "rxm-sprite-v1.svg", "rxm-hd-v1.css", "rxm-fx-v1.css", "rxm-zoom-v1.css", "rxm-zoom-v1.js"]) {
	fs.copyFileSync(path.join(assets, f), path.join(distRxm, f));
}

const jobs =
	process.env.MASSXF_JOBS ||
	String(Math.max(4, Math.min(16, os.cpus().length)));
run(py, "massxf.py", [
	"--src",
	dist,
	"--out",
	dist,
	"--strict",
	"--jobs",
	jobs,
	"--report",
	path.join(root, "massxf-rapport.json"),
]);

run(py, "run_page_overrides.py", [dist], massxfDir);
run(py, "header_cultura_postbuild.py", [dist], massxfDir);
// PR 148 — correctifs catalogue (Cultura retiré, accordéons doublons, conclusion rxm-concl, comparatifs B1)
// À lancer APRÈS run_page_overrides (le hook 12 ans attend la conclusion brute) et après header_cultura.
const hero2Zip =
	process.env.HERO2_ZIP ||
	"/cursor/stores/bc-855c6b3e-d70e-5538-914b-633d4dab239b/hero2-zip-scripts/hero2-fix-20261208.zip";
const hero2ZipRef = path.join(root, ".hero2-zip-ref");
if (!fs.existsSync(path.join(hero2ZipRef, "index.html")) && fs.existsSync(hero2Zip)) {
	fs.mkdirSync(hero2ZipRef, { recursive: true });
	spawnSync("unzip", ["-q", "-o", hero2Zip, "-d", hero2ZipRef], { stdio: "inherit" });
}
if (fs.existsSync(hero2ZipRef)) {
	process.env.HERO2_ZIP_REF = hero2ZipRef;
}
run(py, "catalog_fix_postbuild.py", [dist, "--report", path.join(root, "rapport-catalog-fix.json")], massxfDir);
// Pages à fort trafic (top 30 GSC) : finitions catalogue page par page (scripts/massxf/top/<slug>.py), après catalog_fix.
// Contrôle bloquant : prix/dates/notes identiques, aucun mot perdu hors doublons retirés. Jamais la page 12 ans.
run(py, "toptraffic_postbuild.py", [dist, "--report", path.join(root, "rapport-toptraffic.json")], massxfDir);
// Hero « Version 2 · nouvelle référence » sur l'accueil FR + visuels /rxm/hero2/
const distHero2 = path.join(distRxm, "hero2");
fs.mkdirSync(distHero2, { recursive: true });
for (const f of fs.readdirSync(path.join(assets, "hero2"))) {
	fs.copyFileSync(path.join(assets, "hero2", f), path.join(distHero2, f));
}
run(py, "home_hero2_postbuild.py", [dist], massxfDir);
// Accueil (coups de cœur A12, titres sur fond sombre) + pages /categorie/ au format catalogue : après home_hero2, avant zoom/search.
run(py, "home_blocks_postbuild.py", [dist], massxfDir);
run(py, "categorie_postbuild.py", [dist], massxfDir);
// Tableaux Markdown nus (« tableaux bancals ») : pleine largeur, mots entiers, défilement horizontal. Avant zoom/search.
run(py, "tables_postbuild.py", [dist], massxfDir);
// RELightbox : pages sans rxm-v1.js (gabarit natif, ex. 5 ans) -> chargeur en ligne si photos éligibles (aucune aujourd'hui). Avant search_postbuild (qui reste en dernier).
run(py, "zoom_postbuild.py", [dist], massxfDir);
// Recherche du site (overlay du header + /recherche/) : correctif d'affichage dans dist/pagefind/pagefind-ui.js + rx-search-images.json.
// À lancer en tout dernier : lit le HTML final (après massxf) pour les images mises en avant. N'écrit aucun HTML.
run(py, "search_postbuild.py", [dist], massxfDir);
