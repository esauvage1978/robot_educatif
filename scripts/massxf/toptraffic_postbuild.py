#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Pages à fort trafic (top 30 Search Console) : finitions au format catalogue, APRÈS catalog_fix_postbuild.

Chaque page a sa liste d'étapes dans scripts/massxf/top/<slug>.py (STEPS = [...]). Les étapes sont des
réarrangements de HTML déjà présent : aucun prix, date, note, ASIN ou texte éditorial créé.
Contrôles bloquants par page :
  - multiset prix / dates / notes strictement identique avant / après (massxf.values) ;
  - mots perdus uniquement ceux des éléments retirés explicitement (doublons « À lire aussi ») ;
  - symboles du sprite présents ; idempotent (marqueur style#tt-fix).
Ne touche jamais aux pages 12 ans (gérées à part). Usage : toptraffic_postbuild.py DIST
"""
import collections, html as H, importlib.util, json, os, re, sys
from urllib.parse import urlsplit, urljoin

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'vendor')); sys.path.insert(0, HERE)
import massxf as M  # noqa: E402
from bs4 import BeautifulSoup  # noqa: E402

TOP = os.path.join(HERE, 'top')
NEVER = ('quel-robot-acheter-enfant-12-ans-guide-achat',)
MARK = 'id="tt-fix"'
ORIGIN = 'https://robot-educatif.info'
BAD_IMG = re.compile(r'authors/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)', re.I)
CSS = ('<style id="tt-fix">'
       '.catalog-pilot .affiliate-disclosure{background:color-mix(in oklab,var(--accent-warm) 8%,var(--surface-2));border-left:4px solid var(--accent-warm);color:rgb(var(--gray-dark));border-radius:6px;margin:0 0 1.25rem;padding:.75rem 1rem;font-size:.82rem;line-height:1.6}'
       '.catalog-pilot .affiliate-disclosure p{margin:0;padding:0;font-size:inherit;line-height:inherit}'
       '.catalog-pilot .affiliate-disclosure strong{color:rgb(var(--black));font-weight:700}'
       
       '.rxm .rxm-b1.rxm-b1-list .rx-t2{min-width:0}'
       '.rxm .rxm-b1 .rtable thead th{vertical-align:bottom}'
       '@media (width<=640px){.catalog-pilot .affiliate-disclosure{padding:.7rem .9rem;font-size:.8rem}}'
       '</style>')


class Ctx:
    def __init__(self, dist, url):
        self.dist, self.url = dist, url
        self.removed = collections.Counter()   # mots autorisés à disparaître (doublons retirés)
        self.allowed_vals = collections.Counter()  # prix/dates/notes retirés avec le même bloc
        self.log = []


def allow_removed(cx, text):
    if not (text or '').strip():
        return
    cx.removed += wcount(text)
    cx.allowed_vals += M.values(text)


# ---------------------------------------------------------------- outils
def featured_image(dist, url):
    """Image mise en avant d'une page du site (même règle que search_postbuild : data-pagefind-meta=image puis og:image).
    Renvoie un chemin local qui existe dans dist, sinon None."""
    f = os.path.join(dist, url.strip('/'), 'index.html')
    if not os.path.isfile(f): return None
    h = open(f, encoding='utf-8', errors='replace').read()
    cands = [m.group(1) or m.group(2) for t in re.findall(r'<img\b[^>]*\bdata-pagefind-meta=["\']image["\'][^>]*>', h, re.I)
             for m in [re.search(r'\bsrc="([^"]+)"|\bsrc=\'([^\']+)\'', t)] if m]
    og = re.search(r'<meta\b[^>]*\bproperty=["\']og:image["\'][^>]*\bcontent=["\']([^"\']+)["\']', h, re.I)
    if og: cands.append(og.group(1))
    for src in cands:
        u = urlsplit(urljoin(ORIGIN + url, H.unescape(src)))
        if u.netloc and u.netloc != urlsplit(ORIGIN).netloc: continue
        if BAD_IMG.search(u.path): continue
        if os.path.isfile(os.path.join(dist, u.path.lstrip('/'))):
            return u.path + ('?' + u.query if u.query else '')
    return None


def page_h1(dist, url):
    f = os.path.join(dist, url.strip('/'), 'index.html')
    if not os.path.isfile(f): return None
    soup = BeautifulSoup(open(f, encoding='utf-8', errors='replace').read(), 'html.parser')
    h = soup.find('h1')
    return M.txt(h) if h else None


def _norm(t):
    import unicodedata
    t = unicodedata.normalize('NFD', t.lower())
    return [w for w in re.findall(r'\w+', ''.join(c for c in t if not unicodedata.combining(c)))]


def wcount(t):
    return collections.Counter(re.findall(r'\w[\w’\'-]*', t))


# ---------------------------------------------------------------- C5 « À lire aussi »
def readalso(s, cx, max_cards=6):
    """Cartes sans image -> image mise en avant de la page cible (sinon carte retirée) ;
    titre auto (« Diagnostic PAR Symptome ») -> h1 de la page cible quand il en est la version abrégée ;
    puces « Sur le même sujet » : retire celles qui doublonnent une carte, puis complète la grille jusqu'à 6 cartes."""
    i = s.find('<section class="gt-readalso rx')
    if i < 0: return s
    a, b = M.span(s, i)
    sec = BeautifulSoup(s[a:b], 'html.parser').section
    grid = sec.select_one('div.ac-grid')
    cards = []
    for ac in grid.select('a.ac'):
        href = ac['href']; h3 = ac.select_one('h3'); p = ac.select_one('.ac-body p')
        cover = ac.select_one('.ac-cover img')
        cards.append(dict(href=href, title=M.txt(h3), p=M.txt(p) if p else None, img=cover['src'] if cover else None))
    rel = sec.select_one('div.rx-related')
    chips = [(c['href'], M.txt(c)) for c in rel.select('a')] if rel else []
    chip_k = M.txt(rel.select_one('.k')) if rel else ''
    out, seen, demoted = [], set(), []
    for c in cards:
        if c['href'] in seen:
            allow_removed(cx, c['title'] + ' ' + (c['p'] or '')); cx.log.append('C5 carte doublon retirée ' + c['href']); continue
        seen.add(c['href'])
        h1 = page_h1(cx.dist, c['href'])
        if h1 and h1 != c['title'] and c['title'].isascii() and set(_norm(c['title'])) <= set(_norm(h1)) and re.search(r'[A-Z]{2,}', c['title']):
            cx.removed += wcount(c['title']); cx.log.append('C5 titre %r -> h1 %r' % (c['title'], h1)); c['title'] = h1
        if not c['img']:
            # carte sans visuel : le lien passe dans « Sur le même sujet » (si la page cible a une image réelle), sinon retiré
            if featured_image(cx.dist, c['href']):
                demoted.append((c['href'], c['title'])); allow_removed(cx, c['p'] or ''); cx.log.append('C5 carte sans image -> puce ' + c['href'])
            else:
                allow_removed(cx, c['title'] + ' ' + (c['p'] or '')); cx.log.append('C5 carte sans image retirée (page cible sans image) ' + c['href'])
            continue
        out.append(c)
    rest = []
    for href, t in chips:
        if href in seen:
            allow_removed(cx, t); cx.log.append('C5 puce doublon retirée ' + href); continue
        seen.add(href)
        im = featured_image(cx.dist, href) if len(out) < max_cards else None
        if im:
            out.append(dict(href=href, title=t, p=None, img=im)); cx.log.append('C5 puce -> carte %s (%s)' % (href, im))
        else:
            rest.append((href, t))
    rest += demoted
    acs = ''.join('<a class="ac" href="%s"><div class="ac-cover"><img src="%s" alt="" width="1200" height="630" loading="lazy" decoding="async" data-nozoom></div>'
                  '<div class="ac-body"><h3>%s</h3>%s</div></a>' % (M.A(c['href']), M.A(c['img']), M.E(c['title']), ('<p>%s</p>' % M.E(c['p'])) if c['p'] else '')
                  for c in out)
    rl = ('<div class="rx-related"><span class="k">%s</span>%s</div>' % (M.E(chip_k), ''.join('<a href="%s">%s</a>' % (M.A(h), M.E(t)) for h, t in rest))) if rest else ''
    if chip_k and not rest: allow_removed(cx, chip_k)
    h2 = sec.find('h2'); sub = sec.select_one('p.rxm-ra-sub')
    n = len(out)
    new = ('<section class="gt-readalso rx%s rxm-ra%d" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all">' % (' rx-ra5' if n == 5 else '', n)
           + str(h2) + (str(sub) if sub else '') + '<div class="ac-grid">' + acs + '</div>' + rl + '</section>')
    return s[:a] + new + s[b:]


# ---------------------------------------------------------------- A1 + A17 FAQ
def faq(s, cx):
    m = re.search(r'<div class="gt-prose prose rx-prose rxm-card"><section aria-labelledby="gt-faq-title" class="gt-faq">.*?</section></div>', s, re.S)
    if not m: return s
    fs = BeautifulSoup(m.group(0), 'html.parser').select_one('section.gt-faq')
    dets = fs.select('details'); fh = fs.find('h2')
    rest = BeautifulSoup(m.group(0), 'html.parser')
    for d in rest.select('details'): d.decompose()
    rest.find('h2').decompose()
    assert not M.txt(rest).strip(), 'FAQ : texte hors questions ' + M.txt(rest)[:80]
    new = ('<section class="gt-faq rxm-faq" id="cat-faq"><div class="rx rxm-h">' + M.st(M.E(M.txt(fh)), 'ti-chat', 'fq', fh.get('id', 'gt-faq-title'))
           + '</div><div class="gt-faq__list">' + ''.join(M.strip_cid(str(d)) for d in dets) + '</div></section>')
    cx.log.append('A1/A17 FAQ (%d questions)' % len(dets))
    return s.replace(m.group(0), new, 1)


# ---------------------------------------------------------------- B1 depuis un tableau « tableau empile » existant
def tables_all(s, cx, skip=()):
    """Tous les tableaux « tableau empile » des cartes prose deviennent des B1 (rtable rx-t2), sauf ceux des titres listés dans skip."""
    frm = 0
    while True:
        k = s.find('<div class="tableau empile">', frm)
        if k < 0: return s
        hs = [m for m in re.finditer(r'<h2 class="st[^"]*" id="([^"]+)"', s[:k])]
        if not hs or hs[-1].group(1) in skip:
            frm = k + 10; continue
        hid = hs[-1].group(1)
        pa = s.rfind('<div class="gt-prose', 0, k)
        if pa < hs[-1].start() or M.span(s, pa)[1] < k:
            frm = k + 10; continue
        n0 = len(s)
        s = table_b1(s, cx, hid, at=k)
        frm = 0


def unlink_go(s, cx, slugs=()):
    """Retire le lien /go/<slug>/ (cible partagée, non modifiée) et garde le texte du lien."""
    n = 0
    for sl in slugs:
        pat = re.compile(r'<a\b[^>]*\bhref="/go/' + re.escape(sl) + r'/?"[^>]*>(.*?)</a>', re.S)
        s, k = pat.subn(lambda m: m.group(1), s); n += k
    if not n:
        cx.log.append('unlink_go: aucun lien /go/ pour ' + ','.join(slugs))
    return s


def reword(s, cx, old, new):
    """Remplace une phrase exacte de la page par une formulation destinée au lecteur (aucun mot ajouté hors de `new`)."""
    assert s.count(old) == 1, 'phrase introuvable ou répétée : ' + old[:60]
    cx.removed += wcount(old)
    cx.log.append('texte reformulé : %r -> %r' % (old, new))
    return s.replace(old, new)


def table_b1(s, cx, h2_id, list_mode=False, at=None):
    """Le 1er tableau de la carte prose qui suit le titre #h2_id devient un tableau B1 (rtable rx-t2) :
    mêmes cellules (HTML d'origine), 1re colonne en en-têtes de ligne. Le texte autour reste dans la carte prose."""
    i = s.find('id="%s"' % h2_id); assert i > 0, h2_id
    if at is None:
        j = s.find('<div class="gt-prose', i); pa, pb = M.span(s, j)
        k = s.find('<div class="tableau empile">', pa); assert pa < k < pb, 'tableau absent sous #' + h2_id
    else:
        k = at; pa = s.rfind('<div class="gt-prose', 0, k); pa, pb = M.span(s, pa)
    ta, tb = M.span(s, k)
    t = BeautifulSoup(s[ta:tb], 'html.parser').table
    heads = [M.inner(th) for th in t.select('thead th')]
    rows = t.select('tbody tr')
    def cell(td):
        v = td.select_one('span.td-val')
        return M.strip_cid(M.inner(v if v is not None else td))
    def dl(td):   # libellé mobile d'origine conservé (data-label)
        v = td.get('data-label'); return (' data-label="%s"' % M.A(v)) if v else ''
    body = ''.join('<tr><th scope="row"%s>%s</th>%s</tr>' % (dl(tds[0]), cell(tds[0]), ''.join('<td%s>%s</td>' % (dl(td), cell(td)) for td in tds[1:]))
                   for tr in rows for tds in [tr.find_all('td', recursive=False)])
    cap = M.txt(BeautifulSoup(s[i:s.find('</h2>', i)], 'html.parser').select_one('.st-band') or BeautifulSoup('', 'html.parser'))
    tbl = ('<div class="rx rxm-b1%s"><div class="tbl-wrap"><table class="rtable rx-t2" aria-labelledby="%s"><thead><tr>'
           '<th scope="col" style="text-align:left;vertical-align:bottom"><span style="font:800 1rem var(--f-head);color:var(--ink)">%s</span></th>%s</tr></thead>'
           '<tbody>%s</tbody></table></div></div>'
           % (' rxm-b1-list' if list_mode else '', M.A(h2_id), heads[0], ''.join('<th scope="col"><b>%s</b></th>' % h for h in heads[1:]), body))
    before, after = s[pa:ta], s[tb:pb]
    op = s[pa:s.find('>', pa) + 1]
    pre = before[len(op):]; post = after[:-len('</div>')]
    new = ((op + pre + '</div>') if pre.strip() else '') + tbl + ((op + post + '</div>') if post.strip() else '')
    cx.log.append('B1 tableau #%s (%d lignes × %d colonnes)' % (h2_id, len(rows), len(heads)))
    return s[:pa] + new + s[pb:]


# ---------------------------------------------------------------- B1 « Comparatif rapide avec offres » depuis les cartes « Notre choix » (gabarit validé 4 ans / 12 ans)
def picks_b1(s, cx):
    m = re.search(r'(<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n[23]">)(.*?)(</div></div>)(?=</section>)', s, re.S)
    if not m or 'Comparatif rapide avec offres' in s: return s
    arts = BeautifulSoup('<div>' + m.group(2) + '</div>', 'html.parser').select('article.cmp-c')
    if len(arts) < 2: return s
    heads, rows = [], {'Âge': [], 'Langages': [], 'Tarif indicatif': [], 'Points forts': [], 'Offres marchands': []}
    for a in arts:
        nm = M.txt(a.select_one('.pname')); im = a.select_one('.rx-pick-img img'); href = a.select_one('.rx-pick-img')['href']
        heads.append('<th scope="col"><a href="%s" target="_blank" rel="nofollow sponsored noopener" data-go="amazon"><img alt="" data-nozoom loading="lazy" src="%s"><b>%s</b></a></th>' % (M.A(href), M.A(im['src']), M.E(nm)))
        meta = M.txt(a.select_one('.rx-meta'))
        age, lang = [x.strip() for x in meta.split(' · ', 1)] if ' · ' in meta else (meta, '')
        rows['Âge'].append(M.E(age)); rows['Langages'].append(M.E(lang))
        rows['Tarif indicatif'].append('<a class="rx-tlink" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank">Voir prix du jour</a>' % M.A(href))
        rows['Points forts'].append(' • '.join(M.E(M.txt(li)) for li in a.select('ul.checks li')[:2]))
        rows['Offres marchands'].append('<a class="cta y sm" data-go="amazon" href="%s" rel="nofollow sponsored noopener" target="_blank"><span class="amz">a</span>Amazon</a>' % M.A(href))
    tbl = ('<div class="rx rxm-b1"><h3 class="rx-h3">Comparatif rapide avec offres</h3><div class="tbl-wrap"><table class="rtable rx-t2">'
           '<caption class="sr">Comparatif rapide avec offres</caption><thead><tr><th scope="col" style="text-align:left;vertical-align:bottom">'
           '<span style="font:800 1rem var(--f-head);color:var(--ink)">Modèle</span></th>' + ''.join(heads) + '</tr></thead><tbody>'
           + ''.join('<tr><th scope="row">%s</th>%s</tr>' % (k, ''.join('<td>%s</td>' % c for c in v)) for k, v in rows.items())
           + '</tbody></table></div></div>')
    cx.log.append('B1 comparatif rapide avec offres (%d produits)' % len(arts))
    return s[:m.end()] + tbl + s[m.end():]


# ---------------------------------------------------------------- boutons A12 au format catalogue (icône panier + 2 lignes)
def cta_pick(s, cx):
    n = [0]
    def rep(mm):
        href, lab = mm.group(1), mm.group(2).rstrip('→').strip()
        if not lab.endswith(' sur Amazon'): return mm.group(0)
        n[0] += 1
        return ('<a class="cta v sm" href="%s" target="_blank" rel="nofollow sponsored noopener" data-go="amazon"><svg><use href="#rxc-i-cart"/></svg>'
                '<span>%s<br>sur Amazon</span><svg><use href="#rxc-i-cr"/></svg></a>' % (href, lab[:-len(' sur Amazon')]))
    s = re.sub(r'<a class="cta v sm" href="([^"]+)" target="_blank" rel="nofollow sponsored noopener" data-go=(?:"amazon"|amazon)>([^<]*)</a>', rep, s)
    if n[0]: cx.log.append('A12 boutons icône + 2 lignes : %d' % n[0])
    return s


# ---------------------------------------------------------------- gabarit natif « refonte » (page 5 ans) -> catalogue
def unrefonte(s, cx):
    """Retire les classes du thème natif « refonte » (cartes pastel, habillage mascotte) : le reste de la page suit le catalogue."""
    for old, new in (('<body class="rxm catalog-pilot rxm-gt guide-tpl-body article-refonte--on">', '<body class="rxm catalog-pilot rxm-gt guide-tpl-body">'),
                     ('<main class="guide-tpl guide-tpl--refonte"', '<main class="guide-tpl"')):
        assert s.count(old) == 1, 'classe refonte introuvable : ' + old[:40]
        s = s.replace(old, new)
    cx.log.append('thème natif refonte retiré (cartes A14 blanches comme les autres guides)')
    return s


def tip_to_intro(s, cx):
    """Encadré « Astuce » (mascotte) -> chapeau de section A14 (p.gt-section-intro), comme les autres guides par âge."""
    m = re.search(r'<aside aria-label="Astuce" class="re-art re-mascot-tip">.*?</aside>', s, re.S); assert m, 'encadré Astuce'
    ps = re.findall(r'<p>(.*?)</p>', m.group(0), re.S); assert len(ps) == 1, ps
    s = s.replace(m.group(0), '', 1)
    k = s.find('<section class="gt-points rxm-points">'); assert k > 0
    j = s.find('</div>', k) + len('</div>')       # fin du bloc de titre .rxm-h
    s = s[:j] + '<p class="gt-section-intro">%s</p>' % ps[0] + s[j:]
    cx.removed += wcount('Astuce'); cx.log.append('encadré Astuce -> chapeau de section A14')
    return s


QUICK_CSS = ('<style id="tt-quick">.rxm .rxm-quick .gt-point .gt-point__icon{background:none!important;box-shadow:none!important;width:auto!important;height:auto!important;display:block!important;border-radius:0}'
             '.rxm .rxm-quick .gt-point .gt-point__icon img{width:88px;height:88px;object-fit:contain;display:block}'
             '@media (width>=900px){.rxm .rxm-quick .gt-points__grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}</style>')


def quick_picks(s, cx):
    """« Notre choix rapide » (liste mascotte) -> A1 + cartes A14 avec la vignette du produit ; textes et liens conservés."""
    m = re.search(r'<section aria-labelledby="re-picks-title" class="re-art re-quick-picks-wrap">.*?</section>', s, re.S); assert m, 'notre choix rapide'
    sec = BeautifulSoup(m.group(0), 'html.parser')
    title = M.txt(sec.select_one('#re-picks-title'))
    cards = ''
    for li in sec.select('li.re-quick-picks__item--visual'):
        im = li.select_one('img.re-quick-picks__thumb'); lab = li.select_one('.re-quick-picks__label'); txt = lab.find_next_sibling('span')
        cards += ('<div class="gt-point"><span class="gt-point__icon"><img src="%s" alt="%s" width="120" height="120" loading="lazy" decoding="async" data-nozoom></span>'
                  '<h3 class="gt-point__title">%s</h3><p class="gt-point__text">%s</p></div>' % (M.A(im['src']), M.A(im.get('alt', '')), M.E(M.txt(lab)), M.inner(txt)))
    assert cards, 'aucun élément'
    new = ('<section class="gt-points rxm-points rxm-quick" aria-labelledby="re-picks-title"><div class="rx rxm-h">' + M.st(M.E(title), 'ti-star', 'v', 're-picks-title')
           + '</div><div class="rx"><div class="rxm-pts"><div class="gt-points__grid">' + cards + '</div></div></div></section>')
    s = s.replace(m.group(0), new, 1).replace('</head>', QUICK_CSS + '</head>', 1)
    cx.log.append('Notre choix rapide -> A1 + cartes A14 (%d)' % cards.count('class="gt-point"'))
    return s


def warning_to_prose(s, cx):
    """Bandeau mascotte « À 5 ans, visez la simplicité… » -> carte de texte du catalogue (même texte)."""
    m = re.search(r'<div class="re-warning-band re-warning-band--mascot" role="note">.*?<div class="re-warning-band__text">(.*?)</div></div>', s, re.S); assert m, 'bandeau'
    s = s.replace(m.group(0), '<div class="gt-prose prose rx-prose rxm-card"><p>%s</p></div>' % m.group(1), 1)
    cx.log.append('bandeau mascotte -> carte de texte'); return s


def toc_add(s, cx, after_label, items):
    """Ajoute au sommaire des ancres vers des titres déjà présents dans la page."""
    i = s.find('<nav class="atoc"'); j = s.find('</nav>', i)
    nav = s[i:j]
    add = ''.join('<a href="#%s">%s</a>' % (hid, M.E(lab)) for hid, lab in items if ('href="#%s"' % hid) not in nav and ('id="%s"' % hid) in s)
    if not add: return s
    k = nav.find('>%s</a>' % after_label) if after_label else -1
    if k < 0: return s[:j] + add + s[j:]
    k = i + k + len('>%s</a>' % after_label)
    cx.log.append('C3 sommaire + ' + add.count('<a ').__str__())
    return s[:k] + add + s[k:]


def sprite_fix(s):
    spr = open(os.path.join(HERE, 'assets', 'rxm-sprite-v1.svg'), encoding='utf-8').read()
    sym = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)".*?</symbol>', spr, re.S)}
    have = set(re.findall(r'<symbol id="(rxc-[^"]+)"', s))
    todo = list(set(re.findall(r'href="#(rxc-[^"]+)"', s)) - have)
    while todo:
        n = todo.pop()
        if n in have or n not in sym: continue
        have.add(n); s = s.replace('</defs></svg>', sym[n] + '</defs></svg>', 1)
        todo += [d for d in re.findall(r'href="#(rxc-[^"]+)"', sym[n]) if d not in have]
    missing = sorted(set(re.findall(r'href="#(rxc-[^"]+)"', s)) - set(re.findall(r'<symbol id="(rxc-[^"]+)"', s)))
    assert not missing, missing
    return s


STEP_FN = dict(unrefonte=unrefonte, tip_to_intro=tip_to_intro, quick_picks=quick_picks, warning_to_prose=warning_to_prose, reword=reword, unlink_go=unlink_go, tables_all=tables_all, readalso=readalso, faq=faq, table_b1=table_b1, picks_b1=picks_b1, cta_pick=cta_pick, toc_add=toc_add)


def run_page(dist, slug, steps, report):
    f = os.path.join(dist, slug, 'index.html')
    if not os.path.isfile(f):
        report[slug] = 'absent'; print('toptraffic: absent', slug); return
    s = open(f, encoding='utf-8').read(); s0 = s
    if MARK in s: report[slug] = 'déjà fait'; print('toptraffic: déjà fait', slug); return
    if 'name="rxm"' not in s:
        report[slug] = 'skip: pas rxm'
        print('toptraffic: skip (pas rxm)', slug)
        return
    cx = Ctx(dist, '/' + slug + '/')
    for st in steps:
        name, kw = (st, {}) if isinstance(st, str) else (st[0], st[1])
        s = STEP_FN[name](s, cx, **kw)
    s = sprite_fix(s)
    s = s.replace('</head>', CSS + '</head>', 1)
    vb, va = M.values(s0), M.values(s)
    lost_vals, gained_vals = vb - va, va - vb
    lost_vals -= cx.allowed_vals
    gained_vals -= cx.allowed_vals
    if lost_vals or gained_vals:
        raise AssertionError('%s prix/dates/notes : avant seul %r, après seul %r' % (slug, list(lost_vals.elements())[:12], list(gained_vals.elements())[:12]))
    lost = M.words(s0) - M.words(s)
    bad = lost - cx.removed
    assert not bad, '%s : mots perdus %s' % (slug, ' '.join(sorted(bad.elements())[:30]))
    open(f, 'w', encoding='utf-8').write(s)
    report[slug] = dict(etapes=cx.log, valeurs=sum(vb.values()), mots_retires=sorted(lost.elements()))
    print('toptraffic: %s OK (%d valeurs identiques, %d étapes)' % (slug, sum(vb.values()), len(cx.log)))


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(HERE)), 'dist')
    rep_path = sys.argv[sys.argv.index('--report') + 1] if '--report' in sys.argv else None
    report = {}
    for name in sorted(os.listdir(TOP)):
        if not name.endswith('.py') or name.startswith('_'): continue
        slug = name[:-3].replace('__', '/')
        assert slug not in NEVER, 'page gérée à part : ' + slug
        spec = importlib.util.spec_from_file_location('tt_' + re.sub(r'\W', '_', slug), os.path.join(TOP, name))
        mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        run_page(dist, slug, mod.STEPS, report)
    if rep_path:
        json.dump(report, open(rep_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
