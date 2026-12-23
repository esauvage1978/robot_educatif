#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Postbuild massxf (idempotent) : nettoyage saison Cultura « noel » (bandeaux retirés par catalog_fix_postbuild.py).
Le logo officiel et les fiches rxm-prod sont rendus nativement par Astro (plus de patch d'en-tête ici).
Usage : python3 scripts/massxf/header_cultura_postbuild.py dist
Echoue (exit 1) si un invariant saute. Ne touche ni prix, ni dates, ni liens /go/."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(HERE)), 'dist')
NOEL = re.compile(r'<div class="cultura-season cultura-season--noel"[^>]*>.*?</div>', re.S)
SCRIPT = re.compile(r'<script>\s*\(function \(\) \{\s*function culturaSeason\(\).*?\}\)\(\);\s*</script>', re.S)
n_c = 0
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
        if s != s0:
            open(p, 'w', encoding='utf-8', newline='').write(s)
print('header_cultura_postbuild : Cultura %d pages' % (n_c,))