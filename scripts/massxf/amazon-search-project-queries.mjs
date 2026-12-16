/**
 * Requêtes Amazon Search résolues pour projets ESP32 + cas d’usage domotique (SHPP).
 */
import { listProjects } from '../../src/data/esp32Projects/index.mjs';
import { USE_CASES } from '../../src/data/smartHomeUseCases.mjs';

export function listAmazonSearchProjectQueries() {
	const out = [];
	for (const p of listProjects()) {
		for (const [lang, q] of Object.entries(p.searchQueries || {})) {
			if (!q) continue;
			out.push({ id: `esp32:${p.id}`, lang, query: String(q) });
		}
	}
	for (const uc of USE_CASES) {
		const q = uc.keywords ?? uc.title;
		if (!q) continue;
		out.push({ id: `shpp:${uc.id}`, lang: 'fr', query: String(q) });
	}
	return out;
}

export function snapshotKey(lang, query) {
	return `${lang}:${query}`;
}