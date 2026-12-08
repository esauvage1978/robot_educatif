#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Remplace rh--visual par hero2 sur l'accueil FR uniquement."""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist')
idx = os.path.join(dist, 'index.html')
if not os.path.isfile(idx):
    print('hero2_home: skip (pas index.html)')
    raise SystemExit(0)

s = open(idx, encoding='utf-8').read()
if 'class="hero2"' in s or "class='hero2'" in s:
    print('hero2_home: déjà hero2')
    raise SystemExit(0)
if 'rh rh--visual' not in s:
    raise SystemExit('hero2_home: section rh--visual absente')

if '/rxm/rxm-fx-v1.css' not in s:
    link = '<link rel="stylesheet" href="/rxm/rxm-fx-v1.css">'
    if '<link rel="stylesheet" href="/rxm/rxm-v1.css">' in s:
        s = s.replace('<link rel="stylesheet" href="/rxm/rxm-v1.css">', '<link rel="stylesheet" href="/rxm/rxm-v1.css">' + link, 1)
    else:
        s = s.replace('</head>', link + '</head>', 1)

if 'family=Poppins' not in s:
    s = re.sub(
        r'(fonts\.googleapis\.com/css2\?[^"\']+)',
        lambda m: m.group(1) + '&family=Poppins:wght@600;700;800' if 'Poppins' not in m.group(1) else m.group(1),
        s,
        count=1,
    )

m = re.search(
    r'<section[^>]*class="rh rh--visual"[^>]*aria-labelledby="rh-title"[^>]*>.*?</section>',
    s,
    re.S,
)
if not m:
    m = re.search(
        r'<section[^>]*aria-labelledby="rh-title"[^>]*class="rh rh--visual"[^>]*>.*?</section>',
        s,
        re.S,
    )
if not m:
    raise SystemExit('hero2_home: bloc rh introuvable')
blk = m.group(0)
h1 = re.search(r'<h1[^>]*id="rh-title"[^>]*>(.*?)</h1>', blk, re.S)
lead = re.search(r'<p class="rh__lead"[^>]*>(.*?)</p>', blk, re.S)
title = h1.group(1).strip() if h1 else ''
lead_txt = lead.group(1).strip() if lead else ''

hero = (
    '<section class="hero2 rx" aria-labelledby="rh-title">'
    '<div class="hero2__layer" aria-hidden="true">'
    '<img class="hero2__house" src="/rxm/hero2/house.webp" alt="" width="520" height="320" loading="eager" decoding="async">'
    '<img class="hero2__car" src="/rxm/hero2/car.webp" alt="" width="280" height="180" loading="lazy" decoding="async">'
    '<img class="hero2__mascot" src="/rxm/hero2/mascot.webp" alt="" width="240" height="240" loading="lazy" decoding="async">'
    '</div>'
    '<div class="hero2__inner">'
    '<p class="hero2__kicker">Version 2</p>'
    f'<h1 id="rh-title">{title}</h1>'
    f'<p class="hero2__lead">{lead_txt}</p>'
    '<a class="hero2__cta" href="#par-age">Découvrir les guides</a>'
    '</div></section>'
)
s = s.replace(blk, hero, 1)
open(idx, 'w', encoding='utf-8', newline='').write(s)
print('hero2_home: OK', idx)