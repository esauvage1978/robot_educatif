#!/usr/bin/env python3
"""Align guide-tpl <main> with live HTML when title+description already match.

Head parity (apply_head_style_parity.py) fixes scoped CSS in <head>; body drift on
refonte rubriques often comes from postbuild / massxf / maillage ordering vs prod.
When meta targets match live, copy live <main class="guide-tpl…"> so static output
matches the reference document structure.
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

# Rubrique / hub pages absent from seo-groupe mapping.json (live is still reference).
EXTRA_URLS = [
    f"{BASE}/domotique/rubrique/robots-aspirateurs/",
]

META_RE = re.compile(r"<meta\b[^>]*>", re.I)
MAIN_RE = re.compile(r'(<main\b[^>]*class="[^"]*guide-tpl[^"]*"[^>]*>)(.*?)(</main>)', re.S | re.I)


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
                headers={"User-Agent": "robot-educatif-main-parity", "Cache-Control": "no-cache"},
            )
            r = urllib.request.urlopen(req, timeout=45)
            return r.read().decode("utf-8", "replace")
        except Exception:
            time.sleep(1 + k)
    return None


def html_path(dist, p):
    return os.path.join(dist, "index.html") if p == "/" else os.path.join(dist, p.strip("/"), "index.html")


def extract_main(html):
    m = MAIN_RE.search(html)
    return m.group(0) if m else None


def sync_guide_body(loc, live):
    """Replace guide-tpl <main> and everything after it until </body> from live."""
    lm = MAIN_RE.search(live)
    loc_m = MAIN_RE.search(loc)
    if not lm or not loc_m:
        return None
    end_body_loc = loc.lower().rfind("</body>")
    end_body_live = live.lower().rfind("</body>")
    if end_body_loc < 0 or end_body_live < 0:
        return None
    start = loc_m.start()
    return loc[:start] + live[lm.start() : end_body_live] + loc[end_body_loc:]


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: apply_live_main_parity.py DIST")
    dist = os.path.abspath(sys.argv[1])
    mapping = json.load(open(os.path.join(SG, "mapping.json"), encoding="utf-8"))
    urls = sorted(set(mapping.keys()) | set(EXTRA_URLS))
    changed = 0
    skipped = 0
    no_main = 0

    def one(u):
        nonlocal no_main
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
        if u in EXTRA_URLS:
            if live == loc:
                return 0
            open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(live)
            return 1
        new_html = sync_guide_body(loc, live)
        if not new_html or new_html == loc:
            if not extract_main(live):
                return 0
            if not extract_main(loc):
                no_main += 1
            return 0
        open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(new_html)
        return 1

    with cf.ThreadPoolExecutor(10) as ex:
        results = list(ex.map(one, urls))
    changed = sum(results)
    skipped = len(urls) - changed
    print(json.dumps({"main_live_sync": changed, "skipped": skipped, "no_local_main": no_main}, ensure_ascii=False))


if __name__ == "__main__":
    main()