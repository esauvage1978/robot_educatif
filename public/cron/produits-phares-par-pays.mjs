/**
 * Mode « par pays » : jusqu'à 6 produits phares par couple partenaire × pays.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  classerCitationProduit,
  eligibleCandidatHistorique,
  familleMarque,
  evaluerPertinenceSite,
  estAccessoire,
  estFluxCorrompuOuPrixAberrant,
  estHorsSujetNom,
  lireConfigProduitsPhares,
  lireHistoriqueStream,
  prioriteRaison,
  scannerCitationsSite,
  scoreClassement,
  scoreRepresentant,
  verifierDeviseMarche,
} from './produits-phares.mjs';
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
import { affidDuSite, lireRegistre, partenairesPrix } from './partenaires-md.mjs';

const MAX_PAR_COUPLE = 6;

const TLD_VERS_PAYS = {
  fr: 'FR',
  de: 'DE',
  it: 'IT',
  es: 'ES',
  nl: 'NL',
  be: 'BE',
  at: 'AT',
  ch: 'CH',
  ie: 'IE',
  ca: 'CA',
  pl: 'PL',
  pt: 'PT',
  au: 'AU',
};

/** Premier label du nom d'hôte (après www), doit correspondre exactement au code. */
const LABEL_HOTE_VERS_PAYS = {
  fr: 'FR',
  de: 'DE',
  it: 'IT',
  es: 'ES',
  nl: 'NL',
  be: 'BE',
  at: 'AT',
  ch: 'CH',
  ie: 'IE',
  uk: 'GB',
  gb: 'GB',
  us: 'US',
  ca: 'CA',
  au: 'AU',
  pl: 'PL',
  pt: 'PT',
  eu: 'EU',
};

const SEGMENT_VERS_PAYS = {
  fr: 'FR',
  de: 'DE',
  it: 'IT',
  es: 'ES',
  nl: 'NL',
  uk: 'GB',
  us: 'US',
  ca: 'CA',
  at: 'AT',
  be: 'BE',
  ch: 'CH',
  pl: 'PL',
  pt: 'PT',
  au: 'AU',
  ie: 'IE',
};

const LOCALE_CHEMIN_VERS_PAYS = {
  'en-gb': 'GB',
  'en-us': 'US',
  'en-ca': 'CA',
  'fr-ca': 'CA',
  'fr-fr': 'FR',
  'de-de': 'DE',
  'it-it': 'IT',
  'es-es': 'ES',
  'nl-nl': 'NL',
  'pt-pt': 'PT',
  'pl-pl': 'PL',
};

function premierLabelHote(hostname) {
  const parts = String(hostname || '')
    .toLowerCase()
    .split('.');
  let i = 0;
  if (parts[0] === 'www') i = 1;
  return parts[i] || '';
}

function deduirePaysDepuisUrl(pageProduit) {
  let code = null;
  let estEu = false;
  try {
    const u = new URL(pageProduit);
    const host = u.hostname.toLowerCase();
    const label = premierLabelHote(host);
    if (label && LABEL_HOTE_VERS_PAYS[label]) {
      const pays = LABEL_HOTE_VERS_PAYS[label];
      if (pays === 'EU') {
        code = 'EU';
        estEu = true;
      } else {
        code = pays;
        estEu = false;
      }
    }

    if (!code) {
      const parts = host.split('.');
      const tld = parts[parts.length - 1] || '';
      const tld2 = parts.length >= 2 ? `${parts[parts.length - 2]}.${tld}` : '';
      if (tld2 === 'co.uk') {
        code = 'GB';
        estEu = false;
      } else if (tld === 'eu') {
        code = 'EU';
        estEu = true;
      } else if (TLD_VERS_PAYS[tld]) {
        code = TLD_VERS_PAYS[tld];
        estEu = false;
      }
    }

    if (!code) {
      const path = u.pathname.toLowerCase();
      for (const [locale, pays] of Object.entries(LOCALE_CHEMIN_VERS_PAYS)) {
        if (path.includes(`/${locale}/`) || path.endsWith(`/${locale}`)) {
          code = pays;
          estEu = false;
          break;
        }
      }

      if (!code && (path.includes('/eu/') || path.endsWith('/eu'))) {
        code = 'EU';
        estEu = true;
      }

      if (!code) {
        for (const seg of path.split('/').filter(Boolean)) {
          if (LOCALE_CHEMIN_VERS_PAYS[seg]) continue;
          if (seg === 'eu') {
            code = 'EU';
            estEu = true;
            break;
          }
          if (seg.length === 2 && seg !== 'en' && SEGMENT_VERS_PAYS[seg]) {
            code = SEGMENT_VERS_PAYS[seg];
            estEu = false;
            break;
          }
        }
      }
    }
  } catch {
    /* ignore */
  }
  if (code || estEu) return { code, estEu, source: 'url' };
  return { code: null, estEu: false, source: null };
}

const LANGUE_VERS_PAYS = {
  fr: 'FR',
  de: 'DE',
  it: 'IT',
  es: 'ES',
  nl: 'NL',
};

const MARCHE_VERS_PAYS = {
  de: 'DE',
  us: 'US',
  uk: 'GB',
  ca: 'CA',
};

const DEVISE_PAR_PAYS = {
  FR: 'EUR',
  DE: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  NL: 'EUR',
  BE: 'EUR',
  AT: 'EUR',
  IE: 'EUR',
  PT: 'EUR',
  FI: 'EUR',
  LU: 'EUR',
  GB: 'GBP',
  US: 'USD',
  CA: 'CAD',
  CH: 'CHF',
  PL: 'PLN',
  DK: 'DKK',
  SE: 'SEK',
  NO: 'NOK',
  AU: 'AUD',
  JP: 'JPY',
  MX: 'MXN',
  RO: 'RON',
};

const LANGUE_ATTENDUE_PAYS = {
  FR: 'fr',
  DE: 'de',
  IT: 'it',
  ES: 'es',
  NL: 'nl',
  GB: 'en',
  US: 'en',
  CA: 'en',
  BE: 'fr',
  AT: 'de',
  CH: 'de',
  IE: 'en',
  PT: 'pt',
  PL: 'pl',
};

function normaliserTexte(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

/** Séquences connues (octets UTF-8 remplacés par ¨ + suite, etc.) — pas de réparation du ¨ isolé. */
const SEQUENCES_MOJIBAKE = [
  ['¨¦', 'é'],
  ['¨¨', 'è'],
  ['¨¹', 'ü'],
  ['¨ª', 'í'],
  ['¨¢', 'á'],
  ['¨®', 'ó'],
  ['¨C', '–'],
  ['£¨', '('],
  ['£©', ')'],
];

/** Corrige mojibake UTF-8 lu en Latin-1/Windows-1252 et corruptions flux connues. */
export function corrigerMojibake(s) {
  let txt = String(s || '');
  if (!txt) return txt;
  for (const [bad, good] of SEQUENCES_MOJIBAKE) {
    if (txt.includes(bad)) txt = txt.split(bad).join(good);
  }
  txt = txt.replace(/â\x82\?/g, '€').replace(/â‚\?/g, '€');
  txt = txt.replace(/(\p{L}|\d)\s*Ø­\s*(\p{L}|\d)/gu, '$1-$2');
  if (/Ã|Â|â€™|â€/.test(txt)) {
    try {
      const fixed = Buffer.from(txt, 'latin1').toString('utf8');
      if (fixed && !fixed.includes('\uFFFD') && fixed.length > 0) txt = fixed;
    } catch {
      /* ignore */
    }
    if (/Ã|Â/.test(txt)) {
      txt = txt
        .replace(/ÃŸ/g, 'ß')
        .replace(/Ã¼/g, 'ü')
        .replace(/Ãœ/g, 'Ü')
        .replace(/Ã¶/g, 'ö')
        .replace(/Ã–/g, 'Ö')
        .replace(/Ã¤/g, 'ä')
        .replace(/Ã„/g, 'Ä')
        .replace(/Ã©/g, 'é')
        .replace(/Ã¨/g, 'è')
        .replace(/Ã /g, 'à');
    }
  }
  txt = txt.replace(/\bRyzen\?\s*/gi, 'Ryzen ').replace(/\bIntel\?\s*/gi, 'Intel ');
  return txt;
}

/** Fiches Geekbuying en forints étiquetées EUR (paramètre Currency=HUF). */
export function estUrlPrixHufAberrant(pageProduit) {
  return /Currency=HUF/i.test(String(pageProduit || ''));
}

const STOCKAGE_TAILLE_PAR_PAYS =
  /\b(\d+\s*(go|gb|to|tb|mo|mb))\b|\b(128|256|512|64|32)gb\b/gi;

const VARIANTES_CLE_PAR_PAYS =
  /\b(blanc(?:he)?|blanco|bianco|wit|rood|oranje|olijf|groen|geel|blauw|paars|beige|grijs|bruin|marron|brun|brown|mintgrun|mintgrün|schwarz|wei[ßs]|weiss|nero|negro|azul|grigio|grau|grey|gray|grün|grun|rot|rouge|red|bleu|blue|blau|blu|verde|green|vert|gelb|jaune|yellow|rosa|rose|pink|violett|lila|violetta|morado|orange|naranja|amarillo|argent|silver|silber|gold|doré|dore|oro|transparent|clear|natural|noir|blanc|gris|giallo|rosso|zwart|cream|black|khaki|petrol|shifting\s+sand|anthracite|anthracit|graphite|marrone|castano|café|cafe)\b/gi;

const LOTS_TAILLES_PAR_PAYS =
  /\(\s*\d+\s*wh\s*\)|\b\d+er[- ]?(?:set|pack)\b|\(\s*\d+\s*[-\s]?pack\s*\)|\b\d+\s*[-\s]?pack\b|\b\d+\s*paket(?:e)?\b|\bpack\s+(?=winbot\b)|\bpack\s+(?=petcube\b)|\b\d+\s*[x×]\s*(?=\d)|\b2\s*x\s+|\b2x\b|×\s*\d+\b|\bac1?80p?\s*[×x]\s*\d+\b|\+\s*\d+\s*w\s*solar\b|\+\d+w\s*solar\b|\b\d+\s*w\s*solar\b|\b\d+\s*\*\s*\d+w\s*solar\b|\s\+\s*\d+w\s*solar\b|\bpioneer\s+na\+?\d+\s*w\b|\b(?:[2-5]\s*mp)\b|\b2\s*(?:pcs?|pezzi|stück|stk\.?)\b|\b\d{2,4}\s*x\s*\d{2,4}(?:\s*cm)?\b|\b\d{2,4}\s*cm\s*x\s*\d{2,4}\s*cm\b|\b\d+\s*\/\s*\d+\s*\/\s*\d+\b|\b(?:vantaa|innensauna)\s+\d{2,3}\b|\bfasssauna\s+nolvik\s+[lms]\b|(?:\s*\/\s*|\s*[-–]\s*)\b[lms]\b(?=\s|$)|\b(?:yearly|quarterly)\s+plan\b|\bperpetual\s+licen[sc]e\b|\bprise\s+ue\b|\bbay\s+\d{2,4}x\d{2,4}\b|\(\s*0\s*%[^)]*mwst[^)]*\)|[（(]\s*0\s*%[^）)]*mwst[^）)]*[）)]|\(\s*inkl\.?\s*mwst[^)]*\)|[（(]\s*inkl\.?\s*mwst[^）)]*[）)]|\b0\s*%\s*mwst\.?\b|\binkl\.?\s*mwst\.?\b|\bdeutschland\s*$/gi;

const VARIANTES_ENTREPOT_TENSION_PAR_PAYS =
  /\b(?:us|eu|ca|china|uk|european|canadian|american|german|british|australian)\s+warehouse\b(?:\s*\/\s*[^,]+)?|\bwarehouse\s+(?:from\s+)?(?:us|eu|ca|china|uk|european|canadian|american|german)\b(?:\s*\/\s*[^,]+)?|\b(?:us|eu|uk)\s+size\b(?:\s*\/\s*[^,]+)?|\b(?:110|220|230|240)v\s+(?:us|eu|uk|british|australian)\s+plug\b|\b(?:110|220|230|240)v\b|\b(?:us|eu|uk|british|australian)\s+plug\b|\bcustomization\b|\bcustomi[sz]ation\b/gi;

/** Marchands généralistes sur 1piece1ampoule (règle positive mot d'éclairage). */
const GENERALISTE_1PIECE1AMPOULE_MIDS = new Set([
  '28831',
  '28833',
  '28839',
]);

const TAILLES_TRANSPORT_PAR_PAYS = /\bgr\.?\s*\d+\b|\b(?:size|taille|größe|grosse)\s*\d+\b/gi;

const SUFFIXES_PAR_PAYS =
  /#default\b|(?:-\s*|\b)1\s*(?:pcs|stk\.?|st\.?|piece|pieces|unit)\b/gi;

const REFS_SHARKNINJA_CLE = /\|\s*RV\d+[A-Z0-9]+\s*/gi;

function baseCleOrdonneeParPays(base) {
  if (!base) return base;
  const tokens = base.split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return base;
  tokens.sort((a, b) => a.localeCompare(b));
  return tokens.join(' ');
}

/** Clé de dédoublonnage renforcée (mode par pays uniquement). */
export function cleDeduplicationParPays(mid, marque, nom, url) {
  void mid;
  void url;
  let nomNu = String(nom || '')
    .replace(/\s*\|[^|]*/g, ' ')
    .replace(/\s+\/\s+[^,]+$/g, ' ')
    .replace(/\b(\S+)\s*[×x]\s*(\d+)\s*$/gi, '$1')
    .replace(REFS_SHARKNINJA_CLE, ' ')
    .replace(VARIANTES_CLE_PAR_PAYS, ' ')
    .replace(LOTS_TAILLES_PAR_PAYS, ' ')
    .replace(VARIANTES_ENTREPOT_TENSION_PAR_PAYS, ' ')
    .replace(TAILLES_TRANSPORT_PAR_PAYS, ' ')
    .replace(SUFFIXES_PAR_PAYS, ' ');
  if (/pet\s*finder|finder\s*4g/i.test(nomNu)) {
    nomNu = nomNu.replace(/\bpour\s+(chat|chien|katze|hund)\b/gi, ' ');
  }
  let base = baseNom(nomNu)
    .replace(STOCKAGE_TAILLE_PAR_PAYS, ' ')
    .replace(VARIANTES_CLE_PAR_PAYS, ' ')
    .replace(LOTS_TAILLES_PAR_PAYS, ' ')
    .replace(VARIANTES_ENTREPOT_TENSION_PAR_PAYS, ' ')
    .replace(TAILLES_TRANSPORT_PAR_PAYS, ' ')
    .replace(SUFFIXES_PAR_PAYS, ' ')
    .replace(/(?:\s*\/\s*)+/g, ' ')
    .replace(/\bwei\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  base = base.replace(/\b(\w+)\s+\1\b/gi, '$1');
  base = base.replace(/\b(\S+(?:\s+\S+){1,3})\s+\1\b/gi, '$1');
  base = baseCleOrdonneeParPays(base);
  if (!base) {
    base = baseCleOrdonneeParPays(
      baseNom(
        normaliserTexte(nom)
          .replace(/\b(\S+)\s*[×x]\s*(\d+)\s*$/gi, '$1')
          .replace(LOTS_TAILLES_PAR_PAYS, ' ')
          .replace(VARIANTES_ENTREPOT_TENSION_PAR_PAYS, ' ')
          .replace(VARIANTES_CLE_PAR_PAYS, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      ),
    );
  }
  const fam = familleMarque(marque).replace(/\s+/g, '');
  const famTok = fam.toLowerCase();
  if (famTok && base) {
    base = base
      .replace(new RegExp(`\\b${famTok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi'), ' ')
      .replace(/\s+/g, ' ')
      .trim();
    base = baseCleOrdonneeParPays(base);
  }
  return `${fam}|${base || normaliserTexte(nom).slice(0, 80)}`;
}

function idSiteNom(siteName) {
  return normaliserTexte(siteName).replace(/[_\s]+/g, '-').replace(/-+/g, '-');
}

function prixSuffisantParPays(prix, min) {
  if (min == null) return true;
  if (prix == null || !Number.isFinite(prix)) return true;
  return prix >= min;
}

function motifExclutNom(nom, motifs) {
  if (!motifs?.length) return false;
  const s = normaliserTexte(nom);
  for (const pat of motifs) {
    try {
      const re = new RegExp(pat, 'iu');
      if (re.test(nom) || re.test(s)) return true;
    } catch {
      /* motif invalide ignoré */
    }
  }
  return false;
}

function exclusMotifsEcartent(nom, config = {}) {
  if (motifExclutNom(nom, config.exclusMotifsSauf)) return false;
  return motifExclutNom(nom, config.exclusMotifs);
}

/** Exclusions propres au mode par pays (hors épinglés). */
export function estEcarteParPays(nom, epingle, config = {}) {
  if (epingle) return false;
  const s = normaliserTexte(nom);
  if (exclusMotifsEcartent(nom, config)) return true;
  if (/gift\s*card|geschenk(?:karte|-\s*karte)|carte\s*cadeau/.test(s)) return true;
  if (
    /installationsservice\b|(?:^|\b)installation\b(?!\s*(?:sservice|kit))|extension\s+de\s+garantie|(?:^|\b)garantie\s*extension|(?:^|\b)montage\b/.test(
      s,
    )
  ) {
    return true;
  }
  if (/\besaurito\b|\bausverkauft\b|\bepuise\b|\bepuis[ée]\b/.test(s)) return true;
  if (
    /refurbished|reconditionn|generaluberholt|generalüberholt|ottime\s+condizioni|buone\s+condizioni|buono\s+stato|come\s+nuovo|\bb-ware\b/.test(
      s,
    )
  ) {
    return true;
  }
  if (/\bvirtual\s*wall\b|\brullo\b/.test(s)) return true;
  if (
    /rampe\s*&\s*streumatte|transportboxen[- ]?erhohung|transportboxen[- ]?erhöhung|boxlifter|\benclosure\b|air\s+purifier|erweiterungsbatterie|\bfuvoka\b|fúvóka|\bnozzle\b|care\s+kit|kit\s+d['']?entretien/.test(
      s,
    )
  ) {
    return true;
  }
  return false;
}

/** Filtre commun flux + historique (après éligibilité de base, hors épinglés). */
export function postFiltrerCandidatParPays(row, config) {
  if (!row) return null;
  const nom = corrigerMojibake(row.nom);
  const marque = corrigerMojibake(row.marque);
  row.nom = nom;
  row.marque = marque;
  if (row.epingle) return row;
  if (estUrlPrixHufAberrant(row.pageProduit)) return null;
  if (estEcarteParPays(nom, false, config)) return null;
  return row;
}

function estAccessoireHomebothub(nom) {
  const s = normaliserTexte(nom);
  return (
    /\bkit\b.*\b(?:filtr|filter|filtri)\b|\b(?:filtr|filter|filtri)\b.*\bkit\b|\btotal\s+kit\b|\bhome\s+base\b|\bspazzol\w*\b|\bpann[io]\b|\bvirtual\s*wall\b|\brullo\b/.test(
      s,
    )
  );
}

export function evaluerAccessoireHomebothubParPays(nom) {
  return estAccessoireHomebothub(nom);
}

function evaluerAspirateurRobotEducParPays(nom, prix, rejetBase) {
  const s = normaliserTexte(nom);
  if (
    /gift\s*card|geschenk|filtre|filter|brosse|brush|spazzol|panno|panni|mop\s*pad|replacement\s*kit|care\s*kit|kit\s*d['']?entretien|sac\s*(?:pour|per)\s*|dust\s*bag/.test(
      s,
    )
  ) {
    return rejetBase;
  }
  if (/imprimante\s*3d|3d\s*printer|impresora|creality|neptune\s*\d|saturn\s*\d|filament|\bpla\b|filamentos/.test(s)) {
    return rejetBase;
  }
  if (
    /(?:ladestation|ladestation|recharge\s*station|charging\s*dock)(?:\s|$)/.test(s)
    && !/roomba|deebot|winbot|combo/i.test(nom)
  ) {
    return rejetBase;
  }
  if (/roomba|deebot|winbot/i.test(nom)) {
    if (!prixSuffisantParPays(prix, 150)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'prix < 150' };
    }
    return { retenu: true, tier: 2, categorie: 'aspirateur-robot' };
  }
  if (
    /robot\s+aspirapolvere|aspirapolvere\s+robot|robot\s+aspirapolvere\s+e\s+lavapavimenti/.test(s)
    && !/aspirapolvere\s+senza\s+fili|robot\s+da\s+cucina/.test(s)
  ) {
    if (!prixSuffisantParPays(prix, 150)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'prix < 150' };
    }
    return { retenu: true, tier: 2, categorie: 'aspirateur-robot' };
  }
  return rejetBase;
}

/** Faux positifs hors éclairage (mode par pays, 1piece1ampoule). */
export function est1piece1ampouleFauxPositifParPays(nom) {
  const s = normaliserTexte(nom);
  if (/water\s*heater|tankless|chauffe[- ]?eau/.test(s)) return true;
  if (
    /suspension\s+trainer|suspension\s+seat|suspension\s+desk|air\s+suspension|swedish\s+ladder|wall\s+gym|leveling\s+lift|lift\s+kit|torsion\s+bar|\bchevy\b|silverado|\bgmc\b|stall\s+bars|gymnastics|gym\s+equipment|level\s+kit/.test(
      s,
    )
  ) {
    return true;
  }
  if (
    /welding|welder|schwei[sß]|spotter|ausbeulspotter|transferpresse|hei[sß]presse|incubat|\bsled\b|spindle|thermal\s+imager|emergency\s+exit|exit\s+sign|armpaar|punktschwei[sß]|spot\s+welding/.test(
      s,
    )
  ) {
    return true;
  }
  return false;
}

/** Nom contenant un indice d'éclairage (partenaires généralistes 1piece1ampoule). */
export function est1piece1ampouleMotEclairageParPays(nom) {
  const s = normaliserTexte(nom);
  const suspensionAuto =
    /suspension\s+(?:trainer|seat|desk|lift|kit\b)|\bsuspension\s+lift\b|inches?\s+of\s+suspension\s+lift/.test(s);
  if (!suspensionAuto && /\bsuspension\b/.test(s)) return true;
  return /(?:light|lights|lamp|lampe|luminaire|\bled\b|\bluce\b|leuchte|leuchten|applique|plafonnier|lustre|chandelier|sconce|pendant|bulb|ampoule|\bspots?\b|projecteur|lanterne|vanity\s+light|mirror\s+with\s+lights|wandleuchte|deckenleuchte|stehleuchte|hanglamp|wandlamp|tafellamp|beleuchtung|illuminazione|plafond|ceiling\s+light|wall\s+light|outdoor\s+light|\be27\b|\be14\b|\bgu10\b)/.test(
    s,
  );
}

export function est1piece1ampouleGeneralisteSansEclairageParPays(mid, nom) {
  if (!GENERALISTE_1PIECE1AMPOULE_MIDS.has(String(mid || ''))) return false;
  return !est1piece1ampouleMotEclairageParPays(nom);
}

/** Filaments / résines vendus seuls (scan3dlab, mode par pays). */
export function estConsommable3dSeulParPays(nom) {
  const s = normaliserTexte(nom);
  if (!/filament|filamentos|\bpla\b|\bpetg\b|\basa\b|\btpu\b|resine|resin|resina/.test(s)) return false;
  if (
    /imprimante|printer|drucker|3d\s*printer|3d-drucker|scanner\s*3d|combo\b|with\s+\d+|avec\s+\d+|incl\.|included|\d+\s*x\s*pla|x-maker\s+joy/.test(
      s,
    )
  ) {
    return false;
  }
  return true;
}

/** Accessoires / pièces détachées (scan3dlab, mode par pays) — pas les combos graveur + purificateur. */
export function estAccessoireScan3dlabParPays(nom) {
  const s = normaliserTexte(nom);
  if (/scan\s*bridge/.test(s)) return true;
  if (/mainboard|motherboard|carte\s*mere|carte-mere|\boctopus\b|btt\s*octopus/.test(s)) return true;
  const purificateurSeul =
    /smoke\s*purifier|purificateur(?:\s*de\s*fumee)?|\bfumee\b.*purificateur/.test(s)
    && !/graveur|laser|engrav|falcon|sculpfun|atomstack|cutter|mecpow|ortur\s+laser|combo\b.*laser/.test(s);
  return purificateurSeul;
}

function estServiceHebergementParPays(nom) {
  const s = normaliserTexte(nom);
  return (
    /\bgpu\s*vps\b/.test(s)
    || /\bvps\s*hosting\b/.test(s)
    || /\bdedicated\s+server\b/.test(s)
    || /\blite\s+gpu\b/.test(s)
    || /\benterprise\s+gpu\s+vps\b/.test(s)
  );
}

function evaluer1piece1ampouleParPays(nom, prix, rejetBase) {
  const s = normaliserTexte(nom);
  const socle = /\b(e27|e14|gu10|b22)\b/.test(s);
  if ((/\bbulb\b/.test(s) && socle) || /\bsmart\s+bulb\b/.test(s)) {
    if (prix != null && prix < 10) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'prix < 10' };
    }
    return { retenu: true, tier: 1, categorie: 'ampoule-led' };
  }
  if (/projecteur.*\bled\b|lanterne.*\bled\b|lanterne\s+solaire.*\bled\b|projecteur\s+de\s+chantier\s+led/.test(s)) {
    if (prix != null && prix < 25) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'prix < 25' };
    }
    return { retenu: true, tier: 1, categorie: 'luminaire' };
  }
  return rejetBase;
}

/**
 * Identifie la boutique d'un produit : code ISO pays, EU, ou null.
 * @returns {{ code: string|null, estEu: boolean, source: string|null }}
 */
export function deduireBoutiqueProduit(produit) {
  const pageProduit = String(produit.pageProduit || produit.url || '');
  let { code, estEu, source } = pageProduit
    ? deduirePaysDepuisUrl(pageProduit)
    : { code: null, estEu: false, source: null };

  if (!code && !estEu) {
    const lang = String(produit.langue || '').toLowerCase().slice(0, 2);
    if (LANGUE_VERS_PAYS[lang]) {
      code = LANGUE_VERS_PAYS[lang];
      source = 'langue';
    }
  }

  if (!code && !estEu) {
    const marche = String(produit.marche || '').toLowerCase();
    if (marche === 'eu') {
      estEu = true;
      source = 'marche';
    } else if (MARCHE_VERS_PAYS[marche]) {
      code = MARCHE_VERS_PAYS[marche];
      source = 'marche';
    }
  }

  if (estEu && !code) return { code: 'EU', estEu: true, source: source || 'url' };
  return { code, estEu, source };
}

export function deviseAttenduePourPays(codePays) {
  return DEVISE_PAR_PAYS[String(codePays || '').toUpperCase()] || null;
}

export function verifierPrixPourPays(codePays, pageProduit, deviseFlux, prixFlux) {
  const attenduePays = deviseAttenduePourPays(codePays);
  const devise = String(deviseFlux || '').toUpperCase();
  const marche = verifierDeviseMarche(pageProduit, devise, prixFlux);
  if (attenduePays && devise && devise !== attenduePays) {
    return {
      prix: null,
      motifPrix: `Devise du flux (${devise}) incompatible avec le pays ${codePays} (${attenduePays} attendu)`,
    };
  }
  return marche;
}

function langueCompatiblePays(langue, codePays) {
  const l = String(langue || '').toLowerCase().slice(0, 2);
  if (!l) return true;
  const attendu = LANGUE_ATTENDUE_PAYS[codePays];
  if (!attendu) return l === 'en' || l === 'fr' || l === 'de';
  return l === attendu || l === attendu.slice(0, 2);
}

function estBoutiqueAutrePays(boutique, codePays) {
  if (!boutique.code) return false;
  if (boutique.estEu || boutique.code === 'EU') return false;
  return boutique.code !== codePays;
}

function boutiquesNationalesDistinctes(candidats) {
  const set = new Set();
  for (const c of candidats) {
    const b = c.boutique || deduireBoutiqueProduit(c);
    if (b.code && b.code !== 'EU' && !b.estEu) set.add(b.code);
  }
  return set;
}

/**
 * Filtre candidats pour un couple partenaire-pays (priorités 1-3).
 */
export function filtrerCandidatsPourPays(candidats, codePays) {
  const avecBoutique = candidats.map((c) => ({
    ...c,
    boutique: c.boutique || deduireBoutiqueProduit(c),
  }));

  const nationales = boutiquesNationalesDistinctes(avecBoutique);
  const fluxUnique = nationales.size <= 1;

  const p1 = avecBoutique.filter((c) => c.boutique.code === codePays);
  if (p1.length) {
    return { candidats: p1, fluxPartage: false, priorite: 1, remarques: [] };
  }

  const p2 = avecBoutique.filter((c) => {
    if (estBoutiqueAutrePays(c.boutique, codePays)) return false;
    const euOuInconnu = c.boutique.estEu || c.boutique.code === 'EU' || !c.boutique.code;
    if (!euOuInconnu) return false;
    return langueCompatiblePays(c.langue, codePays);
  });
  if (p2.length) {
    const remarques = [];
    if (p2.some((c) => c.boutique.estEu || c.boutique.code === 'EU')) {
      if (codePays === 'FR') {
        remarques.push('boutique EU, livraison en France non vérifiée');
      } else {
        remarques.push(`boutique EU, livraison en ${codePays} non vérifiée`);
      }
    }
    return { candidats: p2, fluxPartage: false, priorite: 2, remarques };
  }

  if (fluxUnique && avecBoutique.length) {
    const codes = [...nationales];
    const partageOk = codes.length === 0 || (codes.length === 1 && codes[0] === codePays);
    if (partageOk) {
      return {
        candidats: avecBoutique,
        fluxPartage: true,
        priorite: 3,
        remarques: ['même flux pour plusieurs pays'],
      };
    }
  }

  return { candidats: [], fluxPartage: false, priorite: 0, remarques: [] };
}

export function evaluerPertinenceParPays(nom, prix, siteId, concerneLeSite, config, mid = null) {
  if (config.ignorerThemeSite && config.themeAlternatif?.length) {
    const s = normaliserTexte(nom);
    const ok = config.themeAlternatif.some((mot) => s.includes(normaliserTexte(mot)));
    if (ok) return { retenu: true, tier: 1, categorie: 'theme-alternatif' };
    return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors theme alternatif' };
  }
  const id = idSiteNom(siteId);
  const base = evaluerPertinenceSite(nom, prix, siteId, concerneLeSite);
  if (base.retenu) {
    if (id === 'homebothub' && estAccessoireHomebothub(nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'accessoire aspirateur' };
    }
    if (id === '1piece1ampoule' || id === '1piece-1ampoule') {
      if (est1piece1ampouleFauxPositifParPays(nom)) {
        return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors eclairage 1piece1ampoule' };
      }
      if (est1piece1ampouleGeneralisteSansEclairageParPays(mid, nom)) {
        return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors eclairage 1piece1ampoule generaliste' };
      }
    }
    if (id === 'scan3dlab' && estAccessoireScan3dlabParPays(nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'accessoire scan3dlab' };
    }
    if (id === 'scan3dlab' && estConsommable3dSeulParPays(nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'consommable 3d' };
    }
    if (id === 'locaihome' && estServiceHebergementParPays(nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'service hebergement' };
    }
    return base;
  }
  if (id === 'robot-educatif' || id === 'robot_educatif') {
    return evaluerAspirateurRobotEducParPays(nom, prix, base);
  }
  if (id === '1piece1ampoule' || id === '1piece-1ampoule') {
    const etendu = evaluer1piece1ampouleParPays(nom, prix, base);
    if (etendu.retenu && est1piece1ampouleGeneralisteSansEclairageParPays(mid, nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors eclairage 1piece1ampoule generaliste' };
    }
    if (etendu.retenu) return etendu;
    if (est1piece1ampouleFauxPositifParPays(nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors eclairage 1piece1ampoule' };
    }
    if (est1piece1ampouleGeneralisteSansEclairageParPays(mid, nom)) {
      return { retenu: false, tier: 0, categorie: '', motifRejet: 'hors eclairage 1piece1ampoule generaliste' };
    }
    if (
      GENERALISTE_1PIECE1AMPOULE_MIDS.has(String(mid || ''))
      && est1piece1ampouleMotEclairageParPays(nom)
    ) {
      if (prix != null && prix < 25) {
        return { retenu: false, tier: 0, categorie: '', motifRejet: 'prix < 25' };
      }
      return { retenu: true, tier: 1, categorie: 'luminaire' };
    }
    return etendu;
  }
  return base;
}

function segmentProduitCheminUrl(url) {
  try {
    const u = new URL(String(url || ''));
    const seg = u.pathname.split('/').filter(Boolean);
    while (seg.length && /^[a-z]{2}(?:-[a-z]{2})?$/i.test(seg[0])) seg.shift();
    if (seg[0] === 'products') seg.shift();
    return (seg[seg.length - 1] || '').toLowerCase();
  } catch {
    return '';
  }
}

/** Redirection vers l’accueil boutique ou page password (= page produit invalide). */
export function estRedirectionVersAccueil(entree) {
  if (!entree) return false;
  if (entree.note && /accueil/i.test(String(entree.note))) return true;
  const brute = String(entree.urlFinale || '');
  if (!brute) return false;
  try {
    const u = new URL(brute);
    const path = u.pathname.replace(/\/$/, '') || '/';
    if (path === '/' || path === '') return true;
    const seg = path.split('/').filter(Boolean);
    if (seg.length === 1 && seg[0].toLowerCase() === 'password') return true;
    if (seg.length === 1 && /^[a-z]{2}(?:-[a-z]{2})?$/i.test(seg[0])) return true;
  } catch {
    /* ignore */
  }
  return false;
}

function hostEstAtomstack(hostname) {
  const h = String(hostname || '').toLowerCase().replace(/^www\./, '');
  return h === 'atomstack.com' || h.endsWith('.atomstack.com');
}

/** Redirection vers collection / catégorie (= fiche produit invalide). */
export function estRedirectionVersCollectionOuCategorie(entree) {
  if (!entree?.urlFinale) return false;
  try {
    const path = new URL(String(entree.urlFinale)).pathname.toLowerCase();
    if (/\/collections\b/.test(path)) return true;
    if (/\/categor(y|ies)\b/.test(path)) return true;
  } catch {
    /* ignore */
  }
  return false;
}

/** Redirection Atomstack vers une autre fiche /products/ (ex. a70-pro → a70-max). */
export function estRedirectionVersAutreProduit(urlDemandee, entree) {
  if (!entree?.urlFinale || !urlDemandee) return false;
  let uDem;
  let uFin;
  try {
    uDem = new URL(String(urlDemandee));
    uFin = new URL(String(entree.urlFinale));
  } catch {
    return false;
  }
  if (!hostEstAtomstack(uDem.hostname) || !hostEstAtomstack(uFin.hostname)) return false;
  const pathDem = uDem.pathname.toLowerCase();
  const pathFin = uFin.pathname.toLowerCase();
  if (!pathDem.includes('/products/') || !pathFin.includes('/products/')) return false;
  const a = segmentProduitCheminUrl(urlDemandee);
  const b = segmentProduitCheminUrl(entree.urlFinale);
  if (!a || !b || a === b) return false;
  return true;
}

function lienStatutDeControle(pageProduit, controleLiens) {
  if (!controleLiens || !controleLiens.size) return 'non contrôlé';
  const norm = pageProduit;
  const entree = controleLiens.get(norm);
  if (!entree) return 'non contrôlé';
  if (
    entree.classe === '404'
    || estRedirectionVersAccueil(entree)
    || estRedirectionVersCollectionOuCategorie(entree)
    || estRedirectionVersAutreProduit(norm, entree)
  ) {
    return '404';
  }
  if (entree.classe === 'ok') return 'ok';
  if (entree.classe === 'non-confirme') return 'non confirmé';
  if (entree.classe === 'erreur') return 'non confirmé';
  if (entree.statut === 404) return '404';
  if (entree.statut === 403 || entree.statut === 429) return 'non confirmé';
  return 'non contrôlé';
}

export function selectionnerPharesParPays(candidats, citations, siteId, controleLiens, config) {
  const parCle = new Map();
  for (const c of candidats) {
    const cle = cleDeduplicationParPays(c.mid, c.marque, c.nom, c.pageProduit);
    const prev = parCle.get(cle);
    if (!prev || scoreRepresentant(c) > scoreRepresentant(prev)) parCle.set(cle, { ...c, cle });
  }

  const classes = [];
  for (const c of parCle.values()) {
    let raisonType;
    let detail = '';
    let pages = [];

    if (c.epingle) {
      raisonType = 'theme';
      detail = 'Épinglé dans la configuration';
    } else {
      const cite = classerCitationProduit(c, citations);
      if (cite.type === 'produit-cite') {
        raisonType = 'produit-cite';
        pages = cite.pages;
        detail = pages.length ? `Produit cité (${pages[0]})` : 'Produit cité sur le site';
      } else if (cite.type === 'marque-citee') {
        raisonType = 'marque-citee';
        pages = cite.pages;
        detail = pages.length ? `Marque citée (${pages[0]})` : 'Marque citée sur le site';
      } else if (c.pertinence?.retenu) {
        raisonType = 'theme';
        detail = 'Correspond au cœur de sujet du site';
      } else continue;
    }

    const lienStatut = lienStatutDeControle(c.pageProduit, controleLiens);
    classes.push({
      ...c,
      raison: { type: raisonType, detail, pages },
      priorite: prioriteRaison(c.epingle ? 'epingle' : raisonType),
      score: scoreRepresentant(c),
      lienStatut,
    });
  }

  classes.sort((a, b) => {
    const rangA = typeof a.rang === 'number' ? a.rang : Number.POSITIVE_INFINITY;
    const rangB = typeof b.rang === 'number' ? b.rang : Number.POSITIVE_INFINITY;
    return (
      a.priorite - b.priorite ||
      scoreClassement(b) - scoreClassement(a) ||
      b.score - a.score ||
      rangA - rangB ||
      a.marque.localeCompare(b.marque, 'fr') ||
      a.id.localeCompare(b.id, 'fr')
    );
  });

  const retenus = [];
  const vusCle = new Set();
  for (const c of classes) {
    if (retenus.length >= MAX_PAR_COUPLE) break;
    if (vusCle.has(c.cle)) continue;
    if (c.lienStatut === '404') continue;
    vusCle.add(c.cle);
    const {
      cle,
      priorite,
      score,
      epingle,
      pertinence,
      boutique,
      avertissementMarche,
      boutiqueEtrangere,
      lienAffilie,
      ...rest
    } = c;
    void cle;
    void priorite;
    void score;
    void epingle;
    void pertinence;
    void boutique;
    void avertissementMarche;
    void boutiqueEtrangere;
    const out = {
      ...rest,
      lienSuivi: lienAffilie || null,
      boutique: c.boutique?.code || (c.boutique?.estEu ? 'EU' : null),
      origine: c.origine || 'historique',
    };
    if (out.origine === 'boutique' && c.methodeCollecte) {
      out.methodeCollecte = c.methodeCollecte;
    }
    if (out.origine === 'boutique' && c.releveLe) {
      out.releveLe = c.releveLe;
    }
    retenus.push(out);
  }

  return retenus;
}

function normaliserConfigParPays(brut, cli) {
  const base = {
    maxProduits: 24,
    maxParMarque: 4,
    epingles: Array.isArray(brut.epingles) ? brut.epingles.map(String) : [],
    exclus: new Set(Array.isArray(brut.exclus) ? brut.exclus.map(String) : []),
    marquesExclues: new Set(
      (Array.isArray(brut.marquesExclues) ? brut.marquesExclues : []).map((m) => normaliserTexte(m)),
    ),
    themeAlternatif: Array.isArray(brut.themeAlternatif) ? brut.themeAlternatif.map(String) : [],
    ignorerThemeSite: Boolean(brut.ignorerThemeSite),
    exclusMotifs: Array.isArray(brut.exclusMotifs) ? brut.exclusMotifs.map(String) : [],
    exclusMotifsSauf: Array.isArray(brut.exclusMotifsSauf) ? brut.exclusMotifsSauf.map(String) : [],
  };
  void cli;
  return base;
}

function estPartenaireAmazon(nom, reseau, mid) {
  if (estAmazon(nom) || estAmazon(reseau)) return true;
  const n = normaliserTexte(nom);
  return n.includes('amazon') || String(mid).startsWith('amazon');
}

export function lireControleLiens(fichier) {
  if (!fichier || !fs.existsSync(fichier)) return new Map();
  const brut = JSON.parse(fs.readFileSync(fichier, 'utf8'));
  const map = new Map();
  for (const [url, val] of Object.entries(brut)) {
    map.set(url, val);
  }
  return map;
}

function cleEpingle(raw) {
  return String(raw || '').replace('|', ':').trim();
}

function estEpingle(id, mid, productId, epingles) {
  const a = `${mid}:${productId}`;
  const b = `${mid}|${productId}`;
  return epingles.has(a) || epingles.has(b) || epingles.has(id);
}

function eligibleCandidatFlux(row, ctx) {
  const { midsAutorises, exclureParMid, maj, config, siteId, concerneLeSite, affid } = ctx;
  const mid = String(row.mid || '');
  if (!midsAutorises.has(mid)) return null;
  const productId = String(row.id || '');
  const cle = `${mid}|${productId}`;
  if (config.exclus.has(cle) || config.exclus.has(`${mid}:${productId}`)) return null;

  const part = partenaireParMid(mid);
  let marque = corrigerMojibake(part?.marque || row.marque || '');
  const nom = corrigerMojibake(row.nom || '');
  if (config.marquesExclues.has(normaliserTexte(marque))) return null;
  if (excluParPartenaire(nom, exclureParMid.get(mid))) return null;
  if (String(row.stock) !== '1' && row.stock !== 1) return null;

  let pageProduit = String(row.url || '').replace(/!!!affid!!!/g, affid || '');
  if (!pageProduit || estAmazon(pageProduit)) return null;

  const href = hrefAwin(mid, pageProduit);
  if (!href || estAmazon(href)) return null;

  const prixFlux = typeof row.prix === 'number' ? row.prix : Number(row.prix);
  const devise = String(row.devise || '').toUpperCase();
  const dateReleve = maj || dateParis();

  const epingle = estEpingle(cle, mid, productId, ctx.epingles);
  const sid = siteId;
  const autoriserFilamentResine = normaliserTexte(sid).includes('scan3dlab');
  if (estAccessoire(nom, epingle, { autoriserFilamentResine }) && !epingle) return null;
  if (estUrlPrixHufAberrant(pageProduit) && !epingle) return null;
  if (estEcarteParPays(nom, epingle, config) && !epingle) return null;
  if (estHorsSujetNom(nom) && !epingle) return null;
  if (estFluxCorrompuOuPrixAberrant(nom, Number.isFinite(prixFlux) ? prixFlux : null) && !epingle) {
    return null;
  }

  const pertinence = evaluerPertinenceParPays(
    nom,
    Number.isFinite(prixFlux) ? prixFlux : null,
    siteId,
    concerneLeSite,
    config,
    mid,
  );
  if (!epingle && !pertinence.retenu) return null;

  const boutique = deduireBoutiqueProduit({
    pageProduit,
    langue: row.langue,
    marche: row.marche,
  });

  return {
    id: `${mid}:${productId}`,
    mid,
    marque,
    nom,
    pageProduit,
    lienAffilie: href,
    image: row.image || null,
    prix: Number.isFinite(prixFlux) ? prixFlux : null,
    devise,
    motifPrix: null,
    dateReleve,
    langue: row.langue || '',
    marche: row.marche || '',
    epingle,
    pertinence,
    boutique,
    origine: 'flux',
    rang: null,
  };
}

function excluParPartenaire(nom, exclureMots) {
  const s = normaliserTexte(nom);
  return (exclureMots || []).some((mot) => s.includes(mot.toLowerCase()));
}

const PRIORITE_ORIGINE = { historique: 3, flux: 2, boutique: 1 };

function prioriteOrigine(origine) {
  return PRIORITE_ORIGINE[origine] || 0;
}

function meilleurCandidatOrigines(a, b) {
  const sa = scoreRepresentant(a);
  const sb = scoreRepresentant(b);
  if (sa !== sb) return sa > sb ? a : b;
  return prioriteOrigine(a.origine) >= prioriteOrigine(b.origine) ? a : b;
}

function boutiqueCleFusion(row) {
  const b = row.boutique || deduireBoutiqueProduit(row);
  if (b.estEu || b.code === 'EU') return 'EU';
  return b.code || '';
}

function cleFusionOrigines(row) {
  const cle = cleDeduplicationParPays(row.mid, row.marque, row.nom, row.pageProduit);
  return `${cle}\0${boutiqueCleFusion(row)}`;
}

function remplacerCandidatReservoir(reservoir, ancien, nouveau) {
  const idx = reservoir.liste.indexOf(ancien);
  if (idx >= 0) reservoir.liste[idx] = nouveau;
  reservoir.byId.delete(ancien.id);
  reservoir.byId.set(nouveau.id, nouveau);
  for (const [k, v] of reservoir.byCleBoutique) {
    if (v === ancien) reservoir.byCleBoutique.delete(k);
  }
  reservoir.byCleBoutique.set(cleFusionOrigines(nouveau), nouveau);
}

export function reservoirCandidatsMid(parMid, mid) {
  const v = parMid.get(mid);
  if (!v) return [];
  return Array.isArray(v) ? v : v.liste;
}

/** Fusion par id / clé+boutique (option --candidats-boutiques) ; sinon simple append. */
export function integrerCandidatParMid(parMid, row, { fusionOrigines = false } = {}) {
  const mid = row.mid;
  if (!fusionOrigines) {
    const liste = parMid.get(mid) || [];
    liste.push(row);
    parMid.set(mid, liste);
    return;
  }

  let reservoir = parMid.get(mid);
  if (!reservoir || Array.isArray(reservoir)) {
    reservoir = {
      liste: Array.isArray(reservoir) ? [...reservoir] : [],
      byId: new Map(),
      byCleBoutique: new Map(),
    };
    for (const c of reservoir.liste) {
      reservoir.byId.set(c.id, c);
      reservoir.byCleBoutique.set(cleFusionOrigines(c), c);
    }
    parMid.set(mid, reservoir);
  }

  const parId = reservoir.byId.get(row.id);
  if (parId) {
    const keep = meilleurCandidatOrigines(row, parId);
    if (keep !== parId) remplacerCandidatReservoir(reservoir, parId, keep);
    return;
  }

  const ck = cleFusionOrigines(row);
  const parCle = reservoir.byCleBoutique.get(ck);
  if (parCle) {
    const keep = meilleurCandidatOrigines(row, parCle);
    if (keep !== parCle) remplacerCandidatReservoir(reservoir, parCle, keep);
    return;
  }

  reservoir.byId.set(row.id, row);
  reservoir.byCleBoutique.set(ck, row);
  reservoir.liste.push(row);
}

function dernierPointHistorique(produit) {
  const points = produit.points || [];
  if (!points.length) return null;
  let best = points[0];
  for (const p of points) if (p[0] > best[0]) best = p;
  return best;
}

/** Pertinent thème mais relevé historique trop ancien (sans règle de fraîcheur boutique). */
export function estPertinentHistoriqueTropAncien(produit, cle, ctx, maj) {
  const { midsAutorises, exclureParMid, config, siteId, concerneLeSite, affid, epingles } = ctx;
  const mid = String(produit.mid || '');
  if (!midsAutorises.has(mid)) return false;
  if (config.exclus.has(cle) || config.exclus.has(`${mid}:${produit.id}`)) return false;
  const part = partenaireParMid(mid);
  const marque = part?.marque || produit.marque || '';
  if (config.marquesExclues.has(normaliserTexte(marque))) return false;
  if (excluParPartenaire(produit.nom, exclureParMid.get(mid))) return false;
  if (String(produit.stock) !== '1') return false;
  if (estAmazon(produit.url)) return false;

  const pt = dernierPointHistorique(produit);
  if (!pt) return false;
  const dateReleve = dateIso(pt[0]);
  if (frais(dateReleve, maj)) return false;

  const pageProduit = produit.url;
  if (!pageProduit) return false;
  const href = hrefAwin(mid, pageProduit);
  if (!href || estAmazon(href)) return false;

  const prixFlux = typeof pt[1] === 'number' ? pt[1] : Number(pt[1]);
  const { prix } = verifierDeviseMarche(pageProduit, String(produit.devise || '').toUpperCase(), prixFlux);

  const epingle = estEpingle(cle, mid, produit.id, epingles);
  const sid = idSiteNom(siteId);
  const autoriserFilamentResine = sid.includes('scan3dlab');
  if (estAccessoire(produit.nom, epingle, { autoriserFilamentResine }) && !epingle) return false;
  if (estEcarteParPays(produit.nom, epingle, config) && !epingle) return false;
  if (estHorsSujetNom(produit.nom) && !epingle) return false;
  if (estFluxCorrompuOuPrixAberrant(produit.nom, prix) && !epingle) return false;

  const pertinence = ctx.evaluerPertinence(produit.nom, prix, mid);
  return epingle || pertinence.retenu;
}

export function stockBoutiqueAccepte(stock) {
  if (stock === 1 || stock === '1' || stock === true) return true;
  const s = String(stock ?? '')
    .toLowerCase()
    .trim();
  if (!s) return false;
  const ok = ['en stock', 'in stock', 'instock', 'available', 'disponibile', 'auf lager', 'disponible'];
  if (ok.includes(s)) return true;
  if (/^(0|false)$/.test(s)) return false;
  if (/épuis|epuise|out\s*of\s*stock|outofstock|rupt/.test(s)) return false;
  return false;
}

function sitesPourEntreeBoutique(entree) {
  if (Array.isArray(entree.sites) && entree.sites.length) return entree.sites.map(String);
  if (entree.site) return [String(entree.site)];
  return [];
}

export function lireCandidatsBoutiques(fichier) {
  if (!fichier) return null;
  if (!fs.existsSync(fichier)) {
    throw new Error(`Fichier --candidats-boutiques introuvable : ${fichier}`);
  }
  let brut;
  try {
    brut = JSON.parse(fs.readFileSync(fichier, 'utf8'));
  } catch (e) {
    throw new Error(`Fichier --candidats-boutiques JSON invalide : ${fichier} (${e.message})`);
  }
  if (!Array.isArray(brut)) {
    throw new Error(`Fichier --candidats-boutiques : tableau attendu dans ${fichier}`);
  }
  return brut;
}

function normaliserIdBoutique(mid, rawId) {
  let id = String(rawId || '').trim();
  const prefix = `${mid}:`;
  if (id.toLowerCase().startsWith('mid:')) id = id.slice(4);
  if (id.startsWith(prefix)) id = id.slice(prefix.length);
  return id;
}

export function eligibleCandidatBoutique(entree, ctx) {
  const { midsAutorises, exclureParMid, config, siteId, concerneLeSite, affid, siteName } = ctx;
  const mid = String(entree.mid || '');
  if (!midsAutorises.has(mid)) return null;
  if (estPartenaireAmazon(entree.partenaire, '', mid)) return null;

  const sites = sitesPourEntreeBoutique(entree);
  if (!sites.some((s) => idSiteNom(s) === idSiteNom(siteName))) return null;

  if (!stockBoutiqueAccepte(entree.stock)) return null;

  const productId = normaliserIdBoutique(mid, entree.id);
  const cle = `${mid}|${productId}`;
  if (config.exclus.has(cle) || config.exclus.has(`${mid}:${productId}`)) return null;

  const part = partenaireParMid(mid);
  let marque = corrigerMojibake(part?.marque || entree.marque || '');
  const nom = corrigerMojibake(entree.nom || '');
  if (config.marquesExclues.has(normaliserTexte(marque))) return null;
  if (excluParPartenaire(nom, exclureParMid.get(mid))) return null;

  let pageProduit = String(entree.url || '').replace(/!!!affid!!!/g, affid || '');
  if (!pageProduit || estAmazon(pageProduit)) return null;
  const href = hrefAwin(mid, pageProduit);
  if (!href || estAmazon(href)) return null;

  const prixFlux = entree.prix == null ? null : Number(entree.prix);
  const devise = String(entree.devise || '').toUpperCase();
  const dateReleve = entree.releveLe ? String(entree.releveLe) : dateParis();

  const epingle = estEpingle(cle, mid, productId, ctx.epingles);
  const sid = idSiteNom(siteId);
  const autoriserFilamentResine = sid.includes('scan3dlab');
  if (estAccessoire(nom, epingle, { autoriserFilamentResine }) && !epingle) return null;
  if (estUrlPrixHufAberrant(pageProduit) && !epingle) return null;
  if (estEcarteParPays(nom, epingle, config) && !epingle) return null;
  if (estHorsSujetNom(nom) && !epingle) return null;
  if (estFluxCorrompuOuPrixAberrant(nom, Number.isFinite(prixFlux) ? prixFlux : null) && !epingle) {
    return null;
  }

  const pertinence = evaluerPertinenceParPays(
    nom,
    Number.isFinite(prixFlux) ? prixFlux : null,
    siteId,
    concerneLeSite,
    config,
    mid,
  );
  if (!epingle && !pertinence.retenu) return null;

  let boutique = null;
  const paysObj = String(entree.pays || '')
    .toUpperCase()
    .trim();
  if (paysObj) {
    boutique =
      paysObj === 'EU'
        ? { code: 'EU', estEu: true, source: 'pays' }
        : { code: paysObj, estEu: false, source: 'pays' };
  } else {
    boutique = deduireBoutiqueProduit({
      pageProduit,
      langue: entree.langue,
      marche: entree.marche,
    });
  }

  const rang = entree.rang == null ? null : Number(entree.rang);

  return {
    id: `${mid}:${productId}`,
    mid,
    marque,
    nom,
    pageProduit,
    lienAffilie: href,
    image: entree.image || null,
    prix: Number.isFinite(prixFlux) ? prixFlux : null,
    devise,
    motifPrix: null,
    dateReleve,
    langue: entree.langue || '',
    marche: entree.marche || '',
    epingle,
    pertinence,
    boutique,
    origine: 'boutique',
    methodeCollecte: entree.methode ? String(entree.methode) : null,
    releveLe: entree.releveLe ? String(entree.releveLe) : null,
    rang: Number.isFinite(rang) ? rang : null,
  };
}

async function chargerContexteParPays(siteDir, cli) {
  let affid = cli.affid || '';
  let partenaires;
  let siteName = path.basename(siteDir);
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(siteDir, 'package.json'), 'utf8'));
    if (pkg.name) siteName = pkg.name;
  } catch {
    /* ignore */
  }

  if (cli.partenairesFile && fs.existsSync(cli.partenairesFile)) {
    const brut = JSON.parse(fs.readFileSync(cli.partenairesFile, 'utf8'));
    const liste = Array.isArray(brut) ? brut : brut.partenaires || [];
    partenaires = liste
      .filter((p) => !estPartenaireAmazon(p.nom, p.reseau, p.mid))
      .map((p) => ({
        mid: String(p.mid),
        nom: p.nom || '',
        marque: p.marque || p.nom || '',
        reseau: p.reseau || 'Awin',
        exclure: p.exclure || [],
      }));
    if (!affid && liste[0]?.affid) affid = String(liste[0].affid);
  } else {
    const partenairesPath = path.join(siteDir, 'PARTENAIRES.md');
    const md = fs.readFileSync(partenairesPath, 'utf8');
    const registre = lireRegistre(md);
    affid = affid || affidDuSite(registre);
    const prix = partenairesPrix(registre, affid);
    partenaires = prix.filter((p) => !estPartenaireAmazon(p.nom, p.marque, p.mid));
  }

  if (!affid) throw new Error('--affid requis si le registre PARTENAIRES.md est absent ou sans affid');

  appliquerPartenaires(partenaires, affid);

  const themeLocal = path.join(siteDir, 'public/cron/theme.mjs');
  const themeUrl = fs.existsSync(themeLocal) ? pathToFileURL(themeLocal) : new URL('./theme.mjs', import.meta.url);
  const themeMod = await import(themeUrl.href);
  const concerneLeSite = themeMod.concerneLeSite;

  return { affid, partenaires, concerneLeSite, siteName };
}

export async function genererProduitsPharesParPays({ cli, siteDir }) {
  const { affid, partenaires, concerneLeSite, siteName } = await chargerContexteParPays(siteDir, cli);

  if (!cli.paysPartenaires || !fs.existsSync(cli.paysPartenaires)) {
    throw new Error('Fichier --pays-partenaires requis en mode --par-pays');
  }
  const tablePays = JSON.parse(fs.readFileSync(cli.paysPartenaires, 'utf8'));

  const config = normaliserConfigParPays(lireConfigProduitsPhares(cli.config), cli);
  const epingles = new Set(config.epingles.map(cleEpingle));
  const marquesPartenaires = partenaires.map((p) => p.marque).filter(Boolean);
  const citations = scannerCitationsSite(siteDir, marquesPartenaires);
  const controleLiens = lireControleLiens(cli.liensFile);

  const midsAutorises = new Set(partenaires.map((p) => String(p.mid)));
  const exclureParMid = new Map(partenaires.map((p) => [String(p.mid), p.exclure || []]));

  const parMid = new Map();
  const lignesParMid = new Map();
  const pertinentsTropAnciensParMid = new Map();
  let candidatsLus = 0;
  let maj = dateParis();

  const candidatsBoutiquesPath =
    cli.candidatsBoutiquesFile || cli.candidatsBoutiques || '';
  const fusionOriginesCandidats = Boolean(candidatsBoutiquesPath);

  const ctxBase = {
    midsAutorises,
    exclureParMid,
    maj: '',
    config,
    epingles,
    siteId: siteName,
    siteName,
    concerneLeSite,
    affid,
    evaluerPertinence: (nom, px, midCand) =>
      evaluerPertinenceParPays(nom, px, siteName, concerneLeSite, config, midCand),
  };

  const enrichir = (row) => {
    if (row && !row.origine) row.origine = 'historique';
    row = postFiltrerCandidatParPays(row, config);
    if (!row) return;
    row.boutique = row.boutique || deduireBoutiqueProduit(row);
    integrerCandidatParMid(parMid, row, { fusionOrigines: fusionOriginesCandidats });
  };

  if (cli.fluxFile && fs.existsSync(cli.fluxFile)) {
    const flux = JSON.parse(fs.readFileSync(cli.fluxFile, 'utf8'));
    const arr = Array.isArray(flux) ? flux : [];
    candidatsLus = arr.length;
    ctxBase.maj = maj;
    for (const row of arr) {
      const mid = String(row.mid || '');
      lignesParMid.set(mid, (lignesParMid.get(mid) || 0) + 1);
      enrichir(eligibleCandidatFlux(row, ctxBase));
    }
  } else if (cli.historique && fs.existsSync(cli.historique)) {
    await lireHistoriqueStream(cli.historique, (cle, produit, majFlux) => {
      candidatsLus++;
      ctxBase.maj = majFlux || ctxBase.maj;
      maj = ctxBase.maj || maj;
      const mid = String(produit.mid || '');
      if (midsAutorises.has(mid)) {
        lignesParMid.set(mid, (lignesParMid.get(mid) || 0) + 1);
        ctxBase.maj = majFlux || ctxBase.maj || maj;
        if (estPertinentHistoriqueTropAncien(produit, cle, ctxBase, ctxBase.maj)) {
          pertinentsTropAnciensParMid.set(mid, (pertinentsTropAnciensParMid.get(mid) || 0) + 1);
        }
      }
      enrichir(eligibleCandidatHistorique(produit, cle, ctxBase));
    }).then((info) => {
      maj = info.maj || maj;
      candidatsLus = info.candidatsLus;
    });
  }

  if (candidatsBoutiquesPath) {
    const listeBoutique = lireCandidatsBoutiques(candidatsBoutiquesPath);
    candidatsLus += listeBoutique.length;
    for (const entree of listeBoutique) {
      const mid = String(entree.mid || '');
      lignesParMid.set(mid, (lignesParMid.get(mid) || 0) + 1);
      enrichir(eligibleCandidatBoutique(entree, ctxBase));
    }
  }

  const partenairesSortie = [];
  const manquesFichier = { partenairesSansDonnees: [], couplesIncomplets: [] };
  const urlsUniques = new Set();
  let couplesPartenairePays = 0;
  let couplesAvec6 = 0;
  let couplesAvecMoins = 0;
  let couplesSansProduit = 0;
  let produitsRetenus = 0;

  for (const p of partenaires) {
    const mid = String(p.mid);
    const meta = tablePays[mid] || tablePays[Number(mid)] || null;
    const candidats = reservoirCandidatsMid(parMid, mid);
    const lignes = lignesParMid.get(mid) || 0;
    const donneesProduit = { present: lignes > 0, lignes };

    const paysListe = [];
    const entreesPays = [
      ...(meta?.pays || []).map((x) => ({ ...x, aConfirmer: false })),
      ...(meta?.paysAConfirmer || []).map((x) => ({ ...x, aConfirmer: true })),
    ];

    let manquePartenaire = null;
    if (!entreesPays.length && meta === null) {
      manquePartenaire = 'partenaire absent de la table des pays';
    } else if (!lignes) {
      manquePartenaire = 'aucun flux ni donnée produit pour ce partenaire';
      manquesFichier.partenairesSansDonnees.push({
        mid,
        nom: p.nom,
        raison: manquePartenaire,
      });
    }

    for (const ent of entreesPays) {
      const code = String(ent.code || '').toUpperCase();
      couplesPartenairePays++;
      const { candidats: pool, fluxPartage, remarques } = filtrerCandidatsPourPays(candidats, code);

      const poolAvecPrix = pool.map((c) => {
        const { prix, motifPrix } = verifierPrixPourPays(code, c.pageProduit, c.devise, c.prix);
        return { ...c, prix, motifPrix };
      });

      const produits = selectionnerPharesParPays(poolAvecPrix, citations, siteName, controleLiens, config);

      let raisonManque = null;
      const pertinents = candidats.length;
      if (!produits.length) {
        couplesSansProduit++;
        if (!lignes) {
          raisonManque = 'aucun flux ni donnée produit pour ce partenaire';
        } else if (!pertinents) {
          raisonManque = `${lignes} produits du partenaire dans les données, aucun pertinent pour le site (accessoires, hors sujet, stock)`;
          const nStale = pertinentsTropAnciensParMid.get(mid) || 0;
          if (nStale > 0) {
            raisonManque += ` ; ${nStale} produit(s) pertinent(s) écarté(s) car relevé trop ancien`;
          }
        } else if (!pool.length) {
          raisonManque = `aucun produit de la boutique ${code} parmi les ${pertinents} produits pertinents`;
        } else {
          raisonManque = `${pool.length} produit(s) de la boutique ${code} parmi ${pertinents} pertinents, tous écartés (sélection, dédoublonnage ou lien 404)`;
        }
        manquesFichier.couplesIncomplets.push({ mid, nom: p.nom, code, nombre: 0, raisonManque });
      } else if (produits.length < MAX_PAR_COUPLE) {
        couplesAvecMoins++;
        const elig = pool.length;
        raisonManque = `${produits.length} produit(s) retenu(s) sur ${MAX_PAR_COUPLE} (${lignes} ligne(s) partenaire, ${pertinents} pertinent(s), ${elig} boutique ${code})`;
        manquesFichier.couplesIncomplets.push({
          mid,
          nom: p.nom,
          code,
          nombre: produits.length,
          raisonManque,
        });
      } else {
        couplesAvec6++;
      }

      produitsRetenus += produits.length;
      for (const pr of produits) {
        if (pr.pageProduit) urlsUniques.add(pr.pageProduit);
      }

      paysListe.push({
        code,
        aConfirmer: Boolean(ent.aConfirmer),
        sources: ent.sources || [],
        nombre: produits.length,
        raisonManque,
        fluxPartage,
        remarques,
        produits,
      });
    }

    partenairesSortie.push({
      mid,
      nom: p.nom || meta?.nom || '',
      reseau: p.reseau || meta?.reseau || 'Awin',
      pays: paysListe,
      donneesProduit,
      manque: manquePartenaire,
    });
  }

  const publication = {
    version: 2,
    mode: 'par-pays',
    site: siteName,
    genereLe: dateParis(),
    awinaffid: affid,
    amazonExclu: true,
    regles: { maxParPartenairePays: MAX_PAR_COUPLE, anciensPlafondsAppliques: false },
    statistiques: {
      candidatsLus,
      partenaires: partenaires.length,
      couplesPartenairePays,
      couplesAvec6,
      couplesAvecMoins,
      couplesSansProduit,
      produitsRetenus,
    },
    partenaires: partenairesSortie,
  };

  const hrefs = [];
  for (const pt of partenairesSortie) {
    for (const py of pt.pays) {
      for (const pr of py.produits) {
        if (pr.lienSuivi) hrefs.push({ href: pr.lienSuivi });
      }
    }
  }
  assertAucunAmazon({ amazonExclu: true, produits: hrefs });

  fs.mkdirSync(path.dirname(cli.outFile), { recursive: true });
  fs.writeFileSync(cli.outFile, `${JSON.stringify(publication, null, 2)}\n`, 'utf8');

  const baseManques = cli.outFile.replace(/\.json$/i, '');
  const manquesPath = `${baseManques}-manques.json`;
  const urlsPath = `${baseManques}-urls.txt`;
  fs.writeFileSync(manquesPath, `${JSON.stringify(manquesFichier, null, 2)}\n`, 'utf8');
  fs.writeFileSync(urlsPath, `${[...urlsUniques].sort().join('\n')}\n`, 'utf8');

  return publication;
}