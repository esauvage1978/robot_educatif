import fs from 'node:fs';
import path from 'node:path';
import { racineProjet } from '../../lib/racine-projet.mjs';
const root = racineProjet();
const dir = path.join(root, 'public', 'images', 'partenaires');

function fichierLogo(basename) {
	if (!basename) return '';
	for (const ext of ['svg', 'webp', 'png']) {
		if (fs.existsSync(path.join(dir, `${basename}.${ext}`))) return `/images/partenaires/${basename}.${ext}`;
	}
	return '';
}

/** Cherche un fichier logo local : slug partenaire, puis groupe marque. */
export function srcLogoPartenaire(slug, groupe) {
	return fichierLogo(slug) || fichierLogo(groupe) || '';
}

/** Initiales affichées dans le monogramme (1–3 lettres). */
export function initialesPartenaire(nom) {
	const cleaned = String(nom || '')
		.replace(/\s*\([^)]*\)/g, '')
		.replace(/[^A-Za-zÀ-ÿ0-9\s&.-]/g, ' ')
		.trim();
	const words = cleaned.split(/\s+/).filter(Boolean);
	if (!words.length) return '?';
	if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
	return words
		.slice(0, 3)
		.map((w) => w[0])
		.join('')
		.toUpperCase();
}

/**
 * @param {{ slug: string, nom: string, groupe?: string }} partner
 * @returns {{ src: string, initials: string }}
 */
export function resolvePartnerLogo(partner) {
	if (!partner?.slug) return { src: '', initials: '?' };
	return {
		src: srcLogoPartenaire(partner.slug, partner.groupe),
		initials: initialesPartenaire(partner.nom),
	};
}