import fs from 'node:fs';
import path from 'node:path';
import { racineProjet } from '../../lib/racine-projet.mjs';
import promosCatalogue from '../promos.json';
import { descriptionPartenaire } from './partnerBlurbs.mjs';
import {
	isNonProductPartnerPath,
	productTitleFromPartnerDestUrl,
} from '../../../scripts/lib/partner-product-path.mjs';

const root = racineProjet();
const SITE_AFFID = '3126073';

function lireJson(abs) {
	if (!fs.existsSync(abs)) return null;
	return JSON.parse(fs.readFileSync(abs, 'utf8'));
}

const goLinks = lireJson(path.join(root, 'scripts/go-table.json'))?.links || {};
const prixJour = lireJson(path.join(root, 'public/prix-du-jour.json'))?.produits || [];
const produitsPharesJson = lireJson(path.join(root, 'public/produits-phares.json'));
const productsCatalog = lireJson(path.join(root, 'src/data/products.json')) || {};

const urlToGo = new Map();
const goParMidAccueil = new Map();

function awinAffidValide(url, affidField) {
	if (affidField) return String(affidField) === SITE_AFFID;
	try {
		const u = new URL(url);
		const a = u.searchParams.get('awinaffid') || u.searchParams.get('id') || u.searchParams.get('r') || '';
		if (!a) return true;
		return a === SITE_AFFID;
	} catch {
		return false;
	}
}

/** Hôtes « boutique » observés sur des fiches produit (pas homepage seule). */
const destProduitParMid = new Map();
for (const row of Object.values(goLinks)) {
	const mid = String(row?.mid || '');
	const url = row?.url || '';
	if (!mid || !url || !awinAffidValide(url, row.affid)) continue;
	try {
		const u = new URL(url);
		const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
		if (!ued) continue;
		const dest = new URL(ued);
		const pathOnly = dest.pathname.replace(/\/$/, '');
		if (!pathOnly || pathOnly === '/') continue;
		const host = dest.hostname.toLowerCase().replace(/^www\./, '');
		if (!destProduitParMid.has(mid)) destProduitParMid.set(mid, new Set());
		destProduitParMid.get(mid).add(host);
	} catch {
		/* ignore */
	}
}

const goIdsParMid = new Map();
for (const [id, row] of Object.entries(goLinks)) {
	const url = row?.url;
	if (!url) continue;
	urlToGo.set(url, `/go/${id}/`);
	const midKey = String(row.mid || '');
	if (midKey) {
		if (!goIdsParMid.has(midKey)) goIdsParMid.set(midKey, []);
		goIdsParMid.get(midKey).push(id);
	}
	const mid = String(row.mid || '');
	if (!mid || !awinAffidValide(url, row.affid)) continue;
	try {
		const u = new URL(url);
		const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
		if (!ued) continue;
		const dest = new URL(ued);
		const pathOnly = dest.pathname.replace(/\/$/, '');
		if (pathOnly && pathOnly !== '/') continue;
		const host = dest.hostname.toLowerCase().replace(/^www\./, '');
		const produits = destProduitParMid.get(mid);
		if (produits && produits.size && !produits.has(host)) continue;
		if (!goParMidAccueil.has(mid)) goParMidAccueil.set(mid, `/go/${id}/`);
	} catch {
		/* ignore */
	}
}

export function midPartenaire(partner) {
	const src = `${partner.liens || ''} ${partner.bouton || ''}`;
	const m = src.match(/awinmid=(\d+)/i) || src.match(/(?:^|[^\d])mid=(\d+)/i);
	return m ? m[1] : '';
}

export function goIdsPartenaire(mid) {
	if (!mid) return [];
	return goIdsParMid.get(String(mid)) || [];
}

export function goDepuisHref(href) {
	if (!href) return '';
	return urlToGo.get(href) || '';
}

export function boutiqueGo(partner) {
	if (partner.bouton) {
		const go = goDepuisHref(partner.bouton);
		if (go) return go;
	}
	if (partner.liens && partner.liens !== partner.bouton) {
		const go = goDepuisHref(partner.liens);
		if (go) return go;
	}
	const mid = midPartenaire(partner);
	if (mid && goParMidAccueil.has(mid)) return goParMidAccueil.get(mid);
	return '';
}

const ACCESSOIRE_RE =
	/pack|accessoir|kit de|zusatz|ersatz|zubeh|maintenance|manutenzione|mantenimiento|rechange|brosse|filtre|sac|serpilli|pad|mop|spare|replacement|cable|chargeur|batterie/i;

function normaliseProduitNom(nom) {
	return String(nom || '')
		.replace(/\s*–\s*Packs combinés.*/i, '')
		.replace(/\s*-\s*Pack.*/i, '')
		.trim();
}

function scoreProduitPhare(nom) {
	const n = nom.toLowerCase();
	if (ACCESSOIRE_RE.test(n)) return 0;
	if (/robot|aspir|vacuum|flow|freo|deebot|mbot|imprim|printer|3d|station|mini.?pc|nuc|n100|n150|geekom|air12/i.test(n)) return 3;
	return 1;
}

function hotesPartenaire(partner, mid) {
	const hosts = new Set();
	for (const href of [partner.officiel, partner.bouton, partner.liens]) {
		if (!href) continue;
		try {
			hosts.add(new URL(href).hostname.toLowerCase().replace(/^www\./, ''));
		} catch {
			/* ignore */
		}
	}
	for (const row of Object.values(goLinks)) {
		if (String(row?.mid || '') !== mid) continue;
		const d = String(row.dest || '').toLowerCase().replace(/^www\./, '');
		if (d) hosts.add(d);
	}
	return hosts;
}

function destDepuisAwin(url) {
	try {
		const u = new URL(url);
		const ued = u.searchParams.get('ued') || u.searchParams.get('p') || '';
		if (!ued) return null;
		return new URL(ued);
	} catch {
		return null;
	}
}

function estPageRecherche(dest) {
	const path = dest.pathname.toLowerCase();
	if (path.includes('/search')) return true;
	if (dest.searchParams.has('search_query')) return true;
	if (/\/s$/i.test(path) && dest.searchParams.has('k')) return true;
	return false;
}

function estPageAccueil(dest) {
	const path = dest.pathname.replace(/\/$/, '');
	return !path || path === '';
}

function domaineAccepte(dest, hotes) {
	if (!hotes.size) return true;
	const host = dest.hostname.toLowerCase().replace(/^www\./, '');
	return hotes.has(host);
}

function titreDepuisCheminProduit(pathname) {
	let segment = pathname.replace(/\/$/, '').split('/').pop() || '';
	segment = segment.replace(/\.html?$/i, '');
	if (segment.startsWith('p-')) segment = segment.slice(2);
	segment = segment.replace(/-\d{5,}$/, '');
	if (!segment) return '';
	return segment
		.split('-')
		.filter(Boolean)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
}

function pouserCandidat(candidats, vus, { titre, go, image = '', score }) {
	const nom = normaliseProduitNom(titre);
	const key = nom.toLowerCase();
	if (!nom || vus.has(key)) return;
	const scored = score ?? scoreProduitPhare(nom);
	if (scored === 0) return;
	if (!go) return;
	vus.add(key);
	candidats.push({ titre: nom, go, image, score: scored });
}

function listePlateProduitsPhares(bloc) {
	if (!bloc) return [];
	if (Array.isArray(bloc)) return bloc;
	if (Array.isArray(bloc.produits)) return bloc.produits;
	return [];
}

/** Feeds GMKtec : `public/produits-phares.json` (tableau, `{ produits }`, ou clés `mid` / slug partenaire). */
function lignesProduitsPharesFeed(partner, mid) {
	if (!produitsPharesJson) return [];
	const slug = String(partner.slug || '');
	if (!Array.isArray(produitsPharesJson) && !Array.isArray(produitsPharesJson.produits)) {
		for (const cle of [mid, slug].filter(Boolean)) {
			const list = listePlateProduitsPhares(produitsPharesJson[cle]);
			if (list.length) return list;
		}
		return [];
	}
	const tout = listePlateProduitsPhares(produitsPharesJson);
	return tout.filter((row) => {
		const rowMid = row.mid != null ? String(row.mid) : '';
		const rowSlug = String(row.slug || row.partnerSlug || row.idPartenaire || '');
		if (mid && rowMid === mid) return true;
		if (slug && rowSlug === slug) return true;
		return false;
	});
}

function goDepuisLignePhare(row) {
	const brut = String(row.go || row.goHref || '').trim();
	if (brut.startsWith('/go/')) return brut.endsWith('/') ? brut : `${brut}/`;
	const goId = row.goId || row.goKey;
	if (goId) {
		const id = String(goId).replace(/^\/go\//, '').replace(/\/$/, '');
		return id ? `/go/${id}/` : '';
	}
	return goDepuisHref(row.href || row.url || '');
}

function candidatsDepuisLignesPhares(lignes, vus) {
	const candidats = [];
	for (const row of lignes) {
		const titre = normaliseProduitNom(row.nom || row.titre || row.name);
		const key = titre.toLowerCase();
		if (!titre || vus.has(key)) continue;
		const score = scoreProduitPhare(titre);
		if (score === 0) continue;
		const go = goDepuisLignePhare(row);
		if (!go) continue;
		vus.add(key);
		candidats.push({
			titre,
			go,
			image: row.image || row.img || '',
			score,
		});
	}
	return candidats;
}

function candidatsDepuisFallback(partner, mid, limite) {
	const hotes = hotesPartenaire(partner, mid);
	const vus = new Set();
	const candidats = [];
	for (const row of prixJour) {
		if (String(row.mid) !== mid) continue;
		pouserCandidat(candidats, vus, {
			titre: row.nom,
			go: goDepuisHref(row.href),
			image: row.image || '',
		});
	}
	if (candidats.length < limite) {
		produitsDepuisGoTable(mid, hotes, candidats, vus);
	}
	if (candidats.length < limite) {
		produitsDepuisCatalogue(mid, candidats, vus);
	}
	candidats.sort((a, b) => b.score - a.score || a.titre.localeCompare(b.titre, 'fr'));
	return candidats;
}

function produitsDepuisGoTable(mid, hotes, candidats, vus) {
	for (const [id, row] of Object.entries(goLinks)) {
		if (String(row?.mid || '') !== mid) continue;
		const url = row?.url;
		if (!url || !awinAffidValide(url, row.affid)) continue;
		const dest = destDepuisAwin(url);
		if (!dest || !domaineAccepte(dest, hotes)) continue;
		if (estPageAccueil(dest) || estPageRecherche(dest)) continue;
		if (isNonProductPartnerPath(dest.pathname)) continue;
		const titre =
			productTitleFromPartnerDestUrl(dest.href) || titreDepuisCheminProduit(dest.pathname);
		if (!titre) continue;
		pouserCandidat(candidats, vus, {
			titre,
			go: `/go/${id}/`,
			score: scoreProduitPhare(titre),
		});
	}
}

function midDepuisGoHref(href) {
	const m = String(href || '').match(/\/go\/([^/]+)\//);
	if (!m) return '';
	return String(goLinks[m[1]]?.mid || '');
}

function produitsDepuisCatalogue(mid, candidats, vus) {
	for (const row of Object.values(productsCatalog)) {
		if (!row || typeof row !== 'object') continue;
		const nom = row.name || row.nom;
		if (!nom) continue;
		let go = '';
		for (const val of Object.values(row)) {
			if (typeof val !== 'string' || !val.includes('/go/')) continue;
			if (midDepuisGoHref(val) !== mid) continue;
			go = val.startsWith('/go/') ? val : goDepuisHref(val) || '';
			if (go) break;
		}
		if (!go) continue;
		const image = row.image || row.imageAmazon || '';
		pouserCandidat(candidats, vus, {
			titre: nom,
			go,
			image,
			score: scoreProduitPhare(nom) + 1,
		});
	}
}

export function produitsPhares(partner, limite = 6) {
	const mid = midPartenaire(partner);
	if (!mid) return [];
	const feed = lignesProduitsPharesFeed(partner, mid);
	const candidats =
		feed.length > 0
			? candidatsDepuisLignesPhares(feed, new Set())
			: candidatsDepuisFallback(partner, mid, limite);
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