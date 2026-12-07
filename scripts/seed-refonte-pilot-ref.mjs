/**
 * Initialise ref-avant pour les pages pilotes passe 3 (référence = dist actuel).
 * À lancer une fois avant audit si les pilotes n'étaient pas dans l'extraction lot 1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLE_REFONTE_WITNESS_PATHS } from '../src/lib/articleRefonte.mjs';
import { extractWitness } from './audit-refonte-parite.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const REF_DIR = path.resolve(ROOT, '..', 'ref-avant');
const dist = path.resolve(ROOT, process.argv[2] || 'dist');

const indexPath = path.join(REF_DIR, '_index.json');
const beforeAll = fs.existsSync(indexPath)
	? JSON.parse(fs.readFileSync(indexPath, 'utf8'))
	: {};

const pilotSummary = extractWitness(dist, path.join(REF_DIR, '_pilot-tmp'));
for (const rel of ARTICLE_REFONTE_WITNESS_PATHS) {
	const data = pilotSummary[rel];
	if (!data || data.error) {
		console.error(`Échec extraction pilote ${rel}`);
		process.exit(1);
	}
	beforeAll[rel] = data;
	const safe = rel.replace(/^\//, '').replace(/\//g, '__');
	fs.writeFileSync(path.join(REF_DIR, `${safe}.json`), JSON.stringify(data, null, 2), 'utf8');
}
fs.writeFileSync(indexPath, JSON.stringify(beforeAll, null, 2), 'utf8');
fs.rmSync(path.join(REF_DIR, '_pilot-tmp'), { recursive: true, force: true });
console.log(`Référence pilote fusionnée (${ARTICLE_REFONTE_WITNESS_PATHS.length} pages) dans ${REF_DIR}`);