#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  cleDeduplication,
  CONFIG_PRODUITS_PHARES_DEFAUT,
  detecterMarcheBoutique,
  estAccessoire,
  estFluxCorrompuOuPrixAberrant,
  evaluerPertinenceSite,
  familleMarque,
  genererProduitsPhares,
  lireConfigProduitsPhares,
  lireHistoriqueStream,
  profilSite,
  scannerCitationsSite,
  selectionnerPhares,
  verifierDeviseMarche,
} from '../public/cron/produits-phares.mjs';
import { appliquerPartenaires } from '../public/cron/regles.mjs';
import { concerneLeSite } from '../public/cron/theme.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

appliquerPartenaires(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/promos/partenaires-actifs.json'), 'utf8')).prix,
  '3126073',
);

test('verifierDeviseMarche : Geekom FR + USD => prix null + motif', () => {
  const r = verifierDeviseMarche('https://www.geekom.fr/produit', 'USD', 499);
  assert.equal(r.prix, null);
  assert.match(r.motifPrix, /EUR attendu/);
});

test('verifierDeviseMarche : Geekom FR + EUR => ok', () => {
  const r = verifierDeviseMarche('https://www.geekom.fr/produit', 'EUR', 499);
  assert.equal(r.prix, 499);
  assert.equal(r.motifPrix, null);
});

test('verifierDeviseMarche : UK => GBP', () => {
  const r = verifierDeviseMarche('https://shop.example.co.uk/item', 'EUR', 10);
  assert.equal(r.prix, null);
  assert.match(r.motifPrix, /GBP attendu/);
});

test('verifierDeviseMarche : CA => CAD', () => {
  const r = verifierDeviseMarche('https://shop.example.ca/item', 'USD', 10);
  assert.equal(r.prix, null);
  assert.match(r.motifPrix, /CAD attendu/);
});

test('estAccessoire : écarte câble/adaptateur, garde robot et kit', () => {
  assert.equal(estAccessoire('Cable USB 2m'), true);
  assert.equal(estAccessoire('Adaptateur secteur'), true);
  assert.equal(estAccessoire('Brosse de rechange pour aspirateur'), true);
  assert.equal(estAccessoire('Makeblock mBot Kit robot programmable'), false);
  assert.equal(estAccessoire('GEEKOM Mini PC IT15'), false);
  assert.equal(estAccessoire('Kit Arduino Starter'), false);
});

test('estAccessoire : écarte accessoires multilingues repérés en relecture', () => {
  assert.equal(estAccessoire('Mopa Xiaomi Mi Robot Vacuum S20'), true);
  assert.equal(estAccessoire('Filtro para Xiaomi Robot Vacuum E5'), true);
});

test('estAccessoire : écarte petits kits/accessoires secondaires', () => {
  assert.equal(estAccessoire('Narwal Tile Pack replacement'), true);
  assert.equal(estAccessoire('Code Mat for Ozobot'), true);
  assert.equal(estAccessoire('DS18B20 1m sensor cable'), true);
  assert.equal(estAccessoire('Roborock Accessory Kit mop'), true);
  assert.equal(estAccessoire('Vacuum Starter Pack filters only'), true);
  assert.equal(estAccessoire('Makeblock mBot2 Student Kit'), false);
  assert.equal(estAccessoire('Raspberry Pi Starter Pack educational'), false);
});

test('lireConfigProduitsPhares : fichier absent => défaut', () => {
  const cfg = lireConfigProduitsPhares(path.join(os.tmpdir(), `phares-config-absent-${Date.now()}.json`));
  assert.deepEqual(cfg, CONFIG_PRODUITS_PHARES_DEFAUT);
});

test('familleMarque : suffixes géo et plafond partagé', () => {
  assert.equal(familleMarque('Narwal FR'), familleMarque('Narwal IT'));
  assert.equal(familleMarque('Roborock DE'), familleMarque('Roborock (DE)'));
  assert.equal(familleMarque('GEEKOM EU'), 'geekom');
  assert.equal(familleMarque('ALLPOWERS INTERNATIONAL'), familleMarque('ALLPOWERS FR'));

  const mk = (id, marque, nom) => ({
    id,
    mid: id.split(':')[0],
    marque,
    nom,
    pageProduit: `https://boutique.fr/${id}`,
    lienAffilie: `https://www.awin1.com/cread.php?awinmid=${id.split(':')[0]}&awinaffid=3126073&ued=https%3A%2F%2Fboutique.fr`,
    image: null,
    prix: 100,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle: false,
  });

  const config = {
    maxProduits: 10,
    maxParMarque: 2,
    epingles: new Set(),
    exclus: new Set(),
    marquesExclues: new Set(),
  };
  const citations = {
    urls: new Map(),
    domaines: new Map(),
    marques: new Map(),
    mids: new Map(),
    textePages: new Map(),
  };
  const candidats = [
    mk('700:n1', 'Narwal FR', 'Aspirateur robot Narwal programmable alpha'),
    mk('700:n2', 'Narwal IT', 'Aspirateur robot Narwal programmable beta'),
    mk('700:n3', 'Narwal DE', 'Aspirateur robot Narwal programmable gamma'),
  ];
  for (const c of candidats) {
    c.pertinence = evaluerPertinenceSite(c.nom, c.prix, 'robot-educatif', concerneLeSite);
    c.boutiqueEtrangere = false;
    c.avertissementMarche = null;
  }
  const { retenus } = selectionnerPhares(candidats, config, citations, 'robot-educatif', concerneLeSite);
  const narwal = retenus.filter((p) => p.id.startsWith('700:'));
  assert.equal(narwal.length, 2);
});

test('cleDeduplication : variantes couleur/taille', () => {
  const a = cleDeduplication('61127', 'elegoo', 'Robot Neptune 4 Noir 256GB', 'https://x.com/p?variant=1');
  const b = cleDeduplication('61127', 'elegoo', 'Robot Neptune 4 Blanc 256 Go', 'https://x.com/p?variant=2');
  assert.equal(a, b);
});

test('selectionnerPhares : plafond marque, épinglage, déterminisme', () => {
  const mk = (id, marque, nom, epingle = false) => ({
    id,
    mid: id.split(':')[0],
    marque,
    nom,
    pageProduit: `https://boutique.fr/${id}`,
    lienAffilie: `https://www.awin1.com/cread.php?awinmid=${id.split(':')[0]}&awinaffid=3126073&ued=https%3A%2F%2Fboutique.fr`,
    image: 'https://img.test/a.jpg',
    prix: 100,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle,
  });

  const config = {
    maxProduits: 6,
    maxParMarque: 2,
    epingles: new Set(['900:pin']),
    exclus: new Set(),
    marquesExclues: new Set(),
  };
  const citations = { urls: new Map(), domaines: new Map(), marques: new Map(), mids: new Map(), textePages: new Map() };

  const candidats = [
    mk('900:pin', 'acme', 'Robot programmable éducatif alpha', true),
    mk('900:a1', 'acme', 'Robot programmable éducatif beta'),
    mk('900:a2', 'acme', 'Robot programmable mBot éducatif gamma'),
    mk('900:a3', 'acme', 'Robot éducatif programmable delta'),
    mk('800:b1', 'bravo', 'Aspirateur robot lidar'),
    mk('800:b2', 'bravo', 'Aspirateur robot 2'),
    mk('800:b3', 'bravo', 'Aspirateur robot 3'),
  ];
  for (const c of candidats) {
    if (!c.epingle) {
      c.nom = c.nom.includes('programmable') || c.nom.includes('lidar') ? c.nom : c.nom;
    }
  }

  for (const c of candidats) {
    c.pertinence = evaluerPertinenceSite(c.nom, c.prix, 'robot-educatif', concerneLeSite);
    c.boutiqueEtrangere = false;
    c.avertissementMarche = null;
  }
  const run = () =>
    selectionnerPhares(candidats, config, citations, 'robot-educatif', concerneLeSite).retenus.map((p) => p.id);

  const ids1 = run();
  const ids2 = run();
  assert.deepEqual(ids1, ids2);
  assert.ok(ids1.includes('900:pin'));
  const acme = ids1.filter((id) => id.startsWith('900:'));
  assert.ok(acme.length <= 2);
  assert.ok(ids1.length <= 6);
});

test('lireHistoriqueStream : historique synthétique', async () => {
  const tmp = path.join(os.tmpdir(), `hist-phares-${Date.now()}.json`);
  const hist = {
    maj: '2026-12-20',
    produits: {
      '111|aaa': {
        mid: '111',
        id: 'aaa',
        nom: 'Test',
        url: 'https://ex.fr/a',
        devise: 'EUR',
        marque: 'm',
        stock: '1',
        points: [[20261220, 9.99]],
      },
    },
  };
  fs.writeFileSync(tmp, JSON.stringify(hist), 'utf8');
  const rows = [];
  const info = await lireHistoriqueStream(tmp, (cle, p, maj) => {
    rows.push({ cle, maj, id: p.id });
  });
  fs.unlinkSync(tmp);
  assert.equal(info.maj, '2026-12-20');
  assert.equal(info.candidatsLus, 1);
  assert.equal(rows[0].cle, '111|aaa');
});

test('relecture v3 : rejets produits hors sujet ou flux corrompu', () => {
  const site = 'robot-educatif';
  const non = (nom, prix) => evaluerPertinenceSite(nom, prix, site, concerneLeSite);
  assert.equal(non('Niimbot B4 Azul Impresora de etiquetas', 80).retenu, false);
  assert.equal(non('Alesis Nitro Max - Kit batterie électronique', 350).retenu, false);
  assert.equal(non('Kit Volant + Pédalier Logitech G923', 280).retenu, false);
  assert.equal(non('Total kit per robot Roomba serie 105', 40).retenu, false);
  assert.equal(estAccessoire('Waveshare PI4-CASE-B Raspberry akril tok'), true);
  assert.equal(estFluxCorrompuOuPrixAberrant('Waveshare PI4-CASE-B Raspberry akril tok', 5091), true);
  assert.equal(evaluerPertinenceSite('3DMakerpro Smart Grip', 89, 'scan3dlab').retenu, false);
  assert.equal(
    evaluerPertinenceSite('Saunabank- und Rückenlehnenset MALMÖ', 120, 'saunajardin').retenu,
    false,
  );
});

test('evaluerPertinenceSite robot_educatif : rejets signalés', () => {
  const site = 'robot-educatif';
  const non = (nom, prix) => evaluerPertinenceSite(nom, prix, site, concerneLeSite);
  assert.equal(non('Xiaomi Mi Vacuum Cleaner G10 Mop Kit', 4.99).retenu, false);
  assert.equal(non('ELEGOO Kit Sacchetti Conservazione Sottovuoto in Filamento', 19).retenu, false);
  assert.equal(non('IMOU KIT-TRV1-EU-2 ZigBee', 49).retenu, false);
  assert.equal(non('Broadlink Motion Sensor Blanco WiFi', 12).retenu, false);
  assert.equal(non('ELV Zählersensor LED ES-LED', 30).retenu, false);
  assert.equal(non('ELV Bausatz Homematic Funkmodul für Raspberry Pi', 40).retenu, false);
  assert.equal(
    non(
      'Kit de haut-parleurs de caisson de basses pour barre de son Ultimea Nova S80, décodage Dolby Atmos',
      120,
    ).retenu,
    false,
  );
  assert.equal(evaluerPertinenceSite('Makeblock mBot2 kit robot programmable', 89, site, concerneLeSite).tier, 1);
});

test('evaluerPertinenceSite wattbalcon : rejets accessoires', () => {
  const site = 'wattbalcon';
  const non = (nom) => evaluerPertinenceSite(nom, 50, site).retenu;
  assert.equal(non('ALLPOWERS Handbag Portable Carry Bag'), false);
  assert.equal(non('Sunshare Canvas-Tasche'), false);
  assert.equal(non('Solar-LED-Lichterkette'), false);
  assert.equal(non('Anker Schutztasche'), false);
  assert.equal(non('Anker Wandmontagesockel'), false);
});

test('evaluerPertinenceSite piscinebot', () => {
  const site = 'piscinebot';
  assert.equal(evaluerPertinenceSite('Aosom Nettoyeur haute pression 1800W', 80, site).retenu, false);
  assert.equal(evaluerPertinenceSite('Beatbot Panier de filtration', 30, site).retenu, false);
  const ok = evaluerPertinenceSite('Robot nettoyeur de piscine AquaSense Beatbot', 1699, site);
  assert.equal(ok.retenu, true);
  assert.equal(ok.tier, 1);
});

test('evaluerPertinenceSite 1piece1ampoule : rejets', () => {
  const site = '1piece1ampoule';
  const non = (nom, prix) => evaluerPertinenceSite(nom, prix, site).retenu;
  assert.equal(non('Bouchon de bouteille LED', 2.99), false);
  assert.equal(non('Lampe torche UV', 9.99), false);
  assert.equal(non("Trotec Ampoules d'étalonnage 5 % r.F", 40), false);
  assert.equal(non('Lampenwelt Trafo 3,5 V DC', 15), false);
});

test('scannerCitationsSite : src/data et fichiers utilitaires ignorés', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cite-data-'));
  fs.mkdirSync(path.join(tmp, 'src', 'data'), { recursive: true });
  fs.mkdirSync(path.join(tmp, 'src', 'content'), { recursive: true });
  fs.writeFileSync(
    path.join(tmp, 'src', 'data', 'amazon-produits-verifies.json'),
    '{"url":"https://boutique.fr/sphero"}',
    'utf8',
  );
  fs.writeFileSync(path.join(tmp, 'src', 'content', 'promos.ts'), 'export const x = "makeblock mbot"', 'utf8');
  const article = path.join(tmp, 'src', 'content', 'guide-test.md');
  fs.writeFileSync(article, 'makeblock mbot2 officiel', 'utf8');
  const { marques } = scannerCitationsSite(tmp, ['makeblock']);
  assert.equal(marques.has('makeblock'), true);
  assert.ok(marques.get('makeblock')?.some((p) => p.includes('guide-test.md')));
  assert.equal(marques.get('makeblock')?.some((p) => p.includes('src/data')), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('scannerCitationsSite : pages promo/partenaires ignorées', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cite-scan-'));
  const pages = path.join(tmp, 'src', 'pages');
  fs.mkdirSync(pages, { recursive: true });
  fs.mkdirSync(path.join(tmp, 'src', 'pages', 'partenaires'), { recursive: true });
  fs.writeFileSync(path.join(pages, 'codes-promo.astro'), '<div>shelly thermostat</div>', 'utf8');
  fs.writeFileSync(path.join(pages, 'black-friday.astro'), '<div>makeblock mbot2</div>', 'utf8');
  fs.writeFileSync(path.join(pages, 'partenaires', 'index.astro'), '<div>mbot sphero</div>', 'utf8');
  const article = path.join(pages, 'mblock-depannage-codes-erreurs-mbot-arduino.mdx');
  fs.writeFileSync(article, 'Shelly aide au depannage mbot arduino', 'utf8');
  const { marques, textePages } = scannerCitationsSite(tmp, ['shelly', 'makeblock']);
  assert.equal(marques.has('shelly'), true);
  assert.equal(marques.get('shelly')?.some((p) => p.includes('mblock-depannage')), true);
  assert.equal(marques.get('makeblock')?.includes('src/pages/black-friday.astro'), undefined);
  assert.equal(textePages.has('src/pages/codes-promo.astro'), false);
  fs.writeFileSync(path.join(pages, 'deals.astro'), '<div>makeblock mbot</div>', 'utf8');
  fs.writeFileSync(path.join(pages, 'gutscheine.astro'), '<div>shelly thermostat</div>', 'utf8');
  const scanPromoEtr = scannerCitationsSite(tmp, ['makeblock', 'shelly']);
  assert.equal(scanPromoEtr.textePages.has('src/pages/deals.astro'), false);
  assert.equal(scanPromoEtr.textePages.has('src/pages/gutscheine.astro'), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('relecture v4 : exclusions robot_educatif, saunajardin, tier 1 kits', () => {
  const site = 'robot-educatif';
  const non = (nom, prix) => evaluerPertinenceSite(nom, prix, site, concerneLeSite);
  assert.equal(non('KitchenAid robot da cucina multicuocere', 399).retenu, false);
  assert.equal(non('Piano numérique 88 touches avec pied', 450).retenu, false);
  assert.equal(non('OWO gaming starter kit RGB', 59).retenu, false);
  assert.equal(non('MOVA Rasenmähroboter L800', 899).retenu, false);
  assert.equal(non('PONGBOT Tischtennis Robot Training', 199).retenu, false);
  assert.equal(non('Alesis Harmony 88 - Kit piano numérique', 320).retenu, false);
  assert.equal(evaluerPertinenceSite('Saunatür Glas 80 cm', 890, 'saunajardin').retenu, false);
  assert.equal(evaluerPertinenceSite('Kit electronique piano DIY', 45, site, concerneLeSite).retenu, false);
});

test('relecture v5 : imprimantes 3D ELEGOO hors robot_educatif', () => {
  const site = 'robot-educatif';
  const non = (nom, prix) => evaluerPertinenceSite(nom, prix, site, concerneLeSite);
  assert.equal(non('ELEGOO Centauri Carbon', 329).retenu, false);
  assert.equal(non('ELEGOO Mars 5 Ultra Resina Nivelación Automática', 299).retenu, false);
});

test('citations v5 : LinkedGo pas produit-cite avec URL racine Shelly', () => {
  const mk = (nom, marque, extra = {}) => ({
    id: '1:lg',
    mid: '1',
    marque,
    nom,
    pageProduit: 'https://www.shelly.com/fr/linkedgo-smart-hvac-thermostat',
    lienAffilie: 'https://www.awin1.com/x',
    image: null,
    prix: 89,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle: false,
    pertinence: evaluerPertinenceSite(nom, 89, 'robot-educatif', concerneLeSite),
    boutiqueEtrangere: false,
    avertissementMarche: null,
    ...extra,
  });
  const pageHa = 'src/pages/home-assistant-raspberry-pi-5-installation.mdx';
  const citations = {
    urls: new Map([['https://www.shelly.com', [pageHa]]]),
    marques: new Map([['shelly', [pageHa]]]),
    mids: new Map(),
    textePages: new Map([[pageHa, 'installation home assistant raspberry pi 5 shelly domotique']]),
    domaines: new Map(),
  };
  const config = {
    maxProduits: 10,
    maxParMarque: 4,
    epingles: new Set(),
    exclus: new Set(),
    marquesExclues: new Set(),
  };
  const thermostat = mk('LinkedGo Smart HVAC thermostat', 'Shelly FR');
  const { retenus } = selectionnerPhares([thermostat], config, citations, 'robot-educatif', concerneLeSite);
  assert.equal(retenus.length, 1);
  assert.notEqual(retenus[0].raison.type, 'produit-cite');
  assert.equal(retenus[0].raison.type, 'marque-citee');
});

test('citations : produit-cite vs marque-citee vs theme', () => {
  const mk = (nom, marque, extra = {}) => ({
    id: '1:x',
    mid: '1',
    marque,
    nom,
    pageProduit: 'https://boutique.fr/produit/generic',
    lienAffilie: 'https://www.awin1.com/x',
    image: null,
    prix: 200,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle: false,
    pertinence: evaluerPertinenceSite(nom, 200, 'robot-educatif', concerneLeSite),
    boutiqueEtrangere: false,
    avertissementMarche: null,
    ...extra,
  });
  const citations = {
    urls: new Map(),
    marques: new Map([['shelly', ['src/pages/mblock-depannage-codes-erreurs-mbot-arduino.mdx']]]),
    mids: new Map(),
    textePages: new Map([
      ['src/pages/mblock-depannage-codes-erreurs-mbot-arduino.mdx', 'shelly mbot depannage'],
    ]),
    domaines: new Map(),
  };
  const config = {
    maxProduits: 10,
    maxParMarque: 4,
    epingles: new Set(),
    exclus: new Set(),
    marquesExclues: new Set(),
  };
  const thermostat = mk('LinkedGo Smart HVAC thermostat WiFi', 'Shelly FR');
  const { retenus } = selectionnerPhares([thermostat], config, citations, 'robot-educatif', concerneLeSite);
  assert.equal(retenus.length, 1);
  assert.notEqual(retenus[0].raison.type, 'produit-cite');
  assert.ok(['theme', 'marque-citee'].includes(retenus[0].raison.type));
});

test('marque-citee quand la marque du produit est sur un article', () => {
  const candidat = {
    id: '1:x',
    mid: '1',
    marque: 'Shelly',
    nom: 'Shelly Plus H&T capteur domotique',
    pageProduit: 'https://boutique.fr/shelly',
    lienAffilie: 'https://www.awin1.com/x',
    image: null,
    prix: 49,
    devise: 'EUR',
    motifPrix: null,
    dateReleve: '2026-12-23',
    langue: 'fr',
    epingle: false,
    pertinence: { retenu: true, tier: 2, categorie: 'domotique' },
    boutiqueEtrangere: false,
    avertissementMarche: null,
  };
  const citations = {
    urls: new Map(),
    marques: new Map([['shelly', ['src/pages/article-shelly.mdx']]]),
    mids: new Map(),
    textePages: new Map([['src/pages/article-shelly.mdx', 'shelly domotique']]),
    domaines: new Map(),
  };
  const config = {
    maxProduits: 5,
    maxParMarque: 4,
    epingles: new Set(),
    exclus: new Set(),
    marquesExclues: new Set(),
  };
  const { retenus } = selectionnerPhares([candidat], config, citations, 'robot-educatif', concerneLeSite);
  assert.equal(retenus[0].raison.type, 'marque-citee');
});

test('detecterMarcheBoutique et dedup FR', () => {
  const fr = detecterMarcheBoutique({
    pageProduit: 'https://www.3djake.fr/foo',
    nom: 'Filament PLA noir',
    marque: '3DJake FR',
    langue: 'fr',
  });
  assert.equal(fr.boutiqueEtrangere, false);
  const de = detecterMarcheBoutique({
    pageProduit: 'https://www.3djake.de/foo',
    nom: 'Filament PLA für Drucker',
    marque: '3D Jake DE',
    langue: 'de',
  });
  assert.equal(de.boutiqueEtrangere, true);
  assert.match(de.avertissementMarche, /étrangère/);

  const geekbuying = detecterMarcheBoutique({
    pageProduit: 'https://www.geekbuying.com/item',
    nom: 'Raspberry Pi 4 kit éducatif',
    marque: 'Geekbuying DE',
    langue: 'fr',
  });
  assert.equal(geekbuying.boutiqueEtrangere, true);

  const maxizoo = detecterMarcheBoutique({
    pageProduit: 'https://www.maxizoo.be/produit',
    nom: 'Croquettes chien',
    marque: 'Maxi Zoo BE',
    langue: 'fr',
  });
  assert.equal(maxizoo.boutiqueEtrangere, true);
  assert.match(maxizoo.avertissementMarche, /étrangère/);

  const nom = 'ELEGOO Neptune 4 Pro';
  const a = cleDeduplication('1', '3DJake FR', nom, 'https://3djake.fr/p');
  const b = cleDeduplication('2', '3D Jake DE', nom, 'https://3djake.de/p');
  assert.equal(a, b);
  assert.equal(familleMarque('3DJake FR'), familleMarque('3D Jake DE'));

  const sovolFr = cleDeduplication('1', '3DJake FR', 'Sovol SV08 - 1 pcs', 'https://3djake.fr/p');
  const sovolDe = cleDeduplication('2', '3D Jake DE', 'Sovol SV08 - 1 Stk', 'https://3djake.de/p');
  assert.equal(sovolFr, sovolDe);

  const maxizooFrPath = detecterMarcheBoutique({
    pageProduit: 'https://www.maxizoo.be/fr/chien/croquettes',
    nom: 'Croquettes chien',
    marque: 'Maxi Zoo BE',
    langue: 'fr',
  });
  assert.equal(maxizooFrPath.boutiqueEtrangere, true);
});

test('profilSite : maxSecondaire robot_educatif', () => {
  assert.equal(profilSite('robot-educatif').maxSecondaire, 10);
});

test('public/produits-phares.json généré : schéma et règles', () => {
  const fichier = path.join(ROOT, 'public/produits-phares.json');
  if (!fs.existsSync(fichier)) {
    return;
  }
  const data = JSON.parse(fs.readFileSync(fichier, 'utf8'));
  assert.equal(data.version, 1);
  assert.equal(data.amazonExclu, true);
  assert.equal(data.awinaffid, '3126073');
  assert.ok(data.statistiques);
  for (const p of data.produits) {
    assert.match(p.lienAffilie, /^https:\/\/www\.awin1\.com\//);
    assert.match(p.lienAffilie, /awinaffid=3126073/);
    assert.equal('reference' in p, false);
    assert.equal('ecart' in p, false);
    assert.equal('ratio' in p, false);
    assert.equal('ancien' in p, false);
    assert.ok(!p.lienAffilie.includes('amazon'));
    assert.ok(p.raison?.type);
  if ('boutiqueEtrangere' in p) assert.equal(typeof p.boutiqueEtrangere, 'boolean');
  }
  const geekom = data.produits.find((p) => p.mid === '97677');
  if (geekom && geekom.devise === 'USD') {
    assert.equal(geekom.prix, null);
    assert.ok(geekom.motifPrix);
  }
});