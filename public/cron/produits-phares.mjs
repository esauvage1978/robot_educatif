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
  'sac ', 'sacoche', 'housse', 'etui', 'étui', 'coque', ' bag', 'handbag', 'carry bag', 'pouch', ' case', 'cover',
  'sleeve', 'tasche', 'schutztasche', 'canvas-tasche', 'hulle', 'borsa', 'custodia', 'sacchetti', 'bolsa', 'funda',
  'estuche', ' tas', 'hoes',
  'support', 'fixation', 'socle', 'mount', 'bracket', ' stand', 'dock', 'holder', 'halterung', 'wandmontage',
  'montagesockel', 'ladedock', 'supporto', 'staffa', 'soporte', 'houder', 'beugel',
  'piece', 'pièce', 'rechange', 'detachee', 'détachée', 'filtre', 'brosse', 'serpilliere', 'serpillière', 'panier',
  'câble', 'cable', 'adaptateur', 'adapter', 'chargeur', 'transformateur', 'vis ', ' screw', 'adhesif', 'adhésif',
  'bouchon', 'autocollant', 'spare', 'replacement', 'accessory', 'accessories', 'mop', ' pad', 'filter', 'brush',
  'wire', 'adaptor', 'charger', 'tape', 'sticker', 'stopper', 'belt', 'nozzle', 'probe', 'refill', 'ersatz',
  'filterkorb', 'zubehor', 'zubehör', 'kabel', 'trafo', 'netzteil', 'schrauben', 'ricambio', 'ricambi', 'accessori',
  'filtro', 'spazzola', 'panno', 'cavo', 'repuesto', 'recambio', 'accesorio', 'mopa', 'cepillo', 'reserve', 'vervang',
  'borstel', 'schroeven',
  'piles', 'battery only', 'film de protection', 'verre trempé', 'screen protector', 'tempered glass',
  'brosse de rechange', 'filtre de rechange', 'sac poussière', 'dust bag', 'mop pad', 'pad de rechange',
  'pièces détachées', 'replacement part', 'spare part', 'accessoire seul',
  'roue de rechange', 'brosses latérales', 'side brush', 'filtre hepa seul',
  'add-on', 'addon', 'add on', 'dupont wire', 'jumper wire', 'fil de câblage', 'wire kit',
  'capteur de proximité', 'proximity sensor',
  'tile pack', 'code mat', 'kit avanzato', 'pacchetto', '3.5mm', '1m sensor', 'ds18b20',
  'replacement kit', 'accessory kit',
  'filtro para', 'filo dupont', 'panier de filtration',
  'sensore di prossimita', 'auto-nivellierungssensor', 'vibrationsausgleich-sensor',
];

const KITS_NON_ACCESSOIRES = [
  /kit\s*robot/i,
  /starter\s*kit/i,
  /kit\s*solaire/i,
  /kit\s*arduino/i,
  /kit.*(programm|electroni|stem|coding|robot)/i,
  /\bmbot\b/i,
  /kit.*(nettoyage|limpieza).*piscin/i,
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
  s = s.replace(/\s*\(US\s*&\s*CA\)\s*/gi, ' ');
  s = s.replace(/\s+international\s*$/i, '');
  s = s.replace(/\s*affiliate program\s*$/i, '');
  s = s.replace(/\s*global limited\s*$/i, '');
  s = s.replace(/\s*france\s*$/i, '');
  s = s.replace(/\s*heim und garten\s*$/i, '');
  s = s.replace(/\s*online-shop\s*$/i, '');
  s = s.replace(/\s*tierapotheke online\s*$/i, '');
  s = s.replace(/\s*3d technologies inc\s*$/i, '');
  s = s.replace(/\s*-\s*ie\s*$/i, '');
  let out = normaliserTexte(s).replace(/\s+/g, ' ').trim();
  out = out.replace(/3d\s*jake/g, '3djake');
  return out;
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
  return /robot|aspirateur|aspirapolvere|mini\s*pc|\bmbot\b|sphero|roomba|thermostat|microbit|raspberry|arduino|domot|vacuum|staubsauger|laveur|ozobot|thymio|mindstorm|elegoo neptune|bambu/i.test(s)
    || (/\bkit\b/.test(s) && /program|educat|arduino|robot/.test(s));
}

export function estHorsSujetNom(nom) {
  const s = normaliserTexte(nom);
  if (/scratch\s*board|scratchboard|scratche\b/.test(s)) return true;
  if (/coussin|piano et coussin|fisher\s*price|pupitre|orch\b/.test(s)) return true;
  if (/logidingo|preventodingo|conjudio|orthodingo/.test(s)) return false;
  return false;
}

function idSite(siteName) {
  return normaliserTexte(siteName).replace(/[_\s]+/g, '-').replace(/-+/g, '-');
}

/** Profil cœur de sujet (maxSecondaire = plafond tier 2 sur maxProduits). */
export function profilSite(siteId) {
  const id = idSite(siteId);
  const profils = {
    'robot-educatif': { maxSecondaire: 10 },
    robot_educatif: { maxSecondaire: 10 },
    wattbalcon: {},
    piscinebot: { maxSecondaire: Infinity },
    saunajardin: {},
    happypetlab: { maxSecondaire: 8 },
    scan3dlab: { maxSecondaire: 6 },
    '1piece1ampoule': {},
  };
  return profils[id] || profils[id.replace(/-/g, '_')] || {};
}

function prixSuffisant(prix, min, epingle) {
  if (epingle) return true;
  if (min == null) return true;
  if (prix == null || !Number.isFinite(prix)) return true;
  return prix >= min;
}

/**
 * Pertinence sur produit.nom uniquement (jamais marque seule).
 * @returns {{ retenu: boolean, tier: 0|1|2, categorie: string, motifRejet?: string }}
 */
export function evaluerPertinenceSite(nom, prix, siteId, concerneLeSiteFallback = () => false) {
  const s = normaliserTexte(nom);
  const id = idSite(siteId);
  const rejet = (motif) => ({ retenu: false, tier: 0, categorie: '', motifRejet: motif });

  const coeur = (categorie, minPrix) => {
    if (!prixSuffisant(prix, minPrix, false)) {
      return rejet(`prix < ${minPrix}`);
    }
    return { retenu: true, tier: 1, categorie };
  };
  const second = (categorie, minPrix) => {
    if (!prixSuffisant(prix, minPrix, false)) {
      return rejet(`prix < ${minPrix}`);
    }
    return { retenu: true, tier: 2, categorie };
  };

  if (id === 'robot-educatif' || id === 'robot_educatif') {
    if (/funkmodul|zählersensor|zahlersensor|modulplatine|bausatz.*funk/.test(s)) {
      return rejet('module radio ELV');
    }
    if (
      /motion sensor|smoke detector|gas sensor|temperature sensor|kit-trv/.test(s)
      && prix != null && prix < 55
    ) {
      return rejet('petit capteur');
    }
    if (/capteur/.test(s) && prix != null && prix < 55 && !/\bmbot\b|robot/.test(s)) {
      return rejet('petit capteur');
    }
    if (/niimbot|impresora de etiquetas|etiqueteuse|label printer/.test(s)) {
      return rejet('hors coeur robot-educatif');
    }
    if (/batterie electronique|v-drums|alesis|roland|futs|cymbales|volant|pedalier|racing|logitech g\d+|xbox|playstation|nintendo|\bswitch\b/.test(s)) {
      return rejet('hors coeur robot-educatif');
    }
    if (/total kit per|kit per robot|kit de remplacement/.test(s) && /roomba/.test(s)) {
      return rejet('kit pieces roomba');
    }
    if (/sacchetti|sottovuoto.*filament|filament.*sottovuoto/.test(s)) {
      return rejet('sac filament');
    }
    if (/mop\s*kit|matelas|mattress|handheld|a main/.test(s)) {
      return rejet('accessoire aspirateur');
    }
    if (
      /piano|clavier.*touches|tabouret|alarma|alarme|ajax\s*systems|haptico|haptique|\bgaming\b|\bowo\s|cucina|cuisine|kitchenaid|culinaire|patissier|vortice|illuminazione|rasenmah|rasenma[häa]|tondeuse|tischtennis|pongbot|ping.?pong/.test(s)
    ) {
      return rejet('hors coeur robot-educatif');
    }
  }

  if (id === 'robot-educatif' || id === 'robot_educatif') {
    if (
      /imprimante\s*3d|3d\s*printer|impresora|centauri\s*carbon|mars\s*5|saturn\s*[0-9s]|neptune\s*[0-9]|resina|filament|\bpla\b|fdm\s*500/.test(s)
    ) {
      return rejet('imprimante 3d / filament');
    }
    if (/barre de son|haut-parleur|caisson de basses|dolby|soundbar/.test(s)) {
      return rejet('hors coeur robot-educatif');
    }
    const t1 =
      /\bmbot\b|makeblock|sphero|ozobot|thymio|micro:?bit|mindstorm|lego\s*spike|robosen/.test(s)
      || /arduino.*(kit|starter|uno|mega|robot)/.test(s)
      || /raspberry\s*pi.*(kit|starter|robot|\b[45]\b)/.test(s)
      || /codey|cyberpi|halocode|edison|botley|dash robot|photon robot/.test(s)
      || /elegoo.*\b(robot|car|auto\s+robot)\b/.test(s)
      || /robot.*(educat|programm|cod|stem|enfant|kid|apprenti)/.test(s)
      || /kit.*(arduino|raspberry|micro:?bit|robot.*(educat|programm|cod|stem)|electronique.*(arduino|stem|programm|enfant|debutant)|programmation|\bcodage\b)/.test(s);
    if (t1) return coeur('robot-educatif', 35);
    const asp =
      /aspirateur\s*robot|robot\s*aspirateur|robot\s*laveur|saugroboter|robot\s*vacuum|aspirapolvere\s*robot/.test(s)
      && !/matelas|mattress|handheld|a main/.test(s);
    if (asp) return second('aspirateur-robot', 150);
    if (estGeekomMiniPc(nom)) return second('mini-pc', 150);
    if (/thermostat|home assistant|homey|jeedom|hub zigbee|passerelle|serrure connect|station meteo/.test(s)) {
      return second('domotique', 45);
    }
    return rejet('hors coeur robot-educatif');
  }

  if (id === 'wattbalcon') {
    if (/golf cart|\b5v\b|\b21w\b|banque d'alimentation|powerbank|handbag|tasche|schutztasche|canvas|halterung|wandmontage|montagesockel|lichterkette|guirlande|cable|extension/.test(s)) {
      return rejet('accessoire solaire');
    }
    if (/balkonkraftwerk|kit solaire|solaire.*balcon|solarbank|generateur solaire|generatore solare|generador solar|station.*electrique|power\s*station/.test(s)) {
      return coeur('kit-balcon', 120);
    }
    if (/panneau solaire|solar\s*panel|solarmodul|pannello solare|panel solar/.test(s) && /\b(1\d{2}|[2-9]\d{2})\s*w|\b(1\d{2}|[2-9]\d{2})w/.test(s)) {
      return coeur('panneau', 120);
    }
    if (/panneau solaire|solar\s*panel|solarmodul|pannello solare|panel solar/.test(s)) {
      return coeur('panneau', 120);
    }
    if (/micro.?onduleur|micro.?inverter|wechselrichter/.test(s)) {
      return coeur('onduleur', 120);
    }
    if (/lifepo4|speicher|hibattery|batterie.*stockage|storage.*battery|\bb500\b/.test(s)) {
      return coeur('stockage', 150);
    }
    return rejet('hors coeur wattbalcon');
  }

  if (id === 'piscinebot') {
    if (/haute pression|hochdruckreiniger|pressure washer|rasenmaher|rasenmäher|tondeuse|mowrator|serre|schrauben|schroeven|panier|filterkorb|ladedock|\bdock\b|caddy|bache|housse/.test(s)) {
      return rejet('hors sujet piscine');
    }
    if (/robot.*piscin|piscin.*robot|pool.*robot|robot.*pool|poolreinigungsroboter|robot pulitore.*piscin|aquasense|wybot|dolphin|zodiac.*robot|aipers|maytronics/.test(s)) {
      return coeur('robot-piscine', 150);
    }
    if (/pompe.*piscin|piscin.*pompe|filtre.*sable|filtration.*piscin|electrolyseur|pompe a chaleur.*piscin|kit.*(nettoyage|limpieza).*piscin|nettoyeur.*piscin/.test(s) && !/haute pression/.test(s)) {
      return second('equipement-piscine', 40);
    }
    return rejet('hors coeur piscinebot');
  }

  if (id === 'saunajardin') {
    if (/saunatur|porte de sauna/.test(s)) {
      return rejet('porte sauna seule');
    }
    if (/saunabank|ruckenlehne|ruckenlehnen|banc de sauna/.test(s)) {
      return rejet('banc sauna seul');
    }
    if (/saunalampe|lampe|thermometre|hygrometre|seau|louche|pierre|huile|repose-tete|dossier|coussin|tonnelle|pavillon|toile de rechange|tente|pergola|serre|tool cabinet|display cabinet|armoire|abri/.test(s)) {
      return rejet('accessoire sauna');
    }
    if (/sauna|infrarotkabine|infrarotsauna|cabine.*infrarouge|sauna.*tonneau|innensauna|aussensauna|fasssauna/.test(s)) {
      return coeur('sauna', 250);
    }
    if (/poele.*sauna|saunaofen|harvia|huum/.test(s)) return coeur('poele-sauna', 250);
    if (/\bspa\b|jacuzzi|bain nordique|hot tub/.test(s)) return coeur('spa', 250);
    if (/bain froid|baignoire froide|cold plunge|ice bath|eisbad/.test(s)) {
      return coeur('bain-froid', 80);
    }
    return rejet('hors coeur saunajardin');
  }

  if (id === 'happypetlab') {
    if (/futter|croquette|nourriture|friandise|leckerli|snack|kautabletten|litiere.*\d+l|hygienestreu|boulettes|shampoo|stiefeletten|dog tag|laisse|ersatzfilter|water filters|\bfilters\b|\bfilter\b|scalp|psoriasis|vakuumbehalter/.test(s)) {
      return rejet('consommable animal');
    }
    if (
      /litiere.*auto|selbstreinigend.*katzentoilette|self.?clean.*litter|litter.?robot|luma.*katzentoilette/.test(s)
      || /traceur.*gps|gps.*tracker|tractive|petcube gps/.test(s)
      || /camera.*(pet|animal|chien|chat)|petcube (cam|play)|pet.*camera|smarte.*kamera|imou.*pet|furbo/.test(s)
      || /distributeur.*auto|smart.*futterautomat|rfid.*futterautomat|petlibro|petkit.*(smart|feeder|fountain|pura|eversweet)|surefeed|catit pixi/.test(s)
      || /fontaine.*(smart|connect|cordless|trinkbrunnen)|petcube fountain/.test(s)
      || /chatiere.*puce|microchip.*katzenklappe|sureflap/.test(s)
    ) {
      return coeur('animal-connecte', 35);
    }
    if (/arbre a chat|kratzbaum|hundebox|caisse de transport|transportbox|relaxopet/.test(s)) {
      return second('equipement-animal', 45);
    }
    return rejet('hors coeur happypetlab');
  }

  if (id === 'scan3dlab') {
    if (/smart grip|turntable|plateau tournant|tripod|trepied/.test(s)) {
      return rejet('accessoire scanner 3d');
    }
    if (/blue tape|ruban adhesif|3dlac|stick|nozzle|buse|belt|courroie|microprobe|bltouch|uno r3|scharniere|power adaptor|tapegyseg|tápegység|sacchetti|qidi box|dry box|hotend|extruder|plate|pei|fep/.test(s)) {
      return rejet('accessoire 3d');
    }
    if (
      /imprimante\s*3d|3d\s*printer|3d-drucker|sovol\s*sv|elegoo\s*(jupiter|saturn|mars|neptune|centauri|orangestorm)|anycubic\s*(kobra|photon|i3|vyper)|creality\s*(ender|k1|k2|cr-|halot)|bambu\s*lab|qidi\s*(plus|max|q1|x-)|prusa|flsun|flashforge/.test(s)
    ) {
      return coeur('imprimante-3d', 150);
    }
    if (/scanner\s*3d|3d\s*scanner|einstar|revopoint|3dmakerpro|mini\s*2\s*3d\s*scanner|creality.*scan/.test(s)) {
      return coeur('scanner-3d', 150);
    }
    if (/laser.*engrav|graveur.*laser|decoupe.*laser|atomstack|xtool|ortur|sculpfun|longer\s*ray|twotrees.*laser/.test(s)) {
      return coeur('laser', 150);
    }
    if (/filament|\bpla\b|\bpetg\b|\basa\b|\btpu\b|resine|resin/.test(s)) {
      return second('filament-resine', 18);
    }
    return rejet('hors coeur scan3dlab');
  }

  if (id === '1piece1ampoule') {
    if (/etalonnage|kalibrier|detecteur de tension|trafo|transformateur|driver|demarreur|démarreur|bouchon|bottle stopper|torche uv|uv torch|lampe uv|fahrzeuglampe|ba15s|kit d'entretien|chargeur sans fil|lampenkap|abat-jour|kledinghaak|water distiller|air conditioner|handbeil|guirlande|shimmerlight|lichterkette|veilleuse|doorled|tube led|wifi-controller/.test(s)) {
      return rejet('hors eclairage principal');
    }
    if (/eclairage connect|ampoule.*connect|smart.*(bulb|led|lamp|light|spot|plafonnier|ruban)|wifi.*(ampoule|led|lamp)|zigbee.*(ampoule|led|lamp)|matter.*(ampoule|led)|philips hue|\bwiz\b|ledvance smart|osram smart|ruban led/.test(s)) {
      return coeur('eclairage-connecte', 12);
    }
    if (/ampoule\s*led|led.*(e27|e14|gu10|b22|par16)|base\s*led\s*par16|led-leuchtmittel/.test(s)) {
      return coeur('ampoule-led', 10);
    }
    if (/plafonnier|suspension|applique|lampadaire|lampe de (table|bureau|chevet)|spot encastr|projecteur led|hanglamp|wandlamp|tafellamp|wandleuchte|deckenleuchte|stehleuchte|buitenwandlamp|aussenwandleuchte|außenwandleuchte|outdoor wall light|wall light|pendant/.test(s)) {
      return coeur('luminaire', 25);
    }
    return rejet('hors coeur 1piece1ampoule');
  }

  if (!concerneLeSiteFallback(nom)) return rejet('hors theme fallback');
  if (!prixSuffisant(prix, 15, false)) return rejet('prix < 15');
  return { retenu: true, tier: 1, categorie: 'theme-fallback' };
}

export function detecterMarcheBoutique(produit) {
  const pageProduit = String(produit.pageProduit || '');
  const nom = String(produit.nom || '');
  const marque = String(produit.marque || '');
  const langue = String(produit.langue || '').toLowerCase();

  let langueEstimee = 'autre';
  const nomEtranger =
    /\b(fur|für|mit|und|stuck|stück)\b/i.test(nom)
    || /\b(per|con|senza)\b/i.test(nom)
    || /\b(para|con)\b/i.test(nom)
    || /\b(voor|buitenwandlamp)\b/i.test(nom);

  const urlFr = /\.fr\b|\/fr\//i.test(pageProduit);
  const marqueFr = /\bFR\b|\(FR\)/i.test(marque);
  const marquePaysHorsFr =
    /\b(DE|IT|ES|NL|BE|AT|UK|US|IE|CH|CA)\b|\((DE|IT|ES|NL|BE|AT|UK|US|IE|CH|CA)\)/i.test(marque);
  const urlDe = /\.de\b|\/de\//i.test(pageProduit);
  const urlIt = /\.it\b|\/it\//i.test(pageProduit);
  const urlEs = /\.es\b|\/es\//i.test(pageProduit);
  const urlNl = /\.nl\b|\/nl\//i.test(pageProduit);

  let hostTldHorsFr = false;
  try {
    const parts = new URL(pageProduit).hostname.toLowerCase().split('.');
    const tld = parts[parts.length - 1] || '';
    const tld2 = parts.length >= 2 ? `${parts[parts.length - 2]}.${tld}` : '';
    const tldEtrangerExplicite = new Set(['be', 'ch', 'de', 'at', 'nl', 'es', 'it', 'ie', 'uk', 'ca', 'us']);
    hostTldHorsFr = tldEtrangerExplicite.has(tld) || tld2 === 'co.uk';
  } catch {
    /* ignore */
  }

  let boutiqueEtrangere = true;

  if (urlFr || marqueFr || (langue === 'fr' && !urlDe && !urlIt && !urlEs && !urlNl)) {
    if (!nomEtranger && !hostTldHorsFr) {
      boutiqueEtrangere = false;
      langueEstimee = 'fr';
    }
  }
  if (marquePaysHorsFr && !urlFr && !/\/fr\//i.test(pageProduit)) {
    boutiqueEtrangere = true;
    const cm = marque.match(/\b(DE|IT|ES|NL|BE|AT|UK|US|IE|CH|CA)\b/i);
    if (cm) {
      const code = cm[1].toLowerCase();
      if (code === 'uk') langueEstimee = 'en';
      else langueEstimee = code;
    }
  }
  if (boutiqueEtrangere) {
    if (urlDe) langueEstimee = 'de';
    else if (urlIt) langueEstimee = 'it';
    else if (urlEs) langueEstimee = 'es';
    else if (urlNl) langueEstimee = 'nl';
    else if (/\.co\.uk|\/uk\//i.test(pageProduit)) langueEstimee = 'en';
    else if (/\.com\b|\/en\//i.test(pageProduit)) langueEstimee = 'en';
  }

  const avertissementMarche = boutiqueEtrangere
    ? `Fiche ou boutique étrangère (${langueEstimee.toUpperCase()}) — livraison en France non vérifiée`
    : null;

  return { langueEstimee, boutiqueEtrangere, avertissementMarche };
}

const STOCKAGE_TAILLE = /\b(\d+\s*(go|gb|to|tb|mo|mb))\b|\b(128|256|512|64|32)gb\b/gi;

const GENERIC_TLD = new Set(['com', 'net', 'org', 'shop', 'store']);

const MID_GEekom_FR = '97677';

const GENERALISTE_MIDS = new Set(['126615', '113876', '57897', '14433']); // 1foDiscount, Cultura, Geekbuying, Euronics…

export function estAccessoire(nom, epingle = false, options = {}) {
  if (epingle) return false;
  const s = normaliserTexte(nom);
  const { autoriserFilamentResine = false } = options;
  if (autoriserFilamentResine && /filament|\bpla\b|\bpetg\b|\basa\b|\btpu\b|resine|resin/.test(s)) {
    return false;
  }
  if (KITS_NON_ACCESSOIRES.some((re) => re.test(s))) return false;
  if (/-case-/.test(s) || (/\bcase\b/.test(s) && /pi\s*4|pi4|raspberry|waveshare/i.test(s))) return true;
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

const VARIANTES_CLE_DEDUP =
  /\b(duale schale|einzelne schale|single|dual|3mp|4mp|5mp|2pcs|none|wei[ßs]|schwarz|grau)\b|×\s*2|\bx\s*2\b/gi;

export function cleDeduplication(mid, marque, nom, url) {
  void mid;
  void url;
  const base = baseNom(nom)
    .replace(STOCKAGE_TAILLE, ' ')
    .replace(VARIANTES_CLE_DEDUP, ' ')
    .replace(/(?:-\s*|\b)1\s*(pcs|stk|st|piece|pieces|unit)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const fam = familleMarque(marque).replace(/\s+/g, '');
  return `${fam}|${base || normaliserTexte(nom).slice(0, 80)}`;
}

export function scoreRepresentant(c) {
  let s = 0;
  if (c.image) s += 1000;
  if (c.devise === 'EUR') s += 200;
  if (c.langue === 'fr' || (!c.langue && /\/(fr)\b|\.fr\b|geekom\.fr/.test(c.pageProduit))) s += 100;
  if (c.prix != null) s += 50;
  const marche = detecterMarcheBoutique(c);
  if (!marche.boutiqueEtrangere) s += 300;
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
    parPays: false,
    paysPartenaires: '',
    partenairesFile: '',
    fluxFile: '',
    affid: '',
    liensFile: '',
    candidatsBoutiquesFile: '',
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--site') out.site = path.resolve(argv[++i] || '');
    else if (a === '--historique') out.historique = path.resolve(argv[++i] || '');
    else if (a === '--out') out.outFile = path.resolve(argv[++i] || '');
    else if (a === '--config') out.config = path.resolve(argv[++i] || '');
    else if (a === '--max') out.max = Number(argv[++i]);
    else if (a === '--max-par-marque') out.maxParMarque = Number(argv[++i]);
    else if (a === '--par-pays') out.parPays = true;
    else if (a === '--pays-partenaires') out.paysPartenaires = path.resolve(argv[++i] || '');
    else if (a === '--partenaires') out.partenairesFile = path.resolve(argv[++i] || '');
    else if (a === '--flux') out.fluxFile = path.resolve(argv[++i] || '');
    else if (a === '--affid') out.affid = String(argv[++i] || '').trim();
    else if (a === '--liens') out.liensFile = path.resolve(argv[++i] || '');
    else if (a === '--candidats-boutiques') out.candidatsBoutiquesFile = path.resolve(argv[++i] || '');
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

export function estFluxCorrompuOuPrixAberrant(nom, prix) {
  const s = normaliserTexte(nom);
  if (/generacios|hutoventillator|negymagos|tapegyseg|akril tok|csatlakozo/.test(s)) return true;
  if (prix != null && Number.isFinite(prix) && prix > 1500) {
    if (/raspberry|carte electron|carte electronique|electronic board|waveshare|gpio|\bpi\s*4\b|pi4-/.test(s)) {
      return true;
    }
  }
  return false;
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

const MODELES_DISTINCTIFS = [
  'bolt+', 'bolt', 'indi', 'mbot2', 'mbot', 'a5', 'a6', 'a7', 'a9', 'it15', 'it13', 'it12', 'xt12', 'flow', 'freo',
  'sv08', 'jupiter', 'saturn 4', 'neptune 4', 'solarbank 2', 'elite 200', 'aquasense', 's2', 'granary', 'dockstream',
  'cam 360', 'pixi', 'neptune', 'saturn', 'mars', 'kobra', 'ender', 'bambu', 'photon', 'sphero', 'thymio', 'ozobot',
];

const MOTS_MODELE_GENERIQUES = new Set([
  'gu10', 'e27', 'e14', 'b22', 'ip44', 'ip65', 'ip20', 'cct', 'rgb', 'rgbic', 'tuya', 'zigbee', 'wifi', 'smart',
  'thermostat', 'hvac', 'floor', 'heating', 'led', 'usb', 'pro', 'max', 'plus', 'mini', 'lite', 'auto', 'kit', 'pack',
  'set', 'box', 'solar', 'panel', 'panneau', 'batterie', 'battery', 'lifepo4', 'robot', 'scanner', 'printer', 'laser',
  'sauna', 'poele', 'spa', 'piscine', 'pool', 'ampoule', 'lampe', 'spot', 'plafonnier', 'suspension', 'applique',
  'lampadaire', '3d', '4g', '5g', 'dual', 'lens', 'indoor', 'outdoor', 'security', 'camera', 'pet', 'dog', 'cat',
  'chat', 'chien', 'blanc', 'noir', 'gris', 'bleu', 'white', 'black', 'grey', 'weiss', 'schwarz', 'wit', 'zwart',
  'ultra', 'serie', 'version', 'edition', 'the', 'for', 'avec', 'and', 'series', 'home', 'print',
]);

const UNITE_MODELE_RE = /^\d+w$|^\d+v$|^\d+ah$|^\d+mp$|^\d+cm$|^\d+mm$|^\d+go$|^\d+gb$/;

function estTokenModeleValide(t) {
  if (!t || t.length < 2) return false;
  if (MOTS_MODELE_GENERIQUES.has(t)) return false;
  if (UNITE_MODELE_RE.test(t)) return false;
  return true;
}

function premierMotPropreNom(nom) {
  for (const w of String(nom || '').split(/\s+/)) {
    const t = normaliserTexte(w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, ''));
    if (t.length >= 3 && /^[a-z]/.test(t) && !MOTS_MODELE_GENERIQUES.has(t)) return t;
  }
  return null;
}

function extraireIdentifiantsModele(nom) {
  const s = normaliserTexte(nom);
  const ids = [];
  for (const m of MODELES_DISTINCTIFS) {
    const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    if (new RegExp(escaped, 'i').test(s)) ids.push(normaliserTexte(m).replace(/\s+/g, ' ').trim());
  }
  for (const m of s.match(/[a-z]{2,}\d{1,4}[a-z]*|\d{1,2}[a-z]{2,}\d*/gi) || []) {
    const t = normaliserTexte(m);
    if (estTokenModeleValide(t)) ids.push(t);
  }
  const motMarque = s.split(/\s+/).find((w) => w.length >= 4 && estTokenModeleValide(w) && !MOTS_MODELE_GENERIQUES.has(w));
  if (motMarque && /[0-9]/.test(motMarque)) ids.push(motMarque);
  return [...new Set(ids)].filter((id) => estTokenModeleValide(id));
}

const PROXIMITE_CITATION = 120;

function marqueEtModeleProches(texteN, marqueCherchee, id) {
  if (!texteN || !marqueCherchee || !id) return false;
  const idCompact = id.replace(/\s+/g, '');
  const positions = [];
  let p = texteN.indexOf(idCompact);
  while (p !== -1) {
    positions.push(p);
    p = texteN.indexOf(idCompact, p + 1);
  }
  p = texteN.indexOf(id);
  while (p !== -1) {
    if (!positions.includes(p)) positions.push(p);
    p = texteN.indexOf(id, p + 1);
  }
  for (const idx of positions) {
    const start = Math.max(0, idx - PROXIMITE_CITATION);
    const end = Math.min(texteN.length, idx + id.length + PROXIMITE_CITATION);
    const fenetre = texteN.slice(start, end);
    if (fenetre.includes(marqueCherchee)) return true;
  }
  return false;
}

function estCheminProduitNonTrivial(pathname) {
  const p = String(pathname || '').replace(/\/$/, '') || '/';
  if (p === '/' || p.length <= 1) return false;
  if (/^\/[a-z]{2}(-[a-z]{2})?$/i.test(p)) return false;
  return true;
}

function cheminProduitSignificatif(url) {
  try {
    const u = new URL(String(url));
    return estCheminProduitNonTrivial(u.pathname);
  } catch {
    return false;
  }
}

export function classerCitationProduit(produit, citations) {
  const pagesProduit = new Set();

  if (cheminProduitSignificatif(produit.pageProduit)) {
    const urlN = normaliserUrlProduit(produit.pageProduit);
    const direct = citations.urls?.get(urlN);
    if (direct?.length) {
      for (const p of direct) pagesProduit.add(p);
    } else if (citations.urls) {
      try {
        const pathN = new URL(produit.pageProduit).pathname.toLowerCase();
        if (pathN.length > 2) {
          for (const [u, pgs] of citations.urls) {
            if (!cheminProduitSignificatif(u)) continue;
            let citedPath = '';
            try {
              citedPath = new URL(u).pathname.toLowerCase().replace(/\/$/, '');
            } catch {
              continue;
            }
            if (!estCheminProduitNonTrivial(citedPath)) continue;
            if (u.includes(pathN) || (citedPath.length >= 4 && pathN.includes(citedPath))) {
              for (const p of pgs) pagesProduit.add(p);
            }
          }
        }
      } catch {
        /* ignore */
      }
    }
  }

  const nomN = normaliserTexte(produit.nom);
  const marqueN = normaliserTexte(produit.marque);
  const fam = familleMarque(produit.marque);
  const ids = extraireIdentifiantsModele(produit.nom).filter(
    (id) => id !== marqueN && id !== fam && !(fam.length >= 3 && fam.includes(id) && id.length < fam.length),
  );
  if (ids.length && citations.marques) {
    for (const [marque, marquePages] of citations.marques) {
      const m = normaliserTexte(marque);
      if (m.length < 3) continue;
      const marqueLiee =
        nomN.includes(m) || marqueN.includes(m) || fam.includes(m) || marqueN.replace(/\s+/g, '').includes(m);
      if (!marqueLiee) continue;
      for (const page of marquePages) {
        const texte = citations.textePages?.get(page);
        if (!texte) continue;
        if (
          ids.some((id) => {
            const modeleProche =
              marqueEtModeleProches(texte, marqueN, id)
              || (fam.length >= 3 && marqueEtModeleProches(texte, fam, id))
              || marqueEtModeleProches(texte, m, id);
            if (!modeleProche) return false;
            const premier = premierMotPropreNom(produit.nom);
            if (premier && premier !== fam && !marqueN.includes(premier) && !texte.includes(premier)) {
              return false;
            }
            return true;
          })
        ) {
          pagesProduit.add(page);
        }
      }
    }
  }

  if (pagesProduit.size) {
    return {
      type: 'produit-cite',
      pages: [...pagesProduit].sort().slice(0, 5),
    };
  }

  const pagesMarque = new Set();
  if (citations.marques) {
    for (const [marque, marquePages] of citations.marques) {
      const m = normaliserTexte(marque);
      if (m.length < 3) continue;
      if (nomN.includes(m) || marqueN.includes(m) || fam.includes(m) || marqueN.replace(/\s+/g, '').includes(m)) {
        for (const p of marquePages) pagesMarque.add(p);
      }
    }
  }

  if (pagesMarque.size) {
    return {
      type: 'marque-citee',
      pages: [...pagesMarque].sort().slice(0, 5),
    };
  }

  return { type: null, pages: [] };
}

const IGNORE_SCAN = new Set(['live-import', 'css-parity', 'dist', 'node_modules']);

const SEGMENTS_NON_EDITORIAUX = [
  'codes-promo', 'code-promo', 'baisses-de-prix', 'black-friday', 'noel',
  'annonceur', 'annoncer', 'partenaires', 'partenariat', 'partner', 'affiliation', 'awin.ts',
  'offres-produits', 'acces-rapide',
  'mentions-legales', 'confidentialite', 'cookies', 'contact', 'about', 'a-propos', '404', 'accessoires',
  'deals', 'gutscheine', 'rabatt', 'ofertas', 'sconti', 'aanbiedingen',
];

function estPageEditoriale(rel) {
  const bas = rel.toLowerCase().replace(/\\/g, '/');
  if (bas.startsWith('src/data/')) return false;
  if (bas.startsWith('src/content/')) {
    const file = bas.split('/').pop() || '';
    if (
      /^(home-intl|awin|site|seo|promos|annoncer|marques|hiver)\.ts$/.test(file)
      || file === 'lang-nav-live.json'
      || /^i18n.*\.ts$/.test(file)
      || /^black-friday.*\.ts$/.test(file)
    ) {
      return false;
    }
    if (file.endsWith('.ts') && !/^(articles|guides|comparatifs)\.ts$/.test(file)) return false;
    if (file.endsWith('.json') && !bas.includes('src/content/produits/')) return false;
  }
  if (/\/index\.astro$/.test(bas)) return false;
  if (/politique-/.test(bas)) return false;
  for (const seg of SEGMENTS_NON_EDITORIAUX) {
    if (bas.includes(seg)) return false;
  }
  if (/\/promo\b|\/promo\.|codes-promo|code-promo/.test(bas)) return false;
  return true;
}

export function scannerCitationsSite(siteDir, marquesPartenaires = []) {
  const racines = ['src/content', 'src/pages'].map((d) => path.join(siteDir, d));
  const urls = new Map();
  const marques = new Map();
  const mids = new Map();
  const textePages = new Map();

  const motsMarques = [
    ...new Set([
      ...MARQUES_CITEES_SCAN,
      ...marquesPartenaires.map((m) => normaliserTexte(String(m || ''))).filter((m) => m.length >= 3),
    ]),
  ];

  const ajouter = (map, cle, pageRel) => {
    if (!map.has(cle)) map.set(cle, []);
    if (!map.get(cle).includes(pageRel)) map.get(cle).push(pageRel);
  };

  const extraire = (texte, pageRel) => {
    const texteN = normaliserTexte(texte);
    textePages.set(pageRel, texteN);
    for (const m of texte.matchAll(/https?:\/\/[^\s"'<>)\]]+/gi)) {
      let url = m[0].replace(/[.,;]+$/, '');
      try {
        const norm = normaliserUrlProduit(url);
        if (cheminProduitSignificatif(url)) ajouter(urls, norm, pageRel);
      } catch {
        /* ignore */
      }
      const h = hostSansWww(url);
      if (h && !h.includes('awin1.com') && !h.includes('amazon.')) {
        void h;
      }
    }
    for (const m of texte.matchAll(/awinmid[=:](\d+)/gi)) ajouter(mids, m[1], pageRel);
    for (const mot of motsMarques) {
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
      if (!estPageEditoriale(rel)) continue;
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
  return { urls, marques, mids, textePages, domaines: new Map() };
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
    themeAlternatif: Array.isArray(brut.themeAlternatif) ? brut.themeAlternatif.map(String) : [],
    ignorerThemeSite: Boolean(brut.ignorerThemeSite),
  };
  if (cli.max != null && Number.isFinite(cli.max)) cfg.maxProduits = Math.min(30, Math.max(1, cli.max));
  if (cli.maxParMarque != null && Number.isFinite(cli.maxParMarque)) cfg.maxParMarque = Math.max(1, cli.maxParMarque);
  return cfg;
}

export function eligibleCandidatHistorique(produit, cle, ctx) {
  const { midsAutorises, exclureParMid, maj, config, siteId, concerneLeSite } = ctx;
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
  const sid = idSite(siteId);
  const autoriserFilamentResine = sid === 'scan3dlab';
  if (estAccessoire(produit.nom, epingle, { autoriserFilamentResine }) && !epingle) return null;
  if (estHorsSujetNom(produit.nom) && !epingle) return null;
  if (estFluxCorrompuOuPrixAberrant(produit.nom, prix) && !epingle) return null;

  const evalPert =
    typeof ctx.evaluerPertinence === 'function'
      ? ctx.evaluerPertinence
      : (nom, px) => evaluerPertinenceSite(nom, px, siteId, concerneLeSite);
  const pertinence = evalPert(produit.nom, prix, mid);
  if (!epingle && !pertinence.retenu) return null;
  if (!epingle && mid === MID_GEekom_FR && !estGeekomMiniPc(produit.nom)) return null;
  if (!epingle && GENERALISTE_MIDS.has(mid) && pertinence.tier !== 1 && pertinence.tier !== 2) return null;

  const marche = detecterMarcheBoutique({
    pageProduit,
    nom: produit.nom,
    marque,
    langue: produit.langue || '',
  });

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
    marche: produit.marche || '',
    epingle,
    pertinence,
    boutiqueEtrangere: marche.boutiqueEtrangere,
    avertissementMarche: marche.avertissementMarche,
  };
}

export function prioriteRaison(type) {
  if (type === 'epingle') return 0;
  if (type === 'produit-cite') return 1;
  return 2;
}

export function scoreClassement(c) {
  let s = c.score;
  if (c.raison.type === 'marque-citee') s += 15;
  const tier = c.pertinence?.tier || 0;
  if (tier === 1) s += 10_000;
  else if (tier === 2) s += 5000;
  return s;
}

export function selectionnerPhares(candidats, config, citations, siteId, concerneLeSite) {
  void concerneLeSite;
  const parCle = new Map();
  for (const c of candidats) {
    const cle = cleDeduplication(c.mid, c.marque, c.nom, c.pageProduit);
    const prev = parCle.get(cle);
    if (!prev || scoreRepresentant(c) > scoreRepresentant(prev)) parCle.set(cle, { ...c, cle });
  }

  const profil = profilSite(siteId);
  const maxSecondaire = profil.maxSecondaire ?? Infinity;

  const classes = [];
  for (const c of parCle.values()) {
    let raisonType;
    let detail = '';
    let pages = [];

    if (c.epingle) {
      raisonType = 'epingle';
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

    classes.push({
      ...c,
      raison: { type: raisonType, detail, pages },
      priorite: prioriteRaison(raisonType),
      score: scoreRepresentant(c),
    });
  }

  classes.sort(
    (a, b) =>
      a.priorite - b.priorite ||
      scoreClassement(b) - scoreClassement(a) ||
      b.score - a.score ||
      a.marque.localeCompare(b.marque, 'fr') ||
      a.id.localeCompare(b.id, 'fr'),
  );

  const retenus = [];
  const parMarque = new Map();
  let epingles = 0;
  let produitsCites = 0;
  let marquesCitees = 0;
  let parTheme = 0;
  let nbSecondaire = 0;

  for (const c of classes) {
    if (retenus.length >= config.maxProduits) break;
    const tier = c.pertinence?.tier || 1;
    if (tier === 2 && c.raison.type !== 'epingle') {
      if (nbSecondaire >= maxSecondaire) continue;
    }
    const marqueN = familleMarque(c.marque);
    const nb = parMarque.get(marqueN) || 0;
    if (nb >= config.maxParMarque) continue;
    if (tier === 2 && c.raison.type !== 'epingle') nbSecondaire++;
    parMarque.set(marqueN, nb + 1);
    if (c.raison.type === 'epingle') epingles++;
    else if (c.raison.type === 'produit-cite') produitsCites++;
    else if (c.raison.type === 'marque-citee') marquesCitees++;
    else if (c.raison.type === 'theme') parTheme++;
    const { cle, priorite, score, epingle, pertinence, ...rest } = c;
    void cle;
    void priorite;
    void score;
    void epingle;
    void pertinence;
    retenus.push(rest);
  }

  return { retenus, epingles, produitsCites, marquesCitees, parTheme, marques: parMarque.size };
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
  const marquesPartenaires = partenaires.map((p) => p.marque).filter(Boolean);
  const citations = scannerCitationsSite(siteDir, marquesPartenaires);

  const midsAutorises = new Set(partenaires.map((p) => String(p.mid)));
  const exclureParMid = new Map(partenaires.map((p) => [String(p.mid), p.exclure || []]));

  const candidats = [];
  let candidatsLus = 0;
  let maj = '';

  const ctx = { midsAutorises, exclureParMid, maj: '', config, epingles, siteId: siteName, concerneLeSite };

  await lireHistoriqueStream(historiquePath, (cle, produit, majFlux) => {
    ctx.maj = majFlux || ctx.maj;
    const row = eligibleCandidatHistorique(produit, cle, ctx);
    if (row) candidats.push(row);
  }).then((info) => {
    maj = info.maj;
    candidatsLus = info.candidatsLus;
    ctx.maj = maj;
  });

  const eligibles = candidats.length;
  const { retenus, epingles: nbEpingles, produitsCites, marquesCitees, parTheme, marques } = selectionnerPhares(
    candidats,
    config,
    citations,
    siteName,
    concerneLeSite,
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
      epingles: nbEpingles,
      produitsCites,
      marquesCitees,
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
  if (cli.parPays) {
    const { genererProduitsPharesParPays } = await import('./produits-phares-par-pays.mjs');
    const publication = await genererProduitsPharesParPays({ cli, siteDir: cli.site });
    console.error(
      `produits-phares (par-pays): ${publication.statistiques.produitsRetenus} produits, ${publication.statistiques.couplesPartenairePays} couples → ${cli.outFile}`,
    );
    return;
  }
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