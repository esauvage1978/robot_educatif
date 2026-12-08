#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Surcharge dist : page « Meilleur robot programmable enfant 2026 » au format catalogue (comme la page 12 ans).
Restructure sans réécrire : aucun prix, date, texte ou lien créé. Lancée par run_page_overrides.py AVANT catalog_fix_postbuild.py,
qui convertit ensuite le comparatif (B1), la conclusion (rxm-concl), retire Cultura et corrige le lien « fiche Amazon mBot2 ».
 1. « Notre choix » (gsc-pick-compact, 3 product-box) -> cartes produit catalogue A12 (massxf.product_card).
 2. « 2. Les trois critères » (3 × h3 + p) -> cartes gt-points (même gabarit que les guides par âge).
 3. « Choix rapide selon l'âge » (tableau Tranche / Kit / Pourquoi) -> recommandations par profil (h3 + p), le kit renvoyant
    (nom du kit) vers SA fiche Amazon déjà présente sur la page (liens /go/ vérifiés : Botley B083T58PKM, mBot B07XR98YYQ,
    mBot2 B0919F9CKS, ELEGOO V4.0 B078Y9RYM2)."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
MASSXF = os.environ.get('MASSXF_DIR') or os.path.dirname(HERE)
sys.path.insert(0, os.path.join(MASSXF, 'vendor')); sys.path.insert(0, MASSXF)
import massxf as M  # noqa: E402
from bs4 import BeautifulSoup  # noqa: E402

GO = {'Botley 2.0': '/go/az-fr-a7f91aab25/', 'mBot': '/go/az-fr-1d10774f85/', 'mBot2': '/go/az-fr-1aa86e758c/', 'ELEGOO Robot Car': '/go/az-fr-501904de2c/'}
ICONS = {   # pictos des cartes gt-points déjà utilisés sur le site
 'bulb': '<path d="M9 18h6M10 21h4"></path><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"></path>',
 'puzzle': '<path d="M10 4h4v2.5a1.5 1.5 0 1 0 3 0V4h3v6h-2.5a1.5 1.5 0 1 0 0 3H20v7h-6v-2.5a1.5 1.5 0 1 0-3 0V20H4v-7h2.5a1.5 1.5 0 1 0 0-3H4V4z"></path>',
 'battery': '<rect height="10" rx="2" width="16" x="3" y="7"></rect><path d="M21 10.5v3M7 10v4M10.5 10v4"></path>'}
def icon(k):
    return ('<span class="gt-point__icon"><svg aria-hidden="true" class="guide-icon" fill="none" focusable="false" height="26" stroke="currentColor" '
            'stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewbox="0 0 24 24" width="26">%s</svg></span>' % ICONS[k])

def prose_after(s, h2_id):
    """(a, b) de la carte prose qui suit le titre st #h2_id."""
    i = s.find('id="%s"' % h2_id); assert i > 0, h2_id
    j = s.find('<div class="gt-prose', i); return M.span(s, j)

def apply(html_path):
    s = open(html_path, encoding='utf-8', newline='').read(); s0 = s
    if 'name="rxm"' not in s: raise AssertionError('meilleur-robot : attendu HTML massxf')
    if 'id="mr26-fix"' in s: print('meilleur-robot : déjà fait'); return
    # ---- 1. Notre choix -> A12
    m = re.search(r'<section(?=[^>]*\bclass="gsc-pick-compact")[^>]*>', s); assert m, 'gsc-pick-compact'
    a, b = M.span(s, m.start())
    sec = BeautifulSoup(s[a:b], 'html.parser').section
    boxes = sec.select('article.product-box'); assert len(boxes) == 3, len(boxes)
    h = sec.find(['h2', 'h3'])
    cards = ''.join(M.product_card(bx, k, M.L10N['fr']) for k, bx in enumerate(boxes))
    new = ('<section class="gt-products rxm-products" id="notre-choix"><div class="rx rxm-h">' + M.st(M.E(M.txt(h)), 'ti-robot', 'v', 'notre-choix-title')
           + '</div><div class="rx rxm-prods"><div class="cmp rx-picks rxm-n3">' + cards + '</div></div></section>')
    # la section est dans la 1re carte prose : on la sort (prose avant / section / prose après)
    k = s.rfind('<div class="gt-prose', 0, a); d0, d1 = M.span(s, k); assert d0 < a < d1
    op = s[d0:s.find('>', d0) + 1]
    pre, post = s[d0 + len(op):a], s[b:d1 - 6]
    s = s[:d0] + op + pre + '</div>' + new + (op + post + '</div>' if post.strip() else '') + s[d1:]
    # ---- 2. Trois critères -> cartes
    a, b = prose_after(s, 'three-criteria')
    body = s[a:b]
    items = re.findall(r'<h3 id="([^"]+)">(.*?)</h3>\s*<p>(.*?)</p>', body, re.S); assert len(items) == 3, len(items)
    rest = re.sub(r'<h3 id="[^"]+">.*?</h3>\s*<p>.*?</p>', '', body, flags=re.S)
    assert re.sub(r'<[^>]+>|\s', '', rest) == '', 'texte hors cartes : ' + rest[:200]
    grid = ''.join('<div class="gt-point">%s<h3 class="gt-point__title" id="%s">%s</h3><p class="gt-point__text">%s</p></div>' % (icon(ic), hid, t, p)
                   for (hid, t, p), ic in zip(items, ('bulb', 'puzzle', 'battery')))
    s = s[:a] + '<div class="rx"><div class="rxm-pts"><div class="gt-points__grid">' + grid + '</div></div></div>' + s[b:]
    # ---- 3. Choix rapide selon l'âge -> recommandations par profil
    i = s.find('>Choix rapide selon l’âge</span>'); assert i > 0
    hm = re.search(r'id="([^"]+)"', s[s.rfind('<h2', 0, i):i]); a, b = prose_after(s, hm.group(1))
    body = s[a:b]
    t0 = body.find('<div class="tableau empile">'); t0, t1 = M.span(body, t0)
    rows = BeautifulSoup(body[t0:t1], 'html.parser').select('tbody tr'); assert len(rows) == 4
    recos = ''
    for r in rows:
        tr, kit, why = [M.txt(td) for td in r.find_all('td')]
        assert kit in GO, kit
        recos += ('<h3>%s : <a href="%s" target="_blank" rel="nofollow sponsored noopener" data-go="amazon">%s</a></h3><p>%s</p>'
                  % (M.E(tr), GO[kit], M.E(kit), M.E(why)))
    s = s[:a] + body[:t0] + recos + body[t1:] + s[b:]
    # ---- CSS page (bandeau « Liens affiliés » comme la page 12 ans) + sommaire
    css = ('<style id="mr26-fix">.catalog-pilot .affiliate-disclosure{background:color-mix(in oklab,var(--accent-warm) 8%,var(--surface-2));'
           'border-left:4px solid var(--accent-warm);color:rgb(var(--gray-dark));border-radius:6px;margin:0 0 1.25rem;padding:.75rem 1rem;font-size:.82rem;line-height:1.6}'
           '.catalog-pilot .affiliate-disclosure p{margin:0;padding:0;font-size:inherit;line-height:inherit}'
           '.catalog-pilot .affiliate-disclosure strong{color:rgb(var(--black));font-weight:700}</style>')
    s = s.replace('</head>', css + '</head>', 1)
    s = s.replace('<a href="#gift-tips" class=active>Conseils cadeaux</a>',
                  '<a href="#notre-choix-title" class=active>Notre choix</a><a href="#comparatif-hub-2026">Comparatif rapide</a><a href="#gift-tips">Conseils cadeaux</a>', 1)
    s = s.replace('<a href="#common-mistakes">Erreurs fréquentes</a></nav>',
                  '<a href="#common-mistakes">Erreurs fréquentes</a><a href="#%s">Choix rapide selon l’âge</a><a href="#gsc-intent-conclusion-title">Notre conclusion</a></nav>' % hm.group(1), 1)
    # contrôle : aucun prix / date / note perdu
    vb, va = M.values(s0), M.values(s)
    lost = set(vb) - set(va); assert not lost, lost
    open(html_path, 'w', encoding='utf-8', newline='').write(s)
    print('page meilleur-robot OK')
