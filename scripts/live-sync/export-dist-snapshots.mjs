#!/usr/bin/env node
/**
 * Refresh committed live-import snapshots from dist/ after SEO edits.
 * Usage: node scripts/live-sync/export-dist-snapshots.mjs dist path1 path2 …
 * Paths are site paths like /installer-mblock-5-sous-windows-10/
 */
import { createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const IMPORT = new URL('../../src/content/live-import/', import.meta.url).pathname;
const MAIN_RE = /<main\b[^>]*class="[^"]*guide-tpl[^"]*"/i;

function flatPath(p) {
	const stem = p.replace(/^\/|\/$/g, '').replaceAll('/', '__');
	return stem || 'home';
}

function htmlPath(dist, p) {
	return p === '/' ? join(dist, 'index.html') : join(dist, p.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

async function writeGz(target, text) {
	mkdirSync(dirname(target), { recursive: true });
	const src = Readable.from([text]);
	const gz = createGzip();
	const out = createWriteStream(target);
	await pipeline(src, gz, out);
}

function headThrough(html) {
	const hi = html.toLowerCase().indexOf('</head>');
	if (hi < 0) return null;
	return html.slice(0, hi + '</head>'.length);
}

function guideSuffix(html) {
	const m = MAIN_RE.exec(html);
	if (!m) return null;
	const endBody = html.toLowerCase().lastIndexOf('</body>');
	if (endBody < 0) return null;
	return html.slice(m.index, endBody);
}

const dist = process.argv[2];
const paths = process.argv.slice(3);
if (!dist || !paths.length) {
	console.error('usage: export-dist-snapshots.mjs DIST /path/ [/path2/ …]');
	process.exit(1);
}

let fullN = 0;
let headN = 0;
let guideN = 0;

for (const p of paths) {
	const f = htmlPath(dist, p);
	if (!existsSync(f)) {
		console.warn('skip missing', f);
		continue;
	}
	const html = readFileSync(f, 'utf8');
	const flat = flatPath(p);
	await writeGz(join(IMPORT, 'full', `${flat}.html.gz`), html);
	fullN++;
	const head = headThrough(html);
	if (head) {
		await writeGz(join(IMPORT, 'heads', `${flat}.html.gz`), head);
		headN++;
	}
	const guide = guideSuffix(html);
	if (guide) {
		await writeGz(join(IMPORT, 'guide-suffix', `${flat}.html.gz`), guide);
		guideN++;
	}
	console.log('exported', p);
}

console.log(JSON.stringify({ full: fullN, heads: headN, guideSuffix: guideN }));