#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Pages /categorie/<slug>/ (gabarit unique src/pages/categorie/[slug].astro, 69 pages, français uniquement) au format catalogue.

Lancé après massxf (qui a déjà posé l'en-tête A9, le pied A22 et les titres A1) :
  - en-tête A9 : titre + compteur ; le texte d'introduction existant passe sous l'en-tête (il n'est plus enfermé dans la pastille) ;
  - colonne « Sommaire » (liste des titres d'articles) retirée : la page est une liste, pas un article ;
  - liste d'articles = cartes C5 (visuel, pastille de catégorie, titre, extrait, date) ; l'image est celle mise en avant par l'article
    (data-pagefind-meta="image", sinon og:image ; jamais la photo de l'auteur ni un logo), le titre et la date sont ceux de la liste d'origine,
    l'extrait est la meta description de l'article ;
  - bloc d'accueil de la catégorie (« Par où commencer ? »…) : mêmes textes et mêmes liens ; liens → pastilles (C5 « À lire aussi »),
    étapes → liste numérotée, vignettes → bandeau d'images, mini-cartes produit → fiches A12.
Aucun texte, prix, date, lien ni image n'est ajouté ; contrôle automatique des prix/dates/notes et des liens avant/après (la page est laissée telle quelle si écart).
Idempotent. Usage : categorie_postbuild.py DIST
"""
import os, re, sys, glob, json
from urllib.parse import urljoin, urlsplit

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from catalog_lists_lib import *  # noqa: F401,F403
import massxf as M  # noqa: E402  (values(), words())

BAD = re.compile(r"authors/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)", re.I)
OG = re.compile(r"<meta\b[^>]*\bproperty=[\"']og:image[\"'][^>]*\bcontent=[\"']([^\"']+)[\"']", re.I)
IMG = re.compile(r"<img\b[^>]*\bdata-pagefind-meta=[\"']image[\"'][^>]*>", re.I)
SRC = re.compile(r"\bsrc=\"([^\"]+)\"", re.I)
DESC = re.compile(r"<meta\b[^>]*\bname=\"description\"[^>]*\bcontent=\"([^\"]*)\"", re.I)
CATLINK = re.compile(r'<a\b[^>]*\bhref="/categorie/([^"/]+)/"[^>]*>([^<]*)</a>', re.I)
USED = {'i-robot', 'i-cart', 'i-cr', 'i-kid', 'i-star', 'i-tag', 'ti-robot', 'ti-sparks', 'ti-list', 'ti-puzzle'}
_cache = {}


def article_info(dist, url, cur_slug):
    if url in _cache:
        info = _cache[url]
    else:
        f = os.path.join(dist, url.strip('/'), 'index.html')
        info = {'img': '', 'desc': '', 'cats': []}
        if os.path.isfile(f):
            h = open(f, encoding='utf-8', errors='replace').read()
            cands = []
            for tag in IMG.findall(h):
                m = SRC.search(tag)
                if m:
                    cands.append(m.group(1))
            om = OG.search(h)
            if om:
                cands.append(om.group(1))
            for c in cands:
                u = urlsplit(urljoin('https://robot-educatif.info' + url, c.replace('&amp;', '&')))
                if u.netloc and u.netloc != 'robot-educatif.info':
                    continue
                path = u.path + ('?' + u.query if u.query else '')
                if BAD.search(path):
                    continue
                info['img'] = path
                break
            d = DESC.search(h)
            info['desc'] = re.sub(r'\s*[—–-]\s*robot-educatif\.info\s*$', '', html.unescape(d.group(1)).strip()) if d else ''
            seen = []
            for slug, label in CATLINK.findall(h):
                if slug not in [x[0] for x in seen]:
                    seen.append((slug, html.unescape(label).strip()))
            info['cats'] = seen
        _cache[url] = info
    return info


def badge_of(info, cur_slug):
    for slug, label in info['cats']:
        if slug != cur_slug and label:
            return label
    return ''


def pfm(im):
    return ' data-pagefind-meta="image"' if im.has_attr('data-pagefind-meta') else ''


def card(li, dist, cur_slug):
    a = li.find('a')
    href = a['href']
    h2 = a.find('h2')
    title = inner(h2)
    t = a.find('time')
    date = str(t) if t is not None else ''
    info = article_info(dist, href, cur_slug)
    cover = (f'<div class="ac-cover"><img src="{A(info["img"])}" alt="" width="1200" height="630" loading="lazy" decoding="async" data-nozoom>' if info['img']
             else f'<div class="ac-cover rxm-nocover" aria-hidden="true">{ic("i-robot")}')
    b = badge_of(info, cur_slug)
    if b:
        cover += f'<span class="ac-cat">{E(b)}</span>'
    cover += '</div>'
    body = f'<h3>{title}</h3>'
    if info['desc']:
        body += f'<p>{E(info["desc"])}</p>'
    if date:
        body += f'<div class="ac-meta"><span>{date}</span></div>'
    return f'<a class="ac" href="{A(href)}">{cover}<div class="ac-body">{body}</div></a>'


def intro_block(sec, dist):
    """Bloc d'accueil de la catégorie : mêmes textes / liens, mise en forme catalogue."""
    out = ''
    h2 = sec.select_one('.rxm-h') or sec.find('h2')
    if h2 is not None:
        out += str(h2)
    for el in sec.find_all(recursive=False):
        if el is h2 or el.name == 'div' and 'rxm-h' in (el.get('class') or []):
            continue
        cls = el.get('class') or []
        if el.name == 'p':
            out += '<p>' + re.sub(r'\b(des|et|les)(<strong\b)', r'\1 \2', inner(el)) + '</p>'
        elif el.name == 'div' and el.find('img') and not el.get_text(strip=True):
            figs = ''
            for im in el.find_all('img'):
                figs += f'<figure><img src="{A(im["src"])}" alt="{A(im.get("alt", ""))}" width="{A(im.get("width", "160"))}" height="{A(im.get("height", "90"))}" loading="lazy" decoding="async" data-nozoom{pfm(im)}></figure>'
            out += f'<div class="rx-figs">{figs}</div>'
        elif el.name == 'img':
            out += f'<figure class="rx-fig"><img src="{A(el["src"])}" alt="{A(el.get("alt", ""))}" width="{A(el.get("width", "320"))}" height="{A(el.get("height", "180"))}" loading="lazy" decoding="async" data-nozoom{pfm(el)}></figure>'
        elif el.name == 'h3':
            lab = txt(el)
            nxt = el.find_next_sibling()
            if nxt is not None and nxt.name == 'ul' and not nxt.find('img'):
                out += chips(lab, nxt)
                nxt['data-done'] = '1'
            else:
                out += f'<p class="rx-h3"><b>{E(lab)}</b></p>'
        elif el.name == 'ol':
            out += '<ol class="rx-steps">' + ''.join(f'<li>{inner(li)}</li>' for li in el.find_all('li', recursive=False)) + '</ol>'
        elif el.name == 'ul':
            if el.get('data-done'):
                continue
            if el.find('img'):
                out += prods(el)
            else:
                out += chips('', el)
        else:
            out += str(el)
    return out


def chips(label, ul):
    links = ''
    for li in ul.find_all('li', recursive=False):
        for a in li.find_all('a'):
            links += f'<a href="{A(a["href"])}">{inner(a)}</a>'
    k = f'<span class="k">{E(label)}</span>' if label else ''
    return f'<div class="rx-related">{k}{links}</div>'


def prods(ul):
    cards = ''
    for i, li in enumerate(ul.find_all('li', recursive=False)):
        a = li.find('a')
        im = li.find('img')
        name = txt(li.find('strong'))
        cta = txt(li.find('span'))
        rel = ' '.join(a.get('rel') or []) or 'sponsored nofollow noopener'
        var = ['', 'v'][i % 2]
        goa = f' data-go="{A(a["data-go"])}"' if a.get('data-go') else ''
        cards += (f'<article class="cmp-c {var} rx-hcard"><div><h3 class="pname">{E(name)}</h3></div><div class="cmp-body">'
                  f'<img src="{A(im["src"])}" alt="{A(im.get("alt", ""))}" width="{A(im.get("width", "200"))}" height="{A(im.get("height", "150"))}" loading="lazy" decoding="async" data-nozoom{pfm(im)}></div>'
                  f'<div class="cmp-foot"><a class="cta v" href="{A(a["href"])}" target="_blank" rel="{A(rel)}"{goa}>{ic("i-cart")}<span>{E(cta)}</span>{ic("i-cr")}</a></div></article>')
    return f'<div class="rx rx-cq rx-prods"><div class="cmp">{cards}</div></div>'



# --- Vignettes dont le titre est incrusté (09/12/2026, proposition validée) -------------------------------------
# Les vignettes /images/blog-thumbnails/<article>.webp portent le titre de l'article écrit dans l'image : il apparaît deux fois
# sur la carte C5. On les remplace par une image déjà présente sur le site et sans texte :
#   1. /images/illustrations/<article>.webp si elle existe (29 articles) ;
#   2. sinon l'image retenue au cas par cas (COVER_PICK, 14 articles) ;
#   3. sinon la vignette actuelle est conservée (4 articles, aucune image adaptée).
# Aucun texte, lien, prix ni date n'est modifié. Idempotent.
COVER_PICK = {
    'atelier-stem-imprimante-3d-neuheiten-2026-2027': '/images/editorial/re-classe-1200.webp',
    'lego-education-computer-science-ai-2026-alternatives-spike-prime': '/images/illustrations/alternatives-lego-spike-comparatif-2026.webp',
    'marque-elegoo': '/images/products/elegoo-robot-car.webp',
    'marque-lego': '/images/products/lego-spike-essential.webp',
    'marque-makeblock': '/images/products/mbot.webp',
    'marque-matatalab': '/images/products/tale-bot-pro-kit.webp',
    'marque-raspberry-pi': '/images/products/raspberry-pi-5-8gb.webp',
    'marque-sonoff': '/images/products/sonoff-zbdongle-e.webp',
    'marques': '/images/editorial/re-guide-comparer-1200.webp',
    'mblock-depannage-codes-erreurs-mbot-arduino': '/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp',
    'mblock-en-ligne-programmer-sans-installer': '/images/illustrations/logiciel-mblock-illustration-1200.webp',
    'quel-robot-acheter-enfant-7-ans-guide-achat': '/images/editorial/re-age-7-1200.webp',
    'robot-programmable-scratch-lequel-choisir': '/images/editorial/re-projet-scratch-1200.webp',
    'robots-educatifs-2026-2027-nouveautes-calendrier-comparatif': '/images/editorial/re-guide-comparer-1200.webp',
}
CARD_RE = re.compile(r'(<a class="ac" href="(/[^"]+)">\s*<div class="ac-cover[^"]*">\s*<img\b[^>]*?\bsrc=")([^"]+)(")')


PUBLIC = os.path.join(os.path.dirname(os.path.dirname(HERE)), 'public')


def _exists(dist, rel):
    rel = rel.lstrip('/')
    return os.path.isfile(os.path.join(dist, rel)) or os.path.isfile(os.path.join(PUBLIC, rel))


def cover_for(dist, article):
    ill = '/images/illustrations/%s.webp' % article
    if _exists(dist, ill):
        return ill
    pick = COVER_PICK.get(article)
    if pick and _exists(dist, pick):
        return pick
    return None


PROD_COVER_RE = re.compile(r'(<a class="ac" href="/(?:' + '|'.join(re.escape(k) for k in COVER_PICK) + r')/">\s*<div class="ac-cover)("[^>]*>\s*<img\b[^>]*?\bsrc="/images/products/)')
CONTAIN_CSS = (".rxm .rx-cat .ac-cover.rx-cover-contain{background:#fff}"
              ".rxm .rx-cat .ac-cover.rx-cover-contain img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;object-fit:contain!important;object-position:center!important;background:#fff}")


def swap_covers(path, dist):
    s = open(path, encoding='utf-8').read()
    n = 0

    def rep(m):
        nonlocal n
        src = m.group(3)
        if '/images/blog-thumbnails/' not in src:
            return m.group(0)
        article = m.group(2).strip('/')
        new = cover_for(dist, article)
        if not new:
            return m.group(0)
        n += 1
        return m.group(1) + new + m.group(4)

    out = CARD_RE.sub(rep, s)
    # photos produit (carrées, 600x600) dans une couverture 1200/630 : object-fit cover rogne le haut et le bas du produit.
    # Elles passent en object-fit: contain sur fond blanc (style des fiches produit du catalogue).
    out2 = PROD_COVER_RE.sub(lambda m: m.group(1) + ' rx-cover-contain' + m.group(2), out)
    if out2 != out:
        out = out2
        n = n or 1
    if 'rx-cover-contain' in out and 'rxm-cover-contain' not in out:
        out = out.replace('</head>', '<style id="rxm-cover-contain">' + CONTAIN_CSS + '</style></head>', 1)
    if out != s:
        open(path, 'w', encoding='utf-8', newline='\n').write(out)
        os.chmod(path, 0o644)
    return n


def transform(path, dist):
    s = open(path, encoding='utf-8').read()
    if 'id="rxm-lists"' in s:
        return 'deja'
    a = s.find('<main')
    b = s.find('</main>', a)
    if a < 0 or b < 0 or 'name="rxm"' not in s:
        return 'ignoree'
    cur_slug = path.rstrip('/').split(os.sep)[-2]
    main = s[a:b]
    so = BeautifulSoup(main, 'html.parser')
    ph = so.select_one('.ph-head')
    lw = so.select_one('.list-wrap')
    plist = so.select_one('ul.post-list')
    if ph is None or lw is None or plist is None:
        return 'ignoree'
    sub = ph.select_one('.sub')
    by = ph.select_one('.by')
    h1 = ph.find('h1')
    head = (f'<div class="ph-head rxm-ph" role="banner"><div class="ttl"><h1>{inner(h1)}</h1>'
            + (f'<div class="by">{inner(by)}</div>' if by is not None else '') + '</div></div>')
    intro = f'<p class="rx-cat-intro">{inner(sub)}</p>' if sub is not None and txt(sub) else ''
    back = lw.select_one('a.back')
    backh = f'<a class="rx-back" href="{A(back["href"])}">{inner(back)}</a>' if back is not None else ''
    sec = lw.find('section', class_='intro')
    sech = f'<section class="rx-block">{intro_block(sec, dist)}</section>' if sec is not None else ''
    cards = ''.join(card(li, dist, cur_slug) for li in plist.find_all('li', recursive=False))
    grid = f'<div class="ac-grid">{cards}</div>'
    new_main_inner = (f'<div class="page-layout page-layout--sans-sommaire"><article><div class="prose rx-cat">{head}'
                      f'<div class="rx">{intro}{backh}{sech}{grid}</div></div></article></div>')
    # <main …> conservé tel quel
    mo = re.match(r'<main[^>]*>', main).group(0)
    new = s[:a] + mo + new_main_inner + s[b:]
    # contrôles : prix/dates/notes identiques, tous les liens d'origine conservés
    # aucune valeur d'origine perdue ; les seules valeurs en plus viennent des extraits (meta description) des articles cités
    if M.values(s) - M.values(new):
        return 'laissee : prix/dates/notes perdus'
    old_links = set(re.findall(r'href="([^"#][^"]*)"', main))
    new_links = set(re.findall(r'href="([^"#][^"]*)"', new_main_inner))
    lost = {l for l in old_links - new_links if not l.startswith('/#')}
    if lost:
        return 'laissee : liens perdus ' + ','.join(sorted(lost)[:5])
    new = new.replace('</head>', '<style id="rxm-lists">' + LISTS_CSS + '</style></head>', 1)
    new = ensure_symbols(new, USED)
    open(path, 'w', encoding='utf-8', newline='\n').write(new)
    os.chmod(path, 0o644)
    return 'ok'


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else 'dist'
    res = {}
    swapped = 0
    for f in sorted(glob.glob(os.path.join(dist, 'categorie', '*', 'index.html'))):
        r = transform(f, dist)
        res[r] = res.get(r, 0) + 1
        swapped += swap_covers(f, dist)
        if r.startswith('laissee'):
            print('categorie_postbuild:', f, r)
    res['vignettes_remplacees'] = swapped
    print('categorie_postbuild:', json.dumps(res))
    if any(k.startswith('laissee') for k in res):
        sys.exit(1)


if __name__ == '__main__':
    main()
