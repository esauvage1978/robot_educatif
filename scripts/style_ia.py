#!/usr/bin/env python3
"""Indice « Style IA » : naturel du texte et qualité des traductions (robot-educatif.info).

Module déterministe, bibliothèque standard uniquement.

- Analyse uniquement le contenu éditorial : intérieur de <main>, sans navigation, fil
  d'Ariane, sommaire, pied de page, blocs « à lire aussi », partage, widgets, formulaires,
  mentions d'affiliation, code (<code>, <pre>), scripts et styles.
- Signaux par langue (fr, en, de, es, it, nl ; fr-ca -> fr ; uk, ca -> en) :
  formules creuses, calques / traductions littérales, résidus d'une autre langue,
  abus de tirets cadratins et de gras, tournures répétitives (antithèses, triades),
  jargon interne (/go/, ASIN), phrases en double.
- Densité normalisée par longueur (pour 1 000 mots).
- N/A pour les pages non éditoriales ou trop courtes.

Le résultat est un INDICE DE STYLE : il signale des tournures à relire, il ne prouve pas
qu'un texte a été écrit ou traduit par une IA.
"""
from __future__ import annotations

import json
import re
import statistics
from collections import Counter, defaultdict
from html.parser import HTMLParser

VERSION = "1.0.0"

LANG_FAMILY = {"fr": "fr", "fr-ca": "fr", "en": "en", "uk": "en", "ca": "en",
               "de": "de", "es": "es", "it": "it", "nl": "nl"}
LANG_PREFIXES = ("en", "uk", "ca", "fr-ca", "de", "es", "it", "nl")
MIN_WORDS = 150  # en dessous : N/A (page trop courte)

NON_EDITORIAL_FIRST = {
    "annoncer", "advertise", "werben", "anunciar", "pubblicita", "adverteren",
    "partenariat", "partnership", "partnerschaft", "colaboracion", "collaborazione", "samenwerking",
    "impressum", "imprint", "aviso-legal", "note-legali", "juridische-informatie",
    "contact", "kontakt", "contatto", "about", "a-propos", "uber-uns", "sobre-nosotros", "chi-siamo", "over-ons",
    "mentions-legales", "politique-de-confidentialite", "confidentialite", "privacy", "privacy-policy",
    "datenschutz", "privacidad", "privacybeleid", "legal",
    "cookies", "gestion-des-cookies", "cookie-policy", "cookiebeleid", "plan-du-site", "sitemap",
    "categorie", "category", "kategorie", "categoria", "categorieen", "tag",
    "accessoires", "accessories", "accesorios", "accessori", "zubehoer", "toebehoren",
    "price-drops", "baisses-de-prix", "bajadas-de-precio", "preissenkungen", "ribassi-prezzo", "prijsdalingen",
    "deals", "offres", "ofertas", "angebote", "offerte", "aanbiedingen",
    "codes-promo", "promo-codes", "gutscheine", "codigos-promocionales", "codici-promo", "kortingscodes",
    "partenaires", "partners", "partner", "socios",
}
HUB_PATHS = {("programmation",), ("domotique",), ("smart-home",), ("domotica",), ("guides",), ("blog",),
             ("comparatifs",), ("comparisons",), ("outils",), ("tools",), ("projets",), ("categories",)}


def lang_of(path: str) -> str:
    segs = [s for s in path.strip("/").split("/") if s]
    return segs[0] if segs and segs[0] in LANG_PREFIXES else "fr"


def _segments(path: str) -> list:
    segs = [s for s in path.strip("/").split("/") if s]
    if segs and segs[0] in LANG_PREFIXES:
        segs = segs[1:]
    return segs


def is_editorial(path: str) -> bool:
    segs = _segments(path)
    if not segs:
        return False
    if segs[0] in NON_EDITORIAL_FIRST:
        return False
    if tuple(segs) in HUB_PATHS:
        return False
    if re.search(r"/(categorie|category|kategorie|categoria|tag)/", path):
        return False
    return True


# ---------------------------------------------------------------------------
# Extraction du contenu éditorial
# ---------------------------------------------------------------------------
VOID = {"img", "meta", "link", "br", "hr", "input", "source", "area", "base", "col", "embed", "wbr", "track"}
SKIP_TAGS = {"nav", "footer", "aside", "script", "style", "noscript", "svg", "code", "pre",
             "template", "form", "button", "select", "textarea", "dialog", "iframe"}
SKIP_CLASS = re.compile(
    r"\b(gt-engage|aqf|rxm-engage|rx-share|rx-follow|sbv|affiliate-disclosure|cookie-consent|follow-block|"
    r"pr-widget|gt-readalso|gt-readalso-slot|editorial-product-rail|article-byline|gt-meta|rxm-meta|gt-cats|"
    r"breadcrumb|gt-breadcrumb|atoc-wrap|share|social-share|newsletter|comments?|pagination|lang-switcher|"
    r"domotique-subnav|table-offers|phm-filters|skip-link)\b")
BLOCK_TAGS = {"p", "li", "h1", "h2", "h3", "h4", "h5", "h6", "figcaption", "td", "th", "dd", "dt", "blockquote",
              "summary", "caption", "div", "section", "article", "tr", "ul", "ol", "table", "figure", "details", "main"}


class _Extractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []  # (tag, skip, is_main, bold)
        self.main_depth = 0
        self.has_main = False
        self.blocks = []
        self.cur = None
        self.bold_depth = 0

    def _skipping(self):
        return any(f[1] for f in self.stack)

    def _in_main(self):
        return self.main_depth > 0

    def _flush(self):
        if self.cur and self.cur["text"].strip():
            self.cur["text"] = " ".join(self.cur["text"].split())
            self.blocks.append(self.cur)
        self.cur = None

    def handle_starttag(self, tag, attrs):
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "body":
            self._body_seen = True
        if tag == "main":
            self.has_main = True
            self.main_depth += 1
        cls = a.get("class", "")
        if tag == "code" and self._in_main() and not self._skipping():
            # marque la place du code retiré pour ne pas lire « — <code> — » comme un doublon
            if self.cur is None:
                self.cur = {"tag": self.stack[-1][0] if self.stack else "p", "text": "", "bold_chars": 0, "bold_spans": 0}
            self.cur["text"] += " CODE "
        skip = tag in SKIP_TAGS or bool(a.get("data-pagefind-ignore")) or bool(SKIP_CLASS.search(cls)) or (tag == "a" and "cta" in cls.split())
        if tag == "header":
            # en-tête du site : exclu ; en-tête d'article (titre + chapô) : gardé
            skip = "article-header" not in cls
        if tag == "br":
            self._flush()
        if tag in BLOCK_TAGS and not skip:
            self._flush()
        bold = tag in ("strong", "b")
        if bold and not self._skipping() and self._in_main():
            self.bold_depth += 1
            if self.cur is None:
                self.cur = {"tag": "p", "text": "", "bold_chars": 0, "bold_spans": 0}
            self.cur["bold_spans"] += 1
        if tag not in VOID:
            self.stack.append((tag, skip, tag == "main", bold))

    def handle_startendtag(self, tag, attrs):
        if tag == "br":
            self._flush()

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        idx = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                idx = i
                break
        if idx is None:
            return
        popped = self.stack[idx:]
        del self.stack[idx:]
        for t, skip, is_main, bold in popped:
            if bold:
                self.bold_depth = max(0, self.bold_depth - 1)
            if is_main:
                self.main_depth = max(0, self.main_depth - 1)
            if t in BLOCK_TAGS:
                self._flush()

    def handle_data(self, data):
        if self._skipping() or not self._in_main():
            return
        if not data.strip() and self.cur is None:
            return
        if self.cur is None:
            self.cur = {"tag": self.stack[-1][0] if self.stack else "p", "text": "", "bold_chars": 0, "bold_spans": 0}
        self.cur["text"] += data
        if self.bold_depth > 0:
            self.cur["bold_chars"] += len(data.strip())

    def close(self):
        super().close()
        self._flush()


def extract_blocks(html: str) -> list:
    p = _Extractor()
    p.feed(html)
    p.close()
    if not p.has_main:
        return []
    return p.blocks


WORD_RE = re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)?", re.U)


def words_of(text: str) -> list:
    return WORD_RE.findall(text)


SENT_SPLIT = re.compile(r"(?<=[.!?…])\s+(?=[«\"(\[¿¡]?[A-ZÀ-ÖØ-Þ0-9])")


def sentences_of(text: str) -> list:
    return [s.strip() for s in SENT_SPLIT.split(text) if s.strip()]


def _excerpt(text: str, start: int, end: int, width: int = 70) -> str:
    a = max(0, start - width)
    b = min(len(text), end + width)
    s = text[a:b].strip()
    return ("…" if a > 0 else "") + s + ("…" if b < len(text) else "")


# ---------------------------------------------------------------------------
# Lexiques par langue (famille : fr, en, de, es, it, nl)
# ---------------------------------------------------------------------------
def _rx(patterns, flags=re.I):
    return re.compile("|".join("(?:" + p + ")" for p in patterns), flags)

# Formules creuses / tics de rédaction « IA »
HOLLOW = {
    "fr": _rx([
        r"plonge(?:ons|z) dans", r"plongez au c(?:œ|oe)ur", r"dans le monde (?:d'aujourd'hui|actuel|moderne)",
        r"il est important de (?:noter|souligner|rappeler)", r"il convient de (?:noter|souligner)",
        r"il est (?:essentiel|crucial) de", r"dans cet article,? nous (?:allons|vous)",
        r"que vous soyez [^.]{3,60} ou ", r"sans plus attendre", r"en conclusion,? ",
        r"véritable (?:révolution|atout|mine)", r"change(?:r)? la donne",
        r"lib(?:é|e)rez (?:le|votre) potentiel", r"une expérience (?:unique|immersive|enrichissante)",
        r"voyage fascinant", r"tapisserie", r"paysage (?:numérique|technologique|éducatif)",
        r"à l'ère (?:du|de la) num(?:é|e)rique", r"joue un rôle (?:crucial|essentiel|clé)",
        r"ouvre (?:la porte|de nouvelles perspectives)", r"ne cherchez plus", r"embarquez pour",
        r"un incontournable", r"n'hésitez pas à", r"explorons", r"découvrons ensemble",
    ]),
    "en": _rx([
        r"\bdelve(?:s|d)? into\b", r"\bdive into\b", r"in today's (?:world|fast-paced|digital)",
        r"it(?:'s| is) (?:important|worth) (?:to note|noting)", r"\bgame[- ]changer\b", r"\bunlock(?:s|ing)? the\b",
        r"\belevate your\b", r"\btapestry\b", r"\brealm of\b", r"whether you(?:'re| are) [^.]{3,60} or ",
        r"in conclusion,? ", r"\bmoreover\b", r"\bfurthermore\b", r"\bseamless(?:ly)?\b", r"\bembark on\b",
        r"\bnavigat(?:e|ing) the\b", r"plays a (?:crucial|vital|pivotal) role", r"\blook no further\b",
        r"\ba testament to\b", r"\bin the ever-evolving\b", r"\bunlock(?:s)? (?:a|the) world\b",
    ]),
    "de": _rx([
        r"tauch(?:en Sie|t) ein", r"in der heutigen (?:Welt|Zeit)", r"es ist wichtig zu (?:beachten|erwähnen)",
        r"\bnahtlos(?:e|en|er)?\b", r"spielt eine (?:entscheidende|wichtige|zentrale) Rolle",
        r"zusammenfassend", r"egal,? ob Sie [^.]{3,60} oder ", r"eröffnet neue",
        r"ein wahrer", r"die Welt der", r"darüber hinaus", r"\bganz gleich,? ob\b",
    ]),
    "es": _rx([
        r"sum(?:é|e)rgete en", r"en el mundo (?:actual|de hoy)", r"es importante (?:destacar|señalar|tener en cuenta)",
        r"cabe (?:destacar|señalar|mencionar)", r"\bsin lugar a dudas\b", r"juega un papel (?:crucial|fundamental|clave)",
        r"en conclusi(?:ó|o)n,? ", r"tanto si [^.]{3,60} como si ", r"una experiencia (?:única|inmersiva)",
        r"abre (?:la puerta|nuevas)", r"\bsin más preámbulos\b", r"\badéntrate\b", r"\ben definitiva\b",
    ]),
    "it": _rx([
        r"immergiti", r"nel mondo (?:di oggi|attuale)", r"(?:è|e') importante (?:notare|sottolineare)",
        r"vale la pena notare", r"gioca un ruolo (?:cruciale|fondamentale|chiave)", r"in conclusione,? ",
        r"che tu sia [^.]{3,60} o ", r"un'esperienza (?:unica|immersiva)",
        r"apre (?:la porta|nuove)", r"\bsenza dubbio\b", r"\bin definitiva\b",
    ]),
    "nl": _rx([
        r"duik in", r"in de wereld van vandaag", r"het is belangrijk om (?:op te merken|te weten)",
        r"\bnaadloos\b", r"speelt een (?:cruciale|belangrijke|essentiële) rol",
        r"of je nu [^.]{3,60} of ", r"een (?:unieke|meeslepende) ervaring", r"opent (?:de deur|nieuwe)",
        r"\bbovendien\b", r"\btot slot\b",
    ]),
}

# Calques et traductions littérales (anglicismes / gallicismes de traduction)
CALQUE = {
    "fr": _rx([
        r"faire du sens", r"fait du sens", r"à la fin de la journée", r"adresser (?:un|le|ce) (?:problème|besoin)",
        r"délivrer une (?:expérience|valeur)", r"prendre pour acquis", r"dans l'ordre de",
        r"\bréalis(?:er|ez) que\b", r"\bdéfinitivement\b(?= (?:le|la|un|une|plus|pas))",
    ]),
    "en": _rx([
        r"\bpermit to\b", r"\ballow to\b", r"\bthe most of\b(?! (?:the|them|us))", r"\bmake attention\b",
        r"\bin function of\b", r"\bassist to\b",
    ]),
    "de": _rx([
        r"\bmacht Sinn\b", r"\bmacht keinen Sinn\b", r"am Ende des Tages", r"\bin 202[0-9]\b", r"\bsinn machen\b",
    ]),
    "es": _rx([
        r"hacer sentido", r"hace sentido", r"al final del día", r"en orden a", r"aplicar para",
        r"jugar un rol", r"\btrapa\b", r"\brealizar que\b", r"\ben base a\b", r"recorrido del propietario",
    ]),
    "it": _rx([
        r"\bfa senso\b", r"alla fine della giornata", r"\bin ordine a\b", r"prendere per acquisito",
        r"\bbottola\b", r"realizzare che", r"tour del proprietario", r"\bcalaggio\b",
    ]),
    "nl": _rx([
        r"\bmaakt zin\b", r"aan het einde van de dag", r"\bin termen van\b", r"\brealiseren dat\b",
    ]),
}

# Résidus d'une autre langue : mots très fréquents et peu ambigus d'une autre langue.
# Chaque entrée : (langue source, regex). Les mots ambigus dans la langue cible sont exclus.
_EN_STOP = r"\b(?:the|and|with|this|that|which|from|your|you|for|are|is|of|checked on|around)\b"
_FR_STOP = r"\b(?:pour|avec|dans|une|les|des|est|vous|cette|aux|sur|qui|pas|sont)\b"
_DE_STOP = r"\b(?:und|der|die|das|nicht|für|mit|ein|eine|ist|auf|auch|oder)\b"
_ES_STOP = r"\b(?:los|las|para|con|una|del|por|como|pero|más|también)\b"
_IT_STOP = r"\b(?:gli|della|delle|perché|sono|anche|questo|questa|nella|degli)\b"
_NL_STOP = r"\b(?:het|een|van|voor|niet|zijn|ook|naar|maar|wordt)\b"
FOREIGN = {
    "fr": [("en", _EN_STOP), ("de", r"\b(?:und|nicht|für|oder|auch)\b"), ("es", r"\b(?:los|las|para|pero|también)\b"),
           ("it", r"\b(?:gli|della|perché|sono|anche)\b"), ("nl", r"\b(?:het|een|niet|zijn|ook)\b")],
    "en": [("fr", r"\b(?:pour|avec|dans|une|les|cette|vous)\b"), ("de", r"\b(?:und|nicht|für|oder|auch|das)\b"),
           ("es", r"\b(?:los|las|para|pero|también|una)\b"), ("it", r"\b(?:gli|della|perché|sono|anche)\b"),
           ("nl", r"\b(?:het|een|niet|zijn|ook|voor)\b")],
    "de": [("en", r"\b(?:the|and|with|this|that|which|your)\b"), ("fr", r"\b(?:pour|avec|dans|une|les|cette)\b"),
           ("es", r"\b(?:los|las|para|pero|también)\b"), ("it", r"\b(?:gli|della|perché|sono)\b"),
           ("nl", r"\b(?:het|een|niet|zijn|ook)\b")],
    "es": [("en", r"\b(?:the|and|with|this|that|which|your|checked|around)\b"), ("fr", r"\b(?:pour|avec|dans|une|les|cette|vous)\b"),
           ("de", r"\b(?:und|nicht|für|oder|auch)\b"), ("it", r"\b(?:gli|della|perché|sono|anche|questo)\b"),
           ("nl", r"\b(?:het|een|niet|zijn|ook)\b")],
    "it": [("en", r"\b(?:the|and|with|this|that|which|your|checked|around)\b"), ("fr", r"\b(?:pour|avec|dans|une|les|cette|vous)\b"),
           ("de", r"\b(?:und|nicht|für|oder|auch)\b"), ("es", r"\b(?:los|las|para|pero|también)\b"),
           ("nl", r"\b(?:het|een|niet|zijn|ook)\b")],
    "nl": [("en", r"\b(?:the|and|with|this|that|which|your|checked|around)\b"), ("fr", r"\b(?:pour|avec|dans|une|les|cette|vous)\b"),
           ("de", r"\b(?:und|nicht|für|oder|auch)\b"), ("es", r"\b(?:los|las|para|pero|también)\b"),
           ("it", r"\b(?:gli|della|perché|sono|anche)\b")],
}
for _f in FOREIGN:
    FOREIGN[_f] = [(src, re.compile(rx, re.I)) for src, rx in FOREIGN[_f]]

# Mois et formats de date anglais laissés dans une autre langue
EN_MONTHS = re.compile(r"\b\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+20\d\d\b"
                       r"|\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+20\d\d\b")

# Antithèses « ce n'est pas X, c'est Y »
ANTITHESIS = {
    "fr": _rx([r"\bce n'est pas (?:seulement |juste |qu')?[^.;:!?]{2,70}[,;:—–-]\s*(?:mais |c'est )",
               r"\bil ne s'agit pas (?:seulement |juste )?de [^.;:!?]{2,70}[,;:—–-]\s*(?:mais|c'est)",
               r"\bnon seulement [^.;:!?]{2,80} mais (?:aussi|encore|surtout)"]),
    "en": _rx([r"\b(?:it's|it is|this is|that's) not (?:just |only |merely )?[^.;:!?]{2,70}[,;:—–-]\s*(?:it's|it is|but)",
               r"\bnot only [^.;:!?]{2,80} but (?:also)?"]),
    "de": _rx([r"\b(?:es|das) ist nicht (?:nur |bloß )?[^.;:!?]{2,70}[,;:—–-]\s*sondern",
               r"\bnicht nur [^.;:!?]{2,80} sondern (?:auch)?"]),
    "es": _rx([r"\bno es (?:solo |sólo |simplemente )?[^.;:!?]{2,70}[,;:—–-]\s*(?:sino|es) ",
               r"\bno se trata (?:solo |sólo )?de [^.;:!?]{2,70}[,;:—–-]\s*(?:sino|se trata)",
               r"\bno solo [^.;:!?]{2,80} sino (?:también)?"]),
    "it": _rx([r"\bnon è (?:solo |soltanto |semplicemente )?[^.;:!?]{2,70}[,;:—–-]\s*(?:ma|è) ",
               r"\bnon si tratta (?:solo )?di [^.;:!?]{2,70}[,;:—–-]\s*(?:ma|si tratta)",
               r"\bnon solo [^.;:!?]{2,80} ma (?:anche)?"]),
    "nl": _rx([r"\b(?:het|dit) is niet (?:alleen |gewoon |slechts )?[^.;:!?]{2,70}[,;:—–-]\s*maar",
               r"\bniet alleen [^.;:!?]{2,80} maar (?:ook)?"]),
}

# Triades « A, B et C » : seulement si la phrase en contient, comptées avec modération
TRIAD_CONJ = {"fr": "et|ou", "en": "and|or", "de": "und|oder", "es": "y|e|o", "it": "e|o", "nl": "en|of"}
TRIAD = {k: re.compile(r"\b[\wÀ-ÿ'’-]+(?:\s+[\wÀ-ÿ'’-]+){0,2},\s+[\wÀ-ÿ'’-]+(?:\s+[\wÀ-ÿ'’-]+){0,2},?\s+(?:" + v + r")\s+[\wÀ-ÿ'’-]+", re.I)
         for k, v in TRIAD_CONJ.items()}

JARGON = re.compile(r"/go/[A-Za-z0-9_-]+/?|\bASIN\b(?:\s*:?\s*B0[A-Z0-9]{8})?|\bB0[A-Z0-9]{8}\b|\bgo-table\b|\bhreflang\b|\bdata-[a-z-]+\b", re.I)

EMDASH = "\u2014"
PROSE_TAGS = {"p", "blockquote", "dd", "figcaption", "div", "summary"}
EXERCISE_LABEL = re.compile(r"^(?:exercice|exercise|übung|ejercicio|esercizio|oefening)\s*\d+", re.I)
EN_PRICE = re.compile(r"\baround\s+[$€£]\s?\d[\d.,]*|\bfrom\s+[$£]\s?\d", re.I)

# Pondérations : points de pénalité par occurrence (avant normalisation par longueur)
WEIGHTS = {
    "hollow": 3.0,
    "calque": 4.0,
    "foreign": 4.0,
    "emdash": 1.0,
    "bold": 1.0,
    "antithesis": 2.0,
    "triad": 0.5,
    "jargon": 5.0,
    "duplicate": 3.0,
}
LABELS = {
    "hollow": "Formule creuse typique d'un texte généré",
    "calque": "Calque ou traduction littérale",
    "foreign": "Résidu d'une autre langue",
    "emdash": "Abus de tirets cadratins",
    "bold": "Abus de gras",
    "antithesis": "Tournure répétitive (antithèse « ce n'est pas X, c'est Y »)",
    "triad": "Tournure répétitive (triades)",
    "jargon": "Jargon interne visible (/go/, ASIN…)",
    "duplicate": "Phrase en double",
}
# Seuils de tolérance (par 1 000 mots) avant de compter un abus
EMDASH_FREE_PER_1000 = 20.0
BOLD_FREE_RATIO = 0.15      # part de caractères en gras tolérée (le gabarit met déjà en gras les noms de produits)
BOLD_FREE_SPANS_PER_1000 = 25.0
TRIAD_FREE_PER_1000 = 12.0
# Conversion pénalité normalisée -> indice /100 (calibrée sur l'échantillon réel)
PENALTY_SCALE = 2.2
SIGNAL_GROUP = {
    "hollow": "redaction", "antithesis": "redaction", "triad": "redaction",
    "calque": "traduction", "foreign": "traduction",
    "emdash": "typographie", "bold": "typographie",
    "jargon": "jargon",
    "duplicate": "duplication",
}
GROUP_CAP = {"redaction": 30.0, "traduction": 40.0, "typographie": 16.0, "jargon": 10.0, "duplication": 9.0}

WARNING_BELOW = 70.0   # indice < 70 : avertissement ; 70-85 : info ; >= 85 : rien


def _norm_sentence(s: str) -> str:
    return " ".join(re.sub(r"[^\w\s]", " ", s.lower()).split())


BOILERPLATE = re.compile(
    r"^(?:lien affilié|affiliate link|affiliatelink|affiliate-link|link affiliato|enlace de afiliado)\b.{0,80}$"
    r"|\b(?:affiliate links?|liens? affiliés?|affiliation|Affiliate-Links?|Werbelinks?|enlaces? (?:de )?afiliad[oa]s?|"
    r"link affiliati?|affiliati|affiliatelinks?|partnerlink)\b.{0,200}\b(?:commission|provision|comiss[aã]o|commissione|comisi[oó]n|commissie)\b"
    r"|\b(?:commission possible|commission possible sur)\b",
    re.I)
BYLINE = re.compile(r"^(?:auteur\s*:|author\s*:|autor\s*:|autore\s*:|auteur\s*:)?\s*Emmanuel Sauvage\b|^.{0,40}\bEmmanuel Sauvage\s*,\s*(?:Rédacteur|Writer|Redakteur|Redactor|Redattore|Redacteur|ROBOT éducatif editor)", re.I)


def filter_blocks(blocks: list) -> list:
    """Retire les mentions d'affiliation et la signature (gabarit, pas contenu rédigé)."""
    out = []
    for b in blocks:
        t = b["text"].strip()
        if BOILERPLATE.search(t) and len(t) < 400:
            continue
        if BYLINE.search(t):
            continue
        out.append(b)
    return out


def analyze_blocks(blocks: list, lang: str, path: str = "") -> dict:
    fam = LANG_FAMILY.get(lang, lang if lang in HOLLOW else "fr")
    blocks = filter_blocks(blocks)
    text_all = "\n".join(b["text"] for b in blocks)
    words = len(words_of(text_all))
    findings = []

    def add(sig, excerpt, motif=None, count=1, weight=None):
        findings.append({"signal": sig, "motif": motif or LABELS[sig], "extrait": excerpt[:260],
                         "count": count, "weight": WEIGHTS[sig] if weight is None else weight})

    per1000 = (lambda n: n * 1000.0 / words) if words else (lambda n: 0.0)

    for b in blocks:
        t = b["text"]
        for m in HOLLOW[fam].finditer(t):
            add("hollow", _excerpt(t, m.start(), m.end()), f"{LABELS['hollow']} : « {m.group(0).strip()} »")
        for m in CALQUE[fam].finditer(t):
            add("calque", _excerpt(t, m.start(), m.end()), f"{LABELS['calque']} : « {m.group(0).strip()} »")
        for src, rx in FOREIGN[fam]:
            hits = list(rx.finditer(t))
            # un seul mot isolé peut être un nom propre ; on exige 2 mots outils étrangers dans le même bloc
            distinct = {h.group(0).lower() for h in hits}
            if len(hits) >= 2 and len(distinct) >= 2:
                h = hits[0]
                add("foreign", _excerpt(t, h.start(), hits[-1].end()),
                    f"{LABELS['foreign']} ({src}) : " + ", ".join(sorted(distinct))[:80], count=1)
        if fam != "en":
            for m in EN_PRICE.finditer(t):
                add("foreign", _excerpt(t, m.start(), m.end()), f"Prix libellé en anglais non traduit : « {m.group(0)} »")
            for m in EN_MONTHS.finditer(t):
                add("foreign", _excerpt(t, m.start(), m.end()), f"Date au format anglais non traduite : « {m.group(0)} »")
        for m in ANTITHESIS[fam].finditer(t):
            add("antithesis", _excerpt(t, m.start(), m.end()))
        for m in JARGON.finditer(t):
            add("jargon", _excerpt(t, m.start(), m.end()), f"{LABELS['jargon']} : « {m.group(0)} »")

    # Tirets cadratins : seulement dans la prose (paragraphes, citations), pas dans les
    # titres, listes de liens, tableaux ni libellés d'exercices où « — » sert de séparateur.
    prose = [b for b in blocks if b["tag"] in PROSE_TAGS and not EXERCISE_LABEL.match(b["text"])]
    prose_words = sum(len(words_of(b["text"])) for b in prose)
    em = sum(b["text"].count(EMDASH) for b in prose)
    em_density = em * 1000.0 / prose_words if prose_words else 0.0
    if em_density > EMDASH_FREE_PER_1000 and em >= 4 and prose_words >= 150:
        excess = em - EMDASH_FREE_PER_1000 * prose_words / 1000.0
        ex = next((b["text"] for b in prose if b["text"].count(EMDASH) >= 2), next((b["text"] for b in prose if EMDASH in b["text"]), ""))
        add("emdash", ex.replace(" CODE ", " … "), f"{LABELS['emdash']} : {em} tirets « — » dans la prose ({em_density:.1f} pour 1 000 mots de prose)", count=round(excess, 2))

    # Gras
    chars = sum(len(b["text"]) for b in blocks) or 1
    bold_chars = sum(b["bold_chars"] for b in blocks)
    bold_spans = sum(b["bold_spans"] for b in blocks)
    bold_ratio = bold_chars / chars
    bold_density = per1000(bold_spans)
    if bold_ratio > BOLD_FREE_RATIO and bold_density > BOLD_FREE_SPANS_PER_1000:
        excess = (bold_ratio - BOLD_FREE_RATIO) * 100.0  # points de pourcentage excédentaires
        ex = max(blocks, key=lambda b: b["bold_spans"])["text"] if blocks else ""
        add("bold", ex, f"{LABELS['bold']} : {bold_spans} passages en gras ({bold_ratio * 100:.1f} % du texte)",
            count=round(excess / 2.0, 2))

    # Triades
    tri = 0
    tri_ex = ""
    for b in blocks:
        if b["tag"] in ("td", "th", "li"):
            continue
        ms = list(TRIAD[fam].finditer(b["text"]))
        if ms and not tri_ex:
            tri_ex = _excerpt(b["text"], ms[0].start(), ms[0].end())
        tri += len(ms)
    tri_density = per1000(tri)
    if tri_density > TRIAD_FREE_PER_1000:
        excess = tri - TRIAD_FREE_PER_1000 * words / 1000.0
        add("triad", tri_ex, f"{LABELS['triad']} : {tri} énumérations à trois termes ({tri_density:.1f} pour 1 000 mots)",
            count=round(excess, 2))

    # Phrases en double
    seen = Counter()
    first = {}
    for b in blocks:
        for s in sentences_of(b["text"]):
            n = _norm_sentence(s)
            if len(n.split()) >= 10 and "·" not in s and b["tag"] not in ("td", "th"):
                seen[n] += 1
                first.setdefault(n, s)
    dups = [(n, c) for n, c in seen.items() if c >= 2]
    for n, c in sorted(dups, key=lambda x: (-x[1], x[0])):
        add("duplicate", first[n], f"{LABELS['duplicate']} ({c} fois)", count=c - 1)

    # Plafond par famille de signaux : un seul motif répété (étapes de gabarit dupliquées,
    # tirets de séparation dans un tableau) ne doit pas écraser l'indice à lui seul.
    per_group = defaultdict(float)
    for f in findings:
        per_group[SIGNAL_GROUP[f["signal"]]] += f["weight"] * f["count"]
    raw = sum(min(v, GROUP_CAP[g]) for g, v in per_group.items())
    density = per1000(raw)
    score = round(max(0.0, 100.0 - PENALTY_SCALE * density), 1)
    by_signal = Counter()
    for f in findings:
        by_signal[f["signal"]] += f["count"]
    return {
        "words": words,
        "score": score,
        "density": round(density, 2),
        "signals": {k: round(v, 2) for k, v in sorted(by_signal.items())},
        "emdash": em,
        "bold_ratio": round(bold_ratio, 4),
        "findings": findings,
    }


def analyze_html(html: str, path: str, lang: str | None = None) -> dict:
    lang = lang or lang_of(path)
    base = {"url": path, "lang": lang}
    if not is_editorial(path):
        return {**base, "na": True, "na_reason": "page non éditoriale", "score": None, "words": 0, "findings": []}
    blocks = extract_blocks(html)
    res = analyze_blocks(blocks, lang, path)
    if res["words"] < MIN_WORDS:
        return {**base, "na": True, "na_reason": f"contenu éditorial trop court ({res['words']} mots)",
                "score": None, "words": res["words"], "findings": []}
    sev = None
    if res["score"] < WARNING_BELOW:
        sev = "warning"
    elif res["score"] < 85:
        sev = "info"
    return {**base, "na": False, "severity": sev, **res}


# ---------------------------------------------------------------------------
# Agrégation : section « Style IA » du tableau de bord
# ---------------------------------------------------------------------------
LANG_ORDER = ["fr", "fr-ca", "en", "uk", "ca", "de", "es", "it", "nl"]
TOP_PAGES = 40
MAX_FINDINGS_PER_PAGE = 12
MAX_FINDINGS_OTHER = 4

DISCLAIMER = ("Indice de style (naturel du texte et qualité des traductions) : il signale des tournures "
              "à relire. Ce n'est pas une preuve qu'un texte a été écrit ou traduit par une IA.")


def _public_findings(findings: list, limit: int) -> list:
    order = {"foreign": 0, "calque": 1, "jargon": 2, "hollow": 3, "antithesis": 4, "duplicate": 5,
             "emdash": 6, "bold": 7, "triad": 8}
    fs = sorted(findings, key=lambda f: (order.get(f["signal"], 9), -f["weight"] * f["count"], f["extrait"]))
    out, seen = [], set()
    for f in fs:
        key = (f["signal"], f["extrait"])
        if key in seen:
            continue
        seen.add(key)
        out.append({"signal": f["signal"], "motif": f["motif"], "extrait": f["extrait"]})
        if len(out) >= limit:
            break
    return out


def build_section(results: dict, generated_at: str, source: str = "") -> dict:
    """results : {url: résultat de analyze_html}. Retourne la section style_ia."""
    rows = [results[u] for u in sorted(results)]
    scored = [r for r in rows if not r.get("na")]
    by_lang = {}
    for lang in LANG_ORDER:
        lr = [r for r in rows if r["lang"] == lang]
        ls = [r for r in lr if not r.get("na")]
        if not lr:
            continue
        sig = Counter()
        for r in ls:
            for k in r.get("signals", {}):
                sig[k] += 1
        by_lang[lang] = {
            "pages": len(lr),
            "scored": len(ls),
            "na": len(lr) - len(ls),
            "score": round(statistics.mean(r["score"] for r in ls), 1) if ls else None,
            "median": round(statistics.median(r["score"] for r in ls), 1) if ls else None,
            "warning": sum(1 for r in ls if r.get("severity") == "warning"),
            "info": sum(1 for r in ls if r.get("severity") == "info"),
            "signals": dict(sorted(sig.items())),
        }
    flagged = [r for r in scored if r.get("severity")]
    flagged.sort(key=lambda r: (r["score"], r["url"]))
    worst_urls = {r["url"] for r in flagged[:TOP_PAGES]}
    worst = [{
        "url": r["url"], "lang": r["lang"], "score": r["score"], "severity": r["severity"],
        "words": r["words"], "signals": r.get("signals", {}),
        "findings": _public_findings(r["findings"], MAX_FINDINGS_PER_PAGE),
    } for r in flagged[:TOP_PAGES]]
    pages = {}
    for r in rows:
        if r.get("na"):
            pages[r["url"]] = {"score": None, "na": True, "na_reason": r.get("na_reason")}
        else:
            e = {"score": r["score"], "severity": r.get("severity"), "words": r["words"]}
            if r.get("severity"):
                e["findings"] = _public_findings(r["findings"], MAX_FINDINGS_PER_PAGE if r["url"] in worst_urls else MAX_FINDINGS_OTHER)
            pages[r["url"]] = e
    mean = round(statistics.mean(r["score"] for r in scored), 1) if scored else None
    return {
        "id": "style_ia",
        "label": "Style IA",
        "version": VERSION,
        "generated_at": generated_at,
        "source": source,
        "description": DISCLAIMER,
        "method": ("Analyse du seul contenu éditorial (sans navigation, pied de page, blocs annexes ni code) ; "
                   "densité de signaux de style par langue (formules creuses, calques, résidus d'une autre langue, "
                   "tirets cadratins et gras excessifs, antithèses et triades, jargon interne, phrases en double) "
                   "rapportée à la longueur du texte."),
        "scale": "Indice /100 : 100 = aucun signal relevé ; plus l'indice est bas, plus le texte accumule des tournures à relire.",
        "thresholds": {"warning_below": WARNING_BELOW, "info_below": 85, "min_words": MIN_WORDS},
        "score": mean,
        "pages_total": len(rows),
        "pages_scored": len(scored),
        "pages_na": len(rows) - len(scored),
        "warning_count": sum(1 for r in scored if r.get("severity") == "warning"),
        "info_count": sum(1 for r in scored if r.get("severity") == "info"),
        "by_language": by_lang,
        "signal_labels": LABELS,
        "worst": worst,
        "pages": pages,
    }


def attach_section(latest: dict, section: dict) -> dict:
    """Fusionne la section dans un rapport existant sans toucher aux autres composantes.

    - ajoute/remplace la clé racine « style_ia » ;
    - ajoute sur chaque page déjà présente un champ « style_ia » (indice, gravité), sans modifier
      son score ni ses composantes ;
    - ne modifie ni global_score, ni components, ni anomalies, ni summary.
    """
    out = json.loads(json.dumps(latest))
    out["style_ia"] = section
    for p in out.get("pages", []):
        s = section["pages"].get(p.get("url"))
        if s is None:
            p["style_ia"] = {"score": None, "na": True, "na_reason": "page absente du calcul Style IA"}
        else:
            p["style_ia"] = {k: s[k] for k in ("score", "severity", "na", "na_reason") if k in s}
    return out

if __name__ == "__main__":
    import argparse
    import sys
    from datetime import datetime, timezone
    from pathlib import Path

    ap = argparse.ArgumentParser(description="Indice Style IA sur dist/")
    ap.add_argument("dist", type=Path, help="Dossier dist du site")
    ap.add_argument("--only-error", action="store_true", help="Uniquement fiches /error/ et /code-erreur/")
    ap.add_argument("-o", "--output", type=Path, help="JSON rapport")
    args = ap.parse_args()
    dist = args.dist.resolve()
    if not dist.is_dir():
        print(f"dist introuvable: {dist}", file=sys.stderr)
        sys.exit(2)
    rows = []
    for html_path in dist.rglob("index.html"):
        rel = html_path.relative_to(dist).as_posix()
        if rel == "index.html":
            url = "/"
        else:
            url = "/" + rel.removesuffix("/index.html") + "/"
        if args.only_error and "/error/" not in url and "/code-erreur/" not in url:
            continue
        if not is_editorial(url):
            continue
        try:
            html = html_path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        lang = lang_of(url)
        rows.append(analyze_html(html, url, lang))
    section = build_section(
        {r["url"]: r for r in rows},
        datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        source=str(dist),
    )
    out = json.dumps(section, ensure_ascii=False, indent=2)
    if args.output:
        args.output.write_text(out, encoding="utf-8")
    else:
        print(out)
