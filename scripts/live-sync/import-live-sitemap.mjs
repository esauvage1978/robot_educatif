#!/usr/bin/env node
/**
 * Manual: refresh src/content/live-import/sitemap/ from robot-educatif.info (not in npm run build).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "src/content/live-import/sitemap");
const BASE = "https://robot-educatif.info";

const DROP_LOCS = [
	"https://robot-educatif.info/downloads/mbot/10-projets-mbot-classe.pdf",
	"https://robot-educatif.info/downloads/mbot/corriges-diagrammes.pdf",
];

async function get(url) {
	const r = await fetch(`${url}?nc=${Date.now()}`, { headers: { "Cache-Control": "no-cache" } });
	if (!r.ok) throw new Error(`${url} HTTP ${r.status}`);
	return r.text();
}

function stripPdfUrls(xml) {
	const parts = xml.split("</url>");
	const kept = [];
	for (const block of parts) {
		if (!block.trim()) continue;
		if (DROP_LOCS.some((loc) => block.includes(loc))) continue;
		kept.push(block);
	}
	let out = kept.join("</url>");
	if (!out.endsWith("</urlset>")) out += "</urlset>";
	return out;
}

async function main() {
	fs.mkdirSync(OUT, { recursive: true });
	const s0 = stripPdfUrls(await get(`${BASE}/sitemap-0.xml`));
	fs.writeFileSync(path.join(OUT, "sitemap-0.xml"), s0);
	fs.writeFileSync(path.join(OUT, "sitemap-index.xml"), await get(`${BASE}/sitemap-index.xml`));
	fs.writeFileSync(path.join(OUT, "robots.txt"), await get(`${BASE}/robots.txt`));
	const locs = (s0.match(/<loc>/g) || []).length;
	console.log(JSON.stringify({ locs, droppedPdf: DROP_LOCS }, null, 2));
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});