#!/usr/bin/env node
/**
 * Diff visible texte + slugs /go/ : dist 12 ans vs référence validée (23e30de).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const ref = path.join(
	"/cursor/stores/self/artifacts/pr148-cultura-20261208/pages/quel-robot-acheter-enfant-12-ans-guide-achat/index.html",
);
const local = path.join(
	root,
	"dist/quel-robot-acheter-enfant-12-ans-guide-achat/index.html",
);

const PRICE_RX =
	/(?:[€£$]|US\$|CA\$)\s?\d[\d\s\u00a0\u202f.,]*\d|\d(?:[\d\u00a0\u202f .,]*\d)?\s?(?:€|EUR|£|\$|CHF)/gi;
const DATE_RX = /Relevé le \d{2}\/\d{2}\/\d{4}/gi;
const GO_RX = /\/go\/[a-z]{2,3}-[a-z0-9-]+\//g;

function visibleLines(html) {
	return html
		.replace(/<script\b[\s\S]*?<\/script>/gi, "\n")
		.replace(/<style\b[\s\S]*?<\/style>/gi, "\n")
		.replace(/<[^>]+>/g, "\n")
		.replace(/&nbsp;|&#160;/gi, " ")
		.split("\n")
		.map((l) => l.replace(/\s+/g, " ").trim())
		.filter((l) => l.length > 3);
}

function normLine(l) {
	return l.replace(PRICE_RX, "€").replace(DATE_RX, "").trim();
}

function goSlugs(html) {
	return [...new Set(html.match(GO_RX) || [])].sort();
}

const refHtml = fs.readFileSync(ref, "utf-8");
const locHtml = fs.readFileSync(local, "utf-8");

const lr = visibleLines(refHtml).map(normLine);
const ll = visibleLines(locHtml).map(normLine);
const sr = new Set(lr);
const sl = new Set(ll);

const onlyRef = lr.filter((l) => !sl.has(l) && normLine(l));
const onlyLoc = ll.filter((l) => !sr.has(l) && normLine(l));

const goRef = goSlugs(refHtml);
const goLoc = goSlugs(locHtml);

const report = {
	only_in_reference_lines: onlyRef.slice(0, 80),
	only_in_dist_lines: onlyLoc.slice(0, 80),
	only_reference_count: onlyRef.length,
	only_dist_count: onlyLoc.length,
	go_only_reference: goRef.filter((g) => !goLoc.includes(g)),
	go_only_dist: goLoc.filter((g) => !goRef.includes(g)),
	go_reference: goRef,
	go_dist: goLoc,
};

const out = path.join(root, "rapport-diff-12ans-ref.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));