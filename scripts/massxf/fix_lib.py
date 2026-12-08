# -*- coding: utf-8 -*-
"""Utilitaires partagés hero2-fix postbuild (conclusion, B1, gt-points)."""
from __future__ import annotations

import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, 'vendor'))

import massxf as M  # noqa: E402
from bs4 import BeautifulSoup  # noqa: E402

CULTURA_PATHS = {
    '/robot-educatif-cadeau-noel-2026/',
    '/idees-cadeaux-robotique-noel-rentree-anniversaire/',
    '/cadeau-robot-enfant-8-ans/',
    '/cadeau-robot-enfant-10-ans/',
    '/cadeau-geek-ado-programmation/',
    '/quel-robot-acheter-enfant-5-ans-guide-achat/',
    '/quel-robot-acheter-enfant-6-ans-guide-achat/',
    '/quel-robot-acheter-enfant-7-ans-guide-achat/',
    '/quel-robot-acheter-enfant-8-ans-guide-achat/',
    '/quel-robot-acheter-enfant-10-ans-guide-achat/',
    '/quel-robot-acheter-enfant-12-ans-guide-achat/',
    '/meilleur-robot-programmable-enfant-2026/',
    '/robot-moins-de-50-euros/',
    '/robot-moins-de-100-euros/',
    '/robot-educatif-pas-cher-compromis/',
    '/categorie/cadeaux/',
    '/black-friday/',
}

PAGE5 = '/quel-robot-acheter-enfant-5-ans-guide-achat/'


def page_url(dist_root: str, html_path: str) -> str:
    rel = os.path.relpath(os.path.dirname(html_path), dist_root).replace('\\', '/')
    return '/' if rel == '.' else '/' + rel + '/'


def gt_point_titles(container) -> list[str]:
    titles = []
    for pt in container.select('.gt-point'):
        t = pt.select_one('.gt-point__title, h3')
        if t:
            titles.append(M.txt(t))
    for d in container.select('details.gt-fold:not(.gt-fold--faq)'):
        lab = d.select_one('.gt-fold__label')
        titles.append(M.txt(lab) if lab else M.txt(d)[:60])
    return [x for x in titles if x]


def dedupe_gt_points(soup: BeautifulSoup) -> bool:
    changed = False
    for grid in soup.select('div.gt-points__grid'):
        lst = grid.find_next_sibling('div', class_='gt-points__list')
        if lst is None:
            parent = grid.parent
            if parent:
                lst = parent.select_one('div.gt-points__list')
        if lst is None:
            continue
        g_t = gt_point_titles(grid)
        l_t = gt_point_titles(lst)
        if not g_t or g_t != l_t:
            continue
        lst.decompose()
        changed = True
    return changed


def strip_cultura_blocks(soup: BeautifulSoup) -> bool:
    changed = False
    for el in soup.select('[data-cultura-article-ads], .cultura-article-ads'):
        el.decompose()
        changed = True
    for el in soup.select('.cultura-season'):
        el.decompose()
        changed = True
    for div in list(soup.select('div.gt-prose.prose.rxm-card, div.gt-prose.prose.rx-prose.rxm-card')):
        inner = M.txt(div)
        if inner:
            continue
        if not div.find(['h2', 'h3', 'p', 'ul', 'ol', 'table', 'article', 'section', 'img']):
            div.decompose()
            changed = True
    return changed


def conclusion_card_html(pb) -> str:
    _badge = M.txt(pb.select_one('.product-badge'))
    _name = M.txt(pb.select_one('.product-title'))
    _im = pb.select_one('.product-stage img')
    _href = pb.select_one('.product-stage a')['href']
    _desc = M.txt(pb.select_one('.product-desc'))
    _meta = M.txt(pb.select_one('.product-meta'))
    _pros = ' · '.join(M.txt(li) for li in pb.select('ul.pros li'))
    _amount = M.txt(pb.select_one('.product-price-value'))
    _kick = M.txt(pb.select_one('.product-price-kicker'))
    _date = M.txt(pb.select_one('.product-price-date'))
    _cta = pb.select_one('.product-foot a')
    _lab = M.WS.sub(' ', _cta.get_text()).strip().rstrip('→').strip()
    return (
        '<article class="cmp-c v rxm-concl-card"><div class="brand"><b>%s</b></div><div><h3 class="pname">%s</h3></div>'
        % (M.E(_badge), M.E(_name))
        + '<div class="cmp-body"><a href="%s" target="_blank" rel="nofollow sponsored noopener"><img src="%s" alt="%s" width="600" height="600" loading="lazy" decoding="async" data-nozoom></a>'
        % (M.A(_href), M.A(_im['src']), M.A(_im.get('alt', '')))
        + '<div class="feat"><div><p><strong>%s</strong></p><p>%s</p></div>'
        % (M.E(_desc), M.E(_meta))
        + '<div><h5>%s<span>Points forts</span></h5><p>%s</p></div></div></div>'
        % (M.ic('i-star'), M.E(_pros))
        + '<div class="cmp-foot"><span class="price">%s<span><b>%s</b><small>%s</small></span></span><span class="when">%s</span>'
        % (M.ic('i-tag'), _amount, M.E(_kick), M.E(_date))
        + '<a class="cta v" data-go="amazon" href="%s" target="_blank" rel="sponsored nofollow noopener">%s<span>%s</span>%s</a></div></article>'
        % (M.A(_href), M.ic('i-cart'), M.E(_lab), M.ic('i-cr'))
    )


def fix_conclusion(html: str, url: str) -> tuple[str, bool]:
    if 'gsc-intent-conclusion' not in html:
        return html, False
    if 'rxm-concl-card' in html and 'rxm-concl' in html:
        return html, False
    if url == PAGE5:
        if 'id="hero2-fix-concl5"' not in html:
            html = html.replace('</head>', '<style id="hero2-fix-concl5"></style></head>', 1)
        return html, True
    m = re.search(
        r'<section aria-labelledby="gsc-intent-conclusion-title" class="gsc-intent-conclusion"[^>]*>.*?</section>',
        html,
        re.S,
    )
    if not m:
        return html, False
    sec = BeautifulSoup(m.group(0), 'html.parser')
    pb = sec.select_one('article.product-box')
    if not pb:
        return html, False
    h = sec.find('h2')
    noel = sec.select_one('p.gsc-intent-noel')
    new_concl = (
        '<section class="gsc-intent-conclusion rxm-concl" aria-labelledby="gsc-intent-conclusion-title"><div class="rx rxm-h">'
        + M.st(M.E(M.txt(h)), 'ti-trophy', '', 'gsc-intent-conclusion-title')
        + '</div><div class="rx"><div class="cmp rx-one">'
        + conclusion_card_html(pb)
        + '</div></div>'
        + (str(noel) if noel is not None else '')
        + '</section>'
    )
    html = html.replace(m.group(0), new_concl, 1)
    return html, True


def _b1_from_picks(picks_html: str) -> str | None:
    arts = BeautifulSoup('<div>' + picks_html + '</div>', 'html.parser').select('article.cmp-c, article.cmp-c.v')
    if len(arts) < 2:
        return None
    heads, rows = [], {'Âge': [], 'Langages': [], 'Tarif indicatif': [], 'Points forts': [], 'Offres marchands': []}
    for a in arts:
        nm = M.txt(a.select_one('.pname, .product-title'))
        im = a.select_one('.rx-pick-img img, .product-stage img')
        href_el = a.select_one('.rx-pick-img[href]')
        if href_el and href_el.get('href'):
            href = href_el['href']
        else:
            link = a.select_one('.rx-pick-img a, .product-stage a, a[href*="/go/"]')
            href = link['href'] if link and link.get('href') else '#'
        heads.append(
            '<th scope="col"><img alt="" data-nozoom loading="lazy" src="%s"><b>%s</b></th>'
            % (M.A(im['src']) if im else '', M.E(nm))
        )
        meta = M.txt(a.select_one('.rx-meta, .product-meta'))
        age, lang = (meta.split(' · ', 1) + [''])[:2] if ' · ' in meta else (meta, '')
        rows['Âge'].append(M.E(age.strip()))
        rows['Langages'].append(M.E(lang.strip()))
        rows['Tarif indicatif'].append(
            '<a class="rx-tlink" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">Voir prix du jour</a>'
            % M.A(href)
        )
        pros = a.select('ul.checks li, ul.pros li')
        rows['Points forts'].append(' • '.join(M.E(M.txt(li)) for li in pros[:2]))
        rows['Offres marchands'].append(
            '<a class="cta y sm" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">'
            '<span class="amz">a</span>Amazon</a>' % M.A(href)
        )
    return (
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


def _b1_from_comparison_table(table) -> str | None:
    hdrs = [M.txt(th) for th in table.select('thead th')]
    if not hdrs or hdrs[0].lower() not in ('modèle', 'modele', 'model'):
        return None
    crits = hdrs[1:]
    models = []
    cells_by_crit = {c: [] for c in crits}
    for tr in table.select('tbody tr'):
        tds = tr.select('td')
        if not tds:
            continue
        model_cell = tds[0]
        name = M.txt(model_cell.select_one('.model-link, a')) or M.txt(model_cell)
        img = model_cell.select_one('img')
        models.append((name, img['src'] if img else '', model_cell.select_one('a[href]')))
        for i, c in enumerate(crits):
            if i + 1 >= len(tds):
                cells_by_crit[c].append('')
                continue
            td = tds[i + 1]
            offer = td.select_one('a[href*="/go/"]')
            if c.lower().startswith('offre') and offer:
                cells_by_crit[c].append(
                    '<a class="cta y sm" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">'
                    '<span class="amz">a</span>Amazon</a>' % M.A(offer['href'])
                )
            elif 'tarif' in c.lower() or 'prix' in c.lower():
                link = offer or td.select_one('a')
                if link:
                    cells_by_crit[c].append(
                        '<a class="rx-tlink" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">Voir prix du jour</a>'
                        % M.A(link['href'])
                    )
                else:
                    cells_by_crit[c].append(M.E(M.txt(td)))
            else:
                cells_by_crit[c].append(M.E(M.txt(td)))
    if len(models) < 2:
        return None
    heads = []
    for name, src, _ in models:
        heads.append(
            '<th scope="col"><img alt="" data-nozoom loading="lazy" src="%s"><b>%s</b></th>'
            % (M.A(src), M.E(name))
        )
    rows = list(cells_by_crit.items())
    return (
        '<div class="rx"><h3 class="rx-h3">Comparatif rapide avec offres</h3><div class="tbl-wrap"><table class="rtable rx-t2">'
        '<caption class="sr">Comparatif rapide avec offres</caption><thead><tr>'
        '<th scope="col" style="text-align:left;vertical-align:bottom">'
        '<span style="font:800 1rem var(--f-head);color:var(--ink)">Modèle</span></th>'
        + ''.join(heads)
        + '</tr></thead><tbody>'
        + ''.join(
            '<tr><th scope="row">%s</th>%s</tr>' % (M.E(k), ''.join('<td>%s</td>' % c for c in v))
            for k, v in rows
        )
        + '</tbody></table></div></div>'
    )


def fix_b1_comparatif(html: str) -> tuple[str, bool]:
    if 'rtable rx-t2' in html:
        return html, False
    soup = BeautifulSoup(html, 'html.parser')
    changed = False
    picks = soup.select_one('div.cmp.rx-picks')
    if picks:
        tbl = _b1_from_picks(str(picks))
        if tbl:
            host = picks.find_parent('div', class_='rxm-prods') or picks.parent
            if host and not host.find_next('table', class_=lambda c: c and 'rx-t2' in c):
                frag = BeautifulSoup(tbl, 'html.parser')
                host.insert_after(frag)
                changed = True
    for h3 in soup.find_all('h3', class_='rx-h3'):
        if 'comparatif rapide' not in M.txt(h3).lower():
            continue
        nxt = h3.find_parent('div', class_='rx')
        if nxt and nxt.select_one('table.rtable.rx-t2'):
            continue
    for ct in soup.select('table.comparison-table'):
        parent = ct.find_parent('div', class_='table-responsive') or ct.parent
        prev_h = None
        for sib in parent.previous_siblings if parent else []:
            if getattr(sib, 'name', None) == 'h3' and 'comparatif rapide' in M.txt(sib).lower():
                prev_h = sib
                break
        tbl_html = _b1_from_comparison_table(ct)
        if not tbl_html:
            continue
        wrap = BeautifulSoup(tbl_html, 'html.parser').find('div', class_='rx')
        if parent:
            parent.replace_with(wrap)
            changed = True
    if changed:
        html = str(soup)
    return html, changed


def inject_head_bits(html: str) -> str:
    if 'id="hero2-fix-pts"' not in html and ('gt-points__grid' in html or 'gt-points__list' in html):
        html = html.replace(
            '</head>',
            '<style id="hero2-fix-pts">.gt-points__list{display:none!important}.gt-points__grid{display:grid!important}</style></head>',
            1,
        )
    return html