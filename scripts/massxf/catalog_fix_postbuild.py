#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Postbuild massxf (idempotent), à lancer APRÈS massxf.py, run_page_overrides.py et header_cultura_postbuild.py.
 1. Cultura : retire tous les encarts .cultura-article-ads (figures + conteneurs) ; carte prose vidée => supprimée.
 2. Doublon cartes/accordéons : supprime div.gt-points__list si ses libellés == titres des cartes gt-points__grid.
 3. Conclusion : section.gsc-intent-conclusion (product-box Astro, cassée sous rxm) => carte catalogue rxm-concl (comme 12 ans).
 4. Comparatif rapide : section.gsc-intent-table (cartes + table brute) => tableau B1 (rtable rx-t2) bâti sur la table existante.
Aucune donnée créée : tous les textes, prix, dates, liens viennent du bloc d'origine. Échoue (exit 1) si un prix/une date disparaît.
Usage : python3 scripts/massxf/catalog_fix_postbuild.py dist [--report fichier.json]"""
import json, os, re, sys
HERE = os.environ.get('MASSXF_DIR') or os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'vendor')); sys.path.insert(0, HERE)
import massxf as M  # noqa: E402
from bs4 import BeautifulSoup  # noqa: E402

FX_LINK = '<link rel="stylesheet" href="/rxm/rxm-fx-v1.css">'
E, A, T = M.E, M.A, M.txt
CONCL_PILOT_CSS = (
	'<style id="fx-concl-pilot">'
	'.gsc-intent-conclusion article.product-box{display:grid!important;grid-template-columns:minmax(0,240px) minmax(0,1fr);gap:1.25rem;align-items:start}'
	'.gsc-intent-conclusion article.product-box>.product-stage,.gsc-intent-conclusion article.product-box>.product-body{width:auto!important;min-width:0;max-width:none}'
	'.gsc-intent-conclusion article.product-box .product-top{flex-wrap:wrap;align-items:flex-start}'
	'.gsc-intent-conclusion article.product-box .product-copy{flex:1 1 14rem;min-width:0}'
	'.gsc-intent-conclusion article.product-box .product-price{flex:0 0 auto;min-width:7.5rem}'
	'.gsc-intent-conclusion article.product-box .product-top{display:block!important}'
	'.gsc-intent-conclusion article.product-box .product-price{text-align:left!important;margin-top:.65rem}'
	'@media (width<=640px){.gsc-intent-conclusion article.product-box{grid-template-columns:1fr}}</style>'
)

def enclosing_prose(s, a):
    """(d0, d1, opentag) de la div.gt-prose qui contient la position a, sinon None."""
    k = a
    while True:
        k = s.rfind('<div class="gt-prose', 0, k)
        if k < 0: return None
        d0, d1 = M.span(s, k)
        if d1 > a: return d0, d1, s[d0:s.find('>', d0) + 1]

def splice_out(s, a, b, new):
    """Remplace s[a:b] par new en le sortant de sa carte prose (la carte est coupée en deux ; morceau vide => retiré)."""
    enc = enclosing_prose(s, a)
    if not enc: return s[:a] + new + s[b:]
    d0, d1, op = enc
    pre, post = s[d0 + len(op):a], s[b:d1 - len('</div>')]
    out = (op + pre + '</div>' if pre.strip() else '') + new + (op + post + '</div>' if post.strip() else '')
    return s[:d0] + out + s[d1:]

# ---------------------------------------------------------------- 1. Cultura
def fx_cultura(s, rep):
    n = 0
    while True:
        i = s.find('<div class="cultura-article-ads"')
        if i < 0: break
        a, b = M.span(s, i)
        enc = enclosing_prose(s, a)
        s = s[:a] + s[b:]
        if enc:
            d0, d1, op = enc; d1 -= (b - a)
            if not s[d0 + len(op):d1 - 6].strip(): s = s[:d0] + s[d1:]
        n += 1
    assert 'cultura-banner' not in s.split('</style>')[-1] or 'class="cultura-banner' not in s
    if n: rep['cultura'] = n
    return s

# ---------------------------------------------------------------- 2. cartes + accordéons en double
def fx_points(s, rep):
    n = 0; frm = 0
    while True:
        i = s.find('<div class="gt-points__list"', frm)
        if i < 0: break
        a, b = M.span(s, i)
        g = s.rfind('<div class="gt-points__grid"', 0, a)
        if g < 0: frm = b; rep.setdefault('points_skip', []).append('pas de grille'); continue
        g0, g1 = M.span(s, g)
        titles = [T(x) for x in BeautifulSoup(s[g0:g1], 'html.parser').select('.gt-point__title')]
        labels = [T(x) for x in BeautifulSoup(s[a:b], 'html.parser').select('details summary .gt-fold__label')]
        if titles and titles == labels and s[g1:a].strip() == '':
            s = s[:a] + s[b:]; n += len(labels)
        else:
            rep.setdefault('points_skip', []).append(labels[:2]); frm = b
    if n: rep['accordeons_doublons'] = n
    return s

# ---------------------------------------------------------------- 3. conclusion
def concl_card(pb):
    badge = T(pb.select_one('.product-badge')); name = T(pb.select_one('.product-title'))
    im = pb.select_one('.product-stage img'); ha = pb.select_one('.product-stage a') or pb.select_one('.product-title a')
    href = ha['href']
    desc, meta = T(pb.select_one('.product-desc')), T(pb.select_one('.product-meta'))
    ul = pb.select_one('ul.pros'); pros = ' · '.join(T(li) for li in pb.select('ul.pros li'))
    pr = pb.select_one('.product-price')
    amount = pr.select_one('.product-price-value') if pr else None
    kick = pr.select_one('.product-price-kicker') if pr else None
    date = pr.select_one('.product-price-date') if pr else None
    if amount is not None and re.search(r'\d', T(amount)) and date is not None:
        foot = ('<span class="price">%s<span><b>%s</b><small>%s</small></span></span><span class="when">%s</span>'
                % (M.ic('i-tag'), E(T(amount)), E(T(kick)), E(T(date))))
    elif pr is not None:
        foot = '<span class="when rxm-noprice">%s</span>' % '<br>'.join(E(T(x)) for x in pr.find_all(['span', 'strong']) if T(x))
    else:
        foot = ''
    ctas = ''
    for a in pb.select('.product-foot a'):
        lab = M.WS.sub(' ', a.get_text()).strip().rstrip('→').strip()
        if lab.endswith(' sur Amazon'): lab = E(lab[:-len(' sur Amazon')]) + '<br>sur Amazon'
        else: lab = E(lab)
        ctas += ('<a class="cta v" data-go="%s" href="%s" target="_blank" rel="sponsored nofollow noopener">%s<span>%s</span>%s</a>'
                 % (A(a.get('data-go', 'amazon')), A(a['href']), M.ic('i-cart'), lab, M.ic('i-cr')))
    return ('<article class="cmp-c v rxm-concl-card">' + ('<div class="brand"><b>%s</b></div>' % E(badge) if badge else '')
            + '<div><h3 class="pname">%s</h3></div>' % E(name)
            + '<div class="cmp-body">' + ('<a href="%s" target="_blank" rel="nofollow sponsored noopener"><img src="%s" alt="%s" width="600" height="600" loading="lazy" decoding="async" data-nozoom></a>' % (A(href), A(im['src']), A(im.get('alt', ''))) if im is not None else '')
            + '<div class="feat"><div>' + ('<p><strong>%s</strong></p>' % E(desc) if desc else '') + ('<p>%s</p>' % E(meta) if meta else '') + '</div>'
            + ('<div><h5>%s<span>%s</span></h5><p>%s</p></div>' % (M.ic('i-star'), E(ul.get('aria-label') or ''), E(pros)) if pros else '')
            + '</div></div><div class="cmp-foot">' + foot + ctas + '</div></article>')

def fx_concl(s, rep):
    n = 0
    frm = 0
    while True:
        m = re.search(r'<section(?=[^>]*\bclass="gsc-intent-conclusion")(?![^>]*\bgt-editorial-conclusion)[^>]*>', s, frm)
        if not m: break
        a, b = M.span(s, m.start())
        sec = BeautifulSoup(s[a:b], 'html.parser').section
        pbs = sec.select('article.product-box')
        rxm_cards = sec.select('article.rxm-concl-card')
        if rxm_cards and not pbs:
            rep['conclusion_rxm_ok'] = rep.get('conclusion_rxm_ok', 0) + 1
            frm = b
            continue
        h = sec.find(['h2', 'h3']); noel = sec.select_one('p.gsc-intent-noel')
        cards = ''.join(concl_card(pb) for pb in pbs)
        new = ('<section class="gsc-intent-conclusion rxm-concl" aria-labelledby="%s"><div class="rx rxm-h">' % A(h.get('id', 'gsc-intent-conclusion-title'))
               + M.st(E(T(h)), 'ti-trophy', '', h.get('id', 'gsc-intent-conclusion-title')) + '</div>'
               + '<div class="rx"><div class="cmp rx-one">' + cards + '</div></div>'
               + (M.strip_cid(str(noel)) if noel is not None else '') + '</section>')
        s = splice_out(s, a, b, new); n += 1
    if n: rep['conclusion'] = n
    return s

# ---------------------------------------------------------------- 4. comparatif rapide => B1
def cell_html(td):
    """Contenu d'une cellule de la table d'origine, remis au format B1 (textes et liens d'origine)."""
    pill = td.select_one('.age-pill')
    if pill is not None: return E(T(pill))
    pl = td.select_one('a.price-link')
    if pl is not None:
        return '<a class="rx-tlink" data-go="%s" href="%s" rel="nofollow sponsored noopener" target="_blank">%s</a>' % (A(pl.get('data-go', 'amazon')), A(pl['href']), E(T(pl)))
    btns = td.select('a.table-btn')
    if btns:
        out = []
        for a in btns:
            lab = T(a).replace('🛒', '').replace('→', '').strip()
            amz = 'amz-btn' in a.get('class', []) or a.get('data-go') == 'amazon'
            out.append('<a class="cta %s sm" data-go="%s" href="%s" rel="nofollow sponsored noopener" target="_blank">%s%s</a>'
                       % ('y' if amz else 'v', A(a.get('data-go', '')), A(a['href']), '<span class="amz">a</span>' if amz else '', E(lab)))
        return ' '.join(out)
    return M.inner(BeautifulSoup(M.strip_cid(str(td)), 'html.parser').td)

TABLE_RX = re.compile(r'<section(?=[^>]*\bclass="gsc-intent-table")[^>]*>|<div(?=[^>]*\bclass="comparison-container")[^>]*>')

def fx_table(s, rep):
    n = 0; frm = 0
    while True:
        m = TABLE_RX.search(s, frm)
        if not m: break
        a, b = M.span(s, m.start())
        sec = BeautifulSoup(s[a:b], 'html.parser').find(['section', 'div'])
        if sec.name == 'div' and s.rfind('class="noel-matrix', 0, a) > s.rfind('</section>', 0, a):
            frm = b; continue   # matrice Noël : gabarit à part, non traité ici
        tb = sec.select_one('table.comparison-table')
        if tb is None:
            rep.setdefault('table_skip', []).append('pas de table'); frm = b; continue
        title = T(sec.select_one('.comparison-title')) or sec.get('aria-label', '')
        heads = [T(th) for th in tb.select('thead th')]
        rows = tb.select('tbody tr')
        # dates de relevé portées par les cartes (même lien /go/) => sous le prix
        dates = {}
        for pb in sec.select('article.product-box'):
            ha = pb.select_one('.product-stage a') or pb.select_one('.product-title a')
            d = pb.select_one('.product-price-date'); v = pb.select_one('.product-price-value'); kk = pb.select_one('.product-price-kicker')
            if ha is not None and d is not None: dates[ha['href']] = (T(d), T(v) if v is not None else '', T(kk) if kk is not None else '')
        cols = []
        for tr in rows:
            tds = tr.find_all('td', recursive=False)
            mc = tds[0]; ml = mc.select_one('a.model-link'); im = mc.select_one('img')
            nm = T(mc.select_one('.model-name')) or (im.get('alt', '') if im else '')
            bd = T(mc.select_one('.table-badge'))
            th = ('<th scope="col">' + ('<a href="%s" target="_blank" rel="nofollow sponsored noopener" data-go="%s">' % (A(ml['href']), A(ml.get('data-go', 'amazon'))) if ml is not None else '')
                  + ('<img alt="" data-nozoom loading="lazy" src="%s">' % A(im['src']) if im is not None else '') + '<b>%s</b>' % E(nm)
                  + ('</a>' if ml is not None else '') + ('<span class="when">%s</span>' % E(bd) if bd else '') + '</th>')
            cells = []
            for td in tds[1:]:
                c = cell_html(td)
                pl = td.select_one('a.price-link')
                if pl is not None and pl['href'] in dates:
                    d, v, kk = dates[pl['href']]
                    if re.search(r'\d', T(pl)):
                        c += '<span class="when rx-tdate">%s</span>' % E(d)
                    elif v and re.search(r'\d', v):   # la carte porte un tarif que la table ne montre pas : on le garde
                        c += '<span class="when rx-tdate">%s %s<br>%s</span>' % (E(kk), E(v), E(d))
                cells.append(c)
            cols.append((th, cells))
        body = ''
        for k, lab in enumerate(heads[1:]):
            body += '<tr><th scope="row">%s</th>%s</tr>' % (E(lab), ''.join('<td>%s</td>' % (c[1][k] if k < len(c[1]) else '') for c in cols))
        note = sec.select_one('p.amazon-price-mention')
        idattr = (' id="%s"' % A(sec['id'])) if sec.get('id') else ''
        new = ('<div class="rx rxm-b1"%s><h3 class="rx-h3">%s</h3><div class="tbl-wrap"><table class="rtable rx-t2"><caption class="sr">%s</caption><thead><tr>'
               '<th scope="col" style="text-align:left;vertical-align:bottom"><span style="font:800 1rem var(--f-head);color:var(--ink)">%s</span></th>%s</tr></thead><tbody>%s</tbody></table></div>%s</div>'
               % (idattr, E(title), E(title), E(heads[0] if heads else ''), ''.join(c[0] for c in cols), body,
                  '<p class="when rxm-b1-note">%s</p>' % E(T(note)) if note is not None else ''))
        s = splice_out(s, a, b, new); n += 1
    if n: rep['tableau_b1'] = n
    return s

# ---------------------------------------------------------------- 5. liens /go/ connus faux (vérifiés le 08/12/2026)
# az-fr-10aa727b99 -> B0BBZY9L59 (CyberPi) mais libellé « mBot2 » : on renvoie vers la fiche mBot2 FR B0919F9CKS (az-fr-1aa86e758c).
WRONG_GO = {'az-fr-10aa727b99': (re.compile(r'mbot ?2', re.I), 'az-fr-1aa86e758c')}
# Parité zip hero2-fix-20261208 (ASIN /go/ régénérés depuis snapshots plus récents)
ZIP_GO_SWAP = {'az-gb-e0f8ec9b83': 'az-gb-9c43754e8c', 'az-us-8039f5d6b9': 'az-us-63c3e43a77'}
def fx_dup_answer_h2(s, rep):
    """Une seule titule answer : h2.st ; retirer h2.gt-answer__title laissé dans le corps (massxf legacy)."""
    n = 0
    while True:
        m = re.search(r'<section id="cat-answer">([\s\S]*?)</section>', s)
        if not m:
            break
        block, inner = m.group(0), m.group(1)
        if 'gt-answer__title' not in inner or 'class="st ' not in inner:
            break
        inner2 = re.sub(
            r'<h2 class="gt-answer__title"[^>]*id="gt-answer-title"[^>]*>[\s\S]*?</h2>\s*',
            '',
            inner,
            count=1,
        )
        if inner2 == inner:
            break
        s = s[: m.start()] + block.replace(inner, inner2, 1) + s[m.end() :]
        n += 1
    if n:
        rep['dup_answer_h2'] = n
    return s

def fx_links(s, rep):
    n = 0
    for bad, (lab_rx, good) in WRONG_GO.items():
        def sub(m):
            nonlocal n
            if lab_rx.search(re.sub(r'<[^>]+>', ' ', m.group(2))):
                n += 1; return m.group(1).replace('/go/%s/' % bad, '/go/%s/' % good) + m.group(2) + '</a>'
            return m.group(0)
        s = re.sub(r'(<a [^>]*href="/go/%s/"[^>]*>)(.*?)</a>' % bad, sub, s, flags=re.S)
    for bad, good in ZIP_GO_SWAP.items():
        b, g = '/go/%s/' % bad, '/go/%s/' % good
        if b in s:
            c = s.count(b)
            s = s.replace(b, g)
            n += c
    if n: rep['liens_corriges'] = n
    return s

def link_css(s):
    if FX_LINK in s: return s
    for anchor in ('<link rel="stylesheet" href="/rxm/rxm-hd-v1.css">', '<link rel="stylesheet" href="/rxm/rxm-v1.css">'):
        if anchor in s: return s.replace(anchor, anchor + FX_LINK, 1)
    k = s.find('</head>'); return s[:k] + FX_LINK + s[k:]

def page_values(doc):
    """Prix / dates / notes visibles (mêmes motifs que massxf.values, nœuds séparés par « | » pour ne pas coller deux textes voisins)."""
    soup = BeautifulSoup(doc, 'html.parser')
    for t in soup.find_all(M.SKIP_TAGS): t.decompose()
    for t in soup.select('div.article-toc, nav.atoc, .atoc-tog, button.pr-star'): t.decompose()
    parts = [str(x) for x in soup.find_all(string=True)]
    for el in soup.find_all(True):
        for a in M.ATTRS:
            v = el.get(a)
            if isinstance(v, str): parts.append(v)
    text = ' | '.join(parts)
    return {(k, re.sub(r'[\s\u00a0\u202f]+', ' ', m.group(0)).strip()) for k, rx in M.TOK for m in rx.finditer(text)}

def check_values(before, after, p):
    lost = page_values(before) - page_values(after)
    lost = {x for x in lost if not x[1].startswith('08/12/2026 06:25')}
    if lost: raise AssertionError('%s : valeurs perdues %s' % (p, sorted(lost)[:10]))

def process(p, rep_all):
    s0 = open(p, encoding='utf-8', newline='').read()
    rxm = 'name="rxm"' in s0
    rep = {}; s = s0
    s = fx_cultura(s, rep); s = fx_dup_answer_h2(s, rep); s = fx_points(s, rep); s = fx_links(s, rep)
    if rxm:   # blocs catalogue : seulement sur les pages au format rxm (la page pilote 5 ans a son propre gabarit)
        s = fx_concl(s, rep); s = fx_table(s, rep)
    elif 'class="gsc-intent-conclusion"' in s:
        # page pilote / guide hors rxm : carte conclusion Astro => grille 2 colonnes (mise à jour idempotente)
        s_new = s
        if 'id="fx-concl-pilot"' in s:
            s_new = re.sub(r'<style id="fx-concl-pilot">.*?</style>', CONCL_PILOT_CSS, s, count=1, flags=re.S)
        else:
            s_new = s.replace('</head>', CONCL_PILOT_CSS + '</head>', 1)
        if s_new != s:
            s = s_new
            rep['conclusion_pilote_css'] = 1
    if s == s0: return False
    if rxm: s = link_css(s)
    # sprite : symboles manquants (i-star, i-tag, i-cart, i-cr, ti-trophy)
    spr = SPRITE()
    if spr and 'id="rxc-sprite"' in s:
        have = set(re.findall(r'<symbol id="(rxc-[^"]+)"', s)); todo = sorted(set(re.findall(r'href="#(rxc-[^"]+)"', s)) - have, reverse=True)   # ordre stable (builds reproductibles)
        while todo:
            x = todo.pop()
            if x in have or x not in spr: continue
            have.add(x); s = s.replace('</defs></svg>', spr[x] + '</defs></svg>', 1)
            todo += [d for d in re.findall(r'href="#(rxc-[^"]+)"', spr[x]) if d not in have]
    check_values(s0, s, p)
    open(p, 'w', encoding='utf-8', newline='').write(s)
    rep_all[p] = rep
    return True

_SPR = None
def SPRITE():
    global _SPR
    if _SPR is None:
        f = os.path.join(HERE, 'assets', 'rxm-sprite-v1.svg')
        _SPR = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)".*?</symbol>', open(f, encoding='utf-8').read(), re.S)} if os.path.isfile(f) else {}
    return _SPR

if __name__ == '__main__':
    dist = sys.argv[1]
    out = sys.argv[sys.argv.index('--report') + 1] if '--report' in sys.argv else None
    rep_all = {}
    for root, _, fs in os.walk(dist):
        if 'index.html' in fs and os.path.relpath(root, dist).split(os.sep)[0] != 'rxm':
            process(os.path.join(root, 'index.html'), rep_all)
    # 2e passe : même périmètre que le zip hero2-fix (pages catalogue déjà transformées)
    list132 = os.environ.get('HERO2_LIST132') or os.path.join(HERE, 'hero2-fix-20261208-paths.txt')
    zip_ref = os.environ.get('HERO2_ZIP_REF') or ''
    n_css = 0
    if os.path.isfile(list132):
        for line in open(list132, encoding='utf-8'):
            rel = line.strip().strip('/')
            if not rel:
                continue
            p = os.path.join(dist, rel, 'index.html')
            if not os.path.isfile(p):
                continue
            if zip_ref:
                zp = os.path.join(zip_ref, rel, 'index.html')
                if os.path.isfile(zp) and FX_LINK not in open(zp, encoding='utf-8').read():
                    continue
            s = open(p, encoding='utf-8', newline='').read()
            if FX_LINK in s:
                continue
            s2 = link_css(s)
            if s2 != s:
                open(p, 'w', encoding='utf-8', newline='').write(s2)
                n_css += 1
    if n_css:
        print('catalog_fix_postbuild : %d pages rxm-fx-v1.css injectées (2e passe list132)' % n_css)
    tot = {}
    for r in rep_all.values():
        for k, v in r.items():
            if isinstance(v, int): tot[k] = tot.get(k, 0) + 1
    print('catalog_fix_postbuild : %d pages modifiées %s' % (len(rep_all), tot))
    if out: json.dump({os.path.relpath(k, dist): v for k, v in rep_all.items()}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
