#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Postbuild RELightbox (idempotent) : composant « image d'article cliquable » (catalogue C6/B11).

Les pages qui chargent /rxm/rxm-v1.js (3 334 sur 3 335 en ligne le 08/12/2026) reçoivent le chargeur par rxm-v1.js :
build_assets.py l'ajoute à la fin de rxm-v1.js (zoom/zoom-loader.js) ; il charge rxm-zoom-v1.css puis rxm-zoom-v1.js
quand la page a des photos d'article.
Ce script ne traite que les pages SANS rxm-v1.js qui ont au moins une photo d'article agrandissable (mêmes règles que
rxm-zoom-v1.js) : le même chargeur y est ajouté en ligne avant </body>. Aujourd'hui aucune page n'est concernée
(/quel-robot-acheter-enfant-5-ans-guide-achat/, gabarit natif sans rxm-v1.js, n'a aucune photo agrandissable ; /robot-enfant-4-ans/ et la page Homey déballage, exclues de massxf, ont déjà le composant intégré) : filet de sécurité.
Usage : python3 scripts/massxf/zoom_postbuild.py dist"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "vendor"))
from bs4 import BeautifulSoup  # noqa: E402

MARK = "rxm-zoom-v1"
LOADER = open(os.path.join(HERE, "zoom", "zoom-loader.js"), encoding="utf-8").read().strip()
PROSE_RE = re.compile(r'class="[^"]*\b(gt-prose|prose|article-content|blk-gallery__item|zoomable)\b')
PROSE = {"gt-prose", "prose", "article-content", "blk-gallery__item", "zoomable"}
EXC_TAGS = {"a", "button", "svg", "header", "footer", "nav", "li", "table", "aside", "picture"}
EXC_CLASSES = {"error-hero", "re-lb", "zoom-btn"}


def eligible_images(html):
    soup = BeautifulSoup(html, "html.parser")
    n = 0
    for im in soup.find_all("img"):
        if im.has_attr("data-nozoom") or im.has_attr("data-zoom") or im.get("aria-hidden") == "true":
            continue
        anc = list(im.parents)
        if any(a.name in EXC_TAGS or a.has_attr("data-nozoom") or EXC_CLASSES & set(a.get("class", [])) for a in anc):
            continue
        if not PROSE & {c for a in anc for c in a.get("class", [])}:
            continue
        try:
            if int(im.get("width", "9999")) < 300:
                continue
        except ValueError:
            pass
        n += 1
    return n


def main(dist):
    n = 0
    for root, _dirs, files in os.walk(dist):
        for f in files:
            if f != "index.html":
                continue
            p = os.path.join(root, f)
            with open(p, encoding="utf-8") as fh:
                s = fh.read()
            # Pages pilotes validées (4 ans, Homey) : composant déjà intégré en ligne (RELightbox / zoom-btn) -> ne rien injecter (évite un double lightbox).
            if MARK in s or "RELightbox" in s or "zoom-btn" in s or "/rxm/rxm-v1.js" in s or "<img" not in s or not PROSE_RE.search(s) or "</body>" not in s:
                continue
            if not eligible_images(s):
                continue
            s = s.replace("</body>", "<script>" + LOADER + "</script></body>", 1)
            with open(p, "w", encoding="utf-8", newline="") as fh:
                fh.write(s)
            n += 1
            print("zoom_postbuild : chargeur en ligne ajouté à", os.path.relpath(p, dist))
    print("zoom_postbuild : %d page(s) sans rxm-v1.js traitée(s)" % n)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "dist")
