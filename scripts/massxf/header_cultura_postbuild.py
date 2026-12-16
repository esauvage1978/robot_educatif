#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Postbuild massxf (option B, idempotent) : en-tête A2 (logo officiel) sur toutes les pages + nettoyage saison Cultura « noel » (bandeaux Cultura retirés par catalog_fix_postbuild.py).
Usage : python3 scripts/massxf/header_cultura_postbuild.py dist
A placer dans scripts/massxf/, avec assets/logo-official.svg et assets/rxm-hd-v1.css (copié ensuite dans dist/rxm/).
Echoue (exit 1) si un invariant saute. Ne touche ni prix, ni dates, ni liens /go/."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(HERE)), 'dist')
SVG = open(os.path.join(HERE, 'assets', 'logo-official.svg'), encoding='utf-8').read().strip()
CSS_LINK = '<link rel="stylesheet" href="/rxm/rxm-hd-v1.css">'
RXM_LINK = '<link rel="stylesheet" href="/rxm/rxm-v1.css">'
BRAND = re.compile(r'<a class="brand" href="([^"]*)"([^>]*)>(.*?)</a>', re.S)
TAG = re.compile(r'<small class="brand-tagline"([^>]*)>(.*?)</small>', re.S)
HEADER_TAGLINE = re.compile(r'<small class="brand-tagline[^"]*"[^>]*>.*?</small>', re.S)
NOEL = re.compile(r'<div class="cultura-season cultura-season--noel"[^>]*>.*?</div>', re.S)
SCRIPT = re.compile(r'<script>\s*\(function \(\) \{\s*function culturaSeason\(\).*?\}\)\(\);\s*</script>', re.S)
n_h = n_c = 0
for root, _, files in os.walk(dist):
    if os.path.relpath(root, dist).split(os.sep)[0] == 'rxm':
        continue
    for fn in files:
        if fn != 'index.html':
            continue
        p = os.path.join(root, fn)
        s = open(p, encoding='utf-8', newline='').read(); s0 = s
        # --- Cultura : retirer la saison « noel », afficher « ludo », neutraliser le JS
        if 'cultura-season' in s:
            s = NOEL.sub('', s)
            # PR 148 (08/12/2026) : plus de bandeau Cultura -> on ne réaffiche plus « ludo » (catalog_fix_postbuild retire le bloc)
            s = SCRIPT.sub('', s)
            assert 'culturaSeason' not in s and 'cultura-season--noel' not in s, p
            n_c += 1
        # --- En-tête : remplace l'ancien a.brand (pages pilotes déjà au nouveau format : ignorées)
        j = s.find('<header class="site-header"')
        if j >= 0:
            h_end = s.find('</header>', j)
            if h_end > j:
                head_chunk = s[j:h_end]
                stripped = HEADER_TAGLINE.sub('', head_chunk)
                if stripped != head_chunk:
                    s = s[:j] + stripped + s[h_end:]
            m = BRAND.search(s, j)
            if m and m.start() < s.find('</header>', j):
                href, attrs, inner = m.groups()
                if 'brand--logo-official' in inner:
                    pass
                else:
                    mc = re.search(r' data-astro-cid-[a-z0-9]+=""', attrs)
                    cid = mc.group(0) if mc else ''
                    new = ('<a class="brand brand--logo-official" href="%s"%s>%s'
                           '<span class="visually-hidden"%s>ROBOT éducatif</span></a>') % (href, cid, SVG, cid)
                    s = s[:m.start()] + new + s[m.end():]
                    if RXM_LINK in s:
                        s = s.replace(RXM_LINK, RXM_LINK + CSS_LINK, 1)
                    else:
                        k = s.find('</head>'); s = s[:k] + CSS_LINK + s[k:]
                    n_h += 1
        if s != s0:
            open(p, 'w', encoding='utf-8', newline='').write(s)
print('header_cultura_postbuild : en-tête %d pages, Cultura %d pages' % (n_h, n_c))