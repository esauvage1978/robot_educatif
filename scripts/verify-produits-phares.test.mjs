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
  estAccessoire,
  familleMarque,
  genererProduitsPhares,
  lireConfigProduitsPhares,
  lireHistoriqueStream,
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
    domaines: new Map([['boutique.fr', ['src/pages/test.astro']]]),
    marques: new Map(),
    mids: new Map(),
  };
  const candidats = [
    mk('700:n1', 'Narwal FR', 'Aspirateur robot Narwal programmable alpha'),
    mk('700:n2', 'Narwal IT', 'Aspirateur robot Narwal programmable beta'),
    mk('700:n3', 'Narwal DE', 'Aspirateur robot Narwal programmable gamma'),
  ];
  const { retenus } = selectionnerPhares(candidats, config, citations, concerneLeSite, () => false);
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
  const citations = { domaines: new Map(), marques: new Map(), mids: new Map() };

  const candidats = [
    mk('900:pin', 'acme', 'Robot programmable éducatif alpha', true),
    mk('900:a1', 'acme', 'Robot programmable éducatif beta'),
    mk('900:a2', 'acme', 'Capteur robot éducatif gamma'),
    mk('900:a3', 'acme', 'Domotique programmable delta'),
    mk('800:b1', 'bravo', 'Aspirateur robot lidar'),
    mk('800:b2', 'bravo', 'Aspirateur robot 2'),
    mk('800:b3', 'bravo', 'Aspirateur robot 3'),
  ];
  for (const c of candidats) {
    if (!c.epingle) {
      c.nom = c.nom.includes('programmable') || c.nom.includes('lidar') ? c.nom : c.nom;
    }
  }

  const horsTheme = () => false;
  const run = () =>
    selectionnerPhares(candidats, config, citations, concerneLeSite, horsTheme).retenus.map((p) => p.id);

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
  }
  const geekom = data.produits.find((p) => p.mid === '97677');
  if (geekom && geekom.devise === 'USD') {
    assert.equal(geekom.prix, null);
    assert.ok(geekom.motifPrix);
  }
});