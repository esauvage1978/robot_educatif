/**
 * En `astro dev`, les pages statiques `dist/go/<id>/` n'existent pas : les liens `/go/<id>/`
 * renvoient 404. Ce middleware lit `scripts/go-table.json` et renvoie une 302 vers l'URL cible.
 * `apply: 'serve'` uniquement — jamais inclus dans le build de production.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeAstroBase } from '../lib/astroBase.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TABLE_PATH = path.join(ROOT, 'scripts/go-table.json');

/** @returns {Record<string, { url?: string }>} */
function readGoLinks() {
	const data = JSON.parse(fs.readFileSync(TABLE_PATH, 'utf8'));
	return data.links ?? data;
}

/** @returns {import('vite').Plugin} */
export function vitePluginDevGoRedirect() {
	/** @type {Record<string, { url?: string }> | null} */
	let links = null;

	return {
		name: 'dev-go-redirect',
		apply: 'serve',
		configureServer(server) {
			const reload = () => {
				try {
					links = readGoLinks();
				} catch {
					links = null;
				}
			};
			reload();
			server.watcher.add(TABLE_PATH);
			server.watcher.on('change', (file) => {
				if (path.resolve(file) === TABLE_PATH) reload();
			});

			const base = normalizeAstroBase(process.env.ASTRO_BASE);
			const basePrefix = base === '/' ? '' : base.replace(/\/$/, '');

			server.middlewares.use((req, res, next) => {
				const raw = req.url ?? '';
				const pathOnly = raw.split('?')[0] ?? '';
				const goPrefix = `${basePrefix}/go/`;
				if (!pathOnly.startsWith(goPrefix)) return next();

				const id = pathOnly.slice(goPrefix.length).replace(/\/$/, '');
				if (!id || id.includes('/')) return next();

				const target = links?.[id]?.url;
				if (!target || !/^https:\/\//i.test(target)) return next();

				res.statusCode = 302;
				res.setHeader('Location', target);
				res.end();
			});
		},
	};
}