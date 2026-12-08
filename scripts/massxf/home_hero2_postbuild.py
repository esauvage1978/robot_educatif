#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Postbuild massxf (idempotent) : hero A3 « Version 2 · nouvelle référence » sur l'accueil FR (dist/index.html).
Remplace div.rh__banner (hero rh--visual) par le hero2 du catalogue (sec6/cat/a03.html, catalogue-blocs/src/hero2.part).
Textes : ceux de la maquette validée, FR uniquement (les panneaux « Robotique éducative » / « Domotique & maison connectée »
n'existent qu'en français ; PR 145 ne traduit que la colonne de gauche => les autres langues gardent leur hero).
Bouton « Voir la vidéo (1 min) » : NON affiché, règle du catalogue A3 (« bouton vidéo masqué tant que la vidéo n'existe pas »).
Assets : assets/hero2/{house,car,mascot}.webp copiés dans dist/rxm/hero2/ par postbuild.mjs.
Usage : python3 scripts/massxf/home_hero2_postbuild.py dist"""
import os, sys
HERE = os.environ.get('MASSXF_DIR') or os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'vendor')); sys.path.insert(0, HERE)
import massxf as M  # noqa: E402

CTA_GUIDES = '#par-age'   # destination réelle de l'accueil (« Voir les guides par âge » du hero actuel)
POPPINS_OLD = 'family=Montserrat:wght@800;900&amp;display=swap'
POPPINS_NEW = 'family=Poppins:wght@500;600;700;800&amp;family=Montserrat:wght@800;900&amp;display=swap'
HERO2 = ('<div class="rx rxm-hero2"><div class="hero2" role="region" aria-label="Robotique éducative et domotique"><div class="h2-in">'
 '<div class="h2-bg h2-violet"></div><div class="h2-bg h2-teal"></div>'
 '<img class="h2-house" src="/rxm/hero2/house.webp" alt="" width="461" height="280" fetchpriority="high" decoding="async">'
 '<svg class="h2-edge" viewBox="0 0 1536 280" preserveAspectRatio="none" aria-hidden="true"><defs>'
 '<linearGradient id="h2e1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a4ff" stop-opacity=".15"/><stop offset=".75" stop-color="#d9c8ff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>'
 '<linearGradient id="h2e2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9eeaff" stop-opacity=".35"/><stop offset=".7" stop-color="#7ff6e6" stop-opacity=".7"/><stop offset="1" stop-color="#7ffff0" stop-opacity="1"/></linearGradient>'
 '</defs><path d="M580 0 L483 280" stroke="url(#h2e1)" stroke-width="2.2" fill="none"/><path d="M987 0 L890 280" stroke="url(#h2e2)" stroke-width="2.6" fill="none"/></svg>'
 '<div class="h2-l"><h1 id="rh-title">Apprendre à programmer.<br>Créer sans limites.<br><span class="m">Connecter son quotidien.</span></h1>'
 '<p>Le site de référence pour la <b>robotique éducative</b>, <br>la programmation, la domotique et les projets Maker.</p>'
 '<div class="h2-cta"><a class="b1" href="%s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3"/><path d="M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3"/><path d="M14 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>Découvrir les guides</a></div></div>'
 '<div class="h2-t h2-robo"><svg class="h2-ic" viewBox="0 0 52 52" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="17" width="34" height="27" rx="9"/><path d="M26 17V9"/><path d="M3.5 28v8M48.5 28v8"/></g><circle cx="26" cy="6.5" r="3.4" fill="#fff"/><circle cx="19" cy="29.5" r="3" fill="#fff"/><circle cx="33" cy="29.5" r="3" fill="#fff"/><path d="M20 36.4q6 4.2 12 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>'
 '<h2>Robotique <br>éducative</h2><p>Des robots pour <br>apprendre, dès 4 ans.</p></div>'
 '<div class="h2-t h2-dom"><svg class="h2-ic h2-glow" viewBox="0 0 52 52" aria-hidden="true"><g fill="none" stroke="#2ef2cf" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 25 26 6l21 19"/><path d="M11 20v24h30V20"/><path d="M21 44V30h10v14"/></g></svg>'
 '<h2>Domotique <br>&amp; maison connectée</h2><p>Automatisez, mesurez <br>et pilotez votre maison.</p></div>'
 '<img class="h2-car" src="/rxm/hero2/car.webp" alt="Robot éducatif mBot2 sur socle" width="255" height="136" decoding="async">'
 '<span class="h2-ball" aria-hidden="true"></span>'
 '<img class="h2-bot" src="/rxm/hero2/mascot.webp" alt="B0T, la mascotte de ROBOT éducatif, fait un pouce levé" width="270" height="276" decoding="async">'
 '<svg class="h2-rays" viewBox="0 0 60 50" aria-hidden="true"><g stroke="#ffd23a" stroke-width="5.6" stroke-linecap="round" fill="none"><path d="M8 4 13 20"/><path d="M26 18 42 26"/><path d="M24 36 40 40"/></g></svg>'
 '<svg class="h2-iot" viewBox="0 0 1536 280" preserveAspectRatio="none" aria-hidden="true"><g class="glow" fill="none" stroke="#5ff7da" stroke-width="2.6" stroke-linecap="round"><path d="M1319 141 1356 117.5"/><path d="M1387 126 1407 174"/><circle cx="1377.5" cy="101" r="26" fill="#05283a" fill-opacity=".82"/><circle cx="1300" cy="152.5" r="21" fill="#05283a" fill-opacity=".82"/></g>'
 '<g fill="none" stroke="#f2fffd" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1371 105c0-3.5-4.5-5.5-4.5-10.5a11 11 0 0 1 22 0c0 5-4.5 7-4.5 10.5Z"/><path d="M1372 109h11M1374 112.5h7"/><path d="M1377.5 80v4M1366 84l3 3M1389 84l-3 3M1360 95h4M1391 95h4" stroke-width="2"/><path d="M1296.5 160.5v-17a3.5 3.5 0 0 1 7 0v17a6.2 6.2 0 1 1-7 0Z"/><circle cx="1300" cy="163.5" r="3" fill="#f2fffd"/><path d="M1308 142h3M1308 147h2" stroke-width="1.8"/></g></svg>'
 '</div></div></div>') % CTA_GUIDES
FX_LINK = '<link rel="stylesheet" href="/rxm/rxm-fx-v1.css">'

def apply(p):
    s = open(p, encoding='utf-8', newline='').read(); s0 = s
    if 'class="rxm-hero2"' in s or 'class="rx rxm-hero2"' in s: return False
    i = s.find('<div class="rh__banner"')
    assert i >= 0, 'accueil : div.rh__banner introuvable'
    a, b = M.span(s, i)
    s = s[:a] + HERO2 + s[b:]
    s = s.replace('<section class="rh rh--visual"', '<section class="rh rh--visual rh--hero2"', 1)
    if 'family=Poppins' not in s: s = s.replace(POPPINS_OLD, POPPINS_NEW, 1)
    if FX_LINK not in s:
        k = s.find('</head>'); s = s[:k] + FX_LINK + s[k:]
    assert s.count('id="rh-title"') == 1 and s.count('<h1') == 1
    open(p, 'w', encoding='utf-8', newline='').write(s)
    return s != s0

if __name__ == '__main__':
    dist = sys.argv[1]
    print('home_hero2_postbuild :', 'accueil FR modifié' if apply(os.path.join(dist, 'index.html')) else 'déjà au format hero2')
