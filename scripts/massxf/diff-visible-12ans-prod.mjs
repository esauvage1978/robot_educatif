#!/usr/bin/env node
/**
 * Diff texte visible dist 12 ans vs prod (curl ?nc=).
 * Compte les lignes hors prix / dates « Relevé le ».
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const local = path.join(
	root,
	"dist/quel-robot-acheter-enfant-12-ans-guide-achat/index.html",
);
const nc = String(Math.floor(Math.random() * 1e9));
const prodUrl = `https://robot-educatif.info/quel-robot-acheter-enfant-12-ans-guide-achat/?nc=${nc}`;

const PRICE_RX =
	/(?:[€£$]|US\$|CA\$)\s?\d[\d\s\u00a0\u202f.,]*\d|\d(?:[\d\u00a0\u202f .,]*\d)?\s?(?:€|EUR|£|\$|CHF)/gi;
const DATE_RX = /Relevé le \d{2}\/\d{2}\/\d{4}/gi;

function visibleLines(html) {
	const t = html
		.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
		.replace(/<style\b[\s\S]*?<\/style>/gi, " ")
		.replace(/<[^>]+>/g, "\n")
		.replace(/&nbsp;|&#160;/gi, " ")
		.replace(/\s+/g, " ")
		.split("\n")
		.map((l) => l.trim())
		.filter(Boolean);
	return t;
}

function isPriceOrDate(line) {
	return PRICE_RX.test(line) || DATE_RX.test(line);
}

const r = spawnSync("curl", ["-fsSL", "--compressed", prodUrl], {
	encoding: "utf-8",
	maxBuffer: 20 * 1024 * 1024,
});
if (r.status !== 0) {
	console.error(r.stderr);
	process.exit(1);
}
const prod = r.stdout;
const loc = fs.readFileSync(local, "utf-8");

const lp = visibleLines(prod);
const ll = visibleLines(loc);
const setP = new Set(lp);
const setL = new Set(ll);

function filter(lines) {
	return lines.filter((l) => !isPriceOrDate(l) && (PRICE_RX.lastIndex = DATE_RX.lastIndex = 0));
}

const onlyP = filter(lp.filter((l) => !setL.has(l)));
const onlyL = filter(ll.filter((l) => !setP.has(l)));

const report = {
	prodUrl,
	only_prod_non_price: onlyP,
	only_local_non_price: onlyL,
	count_non_price_diff: onlyP.length + onlyL.length,
};
console.log(JSON.stringify(report, null, 2));
process.exit(report.count_non_price_diff ? 1 : 0);