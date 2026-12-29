#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  cleDeduplicationParPays,
  corrigerMojibake,
  deduireBoutiqueProduit,
  eligibleCandidatBoutique,
  estEcarteParPays,
  estPertinentHistoriqueTropAncien,
  estRedirectionVersAccueil,
  estRedirectionVersAutreProduit,
  estRedirectionVersCollectionOuCategorie,
  estAccessoireScan3dlabParPays,
  est1piece1ampouleMotEclairageParPays,
  estUrlPrixHufAberrant,
  est1piece1ampouleFauxPositifParPays,
  estConsommable3dSeulParPays,
  evaluerAccessoireHomebothubParPays,
  evaluerPertinenceParPays,
  lireCandidatsBoutiques,
  postFiltrerCandidatParPays,
  stockBoutiqueAccepte,
  deviseAttenduePourPays,
  filtrerCandidatsPourPays,
  genererProduitsPharesParPays,
  integrerCandidatParMid,
  lireControleLiens,
  reservoirCandidatsMid,
  selectionnerPharesParPays,
  verifierPrixPourPays,
} from '../public/cron/produits-phares-par-pays.mjs';
import { evaluerPertinenceSite, familleMarque } from '../public/cron/produits-phares.mjs';
import { appliquerPartenaires } from '../public/cron/regles.mjs';
import { concerneLeSite } from '../public/cron/theme.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function mkCandidat(overrides = {}) {
  return {
    id: '100:a1',
    mid: '100',
    marque: 'Acme FR',
    nom: 'Makeblock mBot2 kit robot programmable éducatif',
    pageProduit: 'https://boutique.fr/p/a1',
    lienAffilie: 'https://www.awin1.com/cread.php?awinmid=100&awinaffid=3126073&ued=x',
    image: null,
    prix: 199,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle: false,
    pertinence: evaluerPertinenceSite(
      'Makeblock mBot2 kit robot programmable éducatif',
      199,
      'robot-educatif',
      concerneLeSite,
    ),
    boutiqueEtrangere: false,
    avertissementMarche: null,
    ...overrides,
  };
}

const citationsVides = {
  urls: new Map(),
  domaines: new Map(),
  marques: new Map(),
  mids: new Map(),
  textePages: new Map(),
};

test('par pays : au plus 6 produits par couple', () => {
  const candidats = [];
  for (let i = 0; i < 12; i++) {
    candidats.push(
      mkCandidat({
        id: `100:a${i}`,
        nom: `Makeblock mBot2 kit robot programmable modèle ${i}`,
        pageProduit: `https://boutique.fr/p/a${i}`,
      }),
    );
  }
  const retenus = selectionnerPharesParPays(candidats, citationsVides, 'robot-educatif', new Map(), {});
  assert.ok(retenus.length <= 6);
});

test('par pays : pas de plafond par marque (6 même marque)', () => {
  const candidats = [];
  for (let i = 0; i < 8; i++) {
    candidats.push(
      mkCandidat({
        id: `100:b${i}`,
        marque: 'Makeblock FR',
        nom: `Makeblock mBot2 kit robot programmable série ${i}`,
        pageProduit: `https://boutique.fr/p/b${i}`,
      }),
    );
  }
  const retenus = selectionnerPharesParPays(candidats, citationsVides, 'robot-educatif', new Map(), {});
  assert.equal(retenus.length, 6);
  assert.ok(retenus.every((p) => familleMarque(p.marque) === familleMarque('Makeblock FR')));
});

test('par pays : boutique autre pays non utilisée pour FR', () => {
  const fr = mkCandidat({ pageProduit: 'https://shop.fr/p', langue: 'fr' });
  const de = mkCandidat({
    id: '100:de',
    pageProduit: 'https://shop.de/p',
    langue: 'de',
    nom: 'Makeblock mBot2 Saugroboter Programmierbar',
  });
  const pool = filtrerCandidatsPourPays([fr, de], 'FR');
  assert.equal(pool.priorite, 1);
  assert.equal(pool.candidats.length, 1);
  assert.equal(pool.candidats[0].pageProduit.includes('.fr'), true);
  const poolDeOnly = filtrerCandidatsPourPays([de], 'FR');
  assert.equal(poolDeOnly.candidats.length, 0);
});

test('par pays : flux partagé signalé si une seule boutique', () => {
  const unique = mkCandidat({ pageProduit: 'https://eu.shop.com/p', marche: 'eu', langue: 'en' });
  const pool = filtrerCandidatsPourPays([unique], 'FR');
  assert.equal(pool.fluxPartage, true);
  assert.ok(pool.remarques.some((r) => /même flux/i.test(r)));
});

test('par pays : prix null si devise ≠ pays', () => {
  assert.equal(deviseAttenduePourPays('FR'), 'EUR');
  const r = verifierPrixPourPays('FR', 'https://boutique.fr/p', 'USD', 99);
  assert.equal(r.prix, null);
  assert.match(r.motifPrix, /EUR attendu/);
  const ok = verifierPrixPourPays('GB', 'https://shop.co.uk/p', 'GBP', 50);
  assert.equal(ok.prix, 50);
});

test('par pays : 404 écarté, candidat suivant retenu', () => {
  const liens = new Map([
    ['https://boutique.fr/p/404', { statut: 404, classe: '404' }],
  ]);
  const c1 = mkCandidat({
    id: '100:x1',
    nom: 'Makeblock mBot2 kit robot programmable variante alpha',
    pageProduit: 'https://boutique.fr/p/404',
  });
  const c2 = mkCandidat({
    id: '100:x2',
    nom: 'Makeblock mBot2 kit robot programmable variante beta',
    pageProduit: 'https://boutique.fr/p/ok',
  });
  const retenus = selectionnerPharesParPays([c1, c2], citationsVides, 'robot-educatif', liens, {});
  assert.equal(retenus.length, 1);
  assert.equal(retenus[0].id, '100:x2');
});

test('par pays : 403/429 → non confirmé', () => {
  const liens = new Map([
    ['https://boutique.fr/p/limit', { statut: 403, classe: 'non-confirme' }],
    ['https://boutique.fr/p/rate', { statut: 429, classe: 'non-confirme' }],
  ]);
  assert.equal(lireControleLiens('').size, 0);
  const c = mkCandidat({ pageProduit: 'https://boutique.fr/p/limit' });
  const [r] = selectionnerPharesParPays([c], citationsVides, 'robot-educatif', liens, {});
  assert.equal(r.lienStatut, 'non confirmé');
});

test('par pays : mojibake corrigé', () => {
  assert.equal(corrigerMojibake('FÃ¼tterung'), 'Fütterung');
  assert.equal(corrigerMojibake('WeiÃŸ'), 'Weiß');
  assert.equal(corrigerMojibake('Déjà correct'), 'Déjà correct');
  assert.equal(corrigerMojibake('ALLPOWERS G¨¦n¨¦rateur Solaire 200W'), 'ALLPOWERS Générateur Solaire 200W');
  assert.equal(
    corrigerMojibake('HiBattery 1920 AC Speicher f¨¹r Balkonkraftwerk'),
    'HiBattery 1920 AC Speicher für Balkonkraftwerk',
  );
  assert.equal(corrigerMojibake('12 ¨¨me G¨¦n¨¦ration'), '12 ème Génération');
  assert.equal(
    corrigerMojibake('ALLPOWERS SP037 Panel Solar Port¨¢til 400W'),
    'ALLPOWERS SP037 Panel Solar Portátil 400W',
  );
  assert.equal(corrigerMojibake('Renogy Produit ¨C IP67'), 'Renogy Produit – IP67');
  assert.equal(corrigerMojibake('Lite Dedicated Server ¨C SSD'), 'Lite Dedicated Server – SSD');
  assert.equal(corrigerMojibake('PETLIBRO Geschenk-Karte, â\x82?0.00'), 'PETLIBRO Geschenk-Karte, €0.00');
  assert.equal(
    corrigerMojibake('MINI 2 3D Scanner: Blue LightØ­Precision'),
    'MINI 2 3D Scanner: Blue Light-Precision',
  );
  assert.match(corrigerMojibake('Mot rare avec ¨ seul'), /¨/);
});

test('par pays : dédup renforcée et exclusions', () => {
  const a = cleDeduplicationParPays('1', 'Catit', 'Catit Pixi Fountain - weiß', 'https://x.de/a');
  const b = cleDeduplicationParPays('1', 'Catit', 'Catit Pixi Fountain - blau', 'https://x.de/b');
  assert.equal(a, b);
  const pro = cleDeduplicationParPays('1', 'Aiper', 'AquaSense 2 Pro', 'https://x/a');
  const ultra = cleDeduplicationParPays('1', 'Aiper', 'AquaSense 2 Ultra', 'https://x/b');
  assert.notEqual(pro, ultra);
  assert.equal(estEcarteParPays('PETLIBRO Gift Card 50', false, {}), true);
  assert.equal(estEcarteParPays('Roborock S8', false, { exclusMotifs: ['roborock'] }), true);
  assert.equal(estEcarteParPays('Makeblock mBot2', false, { exclusMotifs: ['roborock'] }), false);

  const eve1 = cleDeduplicationParPays('1', 'Eve', 'Eve Thermo Heizkörperthermostat', 'https://x/a');
  const eve3 = cleDeduplicationParPays('1', 'Eve', 'Eve Thermo 3er-Pack Heizkörperthermostat', 'https://x/b');
  assert.equal(eve1, eve3);
  const winbot = cleDeduplicationParPays('1', 'Ecovacs', 'Pack WINBOT W3 OMNI', 'https://x/a');
  const winbotSolo = cleDeduplicationParPays('1', 'Ecovacs', 'WINBOT W3 OMNI', 'https://x/b');
  assert.equal(winbot, winbotSolo);
  const pet2 = cleDeduplicationParPays('1', 'Petcube', 'Petcube Cam 360 (2-Pack)', 'https://x/a');
  const pet3 = cleDeduplicationParPays('1', 'Petcube', 'Petcube Cam 360 (3-Pack)', 'https://x/b');
  assert.equal(pet2, pet3);
  const careeA = cleDeduplicationParPays('1', 'X', 'Caree schwarz', 'https://x/a');
  const careeB = cleDeduplicationParPays('1', 'X', 'Caree shifting sand', 'https://x/b');
  assert.equal(careeA, careeB);
  const asterA = cleDeduplicationParPays('1', 'Y', 'Asteria 17 Cream', 'https://x/a');
  const asterB = cleDeduplicationParPays('1', 'Y', 'Asteria 17 Black', 'https://x/b');
  assert.equal(asterA, asterB);
  const pdfY = cleDeduplicationParPays('1', 'W', 'PDFelement Pro - Yearly Plan', 'https://x/a');
  const pdfQ = cleDeduplicationParPays('1', 'W', 'PDFelement Pro - Quarterly Plan', 'https://x/b');
  assert.equal(pdfY, pdfQ);
  const narA = cleDeduplicationParPays('1', 'Narwal', 'Narwal Freo X Plus Robot Aspirateur', 'https://x/a');
  const narB = cleDeduplicationParPays(
    '1',
    'Narwal',
    'Narwal Freo X Plus Robot Aspirateur Prise UE',
    'https://x/b',
  );
  assert.equal(narA, narB);
  const saunaA = cleDeduplicationParPays('1', 'S', 'Sauna finlandais Vantaa 120', 'https://x/a');
  const saunaB = cleDeduplicationParPays('1', 'S', 'Sauna finlandais Vantaa 175', 'https://x/b');
  assert.equal(saunaA, saunaB);
  const imouA = cleDeduplicationParPays(
    '1',
    'Imou',
    'IMOU Ranger Dual Dual Lens Indoor WiFi PT Security Camera 3MP',
    'https://x/a',
  );
  const imouB = cleDeduplicationParPays(
    '1',
    'Imou',
    'IMOU Ranger Dual Dual Lens Indoor WiFi PT Security Camera 5MP 2pcs',
    'https://x/b',
  );
  assert.equal(imouA, imouB);
  const ankerSimple = cleDeduplicationParPays('1', 'Anker', 'Anker SOLIX Solarbank Max', 'https://x/a');
  const ankerLot = cleDeduplicationParPays(
    '1',
    'Anker',
    '2x Anker SOLIX Solarbank Max 2x Solarbank Max',
    'https://x/b',
  );
  assert.equal(ankerSimple, ankerLot);
  const hangA = cleDeduplicationParPays('1', 'F', 'Hanglamp Muuto E27 wit', 'https://x/a');
  const hangB = cleDeduplicationParPays('1', 'F', 'Hanglamp Muuto E27 olijf', 'https://x/b');
  assert.equal(hangA, hangB);

  const saturn4k = cleDeduplicationParPays('1', 'ELEGOO', 'ELEGOO Saturn 4K', 'https://us.elegoo.com/p1');
  const saturnS = cleDeduplicationParPays('1', 'ELEGOO', 'ELEGOO Saturn S', 'https://us.elegoo.com/p2');
  assert.notEqual(saturn4k, saturnS);
  const saturn4 = cleDeduplicationParPays('1', 'ELEGOO', 'ELEGOO Saturn 4', 'https://us.elegoo.com/p3');
  assert.notEqual(saturn4k, saturn4);

  const sharkA = cleDeduplicationParPays(
    '1',
    'SharkNinja',
    'Robot Aspirapolvere e Lavapavimenti Shark Matrix Plus in Nero | RV2620WAEU | di SharkNinja',
    'https://it.shop/p1',
  );
  const sharkB = cleDeduplicationParPays(
    '1',
    'SharkNinja',
    'Robot Aspirapolvere e Lavapavimenti Shark Matrix Plus in Nero | RV2620WDEU | di SharkNinja',
    'https://it.shop/p2',
  );
  assert.equal(sharkA, sharkB);
});

test('par pays : post-filtre historique (exclusions + HUF)', () => {
  const cfg = { exclusMotifs: ['steuergerat'] };
  const refus = postFiltrerCandidatParPays(
    {
      nom: 'Refurbished Roborock S8',
      marque: 'Roborock',
      pageProduit: 'https://shop.de/p',
      epingle: false,
    },
    cfg,
  );
  assert.equal(refus, null);
  const gift = postFiltrerCandidatParPays(
    {
      nom: 'iRobot Gift Card',
      marque: 'iRobot',
      pageProduit: 'https://shop.com/p',
      epingle: false,
    },
    {},
  );
  assert.equal(gift, null);
  const huf = postFiltrerCandidatParPays(
    {
      nom: 'Geekom A7',
      marque: 'Geekom',
      pageProduit: 'https://www.geekbuying.com/item?Currency=HUF',
      epingle: false,
    },
    {},
  );
  assert.equal(huf, null);
  assert.equal(estUrlPrixHufAberrant('https://x?Currency=HUF&foo=1'), true);
  const epingle = postFiltrerCandidatParPays(
    {
      nom: 'iRobot Gift Card',
      marque: 'iRobot',
      pageProduit: 'https://shop.com/p',
      epingle: true,
    },
    {},
  );
  assert.ok(epingle);
  assert.equal(corrigerMojibake('Geekom Mini AMD Ryzen? 7 6800H'), 'Geekom Mini AMD Ryzen 7 6800H');
  assert.equal(corrigerMojibake('Intel? N100 Mini PC'), 'Intel N100 Mini PC');
  const cfgSauna = {
    exclusMotifs: ['steuerger', 'saunasteuerung'],
    exclusMotifsSauf: ['fasssauna', 'infrarotkabine', 'innensauna', 'inkl\\.?\\s*steuerger'],
  };
  const cabine = postFiltrerCandidatParPays(
    {
      nom: 'Fasssauna QUADRO 1 PLUS inkl. Steuergerät',
      marque: 'X',
      pageProduit: 'https://shop.de/p',
      epingle: false,
    },
    cfgSauna,
  );
  assert.ok(cabine);
  const seul = postFiltrerCandidatParPays(
    {
      nom: 'Steuergerät für Bio-Saunaöfen - Saunasteuerung',
      marque: 'X',
      pageProduit: 'https://shop.de/p2',
      epingle: false,
    },
    cfgSauna,
  );
  assert.equal(seul, null);
});

test('par pays : homebothub écarte accessoires iRobot', () => {
  const robotOk = (nom) => /robot|irobot/i.test(nom);
  const cfg = {};
  assert.equal(
    evaluerPertinenceParPays('iRobot Roomba j7+', 599, 'homebothub', robotOk, cfg).retenu,
    true,
  );
  assert.equal(
    evaluerPertinenceParPays('iRobot R600 TOTAL KIT', 49, 'homebothub', robotOk, cfg).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays('iRobot Serie s Kit 3 Filtri', 29, 'homebothub', robotOk, cfg).retenu,
    false,
  );
  assert.equal(evaluerAccessoireHomebothubParPays('iRobot Integrated Home Base'), true);
  assert.equal(evaluerAccessoireHomebothubParPays('iRobot Roomba j7+ Robot'), false);
  assert.equal(estEcarteParPays('Roomba 205 - Buone condizioni', false, {}), true);
  assert.equal(estEcarteParPays('iRobot Dual Mode Virtual Wall', false, {}), true);
});

test('par pays : robot_educatif roomba/deebot tier 2', () => {
  const cfg = {};
  const roomba = evaluerPertinenceParPays(
    'Roomba Combo 105 AutoEmpty',
    399,
    'robot_educatif',
    concerneLeSite,
    cfg,
  );
  assert.equal(roomba.retenu, true);
  assert.equal(roomba.categorie, 'aspirateur-robot');
  assert.equal(
    evaluerPertinenceParPays('DEEBOT T90 PRO OMNI', 899, 'robot-educatif', concerneLeSite, cfg).retenu,
    true,
  );
  assert.equal(
    evaluerPertinenceParPays('Roomba filtre HEPA', 29, 'robot-educatif', concerneLeSite, cfg).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays('Creality Neptune 4', 299, 'robot-educatif', concerneLeSite, cfg).retenu,
    false,
  );
  const aspIt = evaluerPertinenceParPays(
    'NARWAL Freo 20 robot aspirapolvere e lavapavimenti',
    499,
    'robot_educatif',
    concerneLeSite,
    cfg,
  );
  assert.equal(aspIt.retenu, true);
  assert.equal(aspIt.categorie, 'aspirateur-robot');
  assert.equal(
    evaluerPertinenceParPays('Aspirapolvere senza fili Dyson', 399, 'robot-educatif', concerneLeSite, cfg)
      .retenu,
    false,
  );
});

test('par pays : 1piece1ampoule bulb anglais et luminaires chantier', () => {
  const cfg = {};
  const bulb = evaluerPertinenceParPays('Shelly Multicolor Bulb E27 Gen3', 19, '1piece1ampoule', () => false, cfg);
  assert.equal(bulb.retenu, true);
  const proj = evaluerPertinenceParPays(
    'Projecteur de chantier LED 2000 lumens',
    89,
    '1piece1ampoule',
    () => false,
    cfg,
  );
  assert.equal(proj.retenu, true);
});

test('par pays : corrections 6 — Vevor hors thème et luminaires conservés', () => {
  const cfg = {};
  assert.equal(
    est1piece1ampouleFauxPositifParPays(
      'VEVOR Swedish Ladder Wall Gym, 9-Level Swedish Ladder Suspension Trainer',
    ),
    true,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR 3 Inch Front Leveling Lift Kit for Chevy Silverado',
      89,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR 3-Light LED Modern Vanity Light Fixtures Bathroom Wall Lighting',
      49,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    true,
  );
  const cfgExcl = { exclusMotifs: ['suspension trainer', 'lift kit'] };
  assert.equal(
    estEcarteParPays('VEVOR Suspension Trainer kit', false, cfgExcl),
    true,
  );
});

test('par pays : corrections 7 — suspensions lumineuses et Starlight Step/Wall', () => {
  const cfg = {};
  assert.equal(
    est1piece1ampouleFauxPositifParPays('Suspension Trio Leuchten Pure - Noir'),
    false,
  );
  assert.equal(
    est1piece1ampouleFauxPositifParPays('Lucide FIX - Suspension - 7xE27 - Noir'),
    false,
  );
  assert.equal(
    est1piece1ampouleFauxPositifParPays('OSRAM DECOR Flip Suspension E14 Bleu'),
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'Suspension Trio Leuchten Pure - Noir',
      89,
      '1piece1ampoule',
      () => false,
      cfg,
    ).retenu,
    true,
  );
  const starA = cleDeduplicationParPays(
    '89797',
    'Starlight Lighting',
    'LED Step/Wall Light Louvered',
    'https://starlightlighting.ca/p/a',
  );
  const starB = cleDeduplicationParPays(
    '89797',
    'Starlight Lighting',
    'Minka Lavery 72174-189-L',
    'https://starlightlighting.ca/p/b',
  );
  assert.notEqual(starA, starB);
});

test('par pays : corrections 7 — Vevor généraliste et chauffe-eau', () => {
  const cfg = {};
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR Propane Tankless Water Heater 16L',
      199,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR Dual Steering Stabilizer, for 2003-2012 Dodge Ram, Suspension Lift',
      135,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR 12 inch Vanity Mirror With Lights, LED Makeup Mirror',
      79,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    true,
  );
  assert.equal(est1piece1ampouleMotEclairageParPays('VEVOR 12 inch Vanity Mirror With Lights, LED Makeup Mirror'), true);
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR Solar Schwanenhals-Wandleuchte',
      29,
      '1piece1ampoule',
      () => true,
      cfg,
      '28833',
    ).retenu,
    true,
  );
});

test('par pays : corrections 7 — entrepôts BIQU B1 et BX distinct', () => {
  const b1us = cleDeduplicationParPays(
    '95665',
    'BIQU',
    'BIQU B1 3D Printer TFT35 B1 V3.0 US warehouse / 110V',
    'https://x/a',
  );
  const b1eu = cleDeduplicationParPays(
    '95665',
    'BIQU',
    'BIQU B1 3D Printer TFT35 B1 V3.0 European warehouse / 220V',
    'https://x/b',
  );
  const b1ca = cleDeduplicationParPays(
    '95665',
    'BIQU',
    'BIQU B1 3D Printer TFT35 B1 V3.0 Canadian warehouse / 110V',
    'https://x/c',
  );
  assert.equal(b1us, b1eu);
  assert.equal(b1eu, b1ca);
  const bx = cleDeduplicationParPays('95665', 'BIQU', 'BIQU BX 3D Printer', 'https://x/d');
  assert.notEqual(b1us, bx);
});

test('par pays : corrections 7 — liens password et autre produit', () => {
  assert.equal(
    estRedirectionVersAccueil({
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://crealitystorede.myshoplaza.com/password',
      note: null,
    }),
    true,
  );
  assert.equal(
    estRedirectionVersAutreProduit('https://atomstack.com/products/atomstack-a70-pro', {
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://atomstack.com/fr-eu/products/atomstack-a70-max',
    }),
    true,
  );
  const liens = new Map([
    [
      'https://atomstack.com/products/atomstack-a70-pro',
      {
        statut: 200,
        classe: 'ok',
        urlFinale: 'https://atomstack.com/fr-eu/products/atomstack-a70-max',
        note: null,
      },
    ],
    [
      'https://boutique.fr/p/ok',
      {
        statut: 200,
        classe: 'ok',
        urlFinale: 'https://boutique.fr/p/ok',
        note: null,
      },
    ],
  ]);
  const cBad = mkCandidat({
    id: '100:atom',
    nom: 'Atomstack A70 Pro laser graveur',
    pageProduit: 'https://atomstack.com/products/atomstack-a70-pro',
  });
  const cOk = mkCandidat({
    id: '100:ok',
    nom: 'Makeblock mBot2',
    pageProduit: 'https://boutique.fr/p/ok',
  });
  const retenus = selectionnerPharesParPays([cBad, cOk], citationsVides, 'scan3dlab', liens, {});
  assert.ok(!retenus.some((p) => p.id === '100:atom'));
  assert.ok(retenus.some((p) => p.id === '100:ok'));
});

test('par pays : corrections 8 — redirection slug hors Atomstack acceptée', () => {
  const okEntree = (urlFinale) => ({ statut: 200, classe: 'ok', urlFinale, note: null });
  assert.equal(
    estRedirectionVersAutreProduit(
      'https://jump.beezup.com/foo?url=sauna',
      okEntree('https://saunajardin.fr/produit/sauna-feroe'),
    ),
    false,
  );
  assert.equal(
    estRedirectionVersAutreProduit(
      'https://www.geekbuying.com/item/robot-vacuum-narwal',
      okEntree('https://fr.geekbuying.com/item/aspirateur-robot-narwal'),
    ),
    false,
  );
  assert.equal(
    estRedirectionVersAutreProduit(
      'https://www.utalk.com/plans/shareasaleplans?lang=en',
      okEntree('https://www.utalk.com/fr/plans/dutch'),
    ),
    false,
  );
  assert.equal(
    estRedirectionVersAutreProduit(
      'https://paj-gps.fr/produit/pet-finder-4g-mini/',
      okEntree('https://paj-gps.fr/produit/pet-finder-4g/?model=mini'),
    ),
    false,
  );
  assert.equal(
    estRedirectionVersAutreProduit(
      'https://de.hoymiles.com/products/hoymiles-dts-phase',
      okEntree('https://shop.hoymiles.com/products/hoymiles-dts-3-phase'),
    ),
    false,
  );
  assert.equal(
    estRedirectionVersAutreProduit('https://atomstack.com/products/atomstack-a70-pro', {
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://atomstack.com/fr-eu/products/atomstack-a70-max',
    }),
    true,
  );
  assert.equal(
    estRedirectionVersCollectionOuCategorie({
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://atomstack.com/collections/laser-engravers',
    }),
    true,
  );
});

test('par pays : corrections 8 — Vevor généraliste spot welding et cooled', () => {
  const cfg = {};
  assert.equal(
    est1piece1ampouleMotEclairageParPays('VEVOR CNC Spindle Motor Kits Air Cooled 110V'),
    false,
  );
  assert.equal(est1piece1ampouleFauxPositifParPays('VEVOR Stud Welder Dent Repair Kit, Spot Welding Machine'), true);
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR Weight Sled System for Strength Training',
      89,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR 3 KW Karosserie Ausbeulspotter Punktschweißgerät',
      199,
      '1piece1ampoule',
      () => true,
      cfg,
      '28833',
    ).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR LED-Garagenleuchten 2er Pack',
      35,
      '1piece1ampoule',
      () => true,
      cfg,
      '28833',
    ).retenu,
    true,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'VEVOR Luce Solare da Esterno per Fienile',
      29,
      '1piece1ampoule',
      () => true,
      cfg,
      '28831',
    ).retenu,
    true,
  );
});

test('par pays : corrections 8 — scan3dlab accessoires et combo graveur', () => {
  const cfg = {};
  assert.equal(estAccessoireScan3dlabParPays('Creality Scan Bridge'), true);
  assert.equal(estAccessoireScan3dlabParPays('ORTUR Smoke Purifier 10 258m³h'), true);
  assert.equal(
    estAccessoireScan3dlabParPays('BIGTREETECH BTT Octopus Pro V1.1 For 3D Printer'),
    true,
  );
  assert.equal(
    estAccessoireScan3dlabParPays(
      'Graveur laser Creality Falcon2 Pro 40 W, purificateur de fumée Mecpow P150',
    ),
    false,
  );
  assert.equal(
    evaluerPertinenceParPays('Creality Scan Bridge', 49, 'scan3dlab', () => false, cfg).retenu,
    false,
  );
  const liensPwd = new Map([
    [
      'https://crealitystorede.myshoplaza.com/products/k1',
      {
        statut: 200,
        classe: 'ok',
        urlFinale: 'https://crealitystorede.myshoplaza.com/password',
        note: null,
      },
    ],
  ]);
  const cPwd = mkCandidat({
    id: 'pwd:1',
    nom: 'Creality K1 3D Printer',
    pageProduit: 'https://crealitystorede.myshoplaza.com/products/k1',
  });
  const retenusPwd = selectionnerPharesParPays([cPwd], citationsVides, 'scan3dlab', liensPwd, {});
  assert.ok(!retenusPwd.some((p) => p.id === 'pwd:1'));
});

test('par pays : corrections 6 — clé couleurs NL et ordre des mots', () => {
  const hangA = cleDeduplicationParPays('1', 'F', 'Hanglamp Muuto E27 wit', 'https://x/a');
  const hangB = cleDeduplicationParPays('1', 'F', 'Muuto E27 Hanglamp, rood', 'https://x/b');
  const hangC = cleDeduplicationParPays('1', 'F', 'Hanglamp Muuto E27 oranje', 'https://x/c');
  assert.equal(hangA, hangB);
  assert.equal(hangB, hangC);
  const saturn4k = cleDeduplicationParPays('1', 'ELEGOO', 'ELEGOO Saturn 4K', 'https://x/p1');
  const saturn4 = cleDeduplicationParPays('1', 'ELEGOO', 'ELEGOO Saturn 4', 'https://x/p2');
  assert.notEqual(saturn4k, saturn4);
});

test('par pays : corrections 6 — variantes quasi-doublons', () => {
  const biquA = cleDeduplicationParPays(
    '1',
    'BIQU',
    'BIQU Hurakan Klipper 3D Printer US warehouse 110V',
    'https://x/a',
  );
  const biquB = cleDeduplicationParPays(
    '1',
    'BIQU',
    'BIQU Hurakan Klipper 3D Printer EU warehouse 230V Customization',
    'https://x/b',
  );
  assert.equal(biquA, biquB);
  const ankerA = cleDeduplicationParPays(
    '1',
    'Anker',
    'Anker SOLIX Solarbank 2 E1600 AC （Inkl. MwSt)',
    'https://x/a',
  );
  const ankerB = cleDeduplicationParPays(
    '1',
    'Anker',
    'Anker SOLIX Solarbank 2 E1600 AC （0% MwSt.） Deutschland',
    'https://x/b',
  );
  assert.equal(ankerA, ankerB);
  const bluA = cleDeduplicationParPays('1', 'BLUETTI', 'BLUETTI AC180', 'https://x/a');
  const bluB = cleDeduplicationParPays('1', 'BLUETTI', 'BLUETTI AC180+350W Solar', 'https://x/b');
  const bluC = cleDeduplicationParPays('1', 'BLUETTI', 'AC180 × 2', 'https://x/c');
  assert.equal(bluA, bluB);
  assert.equal(bluA, bluC);
  const imouA = cleDeduplicationParPays(
    '1',
    'Imou',
    'IMOU Ranger Dual Dual Lens Indoor WiFi PT Security Camera',
    'https://x/a',
  );
  const imouB = cleDeduplicationParPays(
    '1',
    'Imou',
    'IMOU Ranger Dual Dual Lens Indoor WiFi PT Security Camera',
    'https://x/b',
  );
  assert.equal(imouA, imouB);
  const flapA = cleDeduplicationParPays(
    '1',
    'SureFlap',
    'SureFlap Chatière commandée par puce électronique blanc',
    'https://x/a',
  );
  const flapB = cleDeduplicationParPays(
    '1',
    'SureFlap',
    'SureFlap Chatière commandée par puce électronique marron',
    'https://x/b',
  );
  assert.equal(flapA, flapB);
  const pet2 = cleDeduplicationParPays('1', 'Petcube', 'Petcube Cam (2-Pack)', 'https://x/a');
  const pet3 = cleDeduplicationParPays('1', 'Petcube', 'Petcube Cam (3-Pack)', 'https://x/b');
  assert.equal(pet2, pet3);
  const boxA = cleDeduplicationParPays(
    '1',
    '4pets',
    '4pets Hunde-Transportbox Dog Box Pro Noir schwarz, Gr. 3',
    'https://x/a',
  );
  const boxB = cleDeduplicationParPays(
    '1',
    '4pets',
    '4pets Hunde-Transportbox Dog Box Pro Noir schwarz, Gr. 5',
    'https://x/b',
  );
  assert.equal(boxA, boxB);
  const gpsA = cleDeduplicationParPays(
    '1',
    'PAJ',
    'PET Finder 4G Mini Traceur GPS pour Chat',
    'https://x/a',
  );
  const gpsB = cleDeduplicationParPays(
    '1',
    'PAJ',
    'PET Finder 4G Mini Traceur GPS pour Chien',
    'https://x/b',
  );
  assert.equal(gpsA, gpsB);
});

test('par pays : corrections 6 — scan3dlab consommables et locaihome hebergement', () => {
  const cfg = {};
  assert.equal(estConsommable3dSeulParPays('Creality PLA Filament 1.75mm Black'), true);
  assert.equal(
    evaluerPertinenceParPays('Phrozen Aqua-Floral Resin 1kg', 35, 'scan3dlab', () => false, cfg).retenu,
    false,
  );
  assert.equal(
    evaluerPertinenceParPays(
      'AOSEED X-MAKER JOY 3D Printer with 4 PLA Filaments',
      299,
      'scan3dlab',
      () => false,
      cfg,
    ).retenu,
    true,
  );
  assert.equal(
    evaluerPertinenceParPays('Express GPU VPS - GT730', 29, 'locaihome', () => true, cfg).retenu,
    false,
  );
  const cfgIa = {
    ignorerThemeSite: true,
    themeAlternatif: ['gpu'],
  };
  assert.equal(
    evaluerPertinenceParPays('Express GPU VPS - GT730', 29, 'iapourmonmetier', () => false, cfgIa).retenu,
    true,
  );
});

test('par pays : redirection accueil traitée comme 404', () => {
  assert.equal(
    estRedirectionVersAccueil({
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://shop.example.com/',
      note: null,
    }),
    true,
  );
  assert.equal(
    estRedirectionVersAccueil({
      statut: 200,
      urlFinale: 'https://shop.example.com/fr',
      note: 'redirigée vers la page d\'accueil : traitée comme 404',
    }),
    true,
  );
  assert.equal(
    estRedirectionVersAccueil({
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://honiture.com/fr-fr',
      note: null,
    }),
    true,
  );
  assert.equal(
    estRedirectionVersAccueil({
      statut: 200,
      classe: 'ok',
      urlFinale: 'https://atomstack.com/fr-eu',
      note: null,
    }),
    true,
  );
  const liens = new Map([
    [
      'https://boutique.fr/p/home',
      {
        statut: 200,
        classe: 'ok',
        urlFinale: 'https://boutique.fr/',
        note: 'redirigée vers la page d\'accueil',
      },
    ],
  ]);
  const c1 = mkCandidat({
    id: '100:h1',
    nom: 'Makeblock mBot2 kit robot programmable accueil',
    pageProduit: 'https://boutique.fr/p/home',
  });
  const c2 = mkCandidat({
    id: '100:h2',
    nom: 'Makeblock mBot2 kit robot programmable ok',
    pageProduit: 'https://boutique.fr/p/ok2',
  });
  const retenus = selectionnerPharesParPays([c1, c2], citationsVides, 'robot-educatif', liens, {});
  assert.ok(!retenus.some((p) => p.id === '100:h1'));
});

test('par pays : candidats boutiques stock, site, pays, origine', () => {
  appliquerPartenaires([{ mid: '700', nom: 'Test', marque: 'Roborock', reseau: 'Awin' }], '3126073');
  assert.equal(stockBoutiqueAccepte(1), true);
  assert.equal(stockBoutiqueAccepte('en stock'), true);
  assert.equal(stockBoutiqueAccepte('épuisé'), false);
  assert.equal(stockBoutiqueAccepte(''), false);

  const ctx = {
    midsAutorises: new Set(['700']),
    exclureParMid: new Map([['700', []]]),
    config: {
      exclus: new Set(),
      marquesExclues: new Set(),
      exclusMotifs: [],
      exclusMotifsSauf: [],
    },
    epingles: new Set(),
    siteId: 'robot_educatif',
    siteName: 'robot_educatif',
    concerneLeSite,
    affid: '3126073',
    evaluerPertinence: (nom, px) =>
      evaluerPertinenceParPays(nom, px, 'robot_educatif', concerneLeSite, ctx.config),
  };

  const ok = eligibleCandidatBoutique(
    {
      mid: '700',
      partenaire: 'Test',
      site: 'robot_educatif',
      pays: 'IT',
      id: 'mid:700:p1',
      nom: 'Roborock s7 max ultra robot aspirapolvere',
      marque: 'Roborock',
      url: 'https://it.shop.example/p1',
      prix: 599,
      devise: 'EUR',
      langue: 'it',
      stock: 'disponibile',
      rang: 2,
      methode: 'scrape',
      releveLe: '2026-12-24',
    },
    ctx,
  );
  assert.ok(ok);
  assert.equal(ok.origine, 'boutique');
  assert.equal(ok.boutique.code, 'IT');
  assert.equal(ok.methodeCollecte, 'scrape');

  const mauvaisSite = eligibleCandidatBoutique(
    {
      mid: '700',
      site: 'happypetlab',
      pays: 'IT',
      id: 'p2',
      nom: 'Roborock s7 max ultra robot aspirapolvere',
      url: 'https://it.shop.example/p2',
      stock: 1,
      prix: 599,
    },
    ctx,
  );
  assert.equal(mauvaisSite, null);

  assert.throws(() => lireCandidatsBoutiques(path.join(os.tmpdir(), 'fichier-boutique-inexistant-xyz.json')));
});

test('par pays : fusion origines même clé, boutiques nationales distinctes', () => {
  const parMid = new Map();
  const mid = '61127';
  const base = {
    mid,
    marque: 'ELEGOO',
    nom: 'ELEGOO Saturn 4K',
    pertinence: { retenu: true },
    epingle: false,
    prix: 399,
    origine: 'historique',
  };
  integrerCandidatParMid(
    parMid,
    {
      ...base,
      id: '61127:us',
      pageProduit: 'https://us.elegoo.com/products/saturn-4k',
      devise: 'USD',
    },
    { fusionOrigines: true },
  );
  integrerCandidatParMid(
    parMid,
    {
      ...base,
      id: '61127:de',
      pageProduit: 'https://de.elegoo.com/products/saturn-4k',
      devise: 'EUR',
    },
    { fusionOrigines: true },
  );
  const liste = reservoirCandidatsMid(parMid, mid);
  assert.equal(liste.length, 2);

  integrerCandidatParMid(
    parMid,
    {
      ...base,
      id: '61127:us-b',
      pageProduit: 'https://us.elegoo.com/products/saturn-4k',
      devise: 'USD',
      origine: 'boutique',
    },
    { fusionOrigines: true },
  );
  assert.equal(reservoirCandidatsMid(parMid, mid).length, 2);
});

test('par pays : sans fusion origines, pas de dédup précoce par clé', () => {
  const parMid = new Map();
  const mid = '61127';
  const row = (id, url) => ({
    mid,
    id,
    marque: 'ELEGOO',
    nom: 'ELEGOO Jupiter',
    pageProduit: url,
    pertinence: { retenu: true },
    epingle: false,
    origine: 'historique',
  });
  integrerCandidatParMid(parMid, row('a', 'https://us.elegoo.com/jupiter'), { fusionOrigines: false });
  integrerCandidatParMid(parMid, row('b', 'https://de.elegoo.com/jupiter'), { fusionOrigines: false });
  assert.equal(reservoirCandidatsMid(parMid, mid).length, 2);
});

test('par pays : déduction boutique URL et langue', () => {
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://x.de/p' }).code, 'DE');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://x.com/fr/p' }).code, 'FR');
  assert.equal(deduireBoutiqueProduit({ langue: 'it' }).code, 'IT');
  assert.equal(deduireBoutiqueProduit({ marche: 'uk' }).code, 'GB');
});

test('par pays : déduction boutique — sous-domaines, .eu, priorité URL', () => {
  assert.equal(
    deduireBoutiqueProduit({
      pageProduit: 'https://fr.store.creality.com/products/x',
      langue: 'en',
      marche: 'us',
    }).code,
    'FR',
  );
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://fr.elegoo.com/p' }).code, 'FR');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://de.elv.com/p' }).code, 'DE');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://uk.store.creality.com/p' }).code, 'GB');
  assert.equal(
    deduireBoutiqueProduit({ pageProduit: 'https://eu.elegoo.com/p', langue: 'it' }).code,
    'EU',
  );
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://eu.narwal.com/p' }).code, 'EU');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://it.bluettipower.eu/p' }).code, 'IT');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://akkogear.eu/p' }).code, 'EU');
  assert.equal(
    deduireBoutiqueProduit({ pageProduit: 'https://akkogear.eu/p', marche: 'de' }).code,
    'EU',
  );
});

test('par pays : déduction boutique — segments chemin et faux positifs', () => {
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/en/p' }).code, null);
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/en-gb/p' }).code, 'GB');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/en-us/p' }).code, 'US');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/en-ca/p' }).code, 'CA');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/fr-ca/p' }).code, 'CA');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/fr-fr/p' }).code, 'FR');
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://de-longhi.com/p' }).code, null);
  assert.equal(deduireBoutiqueProduit({ pageProduit: 'https://shop.com/de-foo/p' }).code, null);
});

test('par pays : génération — partenaire sans données, pays à confirmer, Amazon exclu', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'phares-pays-'));
  const flux = [
    {
      mid: '500',
      merchant: 'Acme',
      id: 'p1',
      nom: 'Makeblock mBot2 kit robot programmable',
      url: 'https://boutique.fr/p1',
      devise: 'EUR',
      marque: 'Acme',
      marche: 'fr',
      stock: '1',
      prix: 120,
      image: null,
      langue: 'fr',
    },
    {
      mid: '999',
      merchant: 'Amazon FR',
      id: 'amz',
      nom: 'Robot Amazon',
      url: 'https://www.amazon.fr/dp/123',
      devise: 'EUR',
      marque: 'Amazon',
      stock: '1',
      prix: 50,
      langue: 'fr',
    },
  ];
  const fluxPath = path.join(tmp, 'flux.json');
  fs.writeFileSync(fluxPath, JSON.stringify(flux), 'utf8');

  const partenairesPath = path.join(tmp, 'partenaires.json');
  fs.writeFileSync(
    partenairesPath,
    JSON.stringify([
      { mid: '500', nom: 'Acme', reseau: 'Awin', affid: '3126073' },
      { mid: '600', nom: 'Vide', reseau: 'Awin', affid: '3126073' },
    ]),
    'utf8',
  );

  const paysPath = path.join(tmp, 'pays.json');
  fs.writeFileSync(
    paysPath,
    JSON.stringify({
      500: {
        mid: '500',
        nom: 'Acme',
        reseau: 'Awin',
        pays: [{ code: 'FR', sources: ['test'] }],
        paysAConfirmer: [{ code: 'BE', sources: ['guess'] }],
      },
      600: {
        mid: '600',
        nom: 'Vide',
        reseau: 'Awin',
        pays: [{ code: 'FR', sources: [] }],
        paysAConfirmer: [],
      },
    }),
    'utf8',
  );

  const configPath = path.join(tmp, 'config.json');
  fs.writeFileSync(configPath, JSON.stringify({ epingles: [], exclus: [], marquesExclues: [] }), 'utf8');

  const outPath = path.join(tmp, 'out.json');
  const siteDir = ROOT;

  appliquerPartenaires([], '3126073');

  const publication = await genererProduitsPharesParPays({
    cli: {
      site: siteDir,
      historique: '',
      outFile: outPath,
      config: configPath,
      parPays: true,
      paysPartenaires: paysPath,
      partenairesFile: partenairesPath,
      fluxFile: fluxPath,
      affid: '3126073',
      liensFile: '',
    },
    siteDir,
  });

  assert.equal(publication.version, 2);
  assert.equal(publication.mode, 'par-pays');
  assert.equal(publication.partenaires.length, 2);
  const acme = publication.partenaires.find((p) => p.mid === '500');
  const vide = publication.partenaires.find((p) => p.mid === '600');
  assert.ok(acme);
  assert.ok(vide);
  assert.equal(vide.manque, 'aucun flux ni donnée produit pour ce partenaire');
  assert.equal(vide.pays[0].nombre, 0);
  const be = acme.pays.find((x) => x.code === 'BE');
  assert.equal(be.aConfirmer, true);
  assert.ok(!publication.partenaires.some((p) => p.mid === '999'));
  for (const pt of publication.partenaires) {
    for (const py of pt.pays) {
      for (const pr of py.produits) {
        assert.ok(!String(pr.lienSuivi || '').includes('amazon'));
      }
    }
  }

  assert.ok(fs.existsSync(path.join(tmp, 'out-manques.json')));
  assert.ok(fs.existsSync(path.join(tmp, 'out-urls.txt')));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('par pays : génération avec candidats boutiques et dédup historique', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'phares-pays-bout-'));
  const boutiquePath = path.join(tmp, 'boutiques.json');
  fs.writeFileSync(
    boutiquePath,
    JSON.stringify([
      {
        mid: '701',
        sites: ['robot_educatif'],
        pays: 'FR',
        id: 'b1',
        nom: 'Makeblock mBot2 kit robot programmable boutique',
        url: 'https://boutique.fr/b1',
        devise: 'EUR',
        stock: 1,
        prix: 199,
        langue: 'fr',
        rang: 1,
        methode: 'api',
        releveLe: '2026-12-24',
      },
      {
        mid: '701',
        sites: ['robot_educatif'],
        pays: 'FR',
        id: 'b1',
        nom: 'Makeblock mBot2 kit robot programmable boutique doublon',
        url: 'https://boutique.fr/b1-dup',
        stock: 'out of stock',
        prix: 199,
      },
    ]),
    'utf8',
  );

  const fluxPath = path.join(tmp, 'flux.json');
  fs.writeFileSync(
    fluxPath,
    JSON.stringify([
      {
        mid: '701',
        id: 'b1',
        nom: 'Makeblock mBot2 kit robot programmable flux',
        url: 'https://boutique.fr/b1-flux',
        devise: 'EUR',
        stock: '1',
        prix: 189,
        langue: 'fr',
      },
    ]),
    'utf8',
  );

  const partenairesPath = path.join(tmp, 'partenaires.json');
  fs.writeFileSync(
    partenairesPath,
    JSON.stringify([{ mid: '701', nom: 'Edu', reseau: 'Awin', affid: '3126073' }]),
    'utf8',
  );
  const paysPath = path.join(tmp, 'pays.json');
  fs.writeFileSync(
    paysPath,
    JSON.stringify({
      701: { mid: '701', nom: 'Edu', pays: [{ code: 'FR', sources: [] }] },
    }),
    'utf8',
  );
  const configPath = path.join(tmp, 'config.json');
  fs.writeFileSync(configPath, JSON.stringify({ epingles: [], exclus: [], marquesExclues: [] }), 'utf8');
  const outPath = path.join(tmp, 'out.json');

  const publication = await genererProduitsPharesParPays({
    cli: {
      site: ROOT,
      historique: '',
      outFile: outPath,
      config: configPath,
      parPays: true,
      paysPartenaires: paysPath,
      partenairesFile: partenairesPath,
      fluxFile: fluxPath,
      candidatsBoutiquesFile: boutiquePath,
      affid: '3126073',
      liensFile: '',
    },
    siteDir: ROOT,
  });

  const fr = publication.partenaires[0].pays[0];
  assert.equal(fr.produits.length, 1);
  assert.equal(fr.produits[0].origine, 'flux');
  fs.rmSync(tmp, { recursive: true, force: true });
});