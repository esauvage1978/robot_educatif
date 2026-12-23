/**
 * Génération de public/produits-phares.json depuis historique.json (lecture en flux).
 * Réutilisable sur tous les sites affiliés (CLI --site).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  appliquerPartenaires,
  assertAucunAmazon,
  baseNom,
  dateIso,
  dateParis,
  estAmazon,
  frais,
  hrefAwin,
  partenaireParMid,
} from './regles.mjs';
import { lireRegistre, affidDuSite, partenairesPrix } from './partenaires-md.mjs';

const TAILLE_CHUNK = 256 * 1024;

const ACCESSOIRE_MOTS = [
  'câble', 'cable', 'adaptateur', 'adapter', 'vis ', ' screw', 'piles', 'battery only', 'coque', 'housses', 'housse',
  'étui', 'etui', ' case', 'film de protection', 'verre trempé', 'screen protector', 'tempered glass',
  'brosse de rechange', 'filtre de rechange', 'sac poussière', 'dust bag', 'serpillière', 'mop pad', 'pad de rechange',
  'pièce de rechange', 'pièces détachées', 'replacement part', 'spare part', 'replacement', 'accessoire seul',
  'sticker', 'autocollant', 'roue de rechange', 'brosses latérales', 'side brush', 'filtre hepa seul',
  'add-on', 'addon', 'add on', 'dupont wire', 'jumper wire', 'fil de câblage', 'wire kit',
  'capteur de proximité', 'proximity sensor',
  'tile pack', 'code mat', 'kit avanzato', 'pacchetto', '3.5mm', '1m sensor', 'ds18b20',
  'replacement kit', 'accessory kit',
  'mopa', 'filtro para', 'filo dupont', 'panier de filtration',
  'sensore di prossimita', 'auto-nivellierungssensor', 'vibrationsausgleich-sensor',
];

const SUFFIXES_MARQUE_GEO = 'FR|DE|IT|ES|UK|US|EU|NL|BE|AT|CA|CH|IE|PL|PT';

export const CONFIG_PRODUITS_PHARES_DEFAUT = {
  maxProduits: 24,
  maxParMarque: 4,
  epingles: [],
  exclus: [],
  marquesExclues: [],
};

export function lireConfigProduitsPhares(configPath) {
  if (!configPath || !fs.existsSync(configPath)) {
    return { ...CONFIG_PRODUITS_PHARES_DEFAUT };
  }
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

/** Famille de marque pour le plafond maxParMarque (sans suffixe géographique). */
export function familleMarque(marque) {
  let s = String(marque || '').trim();
  s = s.replace(
    new RegExp(`\\s*\\((?:${SUFFIXES_MARQUE_GEO})\\)\\s*`, 'gi'),
    ' ',
  );
  s = s.replace(new RegExp(`(?:\\s+(?:${SUFFIXES_MARQUE_GEO})){1,3}$`, 'i'), '');
  return normaliserTexte(s).replace(/\s+/g, ' ').trim();
}

const MARQUES_CITEES_SCAN = [
  'geekom', 'makeblock', 'robosen', 'sphero', 'thymio', 'ozobot', 'microbit', 'narwal', 'roborock',
  'dreame', 'elegoo', 'raspberry', 'shelly', 'ecoflow', 'sonoff', 'aqara', 'tuya', 'reolink',
];

function normaliserTexte(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function estGeekomMiniPc(nom) {
  const s = String(nom || '');
  if (/hub|clavier|souris|keyboard|mouse|combo/i.test(s)) return false;
  return /mini\s*pc|mini-pc|it1[25]|it13|\ba[579]\b|as\s*5|eqr|n100|n150/i.test(s);
}

export function estMaterielPrincipal(nom) {
  const s = normaliserTexte(nom);
  if (/pour la série|wettersensor|wassersensor|wireless sensor\b/.test(s)) return false;
  return /robot|aspirateur|aspirapolvere|mini\s*pc|mbot|sphero|roomba|thermostat|microbit|raspberry|arduino|domot|vacuum|staubsauger|laveur|ozobot|thymio|mindstorm|elegoo neptune|bambu/i.test(s)
    || (/\bkit\b/.test(s) && /program|educat|arduino|robot/.test(s));
}

export function estHorsSujetNom(nom) {
  const s = normaliserTexte(nom);
  if (/scratch\s*board|scratchboard|scratche\b/.test(s)) return true;
  if (/coussin|piano et coussin|fisher\s*price|pupitre|orch\b/.test(s)) return true;
  if (/logidingo|preventodingo|conjudio|orthodingo/.test(s)) return false;
  return false;
}

const STOCKAGE_TAILLE = /\b(\d+\s*(go|gb|to|tb|mo|mb))\b|\b(128|256|512|64|32)gb\b/gi;

const GENERIC_TLD = new Set(['com', 'net', 'org', 'shop', 'store']);

const MID_GEekom_FR = '97677';

const GENERALISTE_MIDS = new Set(['126615', '113876', '57897', '14433']); // 1foDiscount, Cultura, Geekbuying, Euronics…

export function estAccessoire(nom, epingle = false) {
  if (epingle) return false;
  const s = normaliserTexte(nom);
  if (/\bstarter\s*pack\b/.test(s)) {
    if (/(arduino|raspberry|robot|student\s*kit|mbot|sphero|programm|educat)/.test(s)) return false;
    return true;
  }
  return ACCESSOIRE_MOTS.some((mot) => s.includes(normaliserTexte(mot)));
}

export function deviseAttendue(pageProduit) {
  let u;
  try {
    u = new URL(String(pageProduit));
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase();
  const parts = host.split('.');
  const tld = parts.length >= 2 ? parts[parts.length - 1] : '';
  const tld2 = parts.length >= 3 ? `${parts[parts.length - 2]}.${tld}` : '';
  const pathL = u.pathname.toLowerCase();
  const sub = parts[0];

  const eurTld = new Set(['fr', 'de', 'it', 'es', 'nl', 'be', 'at', 'eu', 'pt', 'ie', 'fi', 'gr', 'lu']);
  if (eurTld.has(tld) || eurTld.has(sub) || /^\/(fr|de|it|es|nl)\//.test(pathL)) return 'EUR';
  if (tld2 === 'co.uk' || tld === 'uk' || sub === 'uk' || /^\/(uk|en-gb)\//.test(pathL)) return 'GBP';
  if (tld === 'ca' || sub === 'ca' || /^\/(ca|en-ca)\//.test(pathL)) return 'CAD';
  if (tld === 'us' || sub === 'us' || /^\/(us|en-us)\//.test(pathL)) return 'USD';
  if (GENERIC_TLD.has(tld)) return 'GENERIC';
  return 'GENERIC';
}

export function verifierDeviseMarche(pageProduit, deviseFlux, prixFlux) {
  const attendue = deviseAttendue(pageProduit);
  const devise = String(deviseFlux || '').toUpperCase();
  if (!devise) {
    return { prix: typeof prixFlux === 'number' ? prixFlux : null, motifPrix: null };
  }
  if (attendue === 'GENERIC') {
    if (['EUR', 'USD', 'GBP', 'CAD'].includes(devise)) {
      return { prix: typeof prixFlux === 'number' ? prixFlux : null, motifPrix: null };
    }
    return {
      prix: null,
      motifPrix: `Devise du flux (${devise}) non reconnue pour une page générique`,
    };
  }
  if (devise !== attendue) {
    let host = pageProduit;
    try {
      host = new URL(pageProduit).hostname;
    } catch {
      /* ignore */
    }
    return {
      prix: null,
      motifPrix: `Devise du flux (${devise}) incompatible avec le marché de la page ${host} (${attendue} attendu)`,
    };
  }
  return { prix: typeof prixFlux === 'number' ? prixFlux : null, motifPrix: null };
}

export function normaliserUrlProduit(url) {
  try {
    const u = new URL(String(url));
    u.hash = '';
    for (const k of [...u.searchParams.keys()]) {
      if (/^variant$/i.test(k)) u.searchParams.delete(k);
    }
    if (u.searchParams.toString()) u.search = `?${u.searchParams.toString()}`;
    else u.search = '';
    return u.toString().toLowerCase();
  } catch {
    return String(url || '').toLowerCase().split('#')[0].split('?')[0];
  }
}

export function cleDeduplication(mid, marque, nom, url) {
  const base = baseNom(nom).replace(STOCKAGE_TAILLE, ' ').replace(/\s+/g, ' ').trim();
  const marqueN = normaliserTexte(marque).replace(/\s+/g, '');
  const urlN = normaliserUrlProduit(url);
  return `${mid}|${marqueN}|${base || normaliserTexte(nom).slice(0, 80)}|${urlN}`;
}

function scoreRepresentant(c) {
  let s = 0;
  if (c.image) s += 1000;
  if (c.devise === 'EUR') s += 200;
  if (c.langue === 'fr' || (!c.langue && /\/(fr)\b|\.fr\b|geekom\.fr/.test(c.pageProduit))) s += 100;
  if (c.prix != null) s += 50;
  if (GENERALISTE_MIDS.has(c.mid)) s -= 300;
  if (c.mid === MID_GEekom_FR && estGeekomMiniPc(c.nom)) s += 400;
  if (c.nom.length < 14) s -= 150;
  if (/\.fr\.|\/fr\//.test(c.pageProduit) && !GENERALISTE_MIDS.has(c.mid)) s += 80;
  const marqueRaw = String(c.marque || '');
  if (new RegExp(`\\b(FR|EU)\\b|\\(FR\\)`, 'i').test(marqueRaw) || (c.devise === 'EUR' && /\.fr\b|\/fr\//i.test(c.pageProduit))) {
    s += 25;
  } else if (new RegExp(`\\b(IT|DE|ES)\\b|\\((?:IT|DE|ES)\\)`, 'i').test(marqueRaw)) {
    s -= 15;
  }
  s -= c.nom.length * 0.01;
  return s;
}

function parseArgs(argv) {
  const out = {
    site: process.cwd(),
    historique: '',
    outFile: '',
    config: '',
    max: null,
    maxParMarque: null,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--site') out.site = path.resolve(argv[++i] || '');
    else if (a === '--historique') out.historique = path.resolve(argv[++i] || '');
    else if (a === '--out') out.outFile = path.resolve(argv[++i] || '');
    else if (a === '--config') out.config = path.resolve(argv[++i] || '');
    else if (a === '--max') out.max = Number(argv[++i]);
    else if (a === '--max-par-marque') out.maxParMarque = Number(argv[++i]);
  }
  if (!out.historique) out.historique = path.join(out.site, 'public/cron/historique.json');
  if (!out.outFile) out.outFile = path.join(out.site, 'public/produits-phares.json');
  if (!out.config) out.config = path.join(out.site, 'public/cron/produits-phares.config.json');
  return out;
}

async function chargerModulesSite(siteDir) {
  const partenairesPath = path.join(siteDir, 'PARTENAIRES.md');
  const md = fs.readFileSync(partenairesPath, 'utf8');
  const registre = lireRegistre(md);
  const affid = affidDuSite(registre);
  const partenaires = partenairesPrix(registre, affid);
  appliquerPartenaires(partenaires, affid);

  const themeLocal = path.join(siteDir, 'public/cron/theme.mjs');
  const themeUrl = fs.existsSync(themeLocal) ? pathToFileURL(themeLocal) : new URL('./theme.mjs', import.meta.url);
  const themeMod = await import(themeUrl.href);
  const concerneLeSite = themeMod.concerneLeSite;
  const horsTheme = typeof themeMod.horsTheme === 'function' ? themeMod.horsTheme : () => false;

  let siteName = path.basename(siteDir);
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(siteDir, 'package.json'), 'utf8'));
    if (pkg.name) siteName = pkg.name;
  } catch {
    /* ignore */
  }

  return { registre, affid, partenaires, concerneLeSite, horsTheme, siteName };
}

function excluParPartenaire(nom, exclureMots) {
  const s = normaliserTexte(nom);
  return (exclureMots || []).some((mot) => s.includes(mot.toLowerCase()));
}

function cleEpingle(raw) {
  return String(raw || '').replace('|', ':').trim();
}

function estEpingle(id, mid, productId, epingles) {
  const a = `${mid}:${productId}`;
  const b = `${mid}|${productId}`;
  return epingles.has(a) || epingles.has(b) || epingles.has(id);
}

function hostSansWww(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function pertinentCite(produit, concerneLeSite, citations, mid) {
  if (estAccessoire(produit.nom)) return false;
  const host = hostSansWww(produit.pageProduit);
  const nomN = normaliserTexte(produit.nom);

  if (citations.mids.get(mid)?.length) {
    if (mid === MID_GEekom_FR) {
      return estGeekomMiniPc(produit.nom);
    }
    return concerneLeSite(produit.nom) || concerneLeSite(produit.marque);
  }

  const pagesDomaine = citations.domaines.get(host);
  if (pagesDomaine?.length) {
    if (GENERALISTE_MIDS.has(mid)) {
      return concerneLeSite(produit.nom) && !estAccessoire(produit.nom);
    }
    return concerneLeSite(produit.nom) || concerneLeSite(produit.marque);
  }

  for (const [marque, pages] of citations.marques) {
    if (!pages.length) continue;
    const m = normaliserTexte(marque);
    if (m.length < 3) continue;
    if (nomN.includes(m) || normaliserTexte(produit.marque).includes(m)) {
      if (GENERALISTE_MIDS.has(mid)) return concerneLeSite(produit.nom);
      if (mid === MID_GEekom_FR && m.includes('geekom')) {
        return estGeekomMiniPc(produit.nom);
      }
      return concerneLeSite(produit.nom) || concerneLeSite(produit.marque);
    }
  }
  return false;
}

function pagesCite(produit, citations, mid) {
  const host = hostSansWww(produit.pageProduit);
  const out = new Set();
  if (citations.mids.get(mid)) for (const p of citations.mids.get(mid)) out.add(p);
  const pd = citations.domaines.get(host);
  if (pd) for (const p of pd) out.add(p);
  const nomN = normaliserTexte(produit.nom);
  for (const [marque, pages] of citations.marques) {
    const m = normaliserTexte(marque);
    if (nomN.includes(m) || normaliserTexte(produit.marque).includes(m)) {
      for (const p of pages) out.add(p);
    }
  }
  return [...out].sort();
}

const IGNORE_SCAN = new Set(['live-import', 'css-parity', 'dist', 'node_modules']);
const IGNORE_PATHS = [
  'promos/publication.json',
  'promos/partenaires-actifs.json',
  'partenaires/partnerLogoDark.json',
];

function ignorerFichierScan(rel) {
  return IGNORE_PATHS.some((frag) => rel.includes(frag));
}

export function scannerCitationsSite(siteDir) {
  const racines = ['src/content', 'src/pages', 'src/data'].map((d) => path.join(siteDir, d));
  const domaines = new Map();
  const marques = new Map();
  const mids = new Map();

  const ajouter = (map, cle, pageRel) => {
    if (!map.has(cle)) map.set(cle, []);
    if (!map.get(cle).includes(pageRel)) map.get(cle).push(pageRel);
  };

  const extraire = (texte, pageRel) => {
    for (const m of texte.matchAll(/https?:\/\/[^\s"'<>)\]]+/gi)) {
      let url = m[0].replace(/[.,;]+$/, '');
      const h = hostSansWww(url);
      if (h && !h.includes('awin1.com') && !h.includes('amazon.')) ajouter(domaines, h, pageRel);
    }
    for (const m of texte.matchAll(/awinmid[=:](\d+)/gi)) ajouter(mids, m[1], pageRel);
    for (const mot of MARQUES_CITEES_SCAN) {
      if (new RegExp(`\\b${mot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(texte)) {
        ajouter(marques, mot, pageRel);
      }
    }
  };

  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (IGNORE_SCAN.has(ent.name)) continue;
      const full = path.join(dir, ent.name);
      const rel = path.relative(siteDir, full).replace(/\\/g, '/');
      if (ignorerFichierScan(rel)) continue;
      if (ent.isDirectory()) walk(full);
      else if (/\.(mdx?|astro|json|html|ts|js)$/i.test(ent.name)) {
        try {
          const t = fs.readFileSync(full, 'utf8');
          extraire(t, rel);
        } catch {
          /* ignore */
        }
      }
    }
  }
  for (const r of racines) walk(r);
  return { domaines, marques, mids };
}

function dernierPoint(produit) {
  const points = produit.points || [];
  if (!points.length) return null;
  let best = points[0];
  for (const p of points) if (p[0] > best[0]) best = p;
  return best;
}

/** Parse JSON d’un objet produit à partir d’une chaîne (sans le flux global). */
function parseObjetProduit(jsonStr) {
  return JSON.parse(jsonStr);
}

function lireCleJson(ligne, start) {
  if (ligne[start] !== '"') return null;
  let i = start + 1;
  let cle = '';
  while (i < ligne.length) {
    const c = ligne[i];
    if (c === '\\') {
      cle += ligne[i + 1] || '';
      i += 2;
      continue;
    }
    if (c === '"') return { cle, pos: i + 1 };
    cle += c;
    i++;
  }
  return null;
}

function finObjetJson(texte, start) {
  if (texte[start] !== '{') return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < texte.length; i++) {
    const c = texte[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') {
      inStr = true;
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) return { end: i, json: texte.slice(start, i + 1) };
    }
  }
  return null;
}

/**
 * Lit historique.json en flux : appelle onProduct(cle, produit) pour chaque entrée.
 * @returns {Promise<{ maj: string, candidatsLus: number }>}
 */
export function lireHistoriqueStream(fichier, onProduct) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    let maj = '';
    let phase = 'init';
    let scanAt = 0;
    let candidatsLus = 0;
    let ended = false;

    const rs = fs.createReadStream(fichier, { encoding: 'utf8', highWaterMark: TAILLE_CHUNK });

    function boucle() {
      if (phase === 'init') {
        const m = buffer.match(/"maj"\s*:\s*"(\d{4}-\d{2}-\d{2})"/);
        if (m) maj = m[1];
        const pr = buffer.indexOf('"produits"');
        if (pr >= 0) {
          const open = buffer.indexOf('{', pr);
          if (open >= 0) {
            buffer = buffer.slice(open + 1);
            scanAt = 0;
            phase = 'produits';
          }
        }
        if (buffer.length > 4_000_000 && !maj) {
          reject(new Error('maj introuvable dans historique.json'));
          rs.destroy();
        }
        if (phase !== 'produits') return;
      }
      if (phase !== 'produits' || ended) return;

      while (scanAt < buffer.length) {
        while (scanAt < buffer.length && /[\s,]/.test(buffer[scanAt])) scanAt++;
        if (scanAt >= buffer.length) break;
        if (buffer[scanAt] === '}') {
          ended = true;
          rs.destroy();
          resolve({ maj, candidatsLus });
          return;
        }
        const keyInfo = lireCleJson(buffer, scanAt);
        if (!keyInfo) break;
        let p = keyInfo.pos;
        while (p < buffer.length && /\s/.test(buffer[p])) p++;
        if (p >= buffer.length || buffer[p] !== ':') break;
        p++;
        while (p < buffer.length && /\s/.test(buffer[p])) p++;
        if (p >= buffer.length || buffer[p] !== '{') break;
        const obj = finObjetJson(buffer, p);
        if (!obj) break;
        try {
          const produit = parseObjetProduit(obj.json);
          candidatsLus++;
          onProduct(keyInfo.cle, produit, maj);
        } catch (e) {
          reject(new Error(`produit JSON invalide (${keyInfo.cle}): ${e.message}`));
          rs.destroy();
          return;
        }
        scanAt = obj.end + 1;
      }
      if (scanAt > 0) {
        buffer = buffer.slice(scanAt);
        scanAt = 0;
      }
    }

    rs.on('data', (chunk) => {
      buffer += chunk;
      boucle();
    });
    rs.on('error', reject);
    rs.on('end', () => {
      if (!ended) {
        if (maj) resolve({ maj, candidatsLus });
        else reject(new Error('lecture historique incomplète'));
      }
    });
  });
}

function normaliserConfig(brut, cli) {
  const cfg = {
    maxProduits: Math.min(30, Math.max(1, Number(brut.maxProduits) || 24)),
    maxParMarque: Math.max(1, Number(brut.maxParMarque) || 4),
    epingles: Array.isArray(brut.epingles) ? brut.epingles.map(String) : [],
    exclus: new Set(Array.isArray(brut.exclus) ? brut.exclus.map(String) : []),
    marquesExclues: new Set(
      (Array.isArray(brut.marquesExclues) ? brut.marquesExclues : []).map((m) => normaliserTexte(m)),
    ),
  };
  if (cli.max != null && Number.isFinite(cli.max)) cfg.maxProduits = Math.min(30, Math.max(1, cli.max));
  if (cli.maxParMarque != null && Number.isFinite(cli.maxParMarque)) cfg.maxParMarque = Math.max(1, cli.maxParMarque);
  return cfg;
}

function eligibleBrut(produit, cle, ctx) {
  const { midsAutorises, exclureParMid, maj, config } = ctx;
  const mid = String(produit.mid || '');
  if (!midsAutorises.has(mid)) return null;
  if (config.exclus.has(cle) || config.exclus.has(`${mid}:${produit.id}`)) return null;
  const part = partenaireParMid(mid);
  const marque = part?.marque || produit.marque || '';
  if (config.marquesExclues.has(normaliserTexte(marque))) return null;
  if (excluParPartenaire(produit.nom, exclureParMid.get(mid))) return null;
  if (String(produit.stock) !== '1') return null;
  if (estAmazon(produit.url)) return null;

  const pt = dernierPoint(produit);
  if (!pt) return null;
  const dateReleve = dateIso(pt[0]);
  if (!frais(dateReleve, maj)) return null;

  const pageProduit = produit.url;
  if (!pageProduit) return null;
  const href = hrefAwin(mid, pageProduit);
  if (!href || estAmazon(href)) return null;

  const prixFlux = typeof pt[1] === 'number' ? pt[1] : Number(pt[1]);
  const devise = String(produit.devise || '').toUpperCase();
  const { prix, motifPrix } = verifierDeviseMarche(pageProduit, devise, Number.isFinite(prixFlux) ? prixFlux : null);

  const epingle = estEpingle(cle, mid, produit.id, ctx.epingles);
  if (estAccessoire(produit.nom, epingle) && !epingle) return null;
  if (estHorsSujetNom(produit.nom) && !epingle) return null;
  if (mid === MID_GEekom_FR && !estGeekomMiniPc(produit.nom) && !epingle) return null;
  if (GENERALISTE_MIDS.has(mid) && !estMaterielPrincipal(produit.nom) && !epingle) return null;

  return {
    id: `${mid}:${produit.id}`,
    mid,
    marque,
    nom: produit.nom,
    pageProduit,
    lienAffilie: href,
    image: produit.image || null,
    prix,
    devise,
    motifPrix,
    dateReleve,
    langue: produit.langue || '',
    epingle,
  };
}

export function selectionnerPhares(candidats, config, citations, concerneLeSite, horsTheme) {
  const parCle = new Map();
  for (const c of candidats) {
    const cle = cleDeduplication(c.mid, c.marque, c.nom, c.pageProduit);
    const prev = parCle.get(cle);
    if (!prev || scoreRepresentant(c) > scoreRepresentant(prev)) parCle.set(cle, { ...c, cle });
  }

  const classes = [];
  for (const c of parCle.values()) {
    let type = null;
    let detail = '';
    let pages = [];
    let priorite = 9;

    if (c.epingle) {
      type = 'epingle';
      detail = 'Épinglé dans la configuration';
      priorite = 0;
    } else if (pertinentCite(c, concerneLeSite, citations, c.mid)) {
      type = 'cite-sur-site';
      pages = pagesCite(c, citations, c.mid);
      detail = pages.length ? `Cité sur le site (${pages[0]})` : 'Cité sur le site';
      priorite = c.mid === MID_GEekom_FR && citations.mids.get(MID_GEekom_FR)?.length ? 0.5 : 1;
    } else if (concerneLeSite(c.nom) && !horsTheme(c.nom) && !estHorsSujetNom(c.nom)) {
      type = 'theme';
      detail = 'Correspond au thème du site';
      priorite = 2;
    } else continue;

    classes.push({
      ...c,
      raison: { type, detail, pages },
      priorite,
      score: scoreRepresentant(c),
    });
  }

  classes.sort(
    (a, b) =>
      a.priorite - b.priorite ||
      b.score - a.score ||
      a.marque.localeCompare(b.marque, 'fr') ||
      a.id.localeCompare(b.id, 'fr'),
  );

  const retenus = [];
  const parMarque = new Map();
  let citeSurSite = 0;
  let parTheme = 0;

  for (const c of classes) {
    if (retenus.length >= config.maxProduits) break;
    const marqueN = familleMarque(c.marque);
    const nb = parMarque.get(marqueN) || 0;
    if (nb >= config.maxParMarque) continue;
    parMarque.set(marqueN, nb + 1);
    if (c.raison.type === 'cite-sur-site') citeSurSite++;
    if (c.raison.type === 'theme') parTheme++;
    const { cle, priorite, score, epingle, ...rest } = c;
    retenus.push(rest);
  }

  return { retenus, citeSurSite, parTheme, marques: parMarque.size };
}

export async function genererProduitsPhares(options) {
  const {
    siteDir,
    historiquePath,
    outPath,
    configPath,
    concerneLeSite,
    horsTheme,
    affid,
    siteName,
    partenaires,
  } = options;

  const config = normaliserConfig(lireConfigProduitsPhares(configPath), options.cli || {});
  const epingles = new Set(config.epingles.map(cleEpingle));
  const citations = scannerCitationsSite(siteDir);

  const midsAutorises = new Set(partenaires.map((p) => String(p.mid)));
  const exclureParMid = new Map(partenaires.map((p) => [String(p.mid), p.exclure || []]));

  const candidats = [];
  let candidatsLus = 0;
  let maj = '';

  const ctx = { midsAutorises, exclureParMid, maj: '', config, epingles };

  await lireHistoriqueStream(historiquePath, (cle, produit, majFlux) => {
    ctx.maj = majFlux || ctx.maj;
    const row = eligibleBrut(produit, cle, ctx);
    if (row) candidats.push(row);
  }).then((info) => {
    maj = info.maj;
    candidatsLus = info.candidatsLus;
    ctx.maj = maj;
  });

  const eligibles = candidats.length;
  const { retenus, citeSurSite, parTheme, marques } = selectionnerPhares(
    candidats,
    config,
    citations,
    concerneLeSite,
    horsTheme,
  );

  const publication = {
    version: 1,
    site: siteName,
    genereLe: dateParis(),
    awinaffid: affid,
    amazonExclu: true,
    regles: { maxProduits: config.maxProduits, maxParMarque: config.maxParMarque },
    statistiques: {
      candidatsLus,
      candidatsEligibles: eligibles,
      retenus: retenus.length,
      marques,
      citesSurSite: citeSurSite,
      parTheme,
    },
    produits: retenus,
  };

  const pourAssert = { amazonExclu: true, produits: retenus.map((p) => ({ href: p.lienAffilie })) };
  assertAucunAmazon(pourAssert);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(publication, null, 2)}\n`, 'utf8');
  return publication;
}

async function main() {
  const cli = parseArgs(process.argv);
  const { affid, partenaires, concerneLeSite, horsTheme, siteName } = await chargerModulesSite(cli.site);
  const publication = await genererProduitsPhares({
    siteDir: cli.site,
    historiquePath: cli.historique,
    outPath: cli.outFile,
    configPath: cli.config,
    concerneLeSite,
    horsTheme,
    affid,
    siteName,
    partenaires,
    cli,
  });
  console.error(
    `produits-phares: ${publication.statistiques.retenus} produits → ${cli.outFile} (lus ${publication.statistiques.candidatsLus}, éligibles ${publication.statistiques.candidatsEligibles})`,
  );
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}