#!/usr/bin/env python3
"""seo-groupe-v1 on dist: vitesse + meta + hreflang/rubriques + sitemap-0.xml (idempotent)."""
import importlib.util
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

BASE = "https://robot-educatif.info"
HERE = os.path.dirname(os.path.abspath(__file__))
SG = os.path.join(HERE, "seo-groupe")


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def html_path(root, p):
    return os.path.join(root, "index.html") if p == "/" else os.path.join(root, p.strip("/"), "index.html")


def fn(p):
    return (p.strip("/").replace("/", "__") or "home") + ".html"


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: apply_seo_groupe.py DIST")
    dist = os.path.abspath(sys.argv[1])
    sm_path = os.path.join(dist, "sitemap-0.xml")
    if not os.path.isfile(sm_path):
        sys.exit(f"missing {sm_path}")
    sm = open(sm_path, "rb").read()
    urls = sorted(set(re.findall(rb"<loc>([^<]*)</loc>", sm)))
    pages = [u.decode().replace(BASE, "") for u in urls if u.decode().startswith(BASE)]
    pages = [p for p in pages if os.path.isfile(html_path(dist, p))]

    VIT = load("vitesse", os.path.join(SG, "vitesse.py"))
    MET = load("meta_apply", os.path.join(SG, "meta_apply.py"))
    mapping = json.load(open(os.path.join(SG, "mapping.json"), encoding="utf-8"))
    ref_page = os.path.join(dist, "robot-enfant-4-ans", "index.html")
    ref_html = open(ref_page, encoding="utf-8").read() if os.path.isfile(ref_page) else ""
    ctx = VIT.load_ctx(SG, ref_html)
    ctx["dims"] = False

    vstats = {k: 0 for k in VIT.STATS}
    meta_changed = 0
    vit_changed = 0

    def flat_to_path(flat: str) -> str:
        stem = flat[:-5] if flat.endswith(".html") else flat
        if stem == "home":
            return "/"
        return "/" + stem.replace("__", "/") + "/"

    for p in pages:
        f = html_path(dist, p)
        h0 = open(f, encoding="utf-8", errors="surrogateescape").read()
        h = h0
        rel = os.path.relpath(f, dist).replace("\\", "/")
        st = {k: 0 for k in VIT.STATS}
        try:
            n, _ = VIT.transform(h, rel, ctx, st)
        except Exception as e:
            print("vitesse skip", p, e)
            n = h
        for k in st:
            vstats[k] += st[k]
        if n != h:
            vit_changed += 1
            h = n
        u = BASE + p
        if u in mapping:
            try:
                n2, log, _, _ = MET.transform(h, mapping[u])
                if MET.strip_targets(h) != MET.strip_targets(n2):
                    raise RuntimeError("meta changed outside head targets")
                if n2 != h:
                    meta_changed += 1
                    h = n2
            except Exception as e:
                print("meta skip", p, e)
        if h != h0:
            open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(h)

    # hreflang: flat workdir expected by hreflang_v2.py
    work = tempfile.mkdtemp(prefix="seo-groupe-")
    s2 = os.path.join(work, "s2")
    os.makedirs(s2)
    open(os.path.join(work, "sm.xml"), "wb").write(sm)
    hub_ref = os.path.join(HERE, "reference", "nl-smart-home-index.html.live")
    hub_dest = html_path(dist, "/nl/smart-home/")
    if not os.path.isfile(hub_dest) and os.path.isfile(hub_ref):
        os.makedirs(os.path.dirname(hub_dest), exist_ok=True)
        shutil.copyfile(hub_ref, hub_dest)
        if "/nl/smart-home/" not in pages:
            pages.append("/nl/smart-home/")

    def walk_copy(dp):
        for d2, _dn, files in os.walk(dp):
            if "index.html" not in files:
                continue
            rel = os.path.relpath(d2, dist)
            p = "/" if rel == "." else "/" + rel.replace(os.sep, "/") + "/"
            src = os.path.join(d2, "index.html")
            shutil.copyfile(src, os.path.join(s2, fn(p)))

    walk_copy(dist)
    r = subprocess.run(
        [sys.executable, os.path.join(SG, "hreflang_v2.py"), work],
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        print(r.stdout[-2000:], r.stderr[-2000:])
        shutil.rmtree(work)
        sys.exit(r.returncode)
    hl_out = os.path.join(work, "hl_out")
    hl_changed = 0
    for flat in os.listdir(hl_out):
        if flat == "sitemap-0.xml":
            shutil.copyfile(os.path.join(hl_out, flat), sm_path)
            continue
        p = flat_to_path(flat)
        dest = html_path(dist, p)
        if os.path.isfile(dest):
            shutil.copyfile(os.path.join(hl_out, flat), dest)
            hl_changed += 1
    shutil.rmtree(work)
    print(
        json.dumps(
            {
                "vitesse_pages": vit_changed,
                "vitesse_stats": vstats,
                "meta_pages": meta_changed,
                "hreflang_files": hl_changed,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()