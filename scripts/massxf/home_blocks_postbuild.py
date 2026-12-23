#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Accueil (8 langues : /, /en/, /de/, /es/, /it/, /nl/, /uk/, /ca/) : deux correctifs de catalogue, sans toucher au reste de la page.

1. « Nos coups de cœur du moment » (section rs--hearts) : les cartes produit d'accueil (badge en double, vignettes grises, puces brutes,
   boutons jaunes) deviennent des fiches A12 du catalogue : pastille de prix jaune « sur Amazon.fr », date du relevé, blocs « Pour qui ? »
   et « Les points forts », bouton violet, mention « Lien affilié ». Mêmes produits, prix, dates, âges, textes et liens (href /go/ inchangés).
   Les libellés viennent de GuideProductCard.astro (déjà utilisés sur le site, 6 langues ; uk/ca = en).
2. Titres sur fond sombre : le h2 du bandeau « laboratoire domotique » (.hpv2-lab, fond #082d2b), le h3 « Derniers guides et articles » (.rnews) et le h3 « Maker Lab / ESP32 » (.hpv2-further__card--smart) héritaient du bleu nuit (#101c32) : illisibles (contraste 1,0 à 1,15). Ils passent en blanc.

Lancé après home_hero2_postbuild. Idempotent. Usage : home_blocks_postbuild.py DIST
"""
import os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from catalog_lists_lib import *  # noqa: F401,F403
import massxf as M  # noqa: E402

HOMES = ['index.html'] + [f'{l}/index.html' for l in ('en', 'de', 'es', 'it', 'nl', 'uk', 'ca')]
USED = {'i-kid', 'i-star', 'i-tag', 'i-cart', 'i-cr'}
LAB_CSS = ('.rxm .hpv2-lab .hpv2-lab__body h2,.rxm .rnews .rnews__title,.rxm .hpv2-further__card--smart h3{color:#fff}')


def section_span(s, marker):
    i = s.find(marker)
    if i < 0:
        return None
    a = s.rfind('<section', 0, i)
    b = s.find('</section>', i) + len('</section>')
    return a, b


def hearts(s):
    sp = section_span(s, 'id="rp-hearts-title"')
    if sp is None:
        return s, 'absent'
    a, b = sp
    sec = s[a:b]
    if 'rx-hearts' in sec or 'home-rxm-hearts' in sec or 'rxm-prod' in sec:
        return s, 'deja'
    L = A12_L10N[page_lang(s)]
    so = BeautifulSoup(sec, 'html.parser')
    car = so.select_one('div.rp__carousel')
    if car is None:
        return s, 'ignoree'
    cards = ''
    for i, li in enumerate(car.select('ul.rp > li')):
        art = li.select_one('article.pc')
        name = txt(art.select_one('.pc__name'))
        im = art.select_one('.pc__media img')
        tags = [txt(x) for x in art.select('.pc__tags li')]
        brand = ' · '.join([f'<b>{E(tags[0])}</b>'] + [E(t) for t in tags[1:]]) if tags else ''
        age = art.select_one('.pc__age')
        summ = art.select_one('.pc__sum')
        who = ''
        if age is not None:
            lab = txt(age.find('span'))
            val = txt(age)[len(lab):].strip() if lab else txt(age)
            who = f'<strong>{E(lab)}</strong> {E(val)}'
        if summ is not None:
            who += ('<br>' if who else '') + E(txt(summ))
        facts = ''.join(f'<li>{inner(f)}</li>' for f in art.select('.pc__facts li'))
        pr = art.select_one('.pc__price')
        price = when = ''
        if pr is not None:
            price = inner(pr.find('strong'))
            sp2 = pr.find('span')
            when = re.sub(r'^\s*·\s*', '', inner(sp2)) if sp2 is not None else ''
        buy = art.select_one('a.pc__buy')
        guide = art.select_one('a.pc__guide')
        rel = ' '.join(buy.get('rel') or []) or 'sponsored nofollow noopener'
        cards += a12_card(i, brand, name, im['src'] if im is not None else '', im.get('alt', name) if im is not None else name,
                          who, facts, price, when, buy['href'], rel, L, shop_of(buy['href']),
                          guide['href'] if guide is not None else '', txt(guide) if guide is not None else '')
    new_car = f'<div class="rx rx-cq"><div class="cmp rx-hearts">{cards}</div></div>'
    # remplace le carrousel (ul + conteneur) ; le reste de la section (en-tête, mention d'affiliation) est conservé tel quel
    c0 = sec.find('<div class="rp__carousel"')
    from_massxf = M.span(sec, c0)
    new_sec = sec[:from_massxf[0]] + new_car + sec[from_massxf[1]:]
    # contrôle : mêmes noms, prix, dates, hrefs, textes
    vb, va = M.values(sec), M.values(new_sec)
    if vb != va:
        return s, 'laissee : prix/dates/notes ' + json.dumps([list(k) for k in (vb - va)] + [list(k) for k in (va - vb)])[:200]
    hb = re.findall(r'href="([^"#][^"]*)"', sec)
    ha = re.findall(r'href="([^"#][^"]*)"', new_sec)
    if sorted(hb) != sorted(ha):
        return s, 'laissee : liens modifiés'
    out = s[:a] + new_sec + s[b:]
    return out, 'ok'


def lab(s):
    if 'hpv2-lab__body' not in s:
        return s, 'absent'
    if 'id="rxm-lab-fix"' in s:
        return s, 'deja'
    return s.replace('</head>', f'<style id="rxm-lab-fix">{LAB_CSS}</style></head>', 1), 'ok'


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else 'dist'
    res = {}
    for h in HOMES:
        p = os.path.join(dist, h)
        if not os.path.isfile(p):
            res[h] = 'absent'
            continue
        s = open(p, encoding='utf-8').read()
        s, r1 = hearts(s)
        s, r2 = lab(s)
        if r1 == 'ok':
            s = s.replace('</head>', '<style id="rxm-lists">' + LISTS_CSS + '</style></head>', 1) if 'id="rxm-lists"' not in s else s
            s = ensure_symbols(s, USED)
        if r1 == 'ok' or r2 == 'ok':
            open(p, 'w', encoding='utf-8', newline='\n').write(s)
            os.chmod(p, 0o644)
        res[h] = f'coeurs:{r1} labo:{r2}'
    print('home_blocks_postbuild:', json.dumps(res, ensure_ascii=False))
    if any('laissee' in v or 'ignoree' in v for v in res.values()):
        sys.exit(1)


if __name__ == '__main__':
    main()
