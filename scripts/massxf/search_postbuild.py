#!/usr/bin/env python3
"""Recherche du site : correctif d'affichage (overlay du header + page /recherche/).

Pagefind est lancé AVANT le postbuild massxf (build:site), puis massxf réécrit ~700 pages : l'index garde
donc la photo de l'auteur (guides par âge, test Heatzy…) ou le logo comme « image » de ces pages, et la
fenêtre de recherche du header n'a jamais chargé pagefind-ui.css (champ et bouton en style navigateur,
photo à pleine largeur). Ce script, lancé en dernier :
  1. ajoute à dist/pagefind/pagefind-ui.js le correctif scripts/massxf/search/rx-search.js (+ rx-search.css
     embarqué) : charge la feuille Pagefind et les polices si besoin, affiche une carte par résultat (maquette B3
     du catalogue), jamais la photo de l'auteur ni un logo, vignette cassée retirée ;
  2. écrit dist/pagefind/rx-search-images.json : image mise en avant (data-pagefind-meta="image") de chaque page
     indexable, lue dans le HTML FINAL (après massxf). Utilisée seulement quand l'index n'a que l'auteur/le logo.
Aucun HTML n'est modifié. Idempotent. Usage : search_postbuild.py DIST [--pagefind-dir DIR]
"""
import argparse, json, os, re, sys
from urllib.parse import urlsplit, urljoin

HERE = os.path.dirname(os.path.abspath(__file__))
MARK = "/*rx-search-v1*/"
BAD = re.compile(r"authors/emmanuel|blog-placeholder|logo-a\.|favicon|pin-logo|\.svg(\?|$)", re.I)
OG = re.compile(r"<meta\b[^>]*\bproperty=[\"']og:image[\"'][^>]*\bcontent=[\"']([^\"']+)[\"']", re.I)
IMG = re.compile(r"<img\b[^>]*\bdata-pagefind-meta=[\"']image[\"'][^>]*>", re.I)
SRC = re.compile(r"\bsrc=\"([^\"]+)\"|\bsrc='([^']+)'", re.I)
ORIGIN = "https://robot-educatif.info"


def build_js():
    css = open(os.path.join(HERE, "search", "rx-search.css"), encoding="utf-8").read().strip()
    js = open(os.path.join(HERE, "search", "rx-search.js"), encoding="utf-8").read().strip()
    assert "/*RX_CSS*/''" in js
    return js.replace("/*RX_CSS*/''", json.dumps(css, ensure_ascii=False))


def patch_ui(pf_dir):
    p = os.path.join(pf_dir, "pagefind-ui.js")
    pinned = os.path.join(HERE, "search", "pagefind-ui.pre-rx-search.js")
    if os.path.isfile(pinned):
        s = open(pinned, encoding="utf-8").read()
    else:
        s = open(p, encoding="utf-8").read()
        if MARK in s:
            s = s[: s.index(MARK)].rstrip("\n;")
            s += ";" if not s.endswith(";") else ""
        if not s.rstrip().endswith("window.PagefindUI=ft;})();") and "window.PagefindUI=" not in s:
            sys.exit("search_postbuild: pagefind-ui.js inattendu (window.PagefindUI introuvable)")
    out = s.rstrip("\n") + "\n" + build_js() + "\n"
    open(p, "w", encoding="utf-8", newline="\n").write(out)
    os.chmod(p, 0o644)
    return len(out)


def page_url(dist, f):
    rel = os.path.relpath(f, dist).replace(os.sep, "/")
    rel = re.sub(r"index\.html$", "", rel)
    return "/" + rel


def build_map(dist):
    m = {}
    for root, _, files in os.walk(dist):
        for n in files:
            if not n.endswith(".html"):
                continue
            f = os.path.join(root, n)
            if "/pagefind/" in f.replace(os.sep, "/"):
                continue
            try:
                h = open(f, encoding="utf-8", errors="replace").read()
            except OSError:
                continue
            if "data-pagefind-body" not in h:
                continue
            url = page_url(dist, f)
            cands = []
            for tag in IMG.findall(h):
                sm = SRC.search(tag)
                if sm:
                    cands.append(sm.group(1) or sm.group(2))
            om = OG.search(h)
            if om:
                cands.append(om.group(1))  # repli : image Open Graph de la page
            for src in cands:
                src = src.replace("&amp;", "&")
                u = urlsplit(urljoin(ORIGIN + url, src))
                if u.netloc and u.netloc != urlsplit(ORIGIN).netloc:
                    continue
                path = u.path + ("?" + u.query if u.query else "")
                if BAD.search(path):
                    continue
                m[url] = path
                break
    return m


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dist")
    ap.add_argument("--pagefind-dir")
    a = ap.parse_args()
    pf = a.pagefind_dir or os.path.join(a.dist, "pagefind")
    n = patch_ui(pf)
    m = build_map(a.dist)
    mp = os.path.join(pf, "rx-search-images.json")
    with open(mp, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(dict(sorted(m.items())), fh, ensure_ascii=False, separators=(",", ":"))
    os.chmod(mp, 0o644)
    print(f"search_postbuild: pagefind-ui.js corrigé ({n} octets), rx-search-images.json : {len(m)} pages")


if __name__ == "__main__":
    main()
