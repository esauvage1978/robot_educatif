/**
 * Contrôle quotidien des liens partenaires /go/ (hors Amazon) à partir des flux Awin uniquement.
 * Aucune requête vers les sites marchands, aucun clic Awin.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PARTENAIRES, destination } from './regles.mjs';

export const VERDICTS = {
  OK: 'ok',
  HORS_STOCK: 'hors-stock',
  URL_CHANGEE: 'url-fiche-changee',
  DISPARU: 'produit-disparu-du-flux',
  RECHERCHE: 'lien-recherche',
  ACCUEIL: 'lien-accueil',
  SANS_FLUX: 'boutique-sans-flux',
  FLUX_ERREUR: 'flux-en-erreur',
};

const LANGUES_ACCUEIL = new Set([
  'fr', 'en', 'de', 'it', 'es', 'nl', 'pt', 'uk', 'us', 'ca', 'be', 'ch', 'at', 'eu', 'int',
  'fr-fr', 'en-us', 'en-gb', 'en-ca', 'de-de', 'it-it', 'es-es', 'nl-nl',
]);

const PARAMS_IGNORE = new Set([
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id',
  'gclid', 'fbclid', 'mc_cid', 'mc_eid', 'ref', 'refid', 'referrer', 'source', 'awinaffid',
]);

export function eanNormal(valeur) {
  const chiffres = String(valeur || '').replace(/\D/g, '');
  if (chiffres.length < 8 || chiffres.length > 14) return '';
  return chiffres.padStart(14, '0');
}

export function extraireUed(url) {
  try {
    const u = new URL(String(url || ''));
    return u.searchParams.get('ued') || u.searchParams.get('uedid') || '';
  } catch {
    return '';
  }
}

export function extraireIdsTracking(url) {
  const ids = new Set();
  try {
    const u = new URL(String(url || ''));
    for (const cle of ['p', 'productid', 'product_id', 'aw_product_id']) {
      const v = (u.searchParams.get(cle) || '').trim();
      if (v) ids.add(v);
    }
  } catch {
    /* ignore */
  }
  return ids;
}

export function normaliserUrl(url) {
  if (!url) return '';
  try {
    const href = /^https?:/i.test(url) ? url : `https://${url}`;
    const u = new URL(href);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    let chemin = u.pathname || '/';
    try {
      chemin = decodeURIComponent(chemin);
    } catch {
      /* garde le chemin brut */
    }
    chemin = chemin.toLowerCase().replace(/\/+$/, '') || '/';
    const params = [];
    for (const [k, v] of u.searchParams.entries()) {
      if (PARAMS_IGNORE.has(k.toLowerCase())) continue;
      params.push(`${k.toLowerCase()}=${v.toLowerCase()}`);
    }
    params.sort();
    return params.length ? `${host}${chemin}?${params.join('&')}` : `${host}${chemin}`;
  } catch {
    return String(url).toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
  }
}

export function classerDestination(ued) {
  if (!ued) return 'sans-dest';
  let href = String(ued);
  if (!/^https?:/i.test(href)) href = `https://${href}`;
  let chemin = '';
  let recherche = '';
  try {
    const u = new URL(href);
    chemin = u.pathname || '/';
    recherche = u.search || '';
  } catch {
    return 'invalide';
  }
  const p = `${chemin}${recherche}`.toLowerCase();
  if (
    /\/search(\/|$)/.test(chemin.toLowerCase())
    || /\/recherche\b/.test(chemin.toLowerCase())
    || /\/catalogsearch\//.test(chemin.toLowerCase())
    || /\/search\/results/.test(chemin.toLowerCase())
    || /[?&](q|query|search_query|keyword|search|searchtext|s)=/.test(recherche.toLowerCase())
  ) {
    return 'recherche';
  }
  const segments = chemin.split('/').filter(Boolean).map((s) => s.toLowerCase());
  if (segments.length === 0) return 'accueil';
  if (segments.length === 1 && LANGUES_ACCUEIL.has(segments[0])) return 'accueil';
  return 'fiche';
}

export function extraireEansDepuisTexte(texte, options = {}) {
  const brut = String(texte || '');
  const eans = new Set();
  // Dans une URL, on ne retient que 12 à 14 chiffres (EAN/UPC/GTIN),
  // pour ne pas prendre un identifiant boutique à 8 chiffres.
  const min = options.min == null ? 8 : options.min;
  const motif = min >= 12 ? /(?<!\d)(\d{12,14})(?!\d)/g : /(?<!\d)(\d{8,14})(?!\d)/g;
  let m;
  while ((m = motif.exec(brut))) {
    if (m[1].length < min) continue;
    const n = eanNormal(m[1]);
    if (n) eans.add(n);
  }
  return eans;
}

export function nomDepuisRecherche(ued) {
  if (!ued) return '';
  try {
    const href = /^https?:/i.test(ued) ? ued : `https://${ued}`;
    const u = new URL(href);
    for (const cle of ['search_query', 'query', 'q', 'keyword', 'search', 'searchtext', 's']) {
      const v = u.searchParams.get(cle);
      if (v && v.trim()) return v.trim();
    }
  } catch {
    /* ignore */
  }
  return '';
}

export function nomDepuisSlug(ued) {
  if (!ued) return '';
  try {
    const href = /^https?:/i.test(ued) ? ued : `https://${ued}`;
    const u = new URL(href);
    const segments = u.pathname.split('/').filter(Boolean);
    if (!segments.length) return '';
    const dernier = segments[segments.length - 1].replace(/\.(html?|php|aspx)$/i, '');
    return decodeURIComponent(dernier).replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  } catch {
    return '';
  }
}

export function normaliserNom(nom) {
  return String(nom || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function nomsCompatibles(a, b) {
  const na = normaliserNom(a);
  const nb = normaliserNom(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (na.length < 10 || nb.length < 10) return false;
  if (na.includes(nb) || nb.includes(na)) {
    return Math.min(na.length, nb.length) >= 12;
  }
  const ta = new Set(na.split(' ').filter((t) => t.length >= 3));
  const tb = new Set(nb.split(' ').filter((t) => t.length >= 3));
  if (ta.size < 2 || tb.size < 2) return false;
  let communs = 0;
  for (const t of ta) if (tb.has(t)) communs += 1;
  const ratio = communs / Math.min(ta.size, tb.size);
  return communs >= 2 && ratio >= 0.7;
}

function champ(row, ...cles) {
  for (const cle of cles) {
    if (row && row[cle] != null && String(row[cle]).trim()) return String(row[cle]).trim();
  }
  return '';
}

function stockDuRow(row) {
  const vente = champ(row, 'is_for_sale').toLowerCase();
  if (vente === '0' || vente === 'no' || vente === 'false') return false;
  if (!('in_stock' in row) && !('availability' in row)) return null;
  const brut = champ(row, 'in_stock', 'availability').toLowerCase();
  if (!brut || brut === '0' || brut === 'no' || brut === 'false' || /out of stock|rupture|nicht verf|non disponib|agotad|sin stock/.test(brut)) {
    return false;
  }
  return true;
}

function prixDuRow(row, ligne) {
  if (ligne && ligne.prix != null) {
    return { prix: ligne.prix, devise: ligne.devise || champ(row, 'currency').toUpperCase() };
  }
  const brut = champ(row, 'search_price', 'sale_price', 'price');
  const m = brut.replace(',', '.').match(/-?\d+(?:\.\d+)?/);
  const prix = m ? Number(m[0]) : null;
  const devise = (brut.match(/[A-Z]{3}/) || [champ(row, 'currency').toUpperCase()])[0] || '';
  return { prix: Number.isFinite(prix) ? prix : null, devise };
}

function parcourirProduits(obj, acc) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    for (const item of obj) parcourirProduits(item, acc);
    return;
  }
  const urls = [];
  for (const valeur of Object.values(obj)) {
    if (typeof valeur === 'string' && /awin1\.com/i.test(valeur)) urls.push(valeur);
    else if (valeur && typeof valeur === 'object') parcourirProduits(valeur, acc);
  }
  if (urls.length) {
    acc.push({
      nom: obj.name || obj.nom || obj.title || obj.id || '',
      asin: obj.asin || '',
      ean: obj.ean || obj.gtin || '',
      urls,
    });
  }
}

function nomBoutique(mid, fallback = '') {
  const p = PARTENAIRES.find((x) => String(x.mid) === String(mid));
  return p?.nom || fallback || `mid ${mid}`;
}

export function dossierDataUpdate(racineSite) {
  if (process.env.DATA_UPDATE_DIR) return process.env.DATA_UPDATE_DIR;
  const candidats = [
    path.join(racineSite, '..', 'dashboard', 'data_update'),
    'C:\\grokbot\\affiliate\\dashboard\\data_update',
  ];
  for (const dossier of candidats) {
    if (fs.existsSync(dossier)) return dossier;
  }
  return path.join(racineSite, 'data_update');
}

export function chargerLiensPartenaires(racineSite) {
  const fichierGo = path.join(racineSite, 'scripts', 'go-table.json');
  const fichierProduits = path.join(racineSite, 'src', 'data', 'products.json');
  const produits = [];
  if (fs.existsSync(fichierProduits)) {
    try {
      parcourirProduits(JSON.parse(fs.readFileSync(fichierProduits, 'utf8')), produits);
    } catch (err) {
      console.error(`products.json illisible : ${err.message}`);
    }
  }
  const parUrl = new Map();
  for (const p of produits) {
    for (const url of p.urls) {
      parUrl.set(url, p);
      const ued = extraireUed(url);
      if (ued) parUrl.set(normaliserUrl(ued), p);
    }
  }

  let domaine = '';
  const liens = [];
  if (!fs.existsSync(fichierGo)) {
    return { domaine, liens, source: null };
  }
  const table = JSON.parse(fs.readFileSync(fichierGo, 'utf8'));
  domaine = table.site || '';
  const entrees = table.links && typeof table.links === 'object' ? Object.entries(table.links) : [];
  for (const [go, brut] of entrees) {
    if (!brut || brut.merchant === 'amazon') continue;
    const url = String(brut.url || '');
    const mid = String(brut.mid || '').trim();
    if (!mid) continue;
    const ued = extraireUed(url) || (brut.dest && /[/?]/.test(String(brut.dest)) ? String(brut.dest) : '');
    const classe = classerDestination(ued);
    const ficheOuRecherche = classe === 'fiche' || classe === 'recherche';
    const produit = parUrl.get(url) || parUrl.get(normaliserUrl(ued)) || null;
    const eans = extraireEansDepuisTexte(ued, { min: 12 });
    if (produit?.ean) {
      const n = eanNormal(produit.ean);
      if (n) eans.add(n);
    }
    const nom = (produit?.nom || nomDepuisRecherche(ued) || (classe === 'fiche' ? nomDepuisSlug(ued) : '')).slice(0, 180);
    const ids = extraireIdsTracking(url);
    liens.push({
      go,
      mid,
      url,
      ued,
      urlNorm: normaliserUrl(ued),
      classe: classe === 'invalide' || classe === 'sans-dest' ? (ued ? 'accueil' : 'sans-dest') : classe,
      viseFiche: ficheOuRecherche && classe === 'fiche',
      boutique: nomBoutique(mid),
      nom,
      asin: produit?.asin || '',
      eans,
      ids,
      trouve: null,
      methode: '',
      verdict: '',
      detail: '',
    });
  }
  return { domaine, liens, source: fichierGo };
}

function meilleurMatch(actuel, candidat, methode) {
  if (!actuel) return { ...candidat, methode };
  const rang = { ean: 4, url: 3, id: 2, nom: 1 };
  const rN = rang[methode] || 0;
  const rA = rang[actuel.methode] || 0;
  if (rN > rA) return { ...candidat, methode };
  if (rN < rA) return actuel;
  if (candidat.stock === true && actuel.stock !== true) return { ...candidat, methode };
  if (candidat.prix != null && (actuel.prix == null || candidat.prix < actuel.prix)) return { ...candidat, methode };
  return actuel;
}

export function creerControle({ liens, aujourdhui, site, domaine, dossierRapports }) {
  const liste = liens || [];
  const parMid = new Map();
  for (const lien of liste) {
    const mid = String(lien.mid);
    if (!parMid.has(mid)) parMid.set(mid, []);
    parMid.get(mid).push(lien);
  }
  const feeds = new Map();

  function candidat(mid, ligne, row) {
    const ean = eanNormal(champ(row, 'ean', 'product_gtin', 'gtin'));
    const url = (ligne && ligne.url) || destination(row) || champ(row, 'merchant_deep_link');
    const { prix, devise } = prixDuRow(row, ligne);
    return {
      mid: String(mid),
      ean,
      eanBoutique: champ(row, 'ean', 'product_gtin', 'gtin'),
      nom: champ(row, 'product_name', 'title').slice(0, 180),
      url,
      urlNorm: normaliserUrl(url),
      ids: [champ(row, 'aw_product_id'), champ(row, 'merchant_product_id')].filter(Boolean),
      prix,
      devise,
      stock: stockDuRow(row),
      idBoutique: champ(row, 'merchant_product_id', 'aw_product_id'),
    };
  }

  function voir(mid, ligne, row) {
    const groupe = parMid.get(String(mid));
    if (!groupe || !groupe.length) return;
    const c = candidat(mid, ligne, row);
    for (const lien of groupe) {
      let methode = '';
      if (c.ean && lien.eans.has(c.ean)) methode = 'ean';
      else if (lien.urlNorm && c.urlNorm && lien.urlNorm === c.urlNorm) methode = 'url';
      else if (c.ids.some((id) => lien.ids.has(id))) methode = 'id';
      else if ((lien.viseFiche || lien.classe === 'recherche') && nomsCompatibles(lien.nom, c.nom)) methode = 'nom';
      if (!methode) continue;
      lien.trouve = meilleurMatch(lien.trouve, c, methode);
      lien.methode = lien.trouve.methode;
    }
  }

  function marquerFeed(mid, statut) {
    const m = String(mid);
    const deja = feeds.get(m) || { ok: 0, erreur: 0 };
    if (statut === 'ok') deja.ok += 1;
    else if (statut === 'erreur') deja.erreur += 1;
    feeds.set(m, deja);
  }

  function etatFlux(mid) {
    const m = String(mid);
    const info = feeds.get(m);
    if (info) {
      if (info.erreur > 0) return 'erreur';
      if (info.ok > 0) return 'ok';
    }
    if (parMid.has(m) && !(PARTENAIRES.some((p) => String(p.mid) === m) || info)) {
      /* mid vu dans les liens ; le statut réel est posé à la fin si aucun flux n'a été tenté */
    }
    return '';
  }

  function midsALire() {
    const mids = new Set();
    for (const lien of liste) {
      if (lien.viseFiche || lien.classe === 'recherche') mids.add(String(lien.mid));
    }
    return [...mids];
  }

  function attribuerVerdicts(etatConnu = new Map()) {
    for (const lien of liste) {
      if (lien.classe === 'recherche') {
        lien.verdict = VERDICTS.RECHERCHE;
        if (lien.trouve) {
          lien.detail = `Produit trouvé dans le flux (${lien.methode || 'correspondance'}) : ${lien.trouve.url || 'sans URL'}`;
        }
        continue;
      }
      if (lien.classe === 'accueil' || lien.classe === 'sans-dest') {
        lien.verdict = VERDICTS.ACCUEIL;
        if (lien.trouve) {
          lien.detail = `Produit trouvé dans le flux : ${lien.trouve.url || 'sans URL'}`;
        }
        continue;
      }
      const flux = etatConnu.get(String(lien.mid)) || etatFlux(lien.mid) || 'absent';
      if (lien.trouve) {
        const urlDifferente = Boolean(lien.urlNorm && lien.trouve.urlNorm && lien.urlNorm !== lien.trouve.urlNorm);
        if (urlDifferente) {
          lien.verdict = VERDICTS.URL_CHANGEE;
          lien.detail = `URL dans le flux : ${lien.trouve.url || ''}`;
          if (lien.trouve.stock === false) lien.detail += ' ; hors stock';
        } else if (lien.trouve.stock === false) {
          lien.verdict = VERDICTS.HORS_STOCK;
        } else {
          lien.verdict = VERDICTS.OK;
        }
        continue;
      }
      if (flux === 'absent') {
        lien.verdict = VERDICTS.SANS_FLUX;
        lien.detail = 'Aucun flux Awin pour cette boutique dans le compte';
      } else if (flux === 'erreur') {
        lien.verdict = VERDICTS.FLUX_ERREUR;
        lien.detail = 'Le flux Awin de cette boutique a échoué ; le produit n’a pas pu être vérifié';
      } else {
        lien.verdict = VERDICTS.DISPARU;
        lien.detail = 'Fiche absente du flux Awin du jour';
      }
    }
  }

  function offresPrix() {
    const offres = [];
    const vus = new Set();
    for (const lien of liste) {
      const t = lien.trouve;
      if (!t || !t.ean || t.prix == null) continue;
      const cle = `${t.ean}|${t.mid}`;
      if (vus.has(cle)) continue;
      vus.add(cle);
      offres.push({
        ean: t.eanBoutique || t.ean.replace(/^0+/, '') || t.ean,
        ean14: t.ean,
        eanBoutique: t.eanBoutique,
        nom: t.nom || lien.nom,
        asin: lien.asin || '',
        mid: t.mid,
        boutique: nomBoutique(t.mid, lien.boutique),
        prix: t.prix,
        devise: t.devise || '',
        url: t.url || '',
        nomBoutique: t.nom,
        idBoutique: t.idBoutique || '',
        stock: t.stock !== false,
        releve: aujourdhui,
        source: 'controle-liens',
      });
    }
    return offres;
  }

  function rapportJson(etatConnu) {
    const parVerdict = {};
    const parBoutique = new Map();
    for (const lien of liste) {
      parVerdict[lien.verdict] = (parVerdict[lien.verdict] || 0) + 1;
      if (!parBoutique.has(lien.mid)) {
        parBoutique.set(lien.mid, {
          mid: lien.mid,
          nom: nomBoutique(lien.mid, lien.boutique),
          totaux: {},
        });
      }
      const b = parBoutique.get(lien.mid);
      b.totaux[lien.verdict] = (b.totaux[lien.verdict] || 0) + 1;
    }
    const problemes = liste
      .filter((l) => l.verdict && l.verdict !== VERDICTS.OK)
      .map((l) => ({
        go: l.go,
        mid: l.mid,
        boutique: nomBoutique(l.mid, l.boutique),
        verdict: l.verdict,
        url: l.url,
        dest: l.ued,
        nom: l.nom,
        methode: l.methode || '',
        detail: l.detail,
        ean: l.trouve?.eanBoutique || [...(l.eans || [])][0] || '',
        prix: l.trouve?.prix ?? null,
        devise: l.trouve?.devise || '',
        stock: l.trouve ? l.trouve.stock : null,
        urlFlux: l.trouve?.url || '',
        flux: etatConnu.get(String(l.mid)) || etatFlux(l.mid) || '',
      }));
    return {
      version: 1,
      site,
      domaine,
      genereLe: aujourdhui,
      source: 'Flux produits Awin uniquement (aucune requête marchande, aucun clic Awin)',
      totaux: {
        liensNonAmazon: liste.length,
        fiches: liste.filter((l) => l.viseFiche).length,
        recherches: liste.filter((l) => l.classe === 'recherche').length,
        accueil: liste.filter((l) => l.classe === 'accueil' || l.classe === 'sans-dest').length,
        parVerdict,
      },
      parBoutique: [...parBoutique.values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
      problemes,
      liens: liste.map((l) => ({
        go: l.go,
        mid: l.mid,
        boutique: nomBoutique(l.mid, l.boutique),
        classe: l.classe,
        verdict: l.verdict,
        dest: l.ued,
        nom: l.nom,
        methode: l.methode || '',
        ean: l.trouve?.eanBoutique || '',
        prix: l.trouve?.prix ?? null,
        devise: l.trouve?.devise || '',
        stock: l.trouve ? l.trouve.stock : null,
        urlFlux: l.trouve?.url || '',
        detail: l.detail,
      })),
    };
  }

  function rapportMarkdown(data) {
    const lignes = [];
    lignes.push(`# Contrôle des liens partenaires — ${data.domaine || data.site} — ${data.genereLe}`);
    lignes.push('');
    lignes.push(data.source);
    lignes.push('');
    lignes.push('## Totaux');
    lignes.push('');
    lignes.push(`- Liens partenaires hors Amazon : ${data.totaux.liensNonAmazon}`);
    lignes.push(`- Fiches produit : ${data.totaux.fiches}`);
    lignes.push(`- Liens vers une recherche : ${data.totaux.recherches}`);
    lignes.push(`- Liens vers l'accueil ou le programme : ${data.totaux.accueil}`);
    lignes.push('');
    lignes.push('Par verdict :');
    lignes.push('');
    for (const [verdict, n] of Object.entries(data.totaux.parVerdict || {}).sort((a, b) => b[1] - a[1])) {
      lignes.push(`- ${verdict} : ${n}`);
    }
    lignes.push('');
    lignes.push('## Par boutique');
    lignes.push('');
    for (const b of data.parBoutique) {
      const detail = Object.entries(b.totaux).map(([v, n]) => `${v} ${n}`).join(', ');
      lignes.push(`- ${b.nom} (${b.mid}) : ${detail}`);
    }
    const graves = data.problemes.filter((p) => ['produit-disparu-du-flux', 'hors-stock', 'url-fiche-changee', 'flux-en-erreur'].includes(p.verdict));
    lignes.push('');
    lignes.push(`## Liens cassés ou produits disparus (${graves.length})`);
    lignes.push('');
    if (!graves.length) {
      lignes.push('Aucun.');
    } else {
      for (const p of graves) {
        lignes.push(`- \`${p.go}\` — ${p.boutique} — **${p.verdict}** — ${p.nom || p.dest || p.url}${p.detail ? ` — ${p.detail}` : ''}`);
      }
    }
    const autres = data.problemes.filter((p) => !graves.includes(p));
    if (autres.length) {
      lignes.push('');
      lignes.push(`## Autres signalements (${autres.length})`);
      lignes.push('');
      const parV = new Map();
      for (const p of autres) {
        if (!parV.has(p.verdict)) parV.set(p.verdict, 0);
        parV.set(p.verdict, parV.get(p.verdict) + 1);
      }
      for (const [v, n] of parV) lignes.push(`- ${v} : ${n}`);
    }
    lignes.push('');
    return lignes.join('\n');
  }

  function ecrireJson(fichier, data) {
    fs.mkdirSync(path.dirname(fichier), { recursive: true });
    const tmp = `${fichier}.tmp`;
    fs.writeFileSync(tmp, `${JSON.stringify(data, null, 2)}\n`);
    fs.renameSync(tmp, fichier);
  }

  function finaliser({ etatConnu } = {}) {
    const connu = etatConnu || new Map();
    for (const mid of midsALire()) {
      if (!connu.has(String(mid))) {
        const info = feeds.get(String(mid));
        if (!info) connu.set(String(mid), 'absent');
        else if (info.erreur > 0) connu.set(String(mid), 'erreur');
        else if (info.ok > 0) connu.set(String(mid), 'ok');
        else connu.set(String(mid), 'absent');
      }
    }
    attribuerVerdicts(connu);
    const data = rapportJson(connu);
    const jour = String(aujourdhui || '').replace(/-/g, '');
    const base = `liens-partenaires-${site}-${jour}`;
    const dossier = dossierRapports;
    const fichierJson = path.join(dossier, `${base}.json`);
    const fichierMd = path.join(dossier, `${base}.md`);
    ecrireJson(fichierJson, data);
    fs.mkdirSync(dossier, { recursive: true });
    const tmpMd = `${fichierMd}.tmp`;
    fs.writeFileSync(tmpMd, `${rapportMarkdown(data)}\n`);
    fs.renameSync(tmpMd, fichierMd);
    console.log(`[liens] ${data.totaux.liensNonAmazon} liens contrôlés, fiches ${data.totaux.fiches}, rapport ${fichierJson}`);
    const resume = Object.entries(data.totaux.parVerdict || {}).map(([v, n]) => `${v}=${n}`).join(', ');
    if (resume) console.log(`[liens] verdicts : ${resume}`);
    return { rapport: data, fichierJson, fichierMd, offres: offresPrix(), totaux: data.totaux };
  }

  return { voir, marquerFeed, midsALire, etatFlux, finaliser, offresPrix, liens: liste };
}
