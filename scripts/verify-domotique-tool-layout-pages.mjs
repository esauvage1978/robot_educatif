#!/usr/bin/env node
/**
 * Vérifie le rendu des pages DomotiqueToolLayout (dist ou preview).
 * Échoue si : icône de titre Rxm > 80px, H1 absent ou en double, débordement horizontal.
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOMOTIQUE_TOOL_LAYOUT_ROUTES } from './domotique-tool-layout-routes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const MAX_TITLE_ICON_PX = 80;
const baseFromEnv = process.env.VERIFY_BASE_URL;

async function staticServer() {
	const mime = {
		'.html': 'text/html; charset=utf-8',
		'.js': 'text/javascript',
		'.css': 'text/css',
		'.webp': 'image/webp',
		'.png': 'image/png',
		'.svg': 'image/svg+xml',
		'.woff2': 'font/woff2',
		'.json': 'application/json',
	};
	return new Promise((resolve) => {
		const server = createServer(async (req, res) => {
			let urlPath = decodeURIComponent(req.url?.split('?')[0] || '/');
			if (urlPath.endsWith('/')) urlPath += 'index.html';
			const filePath = path.join(dist, urlPath.replace(/^\//, ''));
			try {
				const buf = await readFile(filePath);
				const ext = path.extname(filePath);
				res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
				res.end(buf);
			} catch {
				res.writeHead(404);
				res.end('Not found');
			}
		});
		server.listen(0, '127.0.0.1', () => {
			const { port } = server.address();
			resolve({ server, base: `http://127.0.0.1:${port}` });
		});
	});
}

/** @param {import('playwright').Page} page */
async function auditPage(page, route) {
	const errors = [];
	await page.goto(route, { waitUntil: 'networkidle', timeout: 60_000 });

	const h1Count = await page.locator('main h1, .guide-tpl h1, .ph-head h1').count();
	if (h1Count === 0) errors.push('h1 manquant');
	if (h1Count > 1) errors.push(`h1 en double (${h1Count})`);

	const overflow = await page.evaluate(() => {
		const doc = document.documentElement;
		return doc.scrollWidth > doc.clientWidth + 2;
	});
	if (overflow) errors.push('débordement horizontal');

	const bigIcons = await page.evaluate((maxPx) => {
		const nodes = document.querySelectorAll('.st-bubble svg, .st .st-bubble svg, h2.st .st-bubble svg');
		const bad = [];
		nodes.forEach((el, i) => {
			const r = el.getBoundingClientRect();
			if (r.width > maxPx || r.height > maxPx) {
				bad.push({ i, w: Math.round(r.width), h: Math.round(r.height) });
			}
		});
		return bad;
	}, MAX_TITLE_ICON_PX);
	if (bigIcons.length) {
		errors.push(
			`icône(s) titre trop grande(s): ${bigIcons.map((b) => `${b.w}×${b.h}px`).join(', ')}`,
		);
	}

	return errors;
}

async function main() {
	let base = baseFromEnv;
	let server;
	if (!base) {
		({ server, base } = await staticServer());
	}
	const browser = await chromium.launch({ headless: true });
	const failures = [];
	const viewports = [
		{ name: 'desktop', width: 1280, height: 900 },
		{ name: 'mobile', width: 390, height: 844 },
	];
	const tableRoutes = DOMOTIQUE_TOOL_LAYOUT_ROUTES.filter((r) =>
		/matrice|matrix|matriz|kompatibilit|tableau-raspberry|hat/i.test(r),
	);

	for (const vp of viewports) {
		const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
		const page = await context.newPage();
		const routes = vp.name === 'mobile' ? tableRoutes : DOMOTIQUE_TOOL_LAYOUT_ROUTES;
		for (const route of routes) {
			const url = `${base}${route}`;
			try {
				const errs = await auditPage(page, url);
				if (vp.name === 'mobile' && tableRoutes.includes(route)) {
					const tableOk = await page.evaluate(() => {
						const wrap = document.querySelector('.cmx-table-wrap');
						const cards = document.querySelector('.cmx-cards');
						if (cards && getComputedStyle(cards).display !== 'none') return true;
						if (!wrap || wrap.offsetParent === null) return true;
						const table = wrap.querySelector('.cmx-table');
						if (!table) return false;
						const col = table.querySelector('th');
						if (!col) return false;
						return col.getBoundingClientRect().width >= 48;
					});
					if (!tableOk) errs.push('tableau matrice illisible à 390px');
				}
				if (errs.length) failures.push({ route: `${route} [${vp.name}]`, errs });
				else process.stdout.write('.');
			} catch (e) {
				failures.push({ route: `${route} [${vp.name}]`, errs: [e instanceof Error ? e.message : String(e)] });
			}
		}
		await context.close();
	}
	console.log('');

	await browser.close();
	if (server) server.close();

	if (failures.length) {
		console.error('[verify-domotique-tool-layout] ÉCHEC sur', failures.length, 'route(s):');
		for (const f of failures) {
			console.error(' —', f.route, '→', f.errs.join('; '));
		}
		process.exit(1);
	}
	console.log(
		`[verify-domotique-tool-layout] OK — ${DOMOTIQUE_TOOL_LAYOUT_ROUTES.length} routes`,
	);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});