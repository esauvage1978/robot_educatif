#!/usr/bin/env node
/** Diff dist sitemap locs vs live (network). Volatile: lastmod ignored. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dist = path.join(root, "dist");
const BASE = "https://robot-educatif.info";

const DROP = new Set([
	"https://robot-educatif.info/downloads/mbot/10-projets-mbot-classe.pdf",
	"https://robot-educatif.info/downloads/mbot/corriges-diagrammes.pdf",
]);

function locs(xml) {
	return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
	const local = locs(fs.readFileSync(path.join(dist, "sitemap-0.xml"), "utf8"));
	const live = locs(await (await fetch(`${BASE}/sitemap-0.xml?nc=1`)).text());

	const liveSet = new Set(live.filter((u) => !DROP.has(u)));
	const localSet = new Set(local);
	const onlyLocal = [...localSet].filter((u) => !liveSet.has(u));
	const onlyLive = [...liveSet].filter((u) => !localSet.has(u));

	console.log(
		JSON.stringify(
			{
				local: localSet.size,
				live: liveSet.size,
				onlyLocal: onlyLocal.length,
				onlyLive: onlyLive.length,
				onlyLocalSample: onlyLocal.slice(0, 10),
				onlyLiveSample: onlyLive.slice(0, 10),
			},
			null,
			2,
		),
	);
	if (onlyLocal.length || onlyLive.length) process.exit(1);
}

main();