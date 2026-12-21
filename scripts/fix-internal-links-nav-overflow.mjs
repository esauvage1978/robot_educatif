#!/usr/bin/env node
/**
 * Prevent header dropdown clipping: .internal-links overflow + balanceNav inline style.
 * Used on dist HTML post-build and exportable for snapshot fixes.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} html */
export function fixInternalLinksNavOverflowHtml(html) {
	let next = html;
	next = next.replace(
		/(\.internal-links(?:\[data-astro-cid-[^\]]+\])?\{[^}]*?)overflow:\s*hidden\b/gi,
		'$1overflow:visible',
	);
	next = next.replace(
		/navMain\.style\.overflow\s*=\s*(['"])hidden\1/g,
		"navMain.style.overflow = 'visible'",
	);
	return next;
}

export function walkDistHtml(distDir, out = []) {
	for (const ent of fs.readdirSync(distDir, { withFileTypes: true })) {
		const full = path.join(distDir, ent.name);
		if (ent.isDirectory()) walkDistHtml(full, out);
		else if (ent.name.endsWith('.html')) out.push(full);
	}
	return out;
}

/** @returns {{ patched: number, files: number }} */
export function patchDistHtmlDir(distDir) {
	const files = walkDistHtml(distDir);
	let patched = 0;
	for (const file of files) {
		const before = fs.readFileSync(file, 'utf8');
		const after = fixInternalLinksNavOverflowHtml(before);
		if (after !== before) {
			fs.writeFileSync(file, after, 'utf8');
			patched += 1;
		}
	}
	return { patched, files: files.length };
}

/** Count offenders for verification. */
export function countNavOverflowOffenders(html) {
	const css =
		/\.internal-links(?:\[data-astro-cid-[^\]]+\])?\{[^}]*overflow:\s*hidden\b/i.test(html);
	const js = /navMain\.style\.overflow\s*=\s*['"]hidden['"]/.test(html);
	return { css, js };
}

function main() {
	const distDir = path.resolve(process.argv[2] ?? 'dist');
	if (!fs.existsSync(distDir)) {
		console.error(`[fix-internal-links-nav-overflow] missing ${distDir}`);
		process.exit(1);
	}
	const { patched, files } = patchDistHtmlDir(distDir);
	console.log(
		`[fix-internal-links-nav-overflow] ${patched}/${files} HTML file(s) patched in ${distDir}`,
	);
}

const isCli =
	process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
if (isCli) {
	main();
}