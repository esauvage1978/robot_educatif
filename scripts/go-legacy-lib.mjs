#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { skipStrictAmazonDistChecks } from './live-import-full-dist-paths.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
export const LEGACY_FILE = path.join(SCRIPT_DIR, 'go-table-legacy-aliases.json');

const GO_SLUG_RE = /\/go\/([a-z0-9][a-z0-9-]*)/gi;

/** Page alias /go/<id>/ : redirection interne uniquement (go.php au runtime). */
export function legacyGoPageHtml(id) {
	const goPath = `/go/${id}/`;
	const esc = (s) =>
		String(s)
			.replace(/&/g, '&amp;')
			.replace(/"/g, '&quot;')
			.replace(/</g, '&lt;');
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=${esc(goPath)}">
<link rel="canonical" href="${esc(goPath)}">
<meta name="robots" content="noindex,nofollow">
<title>Redirect</title>
<style>body{font-family:system-ui,sans-serif;margin:2rem}a{word-break:break-all}</style>
</head>
<body><p><a href="${esc(goPath)}" rel="nofollow sponsored noopener">Continue</a></p></body>
</html>
`;
}

export function defaultF41DistDir() {
	return path.join(os.tmpdir(), 'dist-f41');
}

/** Slugs /go/<id> référencés dans les HTML d'un dist (sans ripgrep). */
export function slugsFromDist(distDir) {
	const out = new Set();
	if (!distDir || !fs.existsSync(distDir)) return out;

	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) walk(p);
			else if (ent.name.endsWith('.html')) {
				const html = fs.readFileSync(p, 'utf8');
				for (const m of html.matchAll(GO_SLUG_RE)) out.add(m[1]);
			}
		}
	}
	walk(path.resolve(distDir));
	return out;
}

/** Table go-table.json au commit f41bd1e (git, sans shell). */
export function readF41GoTable(rootDir) {
	const cwd = rootDir || path.resolve(SCRIPT_DIR, '..');
	const git = spawnSync('git', ['show', 'f41bd1e:scripts/go-table.json'], {
		cwd,
		encoding: 'utf8',
		maxBuffer: 64 * 1024 * 1024,
	});
	if (git.status !== 0) {
		throw new Error(`git show f41bd1e:scripts/go-table.json : ${git.stderr || git.error || 'échec'}`);
	}
	return JSON.parse(git.stdout);
}

/** Liens Amazon directs avec ?tag= (hors tables go-table), aligné garde-fou PUBLISH. */
const DIRECT_AMAZON_TAG_RE =
	/https?:\/\/(?:[a-z0-9-]+\.)*amazon\.[a-z.]+\/[^"'\s<>]*(?:\?|&)[^"'\s<>]*\btag=/gi;

const AMAZON_HOST_RE =
	/https?:\/\/(?:www\.)?(amazon\.(?:fr|de|it|es|nl|co\.uk|com|ca))\/[^"'\s<>]*(?:\?|&)[^"'\s<>]*\btag=([A-Za-z0-9_.-]+)/gi;

const HOST2PAYS = {
	'amazon.fr': 'fr',
	'amazon.de': 'de',
	'amazon.it': 'it',
	'amazon.es': 'es',
	'amazon.nl': 'nl',
	'amazon.co.uk': 'uk',
	'amazon.com': 'us',
	'amazon.ca': 'ca',
};

export function loadRobotEducatifAmazonTags() {
	const cfg = JSON.parse(fs.readFileSync(path.join(SCRIPT_DIR, 'amazon-tags-par-site.json'), 'utf8'));
	const site = cfg.sites?.robot_educatif;
	if (!site?.tags) throw new Error('amazon-tags-par-site.json : robot_educatif.tags manquant');
	return { current: site.tags, legacy: cfg.anciens_tags || {} };
}

/** @param {Set<string>|null} liveImportFullRels dist-relative paths (index.html) from live-import/full */
export function countDirectAmazonTagLinks(
	distDir,
	{ maxSamples = 5, liveImportFullRels = null, amazonTags = null } = {},
) {
	const root = path.resolve(distDir);
	let count = 0;
	let generatedMaxPerFile = 0;
	let generatedWorstFile = null;
	let liveImportLinks = 0;
	let liveImportBadTag = 0;
	const samples = [];
	const badTagSamples = [];

	function tagAllowed(pays, tag) {
		if (!amazonTags || !pays) return true;
		const want = amazonTags.current[pays];
		const leg = amazonTags.legacy[pays];
		return tag === want || tag === leg;
	}

	function walk(dir) {
		for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
			const p = path.join(dir, ent.name);
			if (ent.isDirectory()) {
				walk(p);
				continue;
			}
			const base = ent.name.toLowerCase();
			if (base === 'go-table.php' || base === 'go-table.json') continue;
			if (!base.endsWith('.html') && base !== 'go-table.php') continue;
			const rel = path.relative(root, p).replace(/\\/g, '/');
			const isLiveImport =
				(liveImportFullRels?.has(rel) ?? false) || skipStrictAmazonDistChecks(rel);
			const html = fs.readFileSync(p, 'utf8');
			if (isLiveImport) {
				for (const m of html.matchAll(AMAZON_HOST_RE)) {
					liveImportLinks++;
					const pays = HOST2PAYS[m[1].toLowerCase()];
					const tag = m[2];
					if (!tagAllowed(pays, tag)) {
						liveImportBadTag++;
						if (badTagSamples.length < maxSamples) {
							badTagSamples.push({ file: rel, host: m[1], tag, pays });
						}
					}
				}
				continue;
			}
			let fileCount = 0;
			for (const m of html.matchAll(DIRECT_AMAZON_TAG_RE)) {
				count++;
				fileCount++;
				if (samples.length < maxSamples) {
					samples.push({ file: rel, match: m[0].slice(0, 120) });
				}
			}
			if (fileCount > generatedMaxPerFile) {
				generatedMaxPerFile = fileCount;
				generatedWorstFile = rel;
			}
		}
	}
	if (fs.existsSync(root)) walk(root);
	return {
		count,
		samples,
		generatedMaxPerFile,
		generatedWorstFile,
		liveImportLinks,
		liveImportBadTag,
		badTagSamples,
	};
}

export function loadLegacyAliases() {
	if (!fs.existsSync(LEGACY_FILE)) return new Map();
	const data = JSON.parse(fs.readFileSync(LEGACY_FILE, 'utf8'));
	const links = data.links || data;
	return new Map(Object.entries(links));
}

/** Injecte les alias legacy dans une Map id -> entry (go-links). */
export function applyLegacyToTable(table, urlToId = null) {
	const legacy = loadLegacyAliases();
	for (const [id, entry] of legacy) {
		const { legacyAlias: _drop, ...rest } = entry;
		const row = { ...rest, legacyAlias: true };
		table.set(id, row);
		if (urlToId && row.url && !urlToId.has(row.url)) urlToId.set(row.url, id);
	}
	return legacy.size;
}

export function legacyIdSet() {
	return new Set(loadLegacyAliases().keys());
}