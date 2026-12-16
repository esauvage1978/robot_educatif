#!/usr/bin/env python3
"""Tableaux Markdown nus (<table> enfant direct de .gt-prose) : pleine largeur, mots entiers, défilement horizontal propre.

Cause du défaut : la règle `.catalog-pilot .guide-tpl .gt-body__main .gt-prose > :not(.gsc-intent-conclusion){max-width:760px}`
(spécificité 0,5,0) l'emporte sur `... .gt-prose > table{max-width:none}` (0,4,1) : la table s'arrête à 760 px dans une carte
plus large ; de plus `.gt-prose{overflow-wrap:anywhere}` est hérité par les cellules, ce qui ramène la largeur minimale
d'une colonne à un seul caractère : les mots se coupent lettre par lettre.

Correction : la table est enveloppée dans <div class="rx-tscroll"> (largeur 100 %, overflow-x:auto) et les cellules
reprennent overflow-wrap:normal. Aucun texte, lien, prix ni donnée n'est modifié.
Usage : tables_postbuild.py <dossier|fichier.html> ... (idempotent)
"""
import os
import re
import sys
from html.parser import HTMLParser

CSS = (
    ".rx-tscroll{width:100%!important;max-width:none!important;overflow-x:auto;margin:1.35rem 0 1.75rem;"
    "border-radius:12px;box-shadow:0 6px 22px rgba(20,35,60,.09);-webkit-overflow-scrolling:touch}"
    ".rx-tscroll:focus-visible{outline:3px solid #48e5cb;outline-offset:2px}"
    ".rx-tscroll{border-left:4px solid color-mix(in oklab, var(--accent) 78%, var(--accent-warm) 22%)}"
    ".rx-tscroll>table{width:100%!important;max-width:none!important;margin:0!important;box-shadow:none!important;overflow:visible!important;border-left:0!important}"
    ".rx-tscroll th,.rx-tscroll td{overflow-wrap:normal!important;word-break:normal!important;hyphens:manual!important}"
    ".rx-tscroll.rx-tscroll--w>table{min-width:34rem}"
    ".rx-tscroll .rx-t-nw1 th:first-child,.rx-tscroll .rx-t-nw1 td:first-child{white-space:nowrap}"
)
STYLE = '<style id="rxm-tables">' + CSS + '</style>'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'param'}


class Finder(HTMLParser):
    def __init__(self, s):
        super().__init__(convert_charrefs=False)
        self.s = s
        self.lines = [0]
        for m in re.finditer('\n', s):
            self.lines.append(m.end())
        self.stack = []
        self.found = []  # (start, end)
        self.open_t = None
        self.depth_t = 0

    def off(self):
        l, c = self.getpos()
        return self.lines[l - 1] + c

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        if tag == 'table' and self.open_t is None and not attrs and self.stack:
            top = self.stack[-1]
            if top[0] == 'div' and 'gt-prose' in (dict(top[1]).get('class') or '').split():
                self.open_t = self.off()
                self.depth_t = len(self.stack)
        self.stack.append((tag, attrs))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                if tag == 'table' and self.open_t is not None and i == self.depth_t:
                    end = self.off() + len('</table>')
                    self.found.append((self.open_t, end))
                    self.open_t = None
                del self.stack[i:]
                return


def first_col_texts(tbl):
    out = []
    for tr in re.findall(r'<tr\b.*?</tr>', tbl, re.S):
        m = re.search(r'<t[hd]\b[^>]*>(.*?)</t[hd]>', tr, re.S)
        if m:
            out.append(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.group(1))).strip())
    return out


def ncols(tbl):
    tr = re.search(r'<tr\b.*?</tr>', tbl, re.S)
    return len(re.findall(r'<t[hd]\b', tr.group(0))) if tr else 0


def transform(s):
    if '<table>' not in s:
        return s, 0
    f = Finder(s)
    f.feed(s)
    f.close()
    if not f.found:
        return s, 0
    out, pos = [], 0
    for a, b in f.found:
        tbl = s[a:b]
        texts = first_col_texts(tbl)
        nw = 'rx-t-nw1' if texts and max(len(t) for t in texts) <= 24 else ''
        wide = ' rx-tscroll--w' if ncols(tbl) >= 3 else ''
        t2 = '<table' + (' class="%s"' % nw if nw else '') + tbl[len('<table'):]
        out.append(s[pos:a])
        out.append('<div class="rx-tscroll%s" tabindex="0">%s</div>' % (wide, t2))
        pos = b
    out.append(s[pos:])
    new = ''.join(out)
    if 'id="rxm-tables"' not in new:
        new = new.replace('</head>', STYLE + '</head>', 1)
    return new, len(f.found)


def process(path):
    try:
        s = open(path, encoding='utf-8').read()
    except UnicodeDecodeError:
        return 0
    new, n = transform(s)
    if n:
        open(path, 'w', encoding='utf-8', newline='\n').write(new)
        os.chmod(path, 0o644)
    return n


def main():
    pages = tables = 0
    for arg in sys.argv[1:] or ['dist']:
        if os.path.isfile(arg):
            files = [arg]
        else:
            files = [os.path.join(r, f) for r, _, fs in os.walk(arg) for f in fs if f.endswith('.html')]
        for p in files:
            n = process(p)
            if n:
                pages += 1
                tables += n
    print('tables_postbuild : %d tableaux sur %d pages' % (tables, pages))


if __name__ == '__main__':
    main()
