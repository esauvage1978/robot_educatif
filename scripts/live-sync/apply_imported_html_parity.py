#!/usr/bin/env python3
"""Apply committed live-import snapshots to dist/ (no network)."""
import gzip
import json
import os
import re
import sys

BASE = "https://robot-educatif.info"
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
IMPORT_DIR = os.path.join(ROOT, "src", "content", "live-import")
SG = os.path.join(HERE, "seo-groupe")

META_RE = re.compile(r"<meta\b[^>]*>", re.I)
MAIN_RE = re.compile(r"<main\b[^>]*class=\"[^\"]*guide-tpl[^\"]*\"", re.I)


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


def flat_path(p):
    stem = p.strip("/").replace("/", "__")
    return stem or "home"


def html_path(dist, p):
    return os.path.join(dist, "index.html") if p == "/" else os.path.join(dist, p.strip("/"), "index.html")


def read_gz(path):
    if not os.path.isfile(path):
        return None
    with gzip.open(path, "rt", encoding="utf-8", errors="surrogateescape") as f:
        return f.read()


def load_manifest():
    mpath = os.path.join(IMPORT_DIR, "manifest.json")
    if not os.path.isfile(mpath):
        return {"fullDocumentPaths": []}
    return json.load(open(mpath, encoding="utf-8"))


def apply_head_prefix(loc, imported_through_head):
    he = imported_through_head.lower().rfind("</head>")
    if he < 0:
        return None
    chunk = imported_through_head[: he + len("</head>")]
    hb = loc.find("</head>")
    if hb < 0:
        return None
    hb += len("</head>")
    new = chunk + loc[hb:]
    return new if new != loc else None


def apply_guide_suffix(loc, imported_suffix):
    loc_m = MAIN_RE.search(loc)
    if not loc_m:
        return None
    end_body_loc = loc.lower().rfind("</body>")
    if end_body_loc < 0:
        return None
    if not imported_suffix.lstrip().lower().startswith("<main"):
        return None
    new = loc[: loc_m.start()] + imported_suffix + loc[end_body_loc:]
    return new if new != loc else None


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: apply_imported_html_parity.py DIST")
    dist = os.path.abspath(sys.argv[1])
    if not os.path.isdir(IMPORT_DIR):
        sys.exit(f"missing {IMPORT_DIR} — run: node scripts/live-sync/import-live-snapshots.mjs")

    mapping = json.load(open(os.path.join(SG, "mapping.json"), encoding="utf-8"))
    manifest = load_manifest()
    full_paths = set(manifest.get("fullDocumentPaths") or [])

    urls = sorted(set(mapping.keys()) | {BASE + p for p in full_paths})
    heads_dir = os.path.join(IMPORT_DIR, "heads")
    guide_dir = os.path.join(IMPORT_DIR, "guide-suffix")
    full_dir = os.path.join(IMPORT_DIR, "full")

    head_changed = guide_changed = full_changed = 0
    skipped = 0

    for u in urls:
        p = u.replace(BASE, "")
        f = html_path(dist, p)
        if not os.path.isfile(f):
            skipped += 1
            continue
        fl = flat_path(p)
        loc = open(f, encoding="utf-8", errors="surrogateescape").read()
        entry = mapping.get(u) or {}
        sig = head_meta_signature(loc)
        exp_title = entry.get("title")
        exp_desc = entry.get("description")
        if exp_title and exp_desc:
            if not sig or sig != (exp_title, exp_desc):
                skipped += 1
                continue

        if p in full_paths:
            full_doc = read_gz(os.path.join(full_dir, fl + ".html.gz"))
            if full_doc and full_doc != loc:
                open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(full_doc)
                full_changed += 1
            continue

        new_loc = loc
        head_imp = read_gz(os.path.join(heads_dir, fl + ".html.gz"))
        if head_imp:
            nh = apply_head_prefix(new_loc, head_imp)
            if nh:
                new_loc = nh
                head_changed += 1

        guide_imp = read_gz(os.path.join(guide_dir, fl + ".html.gz"))
        if guide_imp:
            ng = apply_guide_suffix(new_loc, guide_imp)
            if ng:
                new_loc = ng
                guide_changed += 1

        if new_loc != loc:
            open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(new_loc)

    print(
        json.dumps(
            {
                "head_applied": head_changed,
                "guide_suffix_applied": guide_changed,
                "full_document_applied": full_changed,
                "skipped": skipped,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()