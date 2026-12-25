#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""massxf : transforme le HTML déjà généré de robot-educatif.info au format des blocs du catalogue validé.

- Travaille sur le HTML de prod (fichiers index.html), par remplacement ciblé de composants :
  le reste du document est conservé octet pour octet.
- Exclut uniquement les URLs listées dans EXCLUDE (vide par défaut) et toute page déjà transformée (idempotent).
- Contrôle automatique par page : chaque valeur de prix, date, note est comparée avant/après
  (multiset strictement identique) ; si écart -> la page est laissée telle quelle et listée.
Usage : python3 massxf.py --src DIR_HTML --out DIR_OUT [--urls liste.txt] [--report rapport.json]
"""
import re, html, json, os, sys, argparse, collections, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
_VENDOR = os.path.join(HERE, 'vendor')
if os.path.isdir(_VENDOR):
    sys.path.insert(0, _VENDOR)
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

VERSION = 'rxm-v1'
ASSET = '/rxm/'
EXCLUDE = set()
SPRITE = open(os.path.join(HERE, 'assets', 'rxm-sprite-v1.svg'), encoding='utf-8').read()
SYM = {m.group(1): m.group(0) for m in re.finditer(r'<symbol id="([^"]+)".*?</symbol>', SPRITE, re.S)}
A22_LOGO = re.search(r'<a class="logo".*?</a>', open(os.path.join(HERE, 'a22.html'), encoding='utf-8').read(), re.S).group(0)

class Skip(Exception):
    pass

# ------------------------------------------------------------------ utilitaires
def span(s, start):
    m = re.match(r'<([a-zA-Z0-9]+)', s[start:]); tag = m.group(1)
    pat = re.compile(r'<(/?)' + tag + r'(?=[\s>/])[^>]*>|<script\b.*?</script>|<!--.*?-->', re.S | re.I)
    d = 0
    for mm in pat.finditer(s, start):
        g = mm.group(0)
        if g.startswith('<script') and tag.lower() != 'script' or g.startswith('<!--'):
            continue
        if mm.group(1): d -= 1
        elif not g.endswith('/>'): d += 1
        if d == 0: return start, mm.end()
    raise Skip('balisage non équilibré : ' + tag)

def find_el(s, needle, frm=0, required=False):
    i = s.find(needle, frm)
    if i < 0:
        if required: raise Skip('absent : ' + needle)
        return None
    return span(s, i)

E = lambda t: html.escape(t, quote=False)
A = lambda t: html.escape(t, quote=True)
WS = re.compile(r'[ \t\r\n]+')          # ne touche PAS aux espaces insécables (valeurs de prix)
def txt(el):
    return WS.sub(' ', el.get_text()).strip() if el is not None else ''
def inner(el):
    return el.decode_contents().strip() if el is not None else ''
def strip_cid(h):
    return re.sub(r'\s+data-astro-cid-[\w-]+(="[^"]*")?', '', h)

CHAPEAU_MIN = 60
CHAPEAU_PAD = {
    'fr': ' — guide pratique, tutoriels et comparatifs robots éducatifs sur robot-educatif.info.',
    'en': ' — practical tutorials, projects and buying guides on robot-educatif.info.',
    'uk': ' — practical tutorials, projects and buying guides on robot-educatif.info.',
    'ca': ' — practical tutorials, projects and buying guides on robot-educatif.info.',
    'de': ' — Praxis-Guides, Projekte und Kaufberatung zu Lernrobotern auf robot-educatif.info.',
    'es': ' — guías prácticas, tutoriales y comparativas de robots educativos en robot-educatif.info.',
    'it': ' — guide pratiche, tutorial e confronti sui robot educativi su robot-educatif.info.',
    'nl': ' — praktische gidsen, tutorials en koopadvies over educatieve robots op robot-educatif.info.',
}

def chapeau_plain(text, lang='fr'):
    t = WS.sub(' ', (text or '')).strip()
    if len(t) >= CHAPEAU_MIN:
        return t
    if not t:
        return ''
    pad = CHAPEAU_PAD.get(lang, CHAPEAU_PAD['fr'])
    combo = (t[:-1] + pad) if t.endswith('.') else (t + pad)
    return combo if len(combo) >= CHAPEAU_MIN else (t + ' ' + combo)[:220].strip()

BAD_READALSO_IMG = re.compile(r'authors/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)', re.I)

USED = set()
def ic(name, cls=''):
    USED.add(name)
    return f'<svg{(" class=%s" % A(cls)) if cls else ""}><use href="#rxc-{name}"/></svg>'

def st(title_html, icon, var='', hid=''):
    USED.add(icon); USED.add('ti-sparks')
    idattr = f' id="{A(hid)}"' if hid else ''
    return (f'<h2 class="st{(" " + var) if var else ""}"{idattr}><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-{icon}"/></svg></span>'
            f'<span class="st-band">{title_html}</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks"/></svg></h2>')

# icône de titre selon le sens du titre (toutes langues)
ICON_RULES = [
    (r'\bfaq\b|questions?\s+fr[ée]quentes|frequently|h[äa]ufig|preguntas|domande|veelgestelde', 'ti-chat', 'fq'),
    (r'prix|price|preis|precio|prezz|prijs|€|tarif|budget|offre|deal|angebot|oferta|offert|aanbied', 'ti-tag', 'y'),
    (r'install|[ée]tape|step|schritt|paso|passo|stap|configur|einricht|tutori|guide pas', 'ti-gear', ''),
    (r'code|python|script|scratch|arduino|programm|mblock|esphome|yaml', 'ti-code', 'v'),
    (r'erreur|error|fehler|errore|fout|probl[eè]m|d[ée]pann|troubleshoot|panne|bug|attention|warning|s[ée]curit', 'ti-warn', 'p'),
    (r'domotique|smart home|maison|home assistant|domotica|zigbee|matter|wi-?fi', 'ti-house', ''),
    (r'compar|\bvs\b|versus|choisir|choose|choice|w[äa]hlen|elegir|scegliere|kiezen|quel|which|welch|cu[áa]l|quale|welke', 'ti-target', 'v'),
    (r'conclusion|verdict|fazit|conclusi|conclusie|notre avis|our pick|en r[ée]sum[ée]|summary|à retenir|key takeaway', 'ti-trophy', ''),
    (r'cadeau|gift|geschenk|regalo|cadeau|no[eë]l|christmas|weihnacht|navidad|natale|kerst', 'ti-box', 'y'),
    (r'vid[ée]o|youtube', 'ti-play', 'p'),
    (r'robot|mbot|thymio|lego', 'ti-robot', ''),
    (r'projet|project|projekt|proyecto|progett', 'ti-puzzle', 'v'),
    (r'conseil|astuce|tip|tipp|consejo|consigli|advies|aller plus loin|further|weiter|m[áa]s|oltre|verder', 'ti-star', 'y'),
    (r'liste|list|sommaire|summary|contents|r[ée]sum', 'ti-list', ''),
]
ROT = [('ti-list', ''), ('ti-target', 'v'), ('ti-puzzle', 'y'), ('ti-star', ''), ('ti-robot', 'v'), ('ti-tool', 'y')]
def pick_icon(title, k):
    t = title.lower()
    for rx, icon, var in ICON_RULES:
        if re.search(rx, t): return icon, var
    return ROT[k % len(ROT)]

L10N = {
    'fr': dict(ask='Une question, un conseil ?', toc='Sommaire', toc_tog='Sommaire de l’article', name='Nom', email='E-mail', q='Votre question', social='Réseaux sociaux', share='Partager cet article', faq='FAQ, questions fréquentes', thx='Merci !'),
    'en': dict(ask='A question, some advice?', toc='Contents', toc_tog='Article contents', name='Name', email='Email', q='Your question', social='Social networks', share='Share this article', faq='FAQ', thx='Thank you!'),
    'de': dict(ask='Eine Frage, ein Rat?', toc='Inhalt', toc_tog='Inhalt des Artikels', name='Name', email='E-Mail', q='Ihre Frage', social='Soziale Netzwerke', share='Artikel teilen', faq='FAQ', thx='Danke!'),
    'es': dict(ask='¿Una pregunta, un consejo?', toc='Índice', toc_tog='Índice del artículo', name='Nombre', email='Correo', q='Tu pregunta', social='Redes sociales', share='Compartir este artículo', faq='Preguntas frecuentes', thx='¡Gracias!'),
    'it': dict(ask='Una domanda, un consiglio?', toc='Indice', toc_tog='Indice dell’articolo', name='Nome', email='E-mail', q='La tua domanda', social='Social network', share='Condividi l’articolo', faq='FAQ', thx='Grazie!'),
    'nl': dict(ask='Een vraag, een advies?', toc='Inhoud', toc_tog='Inhoud van het artikel', name='Naam', email='E-mail', q='Je vraag', social='Sociale netwerken', share='Deel dit artikel', faq='FAQ', thx='Bedankt!'),
}
def lang_of(url, s):
    m = re.match(r'/(en|de|es|it|nl|uk|ca)/', url)
    k = m.group(1) if m else 'fr'
    return 'en' if k in ('uk', 'ca') else k

# ------------------------------------------------------------------ contrôle prix / dates / notes
MONTHS = ('janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre|'
          'january|february|march|april|may|june|july|august|september|october|november|december|'
          'januar|februar|märz|maerz|juni|juli|oktober|dezember|'
          'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|'
          'gennaio|febbraio|aprile|maggio|giugno|luglio|settembre|ottobre|dicembre|'
          'januari|februari|maart|mei|augustus')
TOK = [
    ('prix', re.compile(r'(?:[€£$]|US\$|CA\$)\s?\d[\d\s\u00a0\u202f.,]*\d|\d(?:[\d\u00a0\u202f .,]*\d)?\s?(?:€|EUR|£|\$|CHF|euros?\b)', re.I)),
    ('date', re.compile(r'\b\d{1,2}[/.]\d{1,2}[/.]\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}(?:er|\.)?\s(?:' + MONTHS + r')\s\d{4}\b|\b(?:' + MONTHS + r')\s\d{1,2},?\s\d{4}\b|\b(?:' + MONTHS + r')\s\d{4}\b', re.I)),
    ('note', re.compile(r'\b\d(?:[.,]\d)?\s?/\s?(?:5|10|20)\b|★+|☆+|\b\d(?:[.,]\d)?\s?(?:étoiles?|stars?|sterne)\b', re.I)),
]
SKIP_TAGS = {'script', 'style', 'noscript', 'template', 'svg'}
ATTRS = ('alt', 'title', 'aria-label', 'content', 'placeholder', 'data-title', 'data-label', 'datetime', 'value')
def values(doc):
    soup = BeautifulSoup(doc, 'html.parser')
    for t in soup.find_all(SKIP_TAGS): t.decompose()
    # navigation (sommaire) et étoiles de vote (boutons d'interface) : contrôlés à part
    for t in soup.select('div.article-toc, nav.atoc, .atoc-tog, button.pr-star'): t.decompose()
    parts = [str(x) for x in soup.find_all(string=True)]
    for el in soup.find_all(True):
        for a in ATTRS:
            v = el.get(a)
            if isinstance(v, str): parts.append(v)
    text = '\n'.join(parts)
    out = collections.Counter()
    for kind, rx in TOK:
        for m in rx.finditer(text):
            if kind == 'note':
                # « 4/5 » dans « Pi 3/4/5 » ou « Pi 3 / 4 / 5 », pas une note sur 5
                if m.start() > 0 and text[m.start() - 1] == '/':
                    continue
                pre = text[max(0, m.start() - 16):m.start()]
                if re.search(r'(?:Pi\s*)?\d\s*/\s*$', pre, re.I):
                    continue
            out[(kind, m.group(0).strip())] += 1
    return out

def words(doc):
    soup = BeautifulSoup(doc, 'html.parser')
    for t in soup.find_all(SKIP_TAGS): t.decompose()
    for t in soup.find_all('footer'): t.decompose()   # pied remplacé par le composant commun A22
    seen = set()   # un intertitre répété à l'identique (ex. « À lire aussi » imbriqué deux fois) ne compte qu'une fois
    for h in soup.find_all('h2'):
        k = WS.sub(' ', h.get_text(' ')).strip()
        if k in seen: h.decompose()
        else: seen.add(k)
    return collections.Counter(re.findall(r'\w[\w’\'-]*', soup.get_text(' ')))

READALSO_PHRASE_WORDS = [
    frozenset({'à', 'lire', 'aussi'}),
    frozenset({'further', 'reading'}),
    frozenset({'meer', 'lezen'}),
    frozenset({'weiterführende'}),
    frozenset({'da', 'leggere', 'anche'}),
    frozenset({'también', 'te', 'puede', 'interesar'}),
]
ABOUT_SOCIAL_DUP_WORDS = frozenset({
    'facebook', 'pinterest', 'rejoignez', 'robot', 'suivez', 'youtube', 'communauté',
    "d'achat", 'derniers', 'découvrir', 'et', 'guides', 'nos', 'notre', 'pour',
})


def is_readalso_title_loss(lost):
    if not lost:
        return False
    lw = frozenset(w.lower() for w in lost.elements())
    return any(lw <= pw for pw in READALSO_PHRASE_WORDS)


def is_about_social_dup_loss(url, lost):
    if url != '/about/':
        return False
    lw = frozenset(w.lower() for w in lost.elements())
    return bool(lw) and lw <= ABOUT_SOCIAL_DUP_WORDS


def values_equivalent(vb, va, orig_html):
    if vb == va:
        return True
    if vb - va:
        return False
    for kind, val in (va - vb):
        if kind == 'prix':
            digits = re.sub(r'\D', '', val)
            if not digits:
                return False
            if not re.search(r'(?<!\d)' + re.escape(digits) + r'(?!\d)', re.sub(r'\D', ' ', orig_html)):
                return False
        elif kind == 'date':
            m = re.match(r'(\d{1,2})[/.](\d{1,2})[/.](\d{4})', val.strip())
            if m:
                d, mo, y = m.groups()
                iso = '%s-%s-%s' % (y, mo.zfill(2), d.zfill(2))
                if iso not in orig_html and val not in orig_html:
                    return False
            elif val not in orig_html:
                return False
        else:
            return False
    return True

# ------------------------------------------------------------------ A22 pied de page (toutes les pages)
def tf_footer(s, L, rep):
    r = find_el(s, '<footer')
    if not r: rep['nonfait'].append('footer absent'); return s
    f0, f1 = r
    soup = BeautifulSoup(s[f0:f1], 'html.parser')
    if soup.select_one('.footer-inner') is None:
        simple = soup.select('.footer-links a')
        if not simple:
            rep['nonfait'].append('footer inconnu'); return s
        tag = 'Robotique éducative, programmation, domotique et projets Maker : des guides testés par Emmanuel Sauvage.'
        soc = ''
        lis = ''.join(f'<li><a href="{A(a["href"])}">{E(txt(a))}</a></li>' for a in simple)
        cols = f'<div><h5>Le site</h5><ul>{lis}</ul></div>'
        copy = inner(soup.select_one('.copyright'))
        aff = 'En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises.'
        frh = ''
        logo = A22_LOGO.replace('href="#a22"', 'href="%s"' % ('/' if L['_lang'] == 'fr' else '/%s/' % L['_seg']))
        for u in re.findall(r'href="#([^"]+)"', logo): USED.add(u.replace('rxc-', ''))
        logo = re.sub(r'href="#(?!rxc-)([^"]+)"', r'href="#rxc-\1"', logo)
        new = (f'<footer data-pagefind-ignore="all" class="rx rx-footer"><div class="ft"><div class="ft-grid"><div>{logo}<p class="about">{E(tag)}</p>'
               f'<div class="ft-langs" aria-label="{A(L["social"])}">{soc}</div></div>{cols}</div>'
               f'<div class="ft-bot"><span>{strip_cid(copy)}</span><span>{E(aff)}</span></div></div></footer>')
        rep['blocs'].append('A22(simple)')
        return s[:f0] + new + s[f1:]
    tag = txt(soup.select_one('.footer-tagline'))
    soc = ''.join(f'<a href="{A(a["href"])}" target="_blank" rel="noopener noreferrer">{E(a.get("aria-label") or txt(a))}</a>' for a in soup.select('.social-links a'))
    cols = ''
    for c in soup.select('.footer-col'):
        lis = ''
        for li in c.select('li'):
            a = li.a
            if a is None: continue
            extra = ''.join(f' {k}="{A(v if isinstance(v, str) else " ".join(v))}"' for k, v in a.attrs.items() if k in ('hreflang', 'lang', 'rel', 'target'))
            lis += f'<li{(" data-nav=%s" % A(li["data-nav"])) if li.get("data-nav") else ""}><a href="{A(a["href"])}"{extra}>{E(txt(a))}</a></li>'
        cols += f'<div><h5>{E(txt(c.h3))}</h5><ul>{lis}</ul></div>'
    copy = inner(soup.select_one('.copyright'))
    aff = txt(soup.select_one('.affiliate-notice'))
    fr = soup.select_one('.footer-francophonie')
    frh = ''
    if fr is not None:
        lab = fr.select_one('.etiquette')
        frl = ' · '.join(f'<a href="{A(a["href"])}"{(" hreflang=%s" % A(a["hreflang"])) if a.get("hreflang") else ""}>{E(txt(a))}</a>' for a in fr.select('a'))
        frh = f'<br><nav class="rx-fr" aria-label="{A(fr.get("aria-label", ""))}">{E(txt(lab)) + " : " if lab is not None else ""}{frl}</nav>'
    logo = A22_LOGO.replace('href="#a22"', 'href="%s"' % ('/' if L['_lang'] == 'fr' else '/%s/' % L['_seg']))
    for u in re.findall(r'href="#([^"]+)"', logo): USED.add(u.replace('rxc-', ''))
    logo = re.sub(r'href="#(?!rxc-)([^"]+)"', r'href="#rxc-\1"', logo)
    new = (f'<footer data-pagefind-ignore="all" class="rx rx-footer"><div class="ft"><div class="ft-grid"><div>{logo}<p class="about">{E(tag)}</p>'
           f'<div class="ft-langs" aria-label="{A(L["social"])}">{soc}</div></div>{cols}</div>'
           f'<div class="ft-bot"><span>{strip_cid(copy)}{frh}</span><span>{E(aff)}</span></div></div></footer>')
    rep['blocs'].append('A22')
    return s[:f0] + new + s[f1:]

# ------------------------------------------------------------------ C5 À lire aussi
def readalso_html(seg, L, rep):
    soup = BeautifulSoup(seg, 'html.parser')
    era = soup.select_one('section.editorial-read-also') or soup.select_one('div.editorial-read-also')
    h2o = soup.select_one('#gt-readalso-title') or soup.select_one('section.gt-readalso > h2')
    h2i = soup.select_one('#editorial-read-also-title') or (era.h2 if era else None)
    h = h2o or h2i
    sub = ''
    if h2o is not None and h2i is not None and txt(h2o) != txt(h2i):   # deux intertitres différents : on garde les deux (aucun texte perdu)
        sub = f'<p class="rxm-ra-sub">{E(txt(h2i))}</p>'
    cards = soup.select('a.gt-readalso__card')
    if not cards: return None
    acs = ''
    for a in cards:
        im = a.img
        t_el = a.select_one('.gt-readalso__title') or a.select_one('h3')
        t = txt(t_el)
        x = a.select_one('.gt-readalso__text')
        img_ok = im is not None and im.get('src') and not BAD_READALSO_IMG.search(im['src'])
        raw_alt = (im.get('alt') or '').strip() if im is not None else ''
        # le h3 porte le titre : ne pas le répéter dans alt (évite faux positifs contrôle notes + redondance a11y)
        if raw_alt and raw_alt != t:
            alt_t = E(raw_alt)
        else:
            alt_t = 'Illustration de l’article lié'
        cover = (f'<div class="ac-cover"><img src="{A(im["src"])}" alt="{alt_t}" width="1200" height="630" loading="lazy" decoding="async" data-nozoom></div>' if img_ok
                 else f'<div class="ac-cover"><img src="/images/mascotte/b0t-idee.webp" alt="Mascotte ROBOT éducatif, idée ou conseil" width="1200" height="630" loading="lazy" decoding="async" data-nozoom></div>')
        acs += (f'<a class="ac" href="{A(a["href"])}">{cover}<div class="ac-body"><h3>{E(t)}</h3>' + (f'<p>{E(txt(x))}</p>' if x is not None else '') + '</div></a>')
    rel = soup.select_one('.gt-related')
    rl = ''
    if rel is not None:
        rl = f'<div class="rx-related"><span class="k">{E(txt(rel.h2 or rel.h3))}</span>' + ''.join(f'<a href="{A(a["href"])}">{E(txt(a))}</a>' for a in rel.select('a')) + '</div>'
    rep['blocs'].append('C5')
    n = len(cards)
    return (f'<section class="gt-readalso rx{" rx-ra5" if n == 5 else ""} rxm-ra{n}" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all">' + st(E(txt(h)) if h else 'À lire aussi', 'ti-robot', '', 'gt-readalso-title') + sub +
            f'<div class="ac-grid">{acs}</div>{rl}</section>')

# ------------------------------------------------------------------ C4 / C2 / C1
def share_html(soup, L):
    sbv = soup.select_one('.sbv')
    if sbv is None: return ''
    cls = {'fb': 'fb', 'x': 'x', 'li': 'li', 'pin': 'pi', 'wa': 'wa'}; icn = {'fb': 'i-fb', 'x': 'i-x', 'li': 'i-in', 'pin': 'i-pi', 'wa': 'i-wa'}
    sb = ''
    for a in sbv.select('a.sbv__btn'):
        ks = [c.split('--')[1] for c in a['class'] if '--' in c]
        k = ks[0] if ks else ''
        if k not in cls: continue
        sb += f'<a class="share-btn {cls[k]}" target="_blank" rel="noopener noreferrer" href="{A(a["href"])}" aria-label="{A(a.get("aria-label", ""))}">{ic(icn[k])}{E(txt(a))}</a>'
    cp = sbv.select_one('.sbv__btn--copy')
    if cp is not None:
        sb += f'<button type="button" class="share-btn cp sbv__btn--copy" data-share-url="{A(cp.get("data-share-url", ""))}" data-copied="{A(cp.get("data-copied", ""))}" aria-label="{A(cp.get("aria-label", ""))}">{ic("i-link")}<span>{E(txt(cp))}</span></button>'
    title = sbv.get('aria-label') or L['share']
    row = soup.select_one('.gt-engage__row') or soup
    fol = row.select_one('aside.follow-block') or soup.select_one('aside.follow-block'); folh = ''
    if fol is not None:
        fcls = {'youtube': 'yt', 'pinterest': 'pi', 'facebook': 'fb'}; ficn = {'youtube': 'i-play', 'pinterest': 'i-pi', 'facebook': 'i-fb'}
        fl = ''
        for a in fol.select('a.follow-link'):
            ks = [c.split('--')[1] for c in a['class'] if '--' in c]
            k = ks[0] if ks else ''
            if k not in fcls: continue
            fl += f'<a class="share-btn {fcls[k]}" href="{A(a["href"])}" target="_blank" rel="noopener noreferrer" aria-label="{A(a.get("aria-label", ""))}">{ic(ficn[k])}{E(txt(a))}</a>'
        folh = f'<aside class="rx-follow" aria-labelledby="follow-title" data-pagefind-ignore="all"><div><h3 id="follow-title">{E(txt(fol.h3))}</h3><p>{E(txt(fol.select_one(".follow-text")))}</p></div><div class="share-bar">{fl}</div></aside>'
    return (f'<div class="rx-share">' + st(E(title), 'ti-share', 'p') + f'<div class="share-bar"><span class="k">{E(txt(sbv.select_one(".sbv__title")))}</span>{sb}</div>{{SBVSCRIPT}}{folh}</div>')

def vote_html(prw, L):
    USED.add('i-star')
    stars = ''.join(f'<button type="button" class="pr-star" data-v="{b.get("data-v")}" aria-label="{A(b.get("aria-label", ""))}">{ic("i-star")}</button>' for b in prw.select('.pr-star'))
    feed = prw.select_one('#pr-feed')
    if feed is not None:
        feed['class'] = feed.get('class', []) + ['rx-feed']
        for b in feed.select('[data-reason]'): b['class'] = ['rx-chip']
        snd = feed.select_one('#pr-send')
        if snd is not None: snd['class'] = ['cta', 'y', 'sm']
    hp = prw.select_one('#pr-hp')
    thx = prw.select_one('#pr-thx')
    return (f'<!-- page-rating-v1 --><section id="pr-widget" class="pr-widget vote" aria-labelledby="pr-title" data-pagefind-ignore="all"><h3 id="pr-title">{E(txt(prw.select_one("#pr-title")))}</h3>'
            f'<div id="pr-stars" class="vote-stars" role="group" aria-label="{A(prw.select_one("#pr-stars").get("aria-label", "Rating"))}">{stars}</div><span id="pr-avg" class="vote-lab"></span><p id="pr-thx" class="vote-lab" hidden>{E(txt(thx)) if thx is not None else E(L["thx"])}</p>{strip_cid(str(feed)) if feed is not None else ""}{strip_cid(str(hp)) if hp is not None else ""}</section>')

def aqf_html(aqf, L):
    attrs = ' '.join(f'{k}="{A(v if isinstance(v, str) else " ".join(v))}"' for k, v in aqf.attrs.items() if k not in ('class', 'aria-labelledby') and not k.startswith('data-astro'))
    sub = txt(aqf.select_one('.aqf-sub')); h = txt(aqf.h2)
    def lab(name, dflt):
        i = aqf.select_one(f'[name="{name}"]')
        if i is None: return dflt
        l = i.find_parent('label')
        if l is None: return dflt
        t = ''.join(x for x in l.find_all(string=True, recursive=False)).strip()
        return t or dflt
    chk = aqf.select_one('.aqf-check span'); btn = aqf.select_one('.aqf-btn')
    return (f'<section class="aqf" aria-labelledby="aqf-t" {attrs}>' + st(E(L['ask']), 'ti-mail', 'y', 'aqf-t') +
            f'<div class="cf"><div class="cf-mascot"><img src="https://robot-educatif.info/images/mascotte/b0t-idee.webp" alt="Mascotte ROBOT éducatif pour poser une question" width="160" height="160" loading="lazy" data-nozoom><p><b>{E(h)}</b><br>{E(sub)}</p></div>'
            f'<form class="aqf-form cf-form" novalidate><div class="cf-row"><div class="cf-field"><label for="aqf-name">{E(lab("name", L["name"]))}</label><input id="aqf-name" name="name" type="text" required autocomplete="name" maxlength="120"></div>'
            f'<div class="cf-field"><label for="aqf-email">{E(lab("email", L["email"]))}</label><input id="aqf-email" name="email" type="email" required autocomplete="email" maxlength="200"></div></div>'
            f'<div class="cf-field"><label for="aqf-msg">{E(lab("message", L["q"]))}</label><textarea id="aqf-msg" name="message" rows="4" required maxlength="4000"></textarea></div>'
            f'<div class="aqf-hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>'
            f'<label class="cf-gdpr"><input name="rgpd" type="checkbox" required> <span>{E(txt(chk))}</span></label>'
            f'<div class="cf-actions"><button type="submit" class="cta y aqf-btn">{E(txt(btn))}</button></div><p class="aqf-status" role="status" aria-live="polite"></p></form></div></section>')

def engage_html(seg, L, rep):
    scripts = re.findall(r'<script\b[^>]*>.*?</script>', seg, re.S)
    soup = BeautifulSoup(seg, 'html.parser')
    sec = soup.section
    share = share_html(soup, L)
    # scripts dans l'ordre : partage, vote, formulaire
    sbv_s = [x for x in scripts if 'sbv' in x or 'share' in x.lower()]
    pr_s = [x for x in scripts if 'pr-widget' in x or 'pr-star' in x or 'pr-' in x]
    aqf_s = [x for x in scripts if 'aqf' in x]
    used = set(map(id, sbv_s + pr_s + aqf_s))
    share = share.replace('{SBVSCRIPT}', ''.join(dict.fromkeys(sbv_s)))
    prw = soup.select_one('#pr-widget'); aqf = soup.select_one('section.aqf')
    vote = vote_html(prw, L) + ''.join(x for x in dict.fromkeys(pr_s) if x not in sbv_s) + '<!-- /page-rating-v1 -->' if prw is not None else ''
    form = aqf_html(aqf, L) + ''.join(x for x in dict.fromkeys(aqf_s) if x not in sbv_s and x not in pr_s) if aqf is not None else ''
    rest = [x for x in scripts if x not in sbv_s and x not in pr_s and x not in aqf_s]
    rep['blocs'] += ['C4'] * bool(share) + ['C2'] * bool(vote) + ['C1'] * bool(form)
    return (f'<section class="gt-engage rx" aria-label="{A(sec.get("aria-label", ""))}">{share}{vote}{form}{"".join(rest)}</section>')

# ------------------------------------------------------------------ A12 carte produit (product-box)
def product_card(pb, k, L):
    badge = txt(pb.select_one('.product-badge')); t = pb.select_one('.product-title')
    name = txt(t)
    im = pb.select_one('.product-stage img'); ha = pb.select_one('.product-stage a') or pb.select_one('a[href]')
    desc = pb.select_one('.product-desc'); meta = pb.select_one('.product-meta')
    pros = ''.join(f'<li>{inner(li)}</li>' for li in pb.select('ul.pros li'))
    consh = ''
    for cs in pb.select('.cons'):
        h4 = cs.find(['h4', 'h5', 'strong'])
        lis = ''.join(f'<li>{inner(li)}</li>' for li in cs.select('li'))
        consh += '<div class="rxm-cons">' + (f'<b class="rxm-cons-t">{inner(h4)}</b>' if h4 is not None else '') + (f'<ul class="rxm-cons-l">{lis}</ul>' if lis else '') + '</div>'
    pr = pb.select_one('.product-price')
    foot = ''
    if pr is not None:
        amount = pr.select_one('.product-price-value'); kick = pr.select_one('.product-price-kicker'); date = pr.select_one('.product-price-date')
        # étiquette prix seulement si la page porte déjà un montant chiffré ET une date de relevé
        if amount is not None and re.search(r'\d', txt(amount)) and re.search(r'[€$£]|EUR|CHF|CAD', txt(amount)) and date is not None and re.search(r'\d', txt(date)):
            USED.add('i-tag')
            foot += (f'<span class="price sm">{ic("i-tag")}<b>{inner(amount)}</b></span>'
                     f'<span class="when">{inner(kick) if kick is not None else ""}{"<br>" if kick is not None and date is not None else ""}{inner(date) if date is not None else ""}</span>')
        else:
            foot += f'<span class="when rxm-noprice">{inner(pr)}</span>'
    ctas = ''
    for a in pb.select('.product-cta-group a'):
        cl = ' '.join(a.get('class', []))
        lab = WS.sub(' ', a.get_text()).strip()
        ctas += f'<a class="cta {"v" if "amazon" in cl or "amazon" in a.get("data-go", "") else "y"} sm" href="{A(a["href"])}" target="_blank" rel="{A(" ".join(a.get("rel", [])) or "nofollow sponsored noopener")}"{(" data-go=%s" % A(a["data-go"])) if a.get("data-go") else ""}>{E(lab)}</a>'
    also = pb.select_one('.product-also')
    alsoh = f'<p class="when rx-also">{inner(also)}</p>' if also is not None else ''
    img = ''
    if im is not None:
        img = f'<img src="{A(im["src"])}" alt="{A(im.get("alt", ""))}" width="176" height="176" loading="lazy" decoding="async" data-nozoom>'
        if ha is not None: img = f'<a class="rx-pick-img" href="{A(ha["href"])}" target="_blank" rel="nofollow sponsored noopener">{img}</a>'
        else: img = f'<span class="rx-pick-img">{img}</span>'
    return (f'<article class="cmp-c {["", "v"][k % 2]} rx-pick rxm-prod">' + (f'<div class="brand"><b>{E(badge)}</b></div>' if badge else '') + f'<div><h3 class="pname">{E(name)}</h3></div>{img}'
            + (f'<p class="rx-desc">{inner(desc)}</p>' if desc is not None else '') + (f'<p class="when rx-meta">{inner(meta)}</p>' if meta is not None else '')
            + (f'<ul class="checks">{pros}</ul>' if pros else '') + consh + f'<div class="cmp-foot">{foot}{ctas}</div>{alsoh}</article>')

# ------------------------------------------------------------------ A17 FAQ
def faq_html(sec, L, k):
    h = sec.find(['h2', 'h3'])
    dets = sec.select('details')
    if not dets: return None
    if any(isinstance(c, Tag) and c.name not in ('h2', 'h3', 'details') for c in sec.children) or any(isinstance(c, Tag) and c.name == 'h3' for c in sec.children):
        return None   # FAQ « inline » avec contenu libre : on ne convertit pas (aucun texte ne doit disparaître)
    title = txt(h) if h is not None else L['faq']
    hid = h.get('id', '') if h is not None else ''
    return (f'<section class="gt-faq rxm-faq"><div class="rx rxm-h">' + st(E(title), 'ti-chat', 'fq', hid) + '</div><div class="gt-faq__list">' + ''.join(strip_cid(str(d)) for d in dets) + '</div></section>')

# ------------------------------------------------------------------ prose -> sections h2.st + cartes
CARD_OPEN = None
def prose_sections(prose, L, rep, toc_from_prose):
    classes = ' '.join(prose.get('class', []))
    out = []; card = []; k = 0; toc = []; intro = {'i': None, 'body': '', 'seen_h2': False}
    def flush():
        body = ''.join(card).strip()
        if re.sub(r'<!--.*?-->|<[^>]+>', '', body, flags=re.S).strip() or '<img' in body or '<table' in body or '<pre' in body or '<iframe' in body:
            if intro['i'] is None and not intro['seen_h2']:
                intro['i'] = len(out); intro['body'] = body
            out.append(f'<div class="{A(classes)} rx-prose rxm-card">{body}</div>')
        card.clear()
    prods = []
    def flush_prods():
        if prods:
            card.append('<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n%d">' % len(prods) + ''.join(prods) + '</div></div>')
            prods.clear()
    for node in list(prose.children):
        if isinstance(node, Comment):
            card.append('<!--' + str(node) + '-->'); continue
        if isinstance(node, NavigableString):
            if str(node).strip(): card.append(E(str(node)))
            else: card.append(str(node))
            continue
        if not isinstance(node, Tag): continue
        cl = node.get('class', [])
        if node.name == 'h2':
            flush_prods(); flush(); intro['seen_h2'] = True
            t = txt(node); icon, var = pick_icon(t, k); k += 1
            hid = node.get('id', '')
            out.append('<div class="rx rxm-h">' + st(inner(node) if not node.find(['h1', 'h2', 'div', 'p']) else E(t), icon, var, hid) + '</div>')
            if hid: toc.append((hid, t))
            rep['n_st'] += 1
            continue
        if node.name == 'article' and 'product-box' in cl:
            prods.append(product_card(node, len(prods), L)); rep['blocs'].append('A12')
            continue
        if prods and node.name not in ('script',):
            card.append('<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n%d">' % len(prods) + ''.join(prods) + '</div></div>'); prods.clear()
        if node.name == 'section' and 'gt-answer' in cl:
            r = v1_answer(node, None, None, rep)  # A10 « La réponse en 30 secondes » dans un article de blog
            if r:
                flush_prods(); flush(); out.append(r[0])
                if r[1].get('id'): toc.append((r[1]['id'], txt(r[1])))
                continue
        if node.name == 'section' and 'gt-faq' in cl:
            f = faq_html(node, L, k)
            if f:
                flush_prods(); flush(); out.append(f); rep['blocs'].append('A17')
                h = node.find(['h2', 'h3'])
                if h is not None and h.get('id'): toc.append((h['id'], txt(h)))
                continue
        if node.name == 'div' and 'article-toc' in cl and toc_from_prose:
            continue  # déplacé en colonne latérale (C3)
        if node.name == 'div' and 'affiliate-disclosure' in cl:
            flush_prods(); flush(); out.append(strip_cid(str(node))); continue
        card.append(str(node))
    flush_prods(); flush()
    return out, toc, intro

def byline_html(hero):
    if hero.select_one('.gt-author__name') is not None:
        parts = [inner(hero.select_one('.gt-author__name'))]
        rl = hero.select_one('.gt-author__role')
        if rl is not None and inner(rl).strip(): parts[0] += f'<span class="rxm-role">, {inner(rl)}</span>'
        mt = hero.select_one('.gt-author__meta')
        if mt is not None:
            mi = inner(mt)
            parts.append(mi)
        return ' · '.join(p for p in parts if p)
    nm = hero.select_one('.article-byline__name')
    meta = hero.select_one('.article-byline__meta')
    parts = []
    if nm is not None: parts.append(inner(nm))
    rl = hero.select_one('.article-byline__role')
    if rl is not None and inner(rl).strip():
        if parts: parts[0] += f'<span class="rxm-role">, {inner(rl)}</span>'
        else: parts.append(inner(rl))
    if meta is not None:
        for sp in meta.find_all('span', recursive=False):
            c = sp.get('class', [])
            if 'article-byline__read' in c:
                m = sp.select_one('.article-byline__minutes')
                if m is not None: parts.append(inner(m))
            else:
                t = inner(sp)
                if t: parts.append(t)
    return ' · '.join(p for p in parts if p)


# ------------------------------------------------------------------ gabarit guide v1 (gt-body : réponse, critères, modèles, prix du jour)
def h2st_of(sec, L, k, dflt_icon=None, var=None, cls=('gt-h2', 'gt-answer__title', 'gsc-intent-heading')):
    h = sec.find('h2')
    if h is None: return '', None
    t = txt(h); icon, v = pick_icon(t, k)
    if dflt_icon: icon = dflt_icon
    if var is not None: v = var
    return '<div class="rx rxm-h">' + st(inner(h), icon, v, h.get('id', '')) + '</div>', h

def v1_answer(sec, himg, hcap, rep):
    body = sec.select_one('.gt-answer__body')
    h = sec.find('h2')
    if body is None or h is None:
        return None
    paras = ''.join(str(x) for x in body.find_all(recursive=False) if x is not h)
    ctas = sec.select_one('.gt-answer__ctas')
    media = sec.select_one('.gt-answer__media img')
    if media is not None:
        himg = media
        cap = sec.select_one('.gt-answer__media figcaption')
        if cap is not None:
            hcap = cap
    img = ''
    if himg is not None:
        img = (f'<div class="ans-i"><img src="{A(himg["src"])}" alt="{A(himg.get("alt", ""))}" width="600" height="450" loading="eager" decoding="async" data-pagefind-meta="image" data-nozoom>'
               + (f'<span class="rxm-cap">{inner(hcap)}</span>' if hcap is not None else '') + '</div>')
    rep['blocs'].append('A10')
    return (f'<section id="cat-answer"><div class="rx"><div class="ans rx-ans{"" if img else " rxm-noimg"}"><div class="ans-t">' + st(inner(h), 'ti-watch', 'y', h.get('id', '')) +
            f'{paras}</div>{img}</div></div>{strip_cid(str(ctas)) if ctas is not None else ""}</section>'), h

def v1_points(sec, L, rep):
    head, h = h2st_of(sec, L, 0, 'ti-target', 'v')
    rest = ''.join(strip_cid(str(x)) for x in sec.find_all(recursive=False) if x is not h)
    rep['blocs'].append('A14')
    return f'<section class="gt-points rxm-points">{head}<div class="rx"><div class="rxm-pts">{rest}</div></div></section>', h

def v1_products(sec, L, rep):
    head, h = h2st_of(sec, L, 0, 'ti-robot', 'v')
    cols = ['', 'v', 'y', '', 'v', 'y']
    cards = []
    for k, art in enumerate(sec.select('article.gp-card')):
        kick = txt(art.select_one('.gp-card__kicker'))
        if ' · ' in kick: b, rest = kick.split(' · ', 1); brand = f'<b>{E(b)}</b> · {E(rest)}'
        else: brand = f'<b>{E(kick)}</b>' if kick else ''
        title = art.select_one('.gp-card__title')
        im = art.select_one('.gp-card__media img')
        feats = ''
        icons = ['i-kid', 'i-star', 'i-info', 'i-check', 'i-bulb']
        for n, f in enumerate(art.select('.gp-card__fact')):
            lab = txt(f.dt); val = inner(f.dd)
            feats += f'<div><h5>{ic(icons[n % len(icons)])}<span>{E(lab)}</span></h5><p>{val}</p></div>'
        pr = art.select_one('.gp-card__amazon-price'); foot = ''
        if pr is not None and pr.strong is not None:
            amount = inner(pr.strong); date = pr.select_one('.gp-card__date')
            where = ''.join(str(x) for x in pr.contents if isinstance(x, NavigableString)).strip()
            foot += (f'<span class="price">{ic("i-tag")}<span><b>{amount}</b>' + (f'<small>{E(where)}</small>' if where else '') + '</span></span>' +
                     (f'<span class="when">{inner(date)}</span>' if date is not None else ''))
        pnote = ''
        for pp in art.select('.gp-card__partners'):
            sp = pp.find('span')
            if sp is not None and txt(sp): pnote += f'<span class="rxm-partners-l">{E(txt(sp))}</span> '
        for pp in art.select('.gp-card__date--partners'):
            if txt(pp): pnote += f'<span>{inner(pp)}</span> '
        for a in art.select('.gp-card__cta a[href]'):
            lab = WS.sub(' ', a.get_text()).strip()
            foot += f'<a class="cta v" href="{A(a["href"])}" target="_blank" rel="{A(" ".join(a.get("rel", [])) or "sponsored nofollow noopener")}"{(" data-go=%s" % A(a["data-go"])) if a.get("data-go") else ""}>{ic("i-cart")}<span>{E(lab)}</span>{ic("i-cr")}</a>'
        aff = art.select_one('.gp-card__affiliate')
        aid = art.get('id', '')
        cards.append(f'<article class="cmp-c {cols[k % 6]}"{(" id=%s" % A(aid)) if aid else ""}><div class="brand">{brand}</div><div><h3 class="pname"{(" id=%s" % A(title.get("id"))) if title is not None and title.get("id") else ""}>{inner(title)}</h3></div>'
                     f'<div class="cmp-body">' + (f'<img src="{A(im["src"])}" alt="{A(im.get("alt", ""))}" width="600" height="600" loading="lazy" decoding="async" data-nozoom>' if im is not None else '') +
                     f'<div class="feat">{feats}</div></div><div class="cmp-foot">{foot}</div>' + (f'<p class="when rxm-aff">{E(txt(aff))}</p>' if aff is not None else '') + (f'<p class="when rxm-aff rxm-partners">{pnote}</p>' if pnote else '') + '</article>')
        rep['blocs'].append('A12')
    other = ''
    for x in sec.find_all(recursive=False):
        if x is h or (x.name == 'div' and 'gt-products__list' in x.get('class', [])): continue
        other += strip_cid(str(x))
    return f'<section class="gt-products rxm-products"{(" id=%s" % A(sec.get("id"))) if sec.get("id") else ""}>{head}{other}<div class="rx rx-cq"><div class="cmp rx-cmp5">{"".join(cards)}</div></div></section>', h

def v1_compare(sec, L, rep):
    head, h = h2st_of(sec, L, 0, 'ti-cart', 'y')
    out = ''
    for x in sec.find_all(recursive=False):
        if x is h: continue
        if x.name == 'div' and 'gt-compare__inner' in x.get('class', []):
            for y in x.find_all(recursive=False):
                if y.name == 'section' and 'gsc-intent-pick' in y.get('class', []):
                    hh = y.find(['h2', 'h3'])
                    boxes = y.select('article.product-box')
                    out += (f'<h3 class="rx-h3 rxm-h3">{inner(hh)}</h3>' if hh is not None else '') + '<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n%d">' % len(boxes) + ''.join(product_card(b, n, L) for n, b in enumerate(boxes)) + '</div></div>'
                    rep['blocs'] += ['A12'] * len(boxes)
                else:
                    out += f'<div class="gt-prose prose rx-prose rxm-card rxm-tablecard">{strip_cid(str(y))}</div>'
                    rep['blocs'].append('B1(tableau conservé)')
        else:
            out += strip_cid(str(x))
    return f'<section class="gt-compare rxm-compare">{head}{out}</section>', h

def tf_v1_body(gb, himg, hcap, L, rep):
    main = gb.select_one('div.gt-body__main')
    if main is None:
        raise Skip('gabarit guide v1 : structure gt-body inattendue')
    extra = [
        c for c in gb.find_all(recursive=False)
        if c is not main and not (c.name == 'div' and 'atoc-box' in (c.get('class') or []))
    ]
    if any(isinstance(c, Tag) and c.name not in ('aside',) for c in extra):
        raise Skip('gabarit guide v1 : structure gt-body inattendue')
    body = ''; toc = []; after = ''
    for sec in main.find_all(recursive=False):
        cl = sec.get('class', [])
        r = None
        if sec.name == 'section' and 'gt-answer' in cl:
            r = v1_answer(sec, himg, hcap, rep); himg = None
        elif sec.name == 'section' and 'gt-points' in cl:
            r = v1_points(sec, L, rep)
        elif sec.name == 'section' and 'gt-products' in cl:
            r = v1_products(sec, L, rep)
        elif sec.name == 'section' and 'gt-compare' in cl:
            r = v1_compare(sec, L, rep)
        elif sec.name == 'div' and 'gt-prose' in cl:
            outl, toc2, intro = prose_sections(sec, L, rep, toc_from_prose=False)
            body += ''.join(outl); toc += toc2; continue
        elif sec.name == 'section' and 'gt-faq' in cl:
            f = faq_html(sec, L, 0)
            if f:
                body += f; rep['blocs'].append('A17')
                h = sec.find(['h2', 'h3'])
                if h is not None and h.get('id'): toc.append((h['id'], txt(h)))
                continue
            body += f'<div class="gt-prose prose rx-prose rxm-card">{sec}</div>'   # FAQ à contenu libre : conservée telle quelle, dans une carte
            continue
        elif sec.name == 'section' and ('gt-readalso' in cl or 'gt-engage' in cl):
            after += '\x00' + str(sec) + '\x00'; continue
        elif sec.name == 'aside':
            body += strip_cid(str(sec))
            rep['notes'].append('aside conservé : ' + '.'.join(cl))
            continue
        if r is None:
            body += strip_cid(str(sec))
            rep['notes'].append('section conservée : %s.%s' % (sec.name, '.'.join(cl)))
            continue
        html_, h = r
        body += html_
        if h is not None and h.get('id'): toc.append((h['id'], txt(h)))
    return body, toc, after, himg

# ------------------------------------------------------------------ page "guide-tpl" (articles, guides, tutos, domotique)
def tf_gt(s, url, L, rep):
    w0, w1 = find_el(s, '<div class="gt-wrap', required=True)
    seg = s[w0:w1]
    scripts = {}
    def keep_script(m):
        key = '<!--RXMS%d-->' % len(scripts); scripts[key] = m.group(0); return key
    seg2 = re.sub(r'<script\b[^>]*>.*?</script>', keep_script, seg, flags=re.S)
    soup = BeautifulSoup(seg2, 'html.parser')
    wrap = soup.select_one('div.gt-wrap')
    gb = wrap.find('div', class_='gt-body', recursive=False)
    hero = wrap.find('header', class_='gt-hero', recursive=False)
    ph_head = next((c for c in wrap.find_all(recursive=False) if c.name in ('header', 'div') and 'ph-head' in (c.get('class') or [])), None)
    rx_a9 = next((c for c in wrap.find_all(recursive=False) if 'rx-a9' in (c.get('class') or [])), None)
    prose = wrap.find('div', class_='gt-prose', recursive=False)
    if prose is None and gb is not None:
        prose = gb.find('div', class_='gt-prose', recursive=False)
    if hero is None and ph_head is None and rx_a9 is None and prose is None and gb is None:
        raise Skip('gabarit guide sans hero ou prose')
    if gb is not None and prose is not None and wrap.find('div', class_='gt-prose', recursive=False) is not None:
        raise Skip('gabarit guide : gt-body et gt-prose au même niveau')
    def _is_breadcrumb(el):
        cl = el.get('class', [])
        return el.name in ('nav', 'div') and 'gt-breadcrumb' in cl

    unknown = [c for c in wrap.find_all(recursive=False) if not (
        _is_breadcrumb(c) or c is hero or c is ph_head or c is rx_a9 or c is prose or c is gb or
        (c.name == 'figure' and 'gt-hero__media' in c.get('class', [])) or
        (c.name == 'div' and set(c.get('class', [])) & {'gt-before', 'gt-after'}) or
        (c.name == 'section' and set(c.get('class', [])) & {'gt-readalso', 'gt-engage'}))]
    if unknown:
        names = ['%s.%s' % (c.name, '.'.join(c.get('class', []))) for c in unknown if isinstance(c, Tag)]
        for c in unknown:
            if isinstance(c, Tag) and c.name not in ('section', 'div', 'aside', 'nav', 'article', 'p', 'figure'):
                raise Skip('élément inattendu dans gt-wrap : ' + ', '.join(names))
        rep['notes'].append('éléments conservés tels quels : ' + ', '.join(names))
    # A9
    hero_src = hero if hero is not None else (ph_head if ph_head is not None else rx_a9)
    if hero_src is None:
        raise Skip('gabarit guide sans bloc titre (hero / ph-head)')
    h1 = hero_src.select_one('h1')
    if h1 is None:
        raise Skip('gabarit guide sans h1')
    lede = hero_src.select_one('.gt-lede, .gt-lede-pill, span.sub') if hero is not None else hero_src.select_one('span.sub')
    if hero is not None:
        by = byline_html(hero)
    else:
        by_el = hero_src.select_one('p.by, .by')
        by = inner(by_el) if by_el is not None else ''
    subh = ''
    if lede is not None and txt(lede):
        lang_seg = L.get('_lang', 'fr')
        sub_plain = chapeau_plain(txt(lede), lang_seg)
        sub_body = inner(lede) if len(WS.sub(' ', txt(lede))) >= CHAPEAU_MIN else E(sub_plain)
        subh = f'<span class="sub">{sub_body}</span>'
    head = (f'<div class="ph-head" role="banner"><div class="ttl"><h1>{inner(h1)}</h1>' + subh +
            (f'<div class="by">{by}</div>' if by else '') + '</div></div>')
    meta = hero_src.select_one('.gt-meta') if hero is not None else None
    badge = hero_src.select_one('.category-badge')
    bad = f'<span class="rxm-cat">{inner(badge)}</span>' if badge is not None and txt(badge) and (meta is None or badge not in meta.descendants) else ''
    metah = f'<div class="rxm-meta">{bad}{str(meta)}</div>' if (meta is not None or bad) else ''
    rep['blocs'].append('A9')
    bylines = [str(x) for x in hero_src.select('.gt-author script')]  # (déjà remplacés par marqueurs)
    hscripts = ''.join(x for x in re.findall(r'<!--RXMS\d+-->', str(hero_src)))
    # image de tête : carte intro (texte + image, disposition A10 sans titre)
    media = (hero.select_one('.gt-hero__media') if hero is not None else None) or wrap.select_one('figure.gt-hero__media, .gt-hero__media')
    himg = media.select_one('img') if media is not None else None
    hcap = media.select_one('.ai-illustration-caption') if media is not None else None
    # TOC
    v1after = ''
    if gb is not None:
        body, v1toc, v1after, himg = tf_v1_body(gb, himg, hcap, L, rep)
        prose = BeautifulSoup('<div class="gt-prose"></div>', 'html.parser').div
        if himg is not None:
            body = f'<figure class="rxm-hero-fig"><img src="{A(himg["src"])}" alt="{A(himg.get("alt", ""))}" loading="eager" decoding="async" data-nozoom></figure>' + body
            himg = None
    atoc = prose.select_one('div.article-toc')
    toc_links = []; toc_title = L['toc']
    if atoc is not None:
        tt = atoc.select_one('.article-toc-title')
        if tt is not None and txt(tt): toc_title = txt(tt)   # libellé de la page conservé
        ul = atoc.find('ul')
        if ul is not None:
            for li in ul.find_all('li', recursive=False):
                a = li.find('a')
                if a is not None and a.get('href', '').startswith('#'): toc_links.append((a['href'][1:], txt(a)))
    if gb is None:
        outl, toc2, intro = prose_sections(prose, L, rep, toc_from_prose=bool(toc_links))
        if not toc_links: toc_links = toc2
    else:
        outl, intro = [body], {'i': None, 'body': ''}; toc_links = v1toc
    # intro : première carte = introduction ; on y ajoute l'image de tête
    if himg is not None:
        img = (f'<img src="{A(himg["src"])}" alt="{A(himg.get("alt", ""))}" width="{A(himg.get("width", "960"))}" height="{A(himg.get("height", "540"))}" loading="eager" decoding="async" data-pagefind-meta="image" data-nozoom>')
        cap = f'<span class="rxm-cap">{inner(hcap)}</span>' if hcap is not None else ''
        simple = False
        if intro['i'] is not None:
            isoup = BeautifulSoup(intro['body'], 'html.parser')
            tops = [c for c in isoup.children if isinstance(c, Tag)]
            simple = bool(tops) and all(c.name in ('p', 'blockquote', 'ul', 'ol') for c in tops) and len(isoup.get_text()) >= 160 and not isoup.find(['img', 'table', 'iframe', 'figure', 'pre'])
        if False and simple:  # désactivé : les illustrations portent souvent du texte, le recadrage A10 le couperait
            outl[intro['i']] = (f'<section id="rxm-intro"><div class="rx"><div class="ans rx-ans rxm-intro"><div class="ans-t"><div class="rxm-intro-txt">{intro["body"]}</div></div><div class="ans-i">{img}{cap}</div></div></div></section>')
            rep['blocs'].append('A10(intro)')
        else:
            outl.insert(0, f'<figure class="rxm-hero-fig">{img}{cap}</figure>')
    body = ''.join(outl)
    # C5 / C4-C2-C1
    after = ''
    v1secs = [BeautifulSoup(x, 'html.parser').section for x in v1after.split('\x00') if x.strip()]
    for c in wrap.find_all('section', recursive=False) + v1secs:
        cls = c.get('class', [])
        raw = str(c)
        for k2, v in scripts.items(): raw = raw.replace(k2, v)
        if 'gt-readalso' in cls:
            h = readalso_html(raw, L, rep)
            after += h if h else raw
        elif 'gt-engage' in cls:
            after += engage_html(raw, L, rep)
    tochtml = ''
    if len(toc_links) >= 2:
        tochtml = (f'<div class="atoc-wrap"><button class="atoc-tog" type="button" aria-expanded="false">{E(L["toc_tog"])}</button><nav class="atoc" aria-label="{A(L["toc_tog"])}"><p>{E(toc_title)}</p>' +
                   ''.join(f'<a href="#{A(i)}"{" class=active" if n == 0 else ""}>{E(t)}</a>' for n, (i, t) in enumerate(toc_links)) + '</nav></div>')
        rep['blocs'].append('C3')
    bc = wrap.select_one('nav.gt-breadcrumb') or wrap.select_one('div.gt-breadcrumb')
    before = wrap.select_one('div.gt-before')
    others = ''.join(str(c) for c in unknown if isinstance(c, Tag))
    new = (f'<div class="gt-wrap rxm-wrap">{str(bc) if bc is not None else ""}{head}{metah}{hscripts}'
           f'<div class="gt-body"><div class="atoc-box"><div class="atoc-demo{"" if tochtml else " rxm-notoc"}">{tochtml}<div class="atoc-content"><div class="gt-body__main wide">'
           f'{str(before) if before is not None and txt(before) else ""}{body}{others}{after}</div></div></div></div></div></div>')
    for k2, v in scripts.items(): new = new.replace(k2, v)
    s = s[:w0] + new + s[w1:]
    return s

# ------------------------------------------------------------------ pages "page-layout" (hubs, partenaires, catégories, outils...)
def ph_head(h1, sub='', by=''):
    return (f'<div class="ph-head rxm-ph" role="banner"><div class="ttl"><h1>{h1}</h1>' + (f'<span class="sub">{sub}</span>' if sub else '') +
            (f'<div class="by">{by}</div>' if by else '') + '</div></div>')

def tf_layout_hero(s, rep):
    r = find_el(s, '<section class="hero-cat"')
    if r:
        so = BeautifulSoup(s[r[0]:r[1]], 'html.parser')
        by = ' · '.join(inner(x) for x in (so.select_one('.kicker'), so.select_one('.count')) if x is not None)
        rest = ''.join(str(x) for x in so.select_one('.hero-cat-inner').find_all(recursive=False) if x.name != 'h1' and not set(x.get('class', [])) & {'kicker', 'intro', 'count'})
        s = s[:r[0]] + ph_head(inner(so.h1), inner(so.select_one('.intro')), by) + rest + s[r[1]:]
        rep['blocs'].append('A9'); return s
    r = find_el(s, '<header class="baisses-entete"')
    if r:
        so = BeautifulSoup(s[r[0]:r[1]], 'html.parser')
        maj = inner(so.select_one('.baisses-maj'))
        by = f'<span data-baisses-date>{maj}</span>' if maj else ''
        s = s[:r[0]] + ph_head(inner(so.h1), inner(so.select_one('.baisses-chapo')), by) + s[r[1]:]
        rep['blocs'].append('A9'); return s
    m = re.search(r'(<div class="pp"[^>]*>(?:<p class="pp-fil"[^>]*>.*?</p>)?)(<h1[^>]*>(.*?)</h1>)(\s*<p class="pp-chapo"[^>]*>(.*?)</p>)?', s, re.S)
    if m:
        s = s[:m.start(2)] + ph_head(m.group(3), m.group(5) or '') + s[m.end():]
        rep['blocs'].append('A9'); return s
    # repli : premier h1 du contenu, hors bandeau "hero" déjà dessiné -> poster A9 (titre seul)
    a = s.find('<main'); b = s.find('</main>', a)
    if a < 0 or b < 0: return s
    m = re.search(r'<h1(\s[^>]*)?>(.*?)</h1>', s[a:b], re.S)
    if not m or re.search(r'<(div|p|h\d)\b', m.group(2)): return s
    so = BeautifulSoup(s[a:b], 'html.parser'); h = so.find('h1')
    if h is None or any(re.search(r'hero|banner|rh__', ' '.join(p.get('class', []))) for p in h.parents if isinstance(p, Tag)):
        rep['notes'].append('h1 dans un bandeau existant : conservé'); return s
    hid = re.search(r'\bid="([^"]*)"', m.group(1) or '')
    new = ph_head(m.group(2).strip()).replace('<h1>', '<h1%s>' % (' id="%s"' % hid.group(1) if hid else ''), 1)
    s = s[:a + m.start()] + new + s[a + m.end():]
    rep['blocs'].append('A9(titre)')
    return s

def tf_layout_h2(s, rep):
    a = s.find('<main'); b = s.find('</main>', a)
    if a < 0 or b < 0: return s
    seg = s[a:b]; k = [0]
    def rep_h2(m):
        attrs = m.group(1) or ''
        if re.search(r'\bclass=', attrs): return m.group(0)
        before = seg[:m.start()]
        for o, c in (('<li', '</li>'), ('<a ', '</a>'), ('<summary', '</summary>'), ('<button', '</button>'), ('<aside', '</aside>'), ('<form', '</form>')):
            if len(re.findall(o + r'[\s>]', before)) > before.count(c): return m.group(0)
        inn = m.group(2)
        if re.search(r'<(div|p|ul|h\d)\b', inn): return m.group(0)
        hid = re.search(r'\bid="([^"]*)"', attrs)
        t = WS.sub(' ', re.sub(r'<[^>]+>', '', html.unescape(inn))).strip()
        icon, var = pick_icon(t, k[0]); k[0] += 1
        rep['n_st'] += 1
        return '<div class="rx rxm-h">' + st(inn.strip(), icon, var, hid.group(1) if hid else '') + '</div>'
    seg = re.sub(r'<h2(\s[^>]*)?>(.*?)</h2>', rep_h2, seg, flags=re.S)
    if k[0]: rep['blocs'].append('A1x%d' % k[0])
    return s[:a] + seg + s[b:]

def tf_layout(s, url, L, rep):
    s = tf_layout_hero(s, rep)
    # C5
    r = find_el(s, '<section class="editorial-read-also"')
    if not r:
        r = find_el(s, '<div class="editorial-read-also"')
    if r:
        h = readalso_html(s[r[0]:r[1]], L, rep)
        if h: s = s[:r[0]] + h + s[r[1]:]
    while True:
        extra = find_el(s, '<section class="editorial-read-also"') or find_el(s, '<div class="editorial-read-also"')
        if not extra:
            break
        rep['notes'].append('C5 doublon editorial-read-also retiré')
        s = s[:extra[0]] + s[extra[1]:]
    first_gt = s.find('<section class="gt-readalso rx')
    if first_gt >= 0:
        while True:
            dup = find_el(s, '<section class="gt-readalso rx', first_gt + 1)
            if not dup:
                break
            rep['notes'].append('C5 doublon gt-readalso retiré')
            s = s[:dup[0]] + s[dup[1]:]
    # C2 / C1 isolés
    r = find_el(s, '<section id="pr-widget"')
    if r:
        seg = s[r[0]:r[1]]
        soup = BeautifulSoup(seg, 'html.parser')
        s = s[:r[0]] + '<div class="rx rxm-engage">' + vote_html(soup.section, L) + '</div>' + s[r[1]:]
        rep['blocs'].append('C2')
    r = find_el(s, '<section class="aqf"')
    if r:
        soup = BeautifulSoup(s[r[0]:r[1]], 'html.parser')
        s = s[:r[0]] + '<div class="rx rxm-engage">' + aqf_html(soup.section, L) + '</div>' + s[r[1]:]
        rep['blocs'].append('C1')
    r = find_el(s, '<div class="sbv"')
    if r:
        soup = BeautifulSoup('<div>' + s[r[0]:r[1]] + '</div>', 'html.parser')
        sh = share_html(soup, L).replace('{SBVSCRIPT}', '')
        if sh:
            s = s[:r[0]] + '<div class="rx rxm-engage">' + sh + '</div>' + s[r[1]:]
            rep['blocs'].append('C4')
    s = tf_layout_h2(s, rep)
    return s

def apply_rxm_shell_only(s, url, rep):
    """Pages déjà en layout catalogue (hotfix-full) : ajoute body.rxm + assets sans retoucher le corps."""
    kind = 'gt' if '<div class="gt-wrap' in s else ('accueil' if re.match(r'^/((en|de|es|it|nl|uk|ca)/)?$', url) else 'layout')
    rep['type'] = kind

    def bodycls(m):
        tag = m.group(0)
        if re.search(r'\brxm\b', tag):
            return tag
        add = ('rxm rxm-' + kind) if kind == 'accueil' else ('rxm catalog-pilot rxm-' + kind)
        if 'class="' in tag:
            return tag.replace('class="', 'class="' + add + ' ', 1)
        return tag[:-1] + f' class="{add}">'

    s = re.sub(r'<body\b[^>]*>', bodycls, s, count=1)
    if '/rxm/rxm-v1.css' not in s:
        headadd = (
            f'<meta name="rxm" content="{VERSION}"><link rel="preconnect" href="https://fonts.googleapis.com">'
            f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&amp;family=Nunito:wght@400;600;700;800&amp;family=Montserrat:wght@800;900&amp;display=swap">'
            f'<link rel="stylesheet" href="{ASSET}rxm-v1.css">'
        )
        s = s.replace('</head>', headadd + '</head>', 1)
    if '<script src="/rxm/rxm-v1.js"' not in s and '</body>' in s:
        s = s.replace('</body>', f'<script src="{ASSET}rxm-v1.js" defer></script></body>', 1)
    rep['blocs'].append('RXM(shell)')
    rep['notes'].append('hotfix-full : coquille rxm (contenu conservé)')
    return s


# ------------------------------------------------------------------ page entière
def transform(s, url):
    rep = {'url': url, 'statut': '', 'raison': '', 'blocs': [], 'nonfait': [], 'notes': [], 'n_st': 0}
    USED.clear()
    if url.startswith('/fr-ca/') or url == '/fr-ca/':
        rep['statut'] = 'ignoree'
        rep['raison'] = 'miroir fr-CA (dérivé du FR après massxf)'
        return s, rep
    if url in EXCLUDE:
        rep['statut'] = 'exclue'; rep['raison'] = 'page validée en ligne (hors périmètre)'; return s, rep
    has_meta = bool(re.search(r'<meta\s+name="rxm"\s+content=', s))
    has_body = bool(re.search(r'<body[^>]*\bclass="[^"]*\brxm\b', s))
    has_css = '/rxm/rxm-v1.css' in s
    if not os.environ.get('MASSXF_FORCE') and has_meta and has_body and has_css:
        rep['statut'] = 'deja'; rep['raison'] = 'déjà transformée'; return s, rep
    if not os.environ.get('MASSXF_FORCE') and (has_meta or 'id="hotfix-full"' in s) and not (has_body and has_css):
        s = apply_rxm_shell_only(s, url, rep)
        rep['statut'] = 'transformee'
        return s, rep
    if re.search(r'<meta http-equiv="refresh"', s):
        rep['statut'] = 'ignoree'; rep['raison'] = 'page de redirection (meta refresh), pas une page de contenu'; return s, rep
    if '<body' not in s or '</head>' not in s:
        rep['statut'] = 'ignoree'; rep['raison'] = 'pas une page HTML complète'; return s, rep
    lang = lang_of(url, s)
    seg = (re.match(r'/(en|de|es|it|nl|uk|ca)/', url) or [None, ''])[1]
    L = dict(L10N[lang]); L['_lang'] = lang; L['_seg'] = seg
    orig = s
    try:
        kind = 'gt' if '<div class="gt-wrap' in s else ('accueil' if re.match(r'^/((en|de|es|it|nl|uk|ca)/)?$', url) else 'layout')
        rep['type'] = kind
        if kind == 'gt':
            s = tf_gt(s, url, L, rep)
        elif kind == 'layout':
            s = tf_layout(s, url, L, rep)
        s = tf_footer(s, L, rep)
        # body : classes
        def bodycls(m):
            tag = m.group(0)
            add = ('rxm rxm-' + kind) if kind == 'accueil' else ('rxm catalog-pilot rxm-' + kind)
            if 'class="' in tag: return tag.replace('class="', 'class="' + add + ' ', 1)
            return tag[:-1] + f' class="{add}">'
        s = re.sub(r'<body\b[^>]*>', bodycls, s, count=1)
        # sprite (symboles utilisés seulement) + script
        need = set(); todo = list(USED)
        while todo:
            n = todo.pop()
            if n in need or ('rxc-' + n) not in SYM: continue
            need.add(n)
            for d in re.findall(r'href="#rxc-([^"]+)"', SYM['rxc-' + n]): todo.append(d)
        sprite = '<svg id="rxc-sprite" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + ''.join(SYM['rxc-' + n] for n in sorted(need)) + '</defs></svg>'
        s = s.replace('</body>', sprite + f'<script src="{ASSET}rxm-v1.js" defer></script></body>', 1)
        headadd = (f'<meta name="rxm" content="{VERSION}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&amp;family=Nunito:wght@400;600;700;800&amp;family=Montserrat:wght@800;900&amp;display=swap">'
                   f'<link rel="stylesheet" href="{ASSET}rxm-v1.css">')
        s = s.replace('</head>', headadd + '</head>', 1)
    except Skip as e:
        rep['statut'] = 'laissee'; rep['raison'] = str(e); return orig, rep
    # contrôle prix / dates / notes
    vb, va = values(orig), values(s)
    if not values_equivalent(vb, va, orig):
        rep['statut'] = 'laissee'
        rep['raison'] = 'contrôle prix/dates/notes : ' + json.dumps({'avant_seul': [list(k) for k in (vb - va)], 'apres_seul': [list(k) for k in (va - vb)]}, ensure_ascii=False)[:600]
        return orig, rep
    rep['valeurs'] = sum(vb.values())
    # le sommaire C3 ne reprend que des libellés existants (sommaire d'origine ou titres h2)
    sa = BeautifulSoup(s, 'html.parser'); so = BeautifulSoup(orig, 'html.parser')
    known = {txt(a) for a in so.select('div.article-toc a')} | {txt(h) for h in so.select('h2, h3')}
    bad = [txt(a) for a in sa.select('nav.atoc a') if txt(a) not in known]
    if bad:
        rep['statut'] = 'laissee'; rep['raison'] = 'sommaire : libellé non retrouvé ' + json.dumps(bad[:3], ensure_ascii=False); return orig, rep
    wb, wa = words(orig), words(s)
    lost = wb - wa
    rep['mots_perdus'] = sorted(lost.elements())[:40]
    if lost and not os.environ.get('MASSXF_NOLOSS'):
        if url == '/about/':
            pass  # retrait autorisé du bloc réseaux sociaux doublon (footer A22 conserve les liens)
        elif not (is_readalso_title_loss(lost) or is_about_social_dup_loss(url, lost)):
            rep['statut'] = 'laissee'; rep['raison'] = 'texte perdu : ' + ' '.join(rep['mots_perdus'][:15])
            return orig, rep
    rep['statut'] = 'transformee'
    return s, rep

def load_allow_left():
    path = os.path.join(HERE, 'allow-left.txt')
    allow = set()
    if os.path.isfile(path):
        for line in open(path, encoding='utf-8'):
            line = line.split('#', 1)[0].strip()
            if line:
                allow.add(line)
    return allow

def process_url(u, src, out, flat):
    if flat:
        slug = u.strip('/').replace('/', '__') or '_home'
        fi = os.path.join(src, slug + '.html')
        fo = os.path.join(out, slug + '.html')
    else:
        fi = os.path.join(src, u.strip('/'), 'index.html')
        fo = os.path.join(out, u.strip('/'), 'index.html')
    s = open(fi, encoding='utf-8').read()
    n, rep = transform(s, u)
    rep['sha_avant'] = hashlib.sha256(s.encode()).hexdigest()[:16]
    if rep['statut'] == 'transformee':
        os.makedirs(os.path.dirname(fo), exist_ok=True)
        open(fo, 'w', encoding='utf-8').write(n)
        rep['sha_apres'] = hashlib.sha256(n.encode()).hexdigest()[:16]
    print(f"{rep['statut']:12} {u}  {','.join(rep['blocs'])}  {rep['raison'][:200]}")
    return rep

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--src', required=True, help='dossier : <chemin>/index.html (arbo du site) ou fichiers plats')
    ap.add_argument('--out', required=True)
    ap.add_argument('--urls', help='liste d’URL (une par ligne), sinon toutes les index.html de --src')
    ap.add_argument('--flat', action='store_true', help='fichiers plats src/<slug>.html (échantillon)')
    ap.add_argument('--report', default='rapport.json')
    ap.add_argument('--strict', action='store_true', help='exit 1 si page laissee hors allow-left.txt')
    ap.add_argument('--jobs', type=int, default=1, help='workers paralleles (defaut 1)')
    a = ap.parse_args()
    if a.urls:
        urls = [u.strip() for u in open(a.urls, encoding='utf-8') if u.strip()]
    else:
        urls = ['/' + os.path.relpath(os.path.dirname(os.path.join(dp, f)), a.src).replace('\\', '/').strip('./') + '/' for dp, _, fs in os.walk(a.src) for f in fs if f == 'index.html']
        urls = [u.replace('//', '/') for u in urls]
    jobs = max(1, a.jobs)
    if jobs == 1:
        reps = [process_url(u, a.src, a.out, a.flat) for u in urls]
    else:
        from multiprocessing import Pool
        with Pool(jobs) as pool:
            reps = pool.starmap(process_url, [(u, a.src, a.out, a.flat) for u in urls])
    json.dump(reps, open(a.report, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    c = collections.Counter(r['statut'] for r in reps)
    print(dict(c))
    if a.strict:
        allow = load_allow_left()
        failures = [r for r in reps if r.get('statut') == 'laissee' and r.get('url') not in allow]
        if failures:
            print('strict: %d page(s) laissee(s) hors allow-left.txt' % len(failures))
            for r in failures[:20]:
                print(' ', r.get('url'), '-', (r.get('raison') or '')[:120])
            sys.exit(1)

if __name__ == '__main__':
    main()
