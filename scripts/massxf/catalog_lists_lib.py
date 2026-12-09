# -*- coding: utf-8 -*-
"""Outils communs aux postbuilds « listes » (pages /categorie/… et blocs produits de l'accueil).

Ne produit que du HTML au format des blocs du catalogue (A9, C5, A12) à partir de données DÉJÀ présentes
dans la page ou dans l'article cité : aucun texte, prix, date ni lien n'est inventé.
"""
import html, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
_VENDOR = os.path.join(HERE, 'vendor')
if os.path.isdir(_VENDOR) and _VENDOR not in sys.path:
    sys.path.insert(0, _VENDOR)
from bs4 import BeautifulSoup, Tag  # noqa: E402

E = lambda t: html.escape(t, quote=False)
A = lambda t: html.escape(t, quote=True)
WS = re.compile(r'[ \t\r\n]+')


def txt(el):
    return WS.sub(' ', el.get_text()).strip() if el is not None else ''


def inner(el):
    return el.decode_contents().strip() if el is not None else ''


def strip_cid(h):
    return re.sub(r'\s+data-astro-cid-[\w-]+(="[^"]*")?', '', h)


_SPRITE = None


def sprite_symbols():
    global _SPRITE
    if _SPRITE is None:
        p = os.path.join(HERE, 'assets', 'rxm-sprite-v1.svg')
        s = open(p, encoding='utf-8').read()
        _SPRITE = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)".*?</symbol>', s, re.S)}
    return _SPRITE


def ensure_symbols(s, names):
    """Ajoute à la page les symboles rxc-<name> manquants (sprite inline de la page, sinon un sprite neuf)."""
    sym = sprite_symbols()
    missing = [n for n in sorted(set(names)) if ('id="rxc-%s"' % n) not in s and ('rxc-' + n) in sym]
    if not missing:
        return s
    add = ''.join(sym['rxc-' + n] for n in missing)
    m = re.search(r'(<svg id="rxc-sprite"[^>]*><defs>)', s)
    if m:
        k = s.find('</defs>', m.end())
        return s[:k] + add + s[k:]
    sp = '<svg id="rxc-sprite" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + add + '</defs></svg>'
    return s.replace('</body>', sp + '</body>', 1)


def ic(name, cls=''):
    return f'<svg{(" class=%s" % A(cls)) if cls else ""}><use href="#rxc-{name}"/></svg>'


def st(title_html, icon, var='', hid=''):
    idattr = f' id="{A(hid)}"' if hid else ''
    return (f'<h2 class="st{(" " + var) if var else ""}"{idattr}><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-{icon}"/></svg></span>'
            f'<span class="st-band">{title_html}</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks"/></svg></h2>')


# Libellés de la fiche produit A12 : ceux déjà utilisés par GuideProductCard.astro (6 langues, uk/ca = en)
A12_L10N = {
    'fr': dict(forWho='Pour qui ?', strengths='Les points forts', on='sur', seeOffer='Voir l’offre sur Amazon', seePrice='Voir le prix sur Amazon', affiliate='Lien affilié'),
    'en': dict(forWho='Who is it for?', strengths='Strengths', on='on', seeOffer='See the offer on Amazon', seePrice='Price on Amazon', affiliate='Affiliate link'),
    'de': dict(forWho='Für wen?', strengths='Stärken', on='bei', seeOffer='Angebot bei Amazon ansehen', seePrice='Preis bei Amazon', affiliate='Affiliate-Link'),
    'it': dict(forWho='Per chi?', strengths='Punti di forza', on='su', seeOffer='Vedi l’offerta su Amazon', seePrice='Prezzo su Amazon', affiliate='Link affiliato'),
    'es': dict(forWho='¿Para quién?', strengths='Puntos fuertes', on='en', seeOffer='Ver la oferta en Amazon', seePrice='Precio en Amazon', affiliate='Enlace de afiliado'),
    'nl': dict(forWho='Voor wie?', strengths='Sterke punten', on='bij', seeOffer='Bekijk het aanbod op Amazon', seePrice='Prijs op Amazon', affiliate='Affiliatelink'),
}
SHOP_BY_GO = {'fr': 'Amazon.fr', 'be': 'Amazon.fr', 'us': 'Amazon.com', 'gb': 'Amazon.co.uk', 'uk': 'Amazon.co.uk', 'ca': 'Amazon.ca',
              'de': 'Amazon.de', 'es': 'Amazon.es', 'it': 'Amazon.it', 'nl': 'Amazon.nl'}


def page_lang(s):
    m = re.search(r'<html[^>]*\blang="([a-zA-Z-]+)"', s)
    k = (m.group(1) if m else 'fr').lower().split('-')[0]
    return k if k in A12_L10N else 'en'


def shop_of(href):
    m = re.match(r'/go/az-([a-z]{2})-', href or '')
    if m and m.group(1) in SHOP_BY_GO:
        return SHOP_BY_GO[m.group(1)]
    m = re.match(r'https?://(?:www\.)?(amazon\.[a-z.]+)/', href or '')
    return m.group(1).capitalize() if m else ''


def a12_card(i, brand_html, name, img_src, img_alt, who_html, strengths_li, price, when, href, rel, L, shop,
             guide_href='', guide_label='', go_attr=True, pid=''):
    """Fiche produit A12 du catalogue (page 4 ans « Cinq modèles… ») : marque, nom, photo, Pour qui ?, Les points forts,
    pastille de prix jaune « sur Amazon.fr », date du relevé, bouton violet, mention « Lien affilié »."""
    var = ['', 'v'][i % 2]
    pidattr = f' id="{A(pid)}" aria-labelledby="{A(pid)}-title"' if pid else ''
    tid = f' id="{A(pid)}-title"' if pid else ''
    feat = ''
    if who_html:
        feat += f'<div><h5>{ic("i-kid")}<span>{E(L["forWho"])}</span></h5><p>{who_html}</p></div>'
    if strengths_li:
        feat += f'<div><h5>{ic("i-star")}<span>{E(L["strengths"])}</span></h5><ul class="checks">{strengths_li}</ul></div>'
    body = ''
    if img_src:
        body += f'<img src="{A(img_src)}" alt="{A(img_alt)}" width="300" height="300" loading="lazy" decoding="async" data-nozoom>'
    body += f'<div class="feat">{feat}</div>'
    foot = ''
    if price:
        foot += f'<span class="price">{ic("i-tag")}<span><b>{price}</b><small>{E(L["on"])} {E(shop)}</small></span></span>'
        if when:
            foot += f'<span class="when">{when}</span>'
    label = L['seeOffer'] if price else L['seePrice']
    goa = ' data-go="amazon"' if go_attr else ''
    foot += (f'<a class="cta v" href="{A(href)}" target="_blank" rel="{A(rel)}"{goa}>{ic("i-cart")}<span>{E(label)}</span>{ic("i-cr")}</a>')
    after = f'<p class="when rx-affl">{E(L["affiliate"])}</p>'
    if guide_href:
        after += f'<a class="rx-guide" href="{A(guide_href)}">{E(guide_label)}</a>'
    return (f'<article class="cmp-c {var} rx-hcard"{pidattr}><div class="brand">{brand_html}</div><div><h3 class="pname"{tid}>{E(name)}</h3></div>'
            f'<div class="cmp-body">{body}</div><div class="cmp-foot">{foot}</div><div class="rx-cfoot">{after}</div></article>')


LISTS_CSS = """
.rxm .rx-cat .rx-cat-intro{max-width:70ch;margin:0 0 1.1rem;font-size:1rem;line-height:1.55;color:var(--text,#2b3a52)}
.rxm .rx-cat .rx-back{display:inline-flex;align-items:center;gap:6px;margin:0 0 1.1rem;padding:6px 14px;border-radius:999px;border:1.5px solid var(--line,#e3e9f0);background:#fff;color:var(--ink,#101c32);font:800 .85rem var(--f-body,inherit);text-decoration:none}
.rxm .rx-cat .rx-back:hover{border-color:var(--mint-strong,#087c73)}
.rxm .rx-cat .rx-block{margin:0 0 1.6rem}
.rxm .rx-cat .rx-block>p{max-width:70ch;line-height:1.55}
.rxm .rx-cat .rx-figs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 1rem}
.rxm .rx-cat .rx-figs figure,.rxm .rx-cat figure.rx-fig{margin:0;border-radius:var(--r,16px);overflow:hidden;background:#fff;border:1px solid var(--line,#e3e9f0);box-shadow:var(--sh-sm)}
.rxm .rx-cat .rx-figs img,.rxm .rx-cat figure.rx-fig img{display:block;width:100%;height:100%;aspect-ratio:16/9;object-fit:cover;border:0;border-radius:0;box-shadow:none}
.rxm .rx-cat figure.rx-fig{max-width:480px}
.rxm .rx-cat .rx-steps{list-style:none;counter-reset:rxs;margin:0 0 1rem;padding:0;display:grid;gap:10px;max-width:70ch}
.rxm .rx-cat .rx-steps li{counter-increment:rxs;position:relative;margin:0;padding:10px 14px 10px 52px;background:#fff;border:1px solid var(--line,#e3e9f0);border-radius:var(--r,16px);line-height:1.45}
.rxm .rx-cat .rx-steps li::before{content:counter(rxs);position:absolute;left:12px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:var(--mint,#48e5cb);color:var(--ink,#101c32);font:800 .9rem/28px var(--f-head,inherit);text-align:center}
.rxm .rx-cat .rx-steps a{font-weight:800}
.rxm .rx-cat .rx-related{margin:0 0 1rem}
.rxm .rx-cat .rx-related a{text-decoration:none}
.rxm .rx-cat .rx-related a:hover{border-color:var(--mint-strong,#087c73)}
.rxm .rx-cat .rx-prods{margin:0 0 1.2rem}
.rxm .rx-cat .rx-prods .cmp-body{grid-template-columns:1fr}
.rxm .rx-cat .rx-prods .cmp-body img{max-height:150px;margin:0 auto}
.rxm .rx-cat .rx-list-t{margin:1.4rem 0 .9rem}
.rxm .rx-cat .ac time{white-space:nowrap}
.rxm .rx-cat .ac-cover img,.rxm .rx-cat .rx-figs img,.rxm .rx-cat figure.rx-fig img{margin:0!important}
.rxm .rx-cat .ac-body h3{margin:0}
.rxm .rx-cat .ac-cover .ac-cat{max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rxm .rx .cmp-c .rx-cfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:8px}
.rxm .rx .cmp-c .rx-cfoot .rx-affl{margin:0}
.rxm .rx .cmp-c .rx-guide{font:800 .85rem var(--f-body,inherit);color:var(--mint-strong,#087c73);text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--mint,#48e5cb)}
.rxm .rx .cmp-c .feat ul.checks{margin:2px 0 0 28px;padding:0;font-size:.82rem;line-height:1.35;color:var(--text,#2b3a52)}
.rxm .rx .cmp-c .brand b{display:inline}
.rxm .rx .rx-hearts{align-items:stretch}
.rxm .rx .rx-hearts .cmp-c{height:100%}
.rxm .rx .rx-hearts .cmp-body{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center}
.rxm .rx .rx-hearts .cmp-body img{max-height:200px;background:#fff!important}
.rxm .rx .rx-hearts .cmp-foot{margin-top:auto;padding-top:14px}
@media (max-width:760px){.rxm .rx-cat .rx-figs{grid-template-columns:1fr}.rxm .rx .rx-hearts .cmp-body{grid-template-columns:1fr}}
"""
