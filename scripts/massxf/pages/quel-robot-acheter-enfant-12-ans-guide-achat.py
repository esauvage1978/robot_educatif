#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Surcharge dist page guide 12 ans (après massxf). Échoue si assertion ou perte prix/dates/notes."""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
MASSXF = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(MASSXF, 'vendor'))
sys.path.insert(0, MASSXF)

import massxf as M  # noqa: E402

URL = '/quel-robot-acheter-enfant-12-ans-guide-achat/'
CREALITY_GO = '/go/az-fr-342eb0b054/'
CREALITY_AMZ = 'https://www.amazon.fr/dp/B09WR8L93B?tag=robotedu-21'
BLOG_IMG = '../images/illustrations/robots-technologie-college-guide.webp'

PAGE_CSS = """<style id="p12-fix">
.catalog-pilot .affiliate-disclosure{background:color-mix(in oklab,var(--accent-warm) 8%,var(--surface-2));border-left:4px solid var(--accent-warm);color:rgb(var(--gray-dark));border-radius:6px;margin:0 0 1.25rem;padding:.75rem 1rem;font-size:.82rem;line-height:1.6}
.catalog-pilot .affiliate-disclosure p{margin:0;padding:0;font-size:inherit;line-height:inherit}
.catalog-pilot .affiliate-disclosure strong{color:rgb(var(--black));font-weight:700}
.catalog-pilot #cat-answer .gt-answer__ctas a{border-radius:14px;padding:12px 20px}
.catalog-pilot .rxm-concl{margin-top:2.6rem}
@media (width<=640px){.catalog-pilot .affiliate-disclosure{padding:.7rem .9rem;font-size:.8rem}}
</style>"""


def _assert_values_words(before: str, after: str, *, allow_lost_words=None):
    vb, va = M.values(before), M.values(after)
    if vb != va:
        raise AssertionError(
            'prix/dates/notes: '
            + repr({'avant_seul': list((vb - va).elements())[:20], 'apres_seul': list((va - vb).elements())[:20]})
        )
    wb, wa = M.words(before), M.words(after)
    lost = wb - wa
    if allow_lost_words:
        lost -= allow_lost_words
    if lost:
        raise AssertionError('mots perdus: ' + ' '.join(sorted(lost.elements())[:25]))


def apply(html_path: str) -> None:
    from bs4 import BeautifulSoup

    s = open(html_path, encoding='utf-8').read()
    before = s
    if 'name="rxm"' not in s and 'id="hotfix-full"' not in s:
        raise AssertionError('page 12 ans : attendu HTML déjà transformé par massxf')
    if 'id="p12-fix"' in s and 'rxm-concl-card' in s:
        return

    # ---- 1. Creality : /go/ cassé → Amazon (tolérant si déjà corrigé)
    if CREALITY_GO in s:
        n = s.count(f'href="{CREALITY_GO}"')
        # 09/12/2026 : la 2e occurrence (réponse FAQ « L'article renvoie déjà vers un … ») est supprimée, règle « aucune phrase interne ».
        assert n in (1, 2), n
        s = s.replace(
            f'<a href="{CREALITY_GO}">',
            f'<a href="{CREALITY_AMZ}" target="_blank" rel="sponsored nofollow noopener" data-go="amazon">',
        )
        assert CREALITY_GO not in s
    else:
        assert CREALITY_AMZ in s or 'B09WR8L93B' in s, 'Creality : ni /go/ ni ASIN attendu'

    # ---- 1b. Prod : pas de gt-points__list (4 cartes repliées) ; pas de 2e h2 dans #cat-answer
    m_ans = re.search(r'<section id="cat-answer">.*?</section>', s, re.S)
    if m_ans:
        block = m_ans.group(0)
        block = re.sub(
            r'<h2 class="gt-answer__title" id="gt-answer-title">La réponse en 30 secondes</h2>\s*',
            '',
            block,
            count=1,
        )
        s = s[: m_ans.start()] + block + s[m_ans.end() :]
    list_html = ''
    frm = 0
    while True:
        i = s.find('<div class="gt-points__list"', frm)
        if i < 0:
            break
        a, b = M.span(s, i)
        list_html += s[a:b]
        s = s[:a] + s[b:]
        frm = a
    list_only_words = M.words(list_html)
    assert '<div class="gt-points__list">' not in s
    assert '<h2 class="gt-answer__title"' not in s
    assert 'La réponse en 30 secondes' not in list_html
    assert 'gt-fold__label">Un langage qui servira au collège' not in s
    rest = s
    for _ in range(2):
        i = rest.find('La réponse en 30 secondes')
        assert i >= 0
        rest = rest[:i] + rest[i + len('La réponse en 30 secondes') :]
    assert 'La réponse en 30 secondes' not in rest

    # ---- 2. Conclusion → carte catalogue + titre st
    m = re.search(
        r'<section[^>]*class="[^"]*gsc-intent-conclusion[^"]*"[^>]*>.*?</section>',
        s,
        re.S,
    )
    assert m, 'section conclusion'
    sec = BeautifulSoup(m.group(0), 'html.parser')
    pb = sec.select_one('article.product-box')
    assert pb, 'product-box conclusion'
    _E, _inner, _T = M.E, M.inner, M.txt
    _badge = _T(pb.select_one('.product-badge'))
    _name = _T(pb.select_one('.product-title'))
    _im = pb.select_one('.product-stage img')
    _href = pb.select_one('.product-stage a')['href']
    _desc = _T(pb.select_one('.product-desc'))
    _meta = _T(pb.select_one('.product-meta'))
    _pros = ' · '.join(_T(li) for li in pb.select('ul.pros li'))
    _amount = _T(pb.select_one('.product-price-value'))
    _kick = _T(pb.select_one('.product-price-kicker'))
    _date = _T(pb.select_one('.product-price-date'))
    _cta = pb.select_one('.product-foot a')
    _lab = M.WS.sub(' ', _cta.get_text()).strip().rstrip('→').strip()
    card = (
        '<article class="cmp-c v rxm-concl-card"><div class="brand"><b>%s</b></div><div><h3 class="pname">%s</h3></div>'
        % (_E(_badge), _E(_name))
        + '<div class="cmp-body"><a href="%s" target="_blank" rel="nofollow sponsored noopener"><img src="%s" alt="%s" width="600" height="600" loading="lazy" decoding="async" data-nozoom></a>'
        % (M.A(_href), M.A(_im['src']), M.A(_im.get('alt', '')))
        + '<div class="feat"><div><p><strong>%s</strong></p><p>%s</p></div>'
        % (_E(_desc), _E(_meta))
        + '<div><h5>%s<span>Points forts</span></h5><p>%s</p></div></div></div>'
        % (M.ic('i-star'), _E(_pros))
        + '<div class="cmp-foot"><span class="price">%s<span><b>%s</b><small>%s</small></span></span><span class="when">%s</span>'
        % (M.ic('i-tag'), _amount, _E(_kick), _E(_date))
        + '<a class="cta v" data-go="amazon" href="%s" target="_blank" rel="sponsored nofollow noopener">%s<span>%s</span>%s</a></div></article>'
        % (M.A(_href), M.ic('i-cart'), _E(_lab), M.ic('i-cr'))
    )
    h = sec.find('h2')
    noel = sec.select_one('p.gsc-intent-noel')
    new_concl = (
        '<section class="gsc-intent-conclusion rxm-concl" aria-labelledby="gsc-intent-conclusion-title"><div class="rx rxm-h">'
        + M.st(M.E(M.txt(h)), 'ti-trophy', '', 'gsc-intent-conclusion-title')
        + '</div><div class="rx"><div class="cmp rx-one">'
        + card
        + '</div></div>'
        + (str(noel) if noel is not None else '')
        + '</section>'
    )
    s = s.replace(m.group(0), '')
    s = s.replace(
        '</div><div class="gt-prose prose rx-prose rxm-card"><section aria-labelledby="gt-faq-title"',
        '</div>' + new_concl + '<div class="gt-prose prose rx-prose rxm-card"><section aria-labelledby="gt-faq-title"',
        1,
    )
    assert 'rxm-concl' in s

    # ---- 3. FAQ A17
    m = re.search(
        r'<div class="gt-prose prose rx-prose rxm-card"><section aria-labelledby="gt-faq-title" class="gt-faq">.*?</section></div>',
        s,
        re.S,
    )
    assert m
    fs = BeautifulSoup(m.group(0), 'html.parser').select_one('section.gt-faq')
    dets = fs.select('details')
    fhh = fs.find('h2')
    fh = (
        '<section class="gt-faq rxm-faq"><div class="rx rxm-h">'
        + M.st(M.E(M.txt(fhh)), 'ti-chat', 'fq', fhh.get('id', ''))
        + '</div><div class="gt-faq__list">'
        + ''.join(M.strip_cid(str(d)) for d in dets)
        + '</div></section>'
    )
    assert len(dets) == 3
    s = s.replace(m.group(0), fh)

    # ---- 5. Blog card image
    m = re.search(r'<a class="ac" href="/blog/"><div class="ac-cover rxm-nocover"[^>]*>.*?</svg></div>', s, re.S)
    if m:
        s = s.replace(
            m.group(0),
            f'<a class="ac" href="/blog/"><div class="ac-cover"><img src="{BLOG_IMG}" alt="" width="1200" height="630" loading="lazy" decoding="async" data-nozoom></div>',
        )

    # ---- 6. Sommaire
    add = '<a href="#gsc-intent-conclusion-title">Notre conclusion</a><a href="#gt-faq-title">FAQ, questions fréquentes</a>'
    needle = '#enchaîner-vers-le-lycée">Enchaîner vers le lycée</a></nav>'
    if needle in s and '#gsc-intent-conclusion-title"' not in s.split('atoc')[0 if 'atoc' in s else 0]:
        s = s.replace(needle, '#enchaîner-vers-le-lycée">Enchaîner vers le lycée</a>' + add + '</nav>', 1)

    # ---- 8. CTA deux lignes
    s = re.sub(
        r'(<a class="cta v"[^>]*>(?:<svg><use href="#rxc-i-cart"/></svg>)<span>)([^<]*?) sur Amazon(</span>)',
        lambda mm: mm.group(1) + mm.group(2) + '<br>sur Amazon' + mm.group(3),
        s,
    )

    # ---- 9. CSS page
    if 'id="p12-fix"' not in s:
        s = s.replace('</head>', PAGE_CSS + '</head>', 1)

    # ---- 10. Notre choix + tableau B1
    m = re.search(
        r'(<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">)(.*?)(</div></div>)(</section>)',
        s,
        re.S,
    )
    if m:
        blk = m.group(2)

        def _cta_pick(mm):
            href, lab = mm.group(1), mm.group(2)
            lab = lab.rstrip('→').strip()
            assert lab.endswith(' sur Amazon'), lab
            lab = lab[: -len(' sur Amazon')] + '<br>sur Amazon'
            return (
                '<a class="cta v sm" href="%s" target="_blank" rel="nofollow sponsored noopener" data-go="amazon">'
                '<svg><use href="#rxc-i-cart"/></svg><span>%s</span><svg><use href="#rxc-i-cr"/></svg></a>' % (href, lab)
            )

        blk2, nc = re.subn(
            r'<a class="cta v sm" href="([^"]+)" target="_blank" rel="nofollow sponsored noopener" data-go=(?:"amazon"|amazon)>([^<]*)</a>',
            _cta_pick,
            blk,
        )
        if nc >= 1:
            arts = BeautifulSoup('<div>' + blk2 + '</div>', 'html.parser').select('article.cmp-c')
            if len(arts) >= 2:
                heads, rows = [], {'Âge': [], 'Langages': [], 'Tarif indicatif': [], 'Points forts': [], 'Offres marchands': []}
                for a in arts:
                    nm = M.txt(a.select_one('.pname'))
                    im = a.select_one('.rx-pick-img img')
                    href = a.select_one('.rx-pick-img')['href']
                    heads.append(
                        '<th scope="col"><img alt="" data-nozoom loading="lazy" src="%s"><b>%s</b></th>'
                        % (M.A(im['src']), M.E(nm))
                    )
                    meta = M.txt(a.select_one('.rx-meta'))
                    age, lang = [x.strip() for x in meta.split(' · ', 1)] if ' · ' in meta else (meta, '')
                    rows['Âge'].append(M.E(age))
                    rows['Langages'].append(M.E(lang))
                    rows['Tarif indicatif'].append(
                        '<a class="rx-tlink" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">Voir prix du jour</a>'
                        % M.A(href)
                    )
                    rows['Points forts'].append(
                        ' • '.join(M.E(M.txt(li)) for li in a.select('ul.checks li')[:2])
                    )
                    rows['Offres marchands'].append(
                        '<a class="cta y sm" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">'
                        '<span class="amz">a</span>Amazon</a>' % M.A(href)
                    )
                tbl = (
                    '<div class="rx"><h3 class="rx-h3">Comparatif rapide avec offres</h3><div class="tbl-wrap"><table class="rtable rx-t2">'
                    '<caption class="sr">Comparatif rapide avec offres</caption><thead><tr>'
                    '<th scope="col" style="text-align:left;vertical-align:bottom">'
                    '<span style="font:800 1rem var(--f-head);color:var(--ink)">Modèle</span></th>'
                    + ''.join(heads)
                    + '</tr></thead><tbody>'
                    + ''.join(
                        '<tr><th scope="row">%s</th>%s</tr>' % (k, ''.join('<td>%s</td>' % c for c in v))
                        for k, v in rows.items()
                    )
                    + '</tbody></table></div></div>'
                )
                s = s.replace(m.group(0), m.group(1) + blk2 + m.group(3) + tbl + m.group(4), 1)

    # ---- 7. Symboles sprite manquants
    sprite_path = os.path.join(MASSXF, 'assets', 'rxm-sprite-v1.svg')
    if os.path.isfile(sprite_path):
        spr = open(sprite_path, encoding='utf-8').read()
        sym = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)".*?</symbol>', spr, re.S)}
    else:
        sym = {}
    have = set(re.findall(r'<symbol id="(rxc-[^"]+)"', s))
    used = set(re.findall(r'href="#(rxc-[^"]+)"', s))
    todo = list(used - have)
    while todo:
        n = todo.pop()
        if n in have or n not in sym:
            continue
        have.add(n)
        if 'id="rxc-sprite"' in s:
            s = s.replace('</defs></svg>', sym[n] + '</defs></svg>', 1)
        for d in re.findall(r'href="#(rxc-[^"]+)"', sym[n]):
            if d not in have:
                todo.append(d)
    missing = sorted(set(re.findall(r'href="#(rxc-[^"]+)"', s)) - set(re.findall(r'<symbol id="(rxc-[^"]+)"', s)))
    assert not missing, missing

    # ---- Profils + comparatif : mBot2 = B0919F9CKS (1aa86e758c), pas CyberPi (10aa727b99)
    assert s.count('/go/az-fr-1aa86e758c/') >= 3, 'mBot2 (B0919F9CKS) partout où « Voir le mBot2 »'
    assert s.count('/go/az-fr-501904de2c/') >= 1, 'ELEGOO V4.0 profil Arduino'
    assert s.count('/go/az-fr-4b367caf26/') >= 1, 'Raspberry Pi 5 8 Go profil avancé'
    assert '/go/az-fr-10aa727b99/' not in s, 'CyberPi (10aa727b99) interdit sur la page 12 ans'
    assert s.count('/go/az-fr-4b367caf26/') >= 2, 'Raspberry Pi 5 8 Go (fiche + comparatif)'
    assert 'Comparatif mBot2, ELEGOO V4.0 et Raspberry Pi 5' in s or 'Comparatif mBot2' in s

    # BeautifulSoup-free : garder href avant data-astro pour header_cultura_postbuild
    s = re.sub(
        r'<a class="brand" data-astro-cid([^>]*)href="([^"]*)"',
        r'<a class="brand" href="\2" data-astro-cid\1',
        s,
        count=1,
    )

    _assert_values_words(before, s, allow_lost_words=list_only_words)
    open(html_path, 'w', encoding='utf-8').write(s)
    print('page 12 ans OK', html_path)