#!/usr/bin/env node
/** Remove category hubs that 404 on production (not in sitemap, no dist output). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const SLUGS = ["domotique", "capteurs", "esp32"];

for (const slug of SLUGS) {
	const dir = path.join(dist, "categorie", slug);
	if (fs.existsSync(dir)) {
		fs.rmSync(dir, { recursive: true, force: true });
		console.log(`prune: removed dist/categorie/${slug}/`);
	}
}

for (const smName of ["sitemap-0.xml", "sitemap-index.xml"]) {
	const sm = path.join(dist, smName);
	if (!fs.existsSync(sm)) continue;
	let xml = fs.readFileSync(sm, "utf8");
	const before = xml;
	for (const slug of SLUGS) {
		const esc = `https://robot-educatif.info/categorie/${slug}/`;
		xml = xml.replace(new RegExp(`\\s*<url>\\s*<loc>${esc}</loc>[\\s\\S]*?</url>`, "g"), "");
		xml = xml.replaceAll(esc, "");
	}
	if (xml !== before) {
		fs.writeFileSync(sm, xml);
		console.log(`prune: cleaned ${smName}`);
	}
}