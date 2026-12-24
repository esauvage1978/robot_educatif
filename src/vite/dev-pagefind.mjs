/**
 * En `astro dev`, sert `dist/pagefind/` (index généré au build) sous /pagefind/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeAstroBase } from '../lib/astroBase.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const MIME = {
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.pf': 'application/octet-stream',
	'.wasm': 'application/wasm',
};

function pagefindDir() {
	const dist = path.join(ROOT, 'dist', 'pagefind');
	if (fs.existsSync(path.join(dist, 'pagefind.js'))) return dist;
	const pub = path.join(ROOT, 'public', 'pagefind');
	if (fs.existsSync(path.join(pub, 'pagefind.js'))) return pub;
	return null;
}

/** @returns {import('vite').Plugin} */
export function vitePluginDevPagefind() {
	return {
		name: 'dev-pagefind-static',
		apply: 'serve',
		configureServer(server) {
			const base = normalizeAstroBase(process.env.ASTRO_BASE);
			const prefix = `${base === '/' ? '' : base.replace(/\/$/, '')}/pagefind/`;

			server.middlewares.use((req, res, next) => {
				const raw = req.url ?? '';
				const pathOnly = raw.split('?')[0] ?? '';
				if (!pathOnly.startsWith(prefix)) return next();

				const dir = pagefindDir();
				if (!dir) return next();

				const rel = decodeURIComponent(pathOnly.slice(prefix.length));
				if (!rel || rel.includes('..')) return next();

				const file = path.join(dir, rel);
				if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return next();

				const ext = path.extname(file).toLowerCase();
				res.statusCode = 200;
				res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
				res.setHeader('Cache-Control', 'no-cache');
				fs.createReadStream(file).pipe(res);
			});
		},
	};
}