#!/usr/bin/env python3
"""Construit les 3 fichiers communs injectés par massxf.py (CSS, JS, sprite).
Sources : CSS validé des pages full6 (4 ans) et homey7 (Homey), règles .catalog-pilot du bundle
du gabarit refonte, + massxf.css (ajustements génériques)."""
import hashlib
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
CAT = os.path.join(REPO, "src", "catalog-owner")
sys.path.insert(0, HERE)
from scope import split_rules  # noqa: E402

OUT = os.path.join(HERE, "assets")
os.makedirs(OUT, exist_ok=True)

f6 = open(os.path.join(CAT, "full6-index.html"), encoding="utf-8").read()
h7 = open(os.path.join(CAT, "homey7-index.html"), encoding="utf-8").read()
styles = re.findall(r"<style([^>]*)>(.*?)</style>", f6, re.S)
bundle = styles[3][1]

keep = []


def scan(css, wrap=None):
    for sel, b in split_rules(css):
        if sel.startswith(("@media", "@supports", "@container")):
            scan(b, sel)
        elif (
            re.search(r"catalog-pilot|\.atoc|gt-faq__list", sel)
            and "article-refonte" not in sel
            and "cid-" not in sel
        ):
            r = sel + "{" + b + "}"
            keep.append(wrap + "{" + r + "}" if wrap else r)


scan(re.sub(r"/\*.*?\*/", "", bundle, flags=re.S))
g1 = re.search(r'<style id="hotfix-g1">(.*?)</style>', f6, re.S).group(1)
full = re.search(r'<style id="hotfix-full">(.*?)</style>', f6, re.S).group(1)
homey = re.search(r'<style id="hotfix-homey">(.*?)</style>', h7, re.S).group(1)
mine = open(os.path.join(HERE, "massxf.css"), encoding="utf-8").read()
css = (
    "/* rxm-v1 : format catalogue robot-educatif (généré par build_assets.py) */\n"
    + "\n".join(keep)
    + "\n"
    + g1
    + "\n"
    + full
    + "\n"
    + homey
    + "\n"
    + mine
)
open(OUT + "/rxm-v1.css", "w", encoding="utf-8").write(css)

sp = re.search(r'<svg id="rxc-sprite".*?</defs></svg>', f6, re.S).group(0)
inner = re.search(r"<defs>(.*)</defs>", sp, re.S).group(1)
svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs>'
    + inner
    + "</defs></svg>"
)
open(OUT + "/rxm-sprite-v1.svg", "w", encoding="utf-8").write(svg)

# RELightbox (composant catalogue C6/B11) : sources suivies dans scripts/massxf/zoom/ (assets/ est ignoré par git).
zoom_loader = open(os.path.join(HERE, "zoom", "zoom-loader.js"), encoding="utf-8").read()
for _f in ("rxm-zoom-v1.css", "rxm-zoom-v1.js"):
    shutil.copyfile(os.path.join(HERE, "zoom", _f), os.path.join(OUT, _f))

PINNED_RXM_JS_SHA256 = "9a65e0c949e7767703438365b0c10eda1fd507277122e90dc16afcb4c5a34d56"  # rxm-v1.js = stfit + massxf.js + zoom/zoom-loader.js (RELightbox V2)
pinned_js = os.path.join(OUT, "rxm-v1.js")
js_len = 0
if os.path.isfile(pinned_js):
    js_len = len(open(pinned_js, "rb").read())
    pinned_sha = hashlib.sha256(open(pinned_js, "rb").read()).hexdigest()
    if pinned_sha == PINNED_RXM_JS_SHA256:
        print("css", len(css), "sprite", len(svg), "js pinned", js_len, "rules bundle", len(keep))
    else:
        print("warn: rxm-v1.js present but sha256 != pinned lightbox build", file=sys.stderr)
        stfit = re.search(r'<script id="hotfix-stfit">(.*?)</script>', f6, re.S).group(1)
        js = open(os.path.join(HERE, "massxf.js"), encoding="utf-8").read()
        js_len = len(stfit) + len(js) + 1 + len(zoom_loader)
        open(pinned_js, "w", encoding="utf-8", newline="\n").write(stfit + "\n" + js + zoom_loader)
        print("css", len(css), "sprite", len(svg), "js regen", js_len, "rules bundle", len(keep))
else:
    stfit = re.search(r'<script id="hotfix-stfit">(.*?)</script>', f6, re.S).group(1)
    js = open(os.path.join(HERE, "massxf.js"), encoding="utf-8").read()
    js_len = len(stfit) + len(js) + 1 + len(zoom_loader)
    open(pinned_js, "w", encoding="utf-8", newline="\n").write(stfit + "\n" + js + zoom_loader)
    print("css", len(css), "sprite", len(svg), "js regen", js_len, "rules bundle", len(keep))