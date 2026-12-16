#!/usr/bin/env node
/**
 * ONE-TIME / manual: fetch prod HTML into src/content/live-import/ (gzip).
 * Not part of npm run build.
 */
import { createGunzip, createGzip } from "node:zlib";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const IMPORT_DIR = path.join(ROOT, "src", "content", "live-import");
const MAPPING = path.join(ROOT, "scripts/live-sync/seo-groupe/mapping.json");
const BASE = "https://robot-educatif.info";

const FULL_DOCUMENT_PATHS = ["/domotique/rubrique/robots-aspirateurs/"];

const EXTRA_URLS = [];

const MAIN_RE = /<main\b[^>]*class="[^"]*guide-tpl[^"]*"/i;

function flatPath(p) {
	const stem = p.replace(/^\/|\/$/g, "").replace(/\//g, "__");
	return stem || "home";
}

async function fetchHtml(url) {
	const u = `${url}${url.includes("?") ? "&" : "?"}nc=${Date.now()}-${Math.random().toString(36).slice(2)}`;
	const r = await fetch(u, {
		headers: { "Cache-Control": "no-cache", "User-Agent": "robot-educatif-live-import/1.0" },
		redirect: "follow",
	});
	if (!r.ok) throw new Error(`${url} HTTP ${r.status}`);
	return r.text();
}

async function writeGz(file, text) {
	await fs.promises.mkdir(path.dirname(file), { recursive: true });
	const gz = createGzip({ level: 9 });
	await pipeline(Readable.from([text], { encoding: "utf8" }), gz, fs.createWriteStream(file));
}

function throughHead(html) {
	const i = html.toLowerCase().indexOf("</head>");
	if (i < 0) return null;
	return html.slice(0, i + "</head>".length);
}

function guideSuffix(html) {
	const m = MAIN_RE.exec(html);
	if (!m) return null;
	const endBody = html.toLowerCase().lastIndexOf("</body>");
	if (endBody < 0) return null;
	return html.slice(m.index, endBody);
}

async function pool(items, concurrency, fn) {
	let i = 0;
	const workers = Array.from({ length: concurrency }, async () => {
		for (;;) {
			const n = i++;
			if (n >= items.length) break;
			await fn(items[n]);
		}
	});
	await Promise.all(workers);
}

/** Same targets as ensure-inline-css-live-parity.mjs */
function cssParityRelPaths() {
	const LOCALE_PREFIXES = ["de", "en", "es", "it", "uk", "ca"];
	const FR_ROOT_SLUGS = [
		"meilleur-robot-programmable-enfant-2026",
		"mbot-vs-mbot2-comparaison-des-robots-educatifs-pour-enfants",
		"equiper-classe-robots-budget-packs-2026",
		"robot-educatif-cadeau-noel-2026",
		"robot-pedagogique-ecole",
		"10-projets-mbot-gratuits-classe-faciles",
		"installer-mblock-5-sous-windows-10",
		"premier-pas-avec-mblock-5",
		"accessoires-mbot-par-ou-commencer",
		"mblock-vs-scratch-lequel-choisir",
		"idees-projets-mbot-rapides-une-heure",
		"cadeau-robot-enfant-8-ans",
	];
	const HOME = [
		"index.html",
		"en/index.html",
		"de/index.html",
		"it/index.html",
		"es/index.html",
		"uk/index.html",
		"ca/index.html",
	];
	const out = new Set();
	for (const loc of LOCALE_PREFIXES) {
		out.add(`${loc}/smart-home/bester-zigbee-stick-home-assistant/index.html`);
	}
	for (const s of FR_ROOT_SLUGS) out.add(`${s}/index.html`);
	for (const h of HOME) out.add(h);
	out.add("codes-promo/index.html");
	return [...out];
}

async function main() {
	const mapping = JSON.parse(fs.readFileSync(MAPPING, "utf8"));
	const urlPaths = [
		...new Set([
			...Object.keys(mapping).map((u) => u.replace(BASE, "")),
			...FULL_DOCUMENT_PATHS,
			...EXTRA_URLS.map((u) => u.replace(BASE, "")),
		]),
	];

	const stats = { heads: 0, guide: 0, full: 0, css: 0, bytes: 0 };
	const headsDir = path.join(IMPORT_DIR, "heads");
	const guideDir = path.join(IMPORT_DIR, "guide-suffix");
	const fullDir = path.join(IMPORT_DIR, "full");
	const cssDir = path.join(IMPORT_DIR, "css-parity");

	console.log(`import: ${urlPaths.length} mapping/hub URLs…`);
	await pool(urlPaths, 12, async (p) => {
		const url = BASE + p;
		const html = await fetchHtml(url);
		const fl = flatPath(p);
		const head = throughHead(html);
		if (head) {
			await writeGz(path.join(headsDir, `${fl}.html.gz`), head);
			stats.heads++;
			stats.bytes += Buffer.byteLength(head, "utf8");
		}
		if (FULL_DOCUMENT_PATHS.includes(p)) {
			await writeGz(path.join(fullDir, `${fl}.html.gz`), html);
			stats.full++;
			stats.bytes += Buffer.byteLength(html, "utf8");
		} else {
			const g = guideSuffix(html);
			if (g) {
				await writeGz(path.join(guideDir, `${fl}.html.gz`), g);
				stats.guide++;
				stats.bytes += Buffer.byteLength(g, "utf8");
			}
		}
	});

	console.log("import: css-parity snapshots…");
	await pool(cssParityRelPaths(), 8, async (rel) => {
		const pathname = `/${rel.replace(/index\.html$/, "")}`;
		let html;
		try {
			html = await fetchHtml(BASE + pathname);
		} catch (e) {
			console.warn("import: css-parity skip", pathname, String(e).slice(0, 80));
			return;
		}
		const snap = path.join(cssDir, rel.replace(/\//g, "_"));
		await fs.promises.mkdir(cssDir, { recursive: true });
		await fs.promises.writeFile(snap, html, "utf8");
		stats.css++;
		stats.bytes += Buffer.byteLength(html, "utf8");
	});

	const manifest = {
		importedAt: new Date().toISOString(),
		source: BASE,
		fullDocumentPaths: FULL_DOCUMENT_PATHS,
		counts: stats,
	};
	fs.writeFileSync(path.join(IMPORT_DIR, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

	let maxFile = 0;
	function walk(d) {
		if (!fs.existsSync(d)) return;
		for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
			const fp = path.join(d, ent.name);
			if (ent.isDirectory()) walk(fp);
			else maxFile = Math.max(maxFile, fs.statSync(fp).size);
		}
	}
	walk(IMPORT_DIR);
	console.log(JSON.stringify({ ...manifest, maxFileBytes: maxFile }, null, 2));
	if (maxFile > 50 * 1024 * 1024) {
		console.error("import: a file exceeds 50 MB — split required");
		process.exit(1);
	}
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});