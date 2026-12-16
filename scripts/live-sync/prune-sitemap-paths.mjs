#!/usr/bin/env node
/** Remove sitemap <url> entries and optional dist dirs for paths that 404 live. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const paths = process.argv.slice(2);
if (!paths.length) process.exit(0);

const sm = path.join(dist, "sitemap-0.xml");
let xml = fs.readFileSync(sm, "utf8");
for (const p of paths) {
	const loc = `https://robot-educatif.info${p.endsWith("/") ? p : `${p}/`}`;
	xml = xml.replace(new RegExp(`\\s*<url>\\s*<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?</url>`, "g"), "");
	const html = p === "/" ? path.join(dist, "index.html") : path.join(dist, p.slice(1).replace(/\/$/, ""), "index.html");
	if (fs.existsSync(html)) fs.rmSync(path.dirname(html), { recursive: true, force: true });
}
fs.writeFileSync(sm, xml);
console.log("pruned", paths.join(", "));