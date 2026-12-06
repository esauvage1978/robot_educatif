import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractWitness, WITNESS_PATHS } from './audit-refonte-parite.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '..', process.argv[2] || 'dist');
const out = path.resolve(__dirname, '..', '..', 'ref-avant');

console.log(`Extraction ${WITNESS_PATHS.length} pages témoins depuis ${dist} → ${out}`);
extractWitness(dist, out);
console.log('Terminé.');