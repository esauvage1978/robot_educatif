/** Chemin public d’un détourage produit, ou chaîne vide si le fichier n’existe pas. */
import fs from 'node:fs';
import path from 'node:path';

export function productCutoutRel(productId) {
	const id = String(productId || '').trim();
	if (!id) return '';
	const rel = `/images/products/cutouts/${id}.webp`;
	const abs = path.join(process.cwd(), 'public', ...rel.split('/').filter(Boolean));
	return fs.existsSync(abs) ? rel : '';
}
