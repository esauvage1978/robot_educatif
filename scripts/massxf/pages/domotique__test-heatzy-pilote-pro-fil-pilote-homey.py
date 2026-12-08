#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Surcharge dist : test Heatzy Pilote Pro (FR) au format catalogue des tests domotique.
Restructure sans réécrire (aucun texte, prix, date, note ou lien ajouté) :
 - « Déballage » : les 3 photos deviennent le bloc A13 « Dans la boîte » (vignette + légende) ;
 - « L’installation, radiateur par radiateur » : la liste numérotée devient le bloc A15 « Installation en N étapes » ;
 - « Mon avis après l’installation » : « Ce qui m’a plu » / « À savoir » en deux cartes (coches vertes / encadré rouge, comme A13) ;
 - FAQ enfermée dans une carte prose -> bloc A17 (massxf.faq_html), comme sur les autres pages.
Les doublons accordéon des « 4 points » et Cultura sont traités par catalog_fix_postbuild.py (lancé après)."""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
MASSXF = os.environ.get('MASSXF_DIR') or os.path.dirname(HERE)
sys.path.insert(0, os.path.join(MASSXF, 'vendor')); sys.path.insert(0, MASSXF)
import massxf as M  # noqa: E402
from bs4 import BeautifulSoup  # noqa: E402

def card_after(s, h2_id):
    i = s.find('id="%s"' % h2_id); assert i > 0, h2_id
    return M.span(s, s.find('<div class="gt-prose', i))

def cap(fig):
    c = M.txt(fig.figcaption); return re.sub(r'\s*Photo\s*:\s*Emmanuel Sauvage\s*$', '', c), c

def apply(html_path):
    s = open(html_path, encoding='utf-8', newline='').read(); s0 = s
    if 'id="hz-fix"' in s: print('heatzy : déjà fait'); return
    # ---- A13 Dans la boîte
    a, b = card_after(s, 'déballage--un-module-déjà-câblé')
    soup = BeautifulSoup(s[a:b], 'html.parser'); d = soup.div
    figs = d.find_all('figure'); assert len(figs) == 3, len(figs)
    p = d.find('p', recursive=False)
    items = ''.join('<div class="inbox-i"><img src="%s" alt="%s" loading="lazy" decoding="async" width="%s" height="%s"><b>%s</b></div>'
                    % (f.img['src'], M.E(f.img['alt']), f.img.get('width', ''), f.img.get('height', ''), M.E(cap(f)[0])) for f in figs)
    assert all(cap(f)[0] != cap(f)[1] for f in figs)   # légendes toutes « … Photo : Emmanuel Sauvage »
    new = (s[a:s.find('>', a) + 1] + str(p) + '<div class="rx rxm-wide"><div class="inbox rxm-inbox">' + items + '</div></div>'
           + '<p class="when">Photos : Emmanuel Sauvage</p></div>')
    s = s[:a] + new + s[b:]
    # ---- A15 étapes
    a, b = card_after(s, 'linstallation-radiateur-par-radiateur')
    body = s[a:b]
    o0 = body.find('<ol>'); o1 = body.find('</ol>') + 5
    lis = re.findall(r'<li>(.*?)</li>', body[o0:o1], re.S); assert len(lis) == 5
    steps = ''
    for n, li in enumerate(lis, 1):
        m = re.match(r'<strong>(.*?)</strong>\s*(.*)$', li, re.S)
        if m:
            rest = m.group(2).lstrip(' :').strip()
            steps += '<div class="step"><div class="step-h"><span class="n">%d</span><b>%s</b></div><ul class="checks"><li>%s</li></ul></div>' % (n, m.group(1), rest[:1].upper() + rest[1:])
        elif re.match(r'Raccrocher le radiateur, ', li):   # étape 5 sans <strong> : titre = 1re action, la suite en consigne
            rest = li[len('Raccrocher le radiateur, '):]
            steps += '<div class="step"><div class="step-h"><span class="n">%d</span><b>Raccrocher le radiateur</b></div><ul class="checks"><li>%s</li></ul></div>' % (n, rest[:1].upper() + rest[1:])
        else:
            steps += '<div class="step"><div class="step-h"><span class="n">%d</span><b>%s</b></div></div>' % (n, li)
    s = s[:a] + body[:o0] + '<div class="rx rxm-wide"><div class="steps rxm-steps5">' + steps + '</div></div>' + body[o1:] + s[b:]
    # ---- avis : deux cartes
    a, b = card_after(s, 'mon-avis-après-linstallation')
    body = s[a:b]
    m = re.search(r'<p><strong>(Ce qui m’a plu)</strong></p>\s*<ul>(.*?)</ul>\s*<p><strong>(À savoir)</strong></p>\s*<ul>(.*?)</ul>\s*</div>$', body, re.S); assert m
    new = ('<div class="rx rxm-wide"><div class="boxes rxm-avis"><div class="card"><h3 class="rx-h3">%s</h3><ul class="checks">%s</ul></div>'
           '<div class="card"><h3 class="rx-h3">%s</h3><div class="warn-r"><svg aria-hidden="true"><use href="#rxc-i-warn"/></svg><ul class="dots r">%s</ul></div></div></div></div>'
           % (m.group(1), m.group(2).strip(), m.group(3), m.group(4).strip()))
    s = s[:a] + new + s[b:]
    # ---- A17 FAQ
    m = re.search(r'<div class="gt-prose prose rx-prose rxm-card"><section aria-labelledby="gt-faq-title" class="gt-faq">', s); assert m
    a, b = M.span(s, m.start()); sa, sb = M.span(s, s.find('<section', m.start()))
    assert s[sb:b] == '</div>'
    sec = BeautifulSoup(s[sa:sb], 'html.parser').section
    lst = sec.select_one('div.gt-faq__list'); h = sec.h2
    assert [c.name for c in sec.find_all(recursive=False)] == ['h2', 'div'] and all(c.name == 'details' for c in lst.find_all(recursive=False))
    # même sortie que massxf.faq_html (bloc A17)
    f = ('<section class="gt-faq rxm-faq"><div class="rx rxm-h">' + M.st(M.E(M.txt(h)), 'ti-chat', 'fq', h.get('id', ''))
         + '</div><div class="gt-faq__list">' + ''.join(M.strip_cid(str(d)) for d in lst.find_all('details', recursive=False)) + '</div></section>')
    s = s[:a] + f + s[b:]
    css = ('<style id="hz-fix">.catalog-pilot .rx .steps.rxm-steps5{grid-template-columns:repeat(3,minmax(0,1fr));width:100%}@media (max-width:560px){.catalog-pilot .rx .steps.rxm-steps5{grid-template-columns:1fr}}'
           '.rx .steps.rxm-steps5 .step:not(:last-child)::after{display:none}'
           '.catalog-pilot .gt-prose .rx.rxm-wide{max-width:none!important}.rx .rxm-inbox{margin:16px 0 6px}'
           '.catalog-pilot .gt-prose .rx .rxm-inbox .inbox-i img{width:110px!important;height:84px!important;max-width:none!important;object-fit:cover;margin:0!important;border-radius:12px!important;box-shadow:none!important;border:0!important}'
           '.catalog-pilot .gt-prose .rx .rxm-inbox .inbox-i{margin:0}.rx .rxm-avis .rx-h3{margin-top:0}.rx .rxm-avis .warn-r{font-size:.92rem}'
           '.rx .rxm-avis .warn-r svg{color:var(--red)}</style>')
    s = s.replace('</head>', css + '</head>', 1)
    lost = set(M.values(s0)) - set(M.values(s)); assert not lost, lost
    open(html_path, 'w', encoding='utf-8', newline='').write(s)
    print('page heatzy OK')
