#!/usr/bin/env python3
"""After seo-groupe: align <head> inline <style> blocks with live site when meta targets match.

seo-groupe mapping/vitesse/hreflang were built from live HTML; Astro emits different scoped CSS.
When title+description already match live, copy live head <style> blocks so prod parity is restored.
"""
import concurrent.futures as cf
import json
import os
import random
import re
import sys
import time
import urllib.request

BASE = "https://robot-educatif.info"
HERE = os.path.dirname(os.path.abspath(__file__))
SG = os.path.join(HERE, "seo-groupe")

META_RE = re.compile(r"<meta\b[^>]*>", re.I)


def attr(tag, name):
    m = re.search(r"\b" + name + r'\s*=\s*"([^"]*)"', tag, re.I)
    return m.group(1) if m else None


def head_meta_signature(h):
    a, b = h.find("<head"), h.find("</head>")
    if a < 0 or b < 0:
        return None
    head = h[a:b]
    tm = re.search(r"<title>(.*?)</title>", head, re.S)
    title = tm.group(1).strip() if tm else ""
    dm = [m for m in META_RE.finditer(head) if (attr(m.group(0), "name") or "").lower() == "description"]
    desc = attr(dm[0].group(0), "content") if len(dm) == 1 else ""
    return title, desc


def fetch(url):
    for k in range(4):
        try:
            req = urllib.request.Request(
                url + "?nc=%d" % random.randint(1, 10**12),
                headers={"User-Agent": "robot-educatif-head-parity", "Cache-Control": "no-cache"},
            )
            r = urllib.request.urlopen(req, timeout=45)
            return r.read().decode("utf-8", "replace")
        except Exception:
            time.sleep(1 + k)
    return None


def html_path(dist, p):
    return os.path.join(dist, "index.html") if p == "/" else os.path.join(dist, p.strip("/"), "index.html")


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: apply_head_style_parity.py DIST")
    dist = os.path.abspath(sys.argv[1])
    mapping = json.load(open(os.path.join(SG, "mapping.json"), encoding="utf-8"))
    urls = sorted(mapping.keys())
    changed = 0
    skipped = 0

    def one(u):
        p = u.replace(BASE, "")
        f = html_path(dist, p)
        if not os.path.isfile(f):
            return 0
        live = fetch(u)
        if not live:
            return 0
        loc = open(f, encoding="utf-8", errors="surrogateescape").read()
        sig_l = head_meta_signature(loc)
        sig_v = head_meta_signature(live)
        if not sig_l or not sig_v or sig_l != sig_v:
            return 0
        ha, hb = loc.find("<head"), loc.find("</head>")
        va, vb = live.find("<head"), live.find("</head>")
        if ha < 0 or va < 0:
            return 0
        new_head = live[va:vb]
        prefix = live[:va] if live[:va] != loc[:ha] else loc[:ha]
        new_html = prefix + new_head + loc[hb:]
        if new_html == loc:
            return 0
        open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(new_html)
        return 1

    with cf.ThreadPoolExecutor(12) as ex:
        results = list(ex.map(one, urls))
    changed = sum(results)
    skipped = len(urls) - changed
    print(json.dumps({"head_live_sync": changed, "skipped": skipped}, ensure_ascii=False))


if __name__ == "__main__":
    main()