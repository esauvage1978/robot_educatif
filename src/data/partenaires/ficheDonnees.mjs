import fs from 'node:fs';
import path from 'node:path';
import { racineProjet } from '../../lib/racine-projet.mjs';
import promosCatalogue from '../promos.json';
import { descriptionPartenaire } from './partnerBlurbs.mjs';

const root = racineProjet();

function lireJson(abs) {
	if (!fs.existsSync(abs)) return null;
	return JSON.parse(fs.readFileSync(abs, 'utf8'));
}

const goLinks = lireJson(path.join(root, 'scripts/go-table.json'))?.links || {};
const prixJour = lireJson(path.join(root, 'public/prix-du-jour.json'))?.produits || [];

const urlToGo = new Map();
const goParMidAccueil = new Map();
for (const [id, row] of Object.entries(goLinks)) {
	const url = row?.url;
	if (!url) continue;
	urlToGo.set(url, `/go/${id}/`);
	const mid = String(row.mid || '');
	if (!mid) continue;
	try {
		const u = new URL(url);
		const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
		if (ued) {
			const dest = new URL(ued);
			const pathOnly = dest.pathname.replace(/\/$/, '');
			if (!pathOnly || pathOnly === '/') {
				if (!goParMidAccueil.has(mid)) goParMidAccueil.set(mid, `/go/${id}/`);
			}
		}
	} catch {
		/* ignore */
	}
}

export function midPartenaire(partner) {
	const src = `${partner.liens || ''} ${partner.bouton || ''}`;
	const m = src.match(/awinmid=(\d+)/i) || src.match(/(?:^|[^\d])mid=(\d+)/i);
	return m ? m[1] : '';
}

export function goDepuisHref(href) {
	if (!href) return '';
	return urlToGo.get(href) || '';
}

export function boutiqueGo(partner) {
	const mid = midPartenaire(partner);
	if (mid && goParMidAccueil.has(mid)) return goParMidAccueil.get(mid);
	if (partner.bouton) return goDepuisHref(partner.bouton);
	return '';
}

function normaliseProduitNom(nom) {
	return String(nom || '')
		.replace(/\s*–\s*Packs combinés.*/i, '')
		.replace(/\s*-\s*Pack.*/i, '')
		.trim();
}

function scoreProduitPhare(nom) {
	const n = nom.toLowerCase();
	if (/pack|accessoir|kit|maintenance|manutenzione|mantenimiento/i.test(n)) return 0;
	if (/robot|aspir|vacuum|flow|freo|deebot|mbot|imprim|printer|3d|station/i.test(n)) return 3;
	return 1;
}

export function produitsPhares(partner, limite = 6) {
	const mid = midPartenaire(partner);
	if (!mid) return [];
	const vus = new Set();
	const candidats = [];
	for (const row of prixJour) {
		if (String(row.mid) !== mid) continue;
		const titre = normaliseProduitNom(row.nom);
		const key = titre.toLowerCase();
		if (!titre || vus.has(key)) continue;
		const go = goDepuisHref(row.href);
		if (!go) continue;
		vus.add(key);
		candidats.push({
			titre,
			go,
			image: row.image || '',
			score: scoreProduitPhare(titre),
		});
	}
	candidats.sort((a, b) => b.score - a.score || a.titre.localeCompare(b.titre, 'fr'));
	return candidats.slice(0, limite).map(({ titre, go, image }) => ({ titre, go, image }));
}

function langPromo(lang) {
	if (lang === 'uk' || lang === 'ca' || lang === 'us') return 'en';
	return lang;
}

function promoActive(p) {
	const fin = String(p.end || '').slice(0, 10);
	if (!fin) return true;
	return fin >= '2026-12-22';
}

export function codesPromoPartenaire(partner, lang) {
	const registreCode = String(partner.codePromo || '').trim();
	if (registreCode) {
		const shop = partner.bouton || '';
		return [
			{
				code: registreCode,
				titre: partner.nom,
				url: shop,
				go: shop,
			},
		];
	}
	const mid = midPartenaire(partner);
	if (!mid) return [];
	const ui = langPromo(lang);
	return promosCatalogue
		.filter((p) => promoActive(p))
		.filter((p) => {
			const pl = p.lang || 'fr';
			if (pl !== ui && !(ui === 'en' && pl === 'fr')) return false;
			return String(p.url || '').includes(`awinmid=${mid}`);
		})
		.map((p) => ({
			code: String(p.code || '').trim(),
			titre: p.title || p.merchant,
			url: p.url,
			go: goDepuisHref(p.url),
		}));
}

export function enrichirFiche(partner, lang, paysLabel) {
	const description = descriptionPartenaire(partner, lang, paysLabel);
	const boutiqueGoHref = boutiqueGo(partner);
	const produits = produitsPhares(partner);
	const promos = codesPromoPartenaire(partner, lang);
	return { description, boutiqueGoHref, produits, promos };
}