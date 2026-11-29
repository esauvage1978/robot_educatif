/**
 * Relevé quotidien des prix Awin pour scan3dlab.
 * Cron o2switch : php cron/releve-prix.php
 * Clé : variable AWIN_FEED_API_KEY, ou ../../prive/awin-product-feed.key
 * (en local : scan3dlab/prive/ ; sur le serveur : un cran au-dessus de la racine du site).
 * Amazon et le HTML des boutiques ne sont pas lus.
 * Étape supplémentaire : contrôle des liens /go/ partenaires (hors Amazon) dans les flux,
 * rapport quotidien dans data_update, prix partenaires ajoutés à prix-suivis.json.
 * Aucune requête vers les sites marchands, aucun clic Awin.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { StringDecoder } from 'node:string_decoder';
import { fileURLToPath } from 'node:url';
import { affidDuSite, lireRegistre, partenairesPrix } from './partenaires-md.mjs';
import {
  PARTENAIRES,
  appliquerPartenaires,
  assertAucunAmazon,
  dateParis,
  fluxDuTableau,
  hrefAwin,
  integrer,
  normaliserLigne,
  selectionner,
} from './regles.mjs';
import { chargerLiensPartenaires, creerControle, dossierDataUpdate, eanNormal as eanNormalLien } from './controle-liens.mjs';

const ici = path.dirname(fileURLToPath(import.meta.url));
const fichierPrix = path.join(ici, '..', 'prix-du-jour.json');
const fichierHistorique = path.join(ici, 'historique.json');
const fichierSrc = path.join(ici, '..', '..', 'src', 'data', 'promos', 'publication.json');
// Produits suivis par EAN (fiches du site) : prix et date de relevé par boutique partenaire.
const fichierSuivis = path.join(ici, 'suivis-ean.json');
const fichierSuivisPublic = path.join(ici, '..', 'prix-suivis.json');
const fichierSuivisSrc = path.join(ici, '..', '..', 'src', 'data', 'promos', 'prix-suivis.json');
// Plafonds historiques (40 Mo compressé, 80 Mo décompressé), conservés pour les autres flux afin
// de garder leurs résultats inchangés. Les flux listés ici sont lus en continu sans plafond.
const PLAFOND_COMPRESSE = 40_000_000;
const PLAFOND_DECOMPRESSE = 80_000_000;
const FLUX_SANS_PLAFOND = new Set(['113876']); // Cultura FR
const COLONNES = [
  'aw_deep_link', 'product_name', 'aw_product_id', 'merchant_product_id', 'merchant_id', 'merchant_name',
  'search_price', 'currency', 'merchant_deep_link', 'in_stock', 'is_for_sale', 'product_price_old', 'rrp_price',
  'colour', 'language', 'valid_to', 'brand_name', 'ean', 'merchant_image_url', 'aw_image_url', 'aw_thumb_url',
].join(',');

function ecrire(fichier, data) {
  fs.mkdirSync(path.dirname(fichier), { recursive: true });
  const tmp = `${fichier}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, fichier);
}

function lireCle() {
  const env = (process.env.AWIN_FEED_API_KEY || '').trim();
  if (env) return env;
  const chemin = path.join(ici, '..', '..', 'prive', 'awin-product-feed.key');
  if (!fs.existsSync(chemin)) return '';
  return fs.readFileSync(chemin, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => l.trim()).find((l) => l && !l.startsWith('#')) || '';
}

function rediger(texte, cle) {
  return String(texte || '').replaceAll(cle, '***').replace(/apikey\/[^/\s]+/g, 'apikey/***').slice(0, 180);
}

async function lire(url, cle) {
  const u = new URL(url);
  if (u.hostname !== 'productdata.awin.com') throw new Error('hote-refuse');
  const res = await fetch(url, {
    redirect: 'manual',
    signal: AbortSignal.timeout(180000),
    headers: { 'User-Agent': 'scan3dlab-releve-prix/1 (+https://scan3dlab.com/baisses-de-prix/)', Accept: 'text/csv,application/gzip,*/*' },
  });
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get('location');
    if (!loc) throw new Error(`http-${res.status}`);
    const next = new URL(loc, url);
    if (next.hostname !== 'productdata.awin.com') throw new Error('redirection-refusee');
    return lire(next.toString(), cle);
  }
  if (!res.ok) throw new Error(`http-${res.status} ${rediger(await res.text(), cle)}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > 40_000_000) throw new Error('fichier-trop-gros');
  const brut = buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b ? zlib.gunzipSync(buf) : buf;
  if (brut.length > 80_000_000) throw new Error('fichier-trop-gros');
  return brut.toString('utf8');
}

function urlFlux(cle, feed) {
  return `https://productdata.awin.com/datafeed/download/apikey/${encodeURIComponent(cle)}/language/${feed.langue}/fid/${feed.fid}/columns/${COLONNES}/format/csv/delimiter/%2C/compression/gzip/adultcontent/0/`;
}

function urlFluxComplet(cle, feed) {
  return `https://productdata.awin.com/datafeed/download/apikey/${encodeURIComponent(cle)}/language/${feed.langue}/fid/${feed.fid}/format/csv/delimiter/%2C/compression/gzip/adultcontent/0/`;
}

async function telechargerVers(url, cle, fichier) {
  const u = new URL(url);
  if (u.hostname !== 'productdata.awin.com') throw new Error('hote-refuse');
  const res = await fetch(url, {
    redirect: 'manual',
    signal: AbortSignal.timeout(900000),
    headers: { 'User-Agent': 'scan3dlab-releve-prix/1 (+https://scan3dlab.com/baisses-de-prix/)', Accept: 'text/csv,application/gzip,*/*' },
  });
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get('location');
    if (!loc) throw new Error(`http-${res.status}`);
    const next = new URL(loc, url);
    if (next.hostname !== 'productdata.awin.com') throw new Error('redirection-refusee');
    return telechargerVers(next.toString(), cle, fichier);
  }
  if (!res.ok) throw new Error(`http-${res.status} ${rediger(await res.text(), cle)}`);
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(fichier));
  return fs.statSync(fichier).size;
}

/**
 * Lecteur CSV en continu, mêmes règles que parserCsv (regles.mjs) : guillemets doublés,
 * \r ignoré hors guillemets, lignes entièrement vides écartées, BOM retiré en tête.
 */
class CsvEnContinu {
  constructor(surLigne) {
    this.surLigne = surLigne;
    this.row = [];
    this.cur = '';
    this.quote = false;
    this.guillemetEnAttente = false;
    this.debut = true;
  }
  emettre() {
    const row = this.row;
    this.row = [];
    if (row.some((c) => String(c).trim() !== '')) this.surLigne(row);
  }
  pousser(texte) {
    let src = texte;
    if (this.debut && src.length) {
      src = src.replace(/^\uFEFF/, '');
      this.debut = false;
    }
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (this.guillemetEnAttente) {
        this.guillemetEnAttente = false;
        if (c === '"') {
          this.cur += '"';
          continue;
        }
        this.quote = false;
      }
      if (this.quote) {
        if (c === '"') this.guillemetEnAttente = true;
        else this.cur += c;
      } else if (c === '"') this.quote = true;
      else if (c === ',') {
        this.row.push(this.cur);
        this.cur = '';
      } else if (c === '\n') {
        this.row.push(this.cur);
        this.cur = '';
        this.emettre();
      } else if (c !== '\r') this.cur += c;
    }
  }
  finir() {
    if (this.guillemetEnAttente) {
      this.guillemetEnAttente = false;
      this.quote = false;
    }
    if (this.cur.length || this.row.length) {
      this.row.push(this.cur);
      this.cur = '';
      this.emettre();
    }
  }
}

function eanNormal(valeur) {
  const chiffres = String(valeur || '').replace(/\D/g, '');
  if (chiffres.length < 8 || chiffres.length > 14) return '';
  return chiffres.padStart(14, '0');
}

/**
 * Télécharge le flux vers un fichier temporaire, puis le décompresse et le lit par morceaux.
 * Les lignes normalisées passent par surLigne(ligne, row) au fil de la lecture.
 */
async function lireFluxEnContinu(cle, feed, mid, surLigne) {
  const tmp = path.join(os.tmpdir(), `releve-awin-${feed.fid}-${process.pid}-${Date.now()}.csv.gz`);
  const plafond = !FLUX_SANS_PLAFOND.has(String(mid));
  try {
    try {
      await telechargerVers(urlFlux(cle, feed), cle, tmp);
    } catch (err) {
      if (!String(err.message || '').startsWith('http-')) throw err;
      await telechargerVers(urlFluxComplet(cle, feed), cle, tmp);
    }
    const taille = fs.statSync(tmp).size;
    if (plafond && taille > PLAFOND_COMPRESSE) throw new Error('fichier-trop-gros');
    const tete = Buffer.alloc(2);
    const fd = fs.openSync(tmp, 'r');
    fs.readSync(fd, tete, 0, 2, 0);
    fs.closeSync(fd);
    const gz = taille > 2 && tete[0] === 0x1f && tete[1] === 0x8b;
    const source = fs.createReadStream(tmp, { highWaterMark: 1 << 20 });
    const flux = gz ? source.pipe(zlib.createGunzip()) : source;
    let headers = null;
    let lignes = 0;
    const csv = new CsvEnContinu((cells) => {
      if (!headers) {
        headers = cells.map((h) => h.replace(/^\uFEFF/, '').trim().toLowerCase());
        return;
      }
      const row = {};
      headers.forEach((h, i) => {
        row[h] = cells[i] ?? '';
      });
      const ligne = normaliserLigne(row, mid);
      if (ligne && !ligne.langue && feed.langue) ligne.langue = feed.langue;
      surLigne(ligne, row);
      lignes += 1;
    });
    const decodeur = new StringDecoder('utf8');
    let octets = 0;
    for await (const morceau of flux) {
      octets += morceau.length;
      if (plafond && octets > PLAFOND_DECOMPRESSE) {
        flux.destroy();
        source.destroy();
        throw new Error('fichier-trop-gros');
      }
      csv.pousser(decodeur.write(morceau));
    }
    csv.pousser(decodeur.end());
    csv.finir();
    return { taille, octets, lignes };
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

function lireSuivis() {
  if (!fs.existsSync(fichierSuivis)) return [];
  const data = JSON.parse(fs.readFileSync(fichierSuivis, 'utf8'));
  return (Array.isArray(data.produits) ? data.produits : [])
    .map((p) => ({ ...p, ean14: eanNormal(p.ean), eans14: [p.ean, ...(p.eanAlternatifs || [])].map(eanNormal).filter(Boolean) }))
    .filter((p) => p.ean14);
}

function historiqueLu() {
  if (!fs.existsSync(fichierHistorique)) return { maj: null, produits: {} };
  try {
    return JSON.parse(fs.readFileSync(fichierHistorique, 'utf8'));
  } catch {
    const sauve = `${fichierHistorique}.corrompu`;
    fs.renameSync(fichierHistorique, sauve);
    console.error(`historique illisible, déplacé vers ${path.basename(sauve)}`);
    return { maj: null, produits: {} };
  }
}

function chargerPartenaires() {
  const md = path.join(ici, '..', '..', 'PARTENAIRES.md');
  const json = path.join(ici, 'partenaires-actifs.json');
  if (fs.existsSync(md)) {
    const registre = lireRegistre(fs.readFileSync(md, 'utf8'));
    const affid = affidDuSite(registre);
    const prix = partenairesPrix(registre, affid);
    if (prix.length) {
      appliquerPartenaires(prix, affid);
      return;
    }
  }
  if (!fs.existsSync(json)) return;
  const data = JSON.parse(fs.readFileSync(json, 'utf8'));
  if (Array.isArray(data.prix) && data.prix.length) appliquerPartenaires(data.prix, data.affid);
}

async function main() {
  chargerPartenaires();
  const cle = lireCle();
  if (cle.length < 8) {
    console.error('Clé de flux produit Awin absente. Rien n’a été modifié.');
    process.exitCode = 1;
    return;
  }
  const listeSeule = process.argv.includes('--liste');
  const aujourdhui = dateParis();
  let texteListe = '';
  try {
    texteListe = await lire(`https://productdata.awin.com/datafeed/list/apikey/${encodeURIComponent(cle)}`, cle);
  } catch (err) {
    console.error(`Liste des flux indisponible : ${rediger(err.message, cle)}`);
    process.exitCode = 1;
    return;
  }
  const feeds = fluxDuTableau(texteListe);
  if (process.argv.includes('--liste-brute')) {
    for (const f of feeds) console.log(`${f.mid} ${f.fid} ${f.langue} ${f.produits} ${f.nom}`);
    return;
  }
  const parMid = new Map(PARTENAIRES.map((p) => [p.mid, []]));
  for (const feed of feeds) {
    const liste = parMid.get(feed.mid);
    if (liste) liste.push(feed);
  }
  for (const [mid, liste] of parMid) {
    // Cultura publie un catalogue en plusieurs flux de même langue (livres, jeux et jouets, etc.) :
    // on les lit tous, sinon seul le plus gros (les livres) est retenu.
    if (FLUX_SANS_PLAFOND.has(String(mid))) continue;
    const meilleur = new Map();
    for (const feed of liste) {
      const deja = meilleur.get(feed.langue || '*');
      if (!deja || feed.produits > deja.produits) meilleur.set(feed.langue || '*', feed);
    }
    liste.length = 0;
    liste.push(...meilleur.values());
  }
  if (listeSeule) {
    for (const p of PARTENAIRES) {
      const liste = parMid.get(p.mid) || [];
      console.log(`${p.nom} ${p.mid} : ${liste.length ? liste.map((f) => `${f.fid}/${f.langue}/${f.produits}`).join(', ') : 'aucun flux'}`);
    }
    return;
  }

  const racineSite = path.join(ici, '..', '..');
  const chargeLiens = chargerLiensPartenaires(racineSite);
  const controle = creerControle({
    liens: chargeLiens.liens,
    aujourdhui,
    site: path.basename(racineSite),
    domaine: chargeLiens.domaine || '',
    dossierRapports: dossierDataUpdate(racineSite),
  });
  const midsPartenaires = new Set(PARTENAIRES.map((p) => p.mid));
  const extras = new Set(controle.midsALire().filter((mid) => !midsPartenaires.has(mid)));
  for (const mid of extras) {
    if (!parMid.has(mid)) parMid.set(mid, []);
  }
  const feedsTous = fluxDuTableau(texteListe, { tous: true });
  for (const feed of feedsTous) {
    if (!extras.has(feed.mid)) continue;
    parMid.get(feed.mid).push(feed);
  }
  for (const mid of extras) {
    const liste = parMid.get(mid) || [];
    if (FLUX_SANS_PLAFOND.has(String(mid))) continue;
    const meilleur = new Map();
    for (const feed of liste) {
      const deja = meilleur.get(feed.langue || '*');
      if (!deja || feed.produits > deja.produits) meilleur.set(feed.langue || '*', feed);
    }
    liste.length = 0;
    liste.push(...meilleur.values());
  }

  const suivis = lireSuivis();
  const suivisParEan = new Map(suivis.flatMap((p) => p.eans14.map((e) => [e, p])));
  const trouves = new Map();
  const argChercher = process.argv.find((a) => a.startsWith('--chercher='));
  const chercher = argChercher ? new RegExp(argChercher.slice('--chercher='.length), 'i') : null;
  const argMid = process.argv.find((a) => a.startsWith('--chercher-mid='));
  const chercherMid = argMid ? argMid.slice('--chercher-mid='.length) : '113876';
  const partenaires = PARTENAIRES.map((p) => ({
    id: p.id, mid: p.mid, nom: p.nom, marque: p.marque, pages: p.pages,
    flux: (parMid.get(p.mid) || []).length ? 'erreur' : 'absent', lus: 0, retenus: 0,
  }));
  const etat = new Map(partenaires.map((p) => [p.mid, p]));
  let lignes = [];
  const complets = [];
  for (const p of PARTENAIRES) {
    const liste = parMid.get(p.mid) || [];
    if (!liste.length) continue;
    let ok = true;
    let lus = 0;
    const duMid = [];
    for (const feed of liste) {
      const lusAvant = lus;
      const lignesAvant = duMid.length;
      try {
        const mots = (p.exclure || []).map((mot) => String(mot).toLowerCase());
        const debut = Date.now();
        const info = await lireFluxEnContinu(cle, feed, p.mid, (ligne, row) => {
          if (suivisParEan.size) {
            const ean = eanNormal(row.ean || row.product_gtin || '');
            const suivi = ean && suivisParEan.get(ean);
            if (suivi) {
              const cle2 = `${suivi.ean14}|${p.mid}`;
              const deja = trouves.get(cle2);
              const offre = ligne
                ? { prix: ligne.prix, devise: ligne.devise, url: hrefAwin(p.mid, ligne.url) || '', nomBoutique: ligne.nom, idBoutique: ligne.id, stock: true }
                : { prix: null, devise: '', url: '', nomBoutique: String(row.product_name || '').slice(0, 180), idBoutique: String(row.merchant_product_id || row.aw_product_id || ''), stock: false };
              if (!deja || (offre.prix != null && (deja.prix == null || offre.prix < deja.prix))) {
                trouves.set(cle2, { ean: suivi.ean, eanBoutique: String(row.ean || row.product_gtin || ''), nom: suivi.nom, asin: suivi.asin || '', mid: p.mid, boutique: p.nom, ...offre, releve: aujourdhui });
              }
            }
          }
          if (chercher && p.mid === chercherMid && chercher.test(String(row.product_name || ''))) {
            console.log(`[chercher] ${p.nom} | ${String(row.product_name || '').slice(0, 120)} | marque=${row.brand_name || ''} | ean=${row.ean || ''} | prix=${row.search_price || ''} | stock=${row.in_stock || ''} | id=${row.merchant_product_id || row.aw_product_id || ''}`);
          }
          controle.voir(p.mid, ligne, row);
          if (!ligne) return;
          if (mots.length && mots.some((mot) => String(ligne.nom || '').toLowerCase().includes(mot))) return;
          duMid.push(ligne);
          lus += 1;
        });
        controle.marquerFeed(p.mid, 'ok');
        if (FLUX_SANS_PLAFOND.has(String(p.mid))) {
          const mem = Math.round(process.memoryUsage().rss / 1e6);
          console.log(`${p.nom} flux ${feed.fid} : ${info.lignes} lignes lues, ${lus} retenues, ${Math.round(info.taille / 1e6)} Mo compressé, ${Math.round(info.octets / 1e6)} Mo décompressé, ${Math.round((Date.now() - debut) / 1000)} s, mémoire ${mem} Mo.`);
        }
      } catch (err) {
        // Flux interrompu (plafond, réseau) : rien n'est compté pour ce flux, comme avant la lecture en continu.
        lus = lusAvant;
        duMid.length = lignesAvant;
        ok = false;
        etat.get(p.mid).code = rediger(err.message, cle).slice(0, 80);
        controle.marquerFeed(p.mid, 'erreur');
        console.error(`${p.nom} flux ${feed.fid} : ${rediger(err.message, cle)}`);
      }
    }
    etat.get(p.mid).lus = lus;
    if (ok) {
      complets.push(p.mid);
      etat.get(p.mid).flux = 'ok';
      for (const ligne of duMid) lignes.push(ligne);
    }
  }

  for (const mid of extras) {
    const liste = parMid.get(mid) || [];
    if (!liste.length) continue;
    for (const feed of liste) {
      try {
        await lireFluxEnContinu(cle, feed, mid, (ligne, row) => {
          controle.voir(mid, ligne, row);
        });
        controle.marquerFeed(mid, 'ok');
      } catch (err) {
        controle.marquerFeed(mid, 'erreur');
        console.error(`Contrôle liens mid ${mid} flux ${feed.fid} : ${rediger(err.message, cle)}`);
      }
    }
  }

  const historique = integrer(historiqueLu(), lignes, aujourdhui, complets);
  const produits = selectionner(historique, aujourdhui);
  for (const produit of produits) {
    const e = etat.get(produit.mid);
    if (e) e.retenus += 1;
  }
  const publication = {
    version: 1,
    genereLe: aujourdhui,
    amazonExclu: true,
    seuil: { ratio: 0.05, absolu: 10, ratioPlancher: 0.02, ratioMax: 0.9 },
    produits,
    partenaires,
    erreur: complets.length ? null : 'aucun-flux',
  };
  assertAucunAmazon(publication);
  ecrire(fichierHistorique, historique);
  ecrire(fichierPrix, publication);
  if (fs.existsSync(path.dirname(fichierSrc))) ecrire(fichierSrc, publication);
  const etatConnu = new Map();
  for (const p of PARTENAIRES) {
    const liste = parMid.get(p.mid) || [];
    if (!liste.length) etatConnu.set(String(p.mid), 'absent');
    else if (complets.includes(p.mid)) etatConnu.set(String(p.mid), 'ok');
    else etatConnu.set(String(p.mid), 'erreur');
  }
  let resultatLiens = { offres: [], totaux: { liensNonAmazon: 0, parVerdict: {} } };
  try {
    resultatLiens = controle.finaliser({ etatConnu });
  } catch (err) {
    console.error(`Contrôle des liens partenaires : ${err.message}`);
  }

  const lusParMid = new Set(complets);
  const offresLiens = resultatLiens.offres || [];
  if (suivis.length || offresLiens.length) {
    const prixSuivis = {
      version: 1,
      genereLe: aujourdhui,
      source: 'Flux produits Awin (relevé quotidien « Releve baisses de prix Awin »)',
      produits: suivis.map((s) => ({
        ean: s.ean,
        nom: s.nom,
        asin: s.asin || '',
        offres: [...trouves.values()].filter((o) => o.ean === s.ean && lusParMid.has(o.mid)),
      })),
    };
    for (const offre of offresLiens) {
      const ean14 = offre.ean14 || eanNormal(offre.ean) || eanNormalLien(offre.ean);
      let prod = prixSuivis.produits.find((s) => eanNormal(s.ean) === ean14 || s.ean === offre.ean);
      if (!prod) {
        prod = { ean: offre.ean, nom: offre.nom, asin: offre.asin || '', offres: [] };
        prixSuivis.produits.push(prod);
      }
      if (prod.offres.some((o) => String(o.mid) === String(offre.mid))) continue;
      prod.offres.push({
        ean: prod.ean,
        eanBoutique: offre.eanBoutique,
        nom: offre.nom,
        asin: offre.asin || prod.asin || '',
        mid: offre.mid,
        boutique: offre.boutique,
        prix: offre.prix,
        devise: offre.devise,
        url: offre.url,
        nomBoutique: offre.nomBoutique,
        idBoutique: offre.idBoutique,
        stock: offre.stock,
        releve: offre.releve,
      });
    }
    ecrire(fichierSuivisPublic, prixSuivis);
    if (fs.existsSync(path.dirname(fichierSuivisSrc))) ecrire(fichierSuivisSrc, prixSuivis);
    for (const s of prixSuivis.produits) {
      console.log(`[suivi] ${s.nom} ${s.ean} : ${s.offres.length ? s.offres.map((o) => `${o.boutique} ${o.prix ?? 'indisponible'} ${o.devise}`).join(', ') : 'aucune offre'}`);
    }
  }
  console.log(`${aujourdhui} : ${lignes.length} lignes, ${produits.length} produits affichés, ${complets.length} programmes lus.`);
}

const lance = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (lance) main();
