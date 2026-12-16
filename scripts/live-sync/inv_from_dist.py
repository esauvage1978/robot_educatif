#!/usr/bin/env python3
"""Build inv.json from dist/ (same shape as schema/inv.py)."""
import json
import os
import re
import sys

from lxml import html as LH

BASE = "https://robot-educatif.info"
LANGS = ["en", "uk", "ca", "de", "es", "it", "nl"]


def lang_of(p: str) -> str:
    s = p.strip("/").split("/")[0]
    return s if s in LANGS else "fr"


def flat(o, out):
    if isinstance(o, list):
        for x in o:
            flat(x, out)
    elif isinstance(o, dict):
        t = o.get("@type")
        if t:
            out.append(t if isinstance(t, str) else "+".join(t))
        for v in o.values():
            flat(v, out)


def parse_page(path: str, h: str) -> dict:
    d = {"path": path, "lang": lang_of(path)}
    try:
        doc = LH.fromstring(h)
    except Exception:
        d["err"] = "parse"
        return d
    ld = []
    types = []
    bad = 0
    for s in doc.xpath('//script[@type="application/ld+json"]'):
        t = s.text or ""
        try:
            j = json.loads(t)
            ld.append(j)
            flat(j, types)
        except Exception:
            bad += 1
    d["ld_bad"] = bad
    d["ld_types"] = sorted(set(types))
    h1 = doc.xpath("//h1")
    d["h1"] = h1[0].text_content().strip()[:140] if h1 else ""
    d["robots"] = doc.xpath('string(//meta[@name="robots"]/@content)') or ""
    d["canon"] = doc.xpath('string(//link[@rel="canonical"]/@href)')
    d["bc_vis"] = bool(
        doc.xpath(
            '//nav[contains(@class,"breadcrumb")]|//nav[contains(@aria-label,"riane") or contains(@aria-label,"readcrumb")]'
        )
    )
    ra = doc.xpath('//section[contains(@class,"gt-readalso")]')
    d["readalso"] = bool(ra)
    d["readalso_links"] = len(ra[0].xpath(".//a")) if ra else 0
    main = doc.xpath("//main")
    m = main[0] if main else doc
    links = set()
    for a in m.xpath(".//a/@href"):
        a = a.split("#")[0].split("?")[0]
        if a.startswith(BASE):
            a = a[len(BASE) :]
        if a.startswith("/") and not a.startswith("/go/") and not a.startswith("//"):
            links.add(a)
    d["out"] = sorted(links)
    d["words"] = len(m.text_content().split())
    d["has_price_date"] = bool(
        re.search(
            r"(relev|updated|stand|actualizado|aggiornato|bijgewerkt)",
            m.text_content()[:200000],
            re.I,
        )
    )
    return d


def walk_dist(dist: str) -> list[str]:
    paths = []
    for dp, _dn, files in os.walk(dist):
        if "index.html" not in files:
            continue
        rel = os.path.relpath(dp, dist)
        p = "/" if rel == "." else "/" + rel.replace(os.sep, "/") + "/"
        paths.append(p)
    return sorted(paths)


def main():
    dist = os.path.abspath(sys.argv[1])
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "schema", "inv.json")
    res = []
    for p in walk_dist(dist):
        f = os.path.join(dist, p.strip("/"), "index.html") if p != "/" else os.path.join(dist, "index.html")
        if not os.path.isfile(f):
            continue
        with open(f, encoding="utf-8", errors="surrogateescape") as fh:
            res.append(parse_page(p, fh.read()))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(res, fh, ensure_ascii=False)
    print(f"inv_from_dist: {len(res)} pages -> {out}")


if __name__ == "__main__":
    main()