#!/usr/bin/env python3
"""Apply committed live-import snapshots to dist/ (no network)."""
import gzip
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
IMPORT_DIR = os.path.join(ROOT, "src", "content", "live-import")
SG = os.path.join(HERE, "seo-groupe")
BASE = "https://robot-educatif.info"

META_RE = re.compile(r"<meta\b[^>]*>", re.I)
MAIN_RE = re.compile(r"<main\b[^>]*class=\"[^\"]*guide-tpl[^\"]*\"", re.I)
BODY_RXM_RE = re.compile(r'<body[^>]*\bclass="[^"]*\brxm\b', re.I)
RXM_CSS_RE = re.compile(r"/rxm/rxm-v1\.css", re.I)


def has_full_rxm(html_doc):
    return bool(BODY_RXM_RE.search(html_doc)) and bool(RXM_CSS_RE.search(html_doc))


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


def path_from_flat(fl):
    if fl == "home":
        return "/"
    return "/" + fl.replace("__", "/") + "/"


def html_path(dist, p):
    return os.path.join(dist, "index.html") if p == "/" else os.path.join(dist, p.strip("/"), "index.html")


def read_gz(path):
    if not os.path.isfile(path):
        return None
    with gzip.open(path, "rt", encoding="utf-8", errors="surrogateescape") as f:
        return f.read()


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
        sys.exit(f"missing {IMPORT_DIR} — run import tools (see README)")

    full_dir = os.path.join(IMPORT_DIR, "full")
    heads_dir = os.path.join(IMPORT_DIR, "heads")
    guide_dir = os.path.join(IMPORT_DIR, "guide-suffix")

    full_paths = set()
    if os.path.isdir(full_dir):
        for name in os.listdir(full_dir):
            if name.endswith(".html.gz"):
                fl = name[: -len(".html.gz")]
                full_paths.add(path_from_flat(fl))

    mapping = {}
    mp = os.path.join(SG, "mapping.json")
    if os.path.isfile(mp):
        mapping = json.load(open(mp, encoding="utf-8"))

    full_changed = created = 0
    head_changed = guide_changed = 0
    skipped = 0
    full_skipped_rxm_guard = 0

    for p in sorted(full_paths):
        fl = flat_path(p)
        full_doc = read_gz(os.path.join(full_dir, fl + ".html.gz"))
        if not full_doc:
            continue
        f = html_path(dist, p)
        if not os.path.isfile(f):
            os.makedirs(os.path.dirname(f), exist_ok=True)
            created += 1
        loc = open(f, encoding="utf-8", errors="surrogateescape").read() if os.path.isfile(f) else ""
        if loc and has_full_rxm(loc) and not has_full_rxm(full_doc):
            print(
                "WARN apply_imported_html_parity: skip full overwrite for %s "
                "(dist has body.rxm+rxm-v1.css, snapshot does not)" % p,
                file=sys.stderr,
            )
            full_skipped_rxm_guard += 1
            continue
        if full_doc != loc:
            open(f, "w", encoding="utf-8", errors="surrogateescape", newline="").write(full_doc)
            full_changed += 1

    for u in sorted(mapping.keys()):
        p = u.replace(BASE, "")
        if p in full_paths:
            continue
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
                "full_document_applied": full_changed,
                "full_document_created": created,
                "full_paths_total": len(full_paths),
                "head_applied": head_changed,
                "guide_suffix_applied": guide_changed,
                "skipped_partial": skipped,
                "full_skipped_rxm_guard": full_skipped_rxm_guard,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()