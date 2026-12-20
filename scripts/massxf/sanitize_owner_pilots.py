#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Nettoie les snapshots owner (full6 / homey7) : Noël au lieu de Black Friday, zéro Cultura, coquille RXM."""
from __future__ import annotations

import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
CAT = os.path.join(REPO, "src", "catalog-owner")
NOEL_HREF = "/robot-educatif-cadeau-noel-2026/"
NOEL_LABEL = "Noël 2026"
NOEL_PROMO_TEXT = "Robots éducatifs et idées cadeaux par âge"
RXM_VERSION = "rxm-v1"
ASSET = "/rxm/"

PILOTS = ("full6-index.html", "homey7-index.html")

CULTURA_RULE = re.compile(
    r"\.cultura-(?:banner|article-ads)[^{]*\{[^}]*\}",
    re.I,
)
CULTURA_STYLE_BLOCK = re.compile(
    r"<style[^>]*>[^<]*cultura-(?:banner|article-ads)[^<]*</style>",
    re.I | re.S,
)


def strip_cultura_css(html: str) -> str:
    def scrub_style(m: re.Match) -> str:
        attrs, inner = m.group(1) or "", m.group(2)
        prev = None
        while prev != inner:
            prev = inner
            inner = CULTURA_RULE.sub("", inner)
        if "cultura-banner" in inner or "cultura-article-ads" in inner:
            return m.group(0)
        return "<style" + attrs + ">" + inner + "</style>"

    html = re.sub(r"<style(\s[^>]*)?>([\s\S]*?)</style>", scrub_style, html, flags=re.I)
    # Style entièrement Cultura (rare)
    while True:
        m = CULTURA_STYLE_BLOCK.search(html)
        if not m:
            break
        html = html[: m.start()] + html[m.end() :]
    return html


def fix_season_nav(html: str) -> str:
    html = html.replace('href="/black-friday/"', f'href="{NOEL_HREF}"')
    html = html.replace(">Black Friday 2026<", f">{NOEL_LABEL}<")
    html = re.sub(
        r'(<a[^>]*class="[^"]*nav-bf[^"]*"[^>]*>)Black Friday',
        rf"\1{NOEL_LABEL}",
        html,
    )
    html = re.sub(
        r'(<a class="nav-guides__promo"[^>]*><strong[^>]*>)Black Friday 2026(</strong>)',
        rf"\1{NOEL_LABEL}\2",
        html,
    )
    html = re.sub(
        r'(<a class="nav-guides__promo"[^>]*><strong[^>]*>Noël 2026</strong><span[^>]*>)[^<]*(</span>)',
        rf"\1{NOEL_PROMO_TEXT}\2",
        html,
    )
    # Pied de page : une seule entrée saison (évite doublon Guide Noël + ancien BF)
    html = re.sub(
        r'<li><a href="' + re.escape(NOEL_HREF) + r'">' + re.escape(NOEL_LABEL) + r"</a></li>\s*",
        "",
        html,
        count=1,
    )
    return html


def apply_rxm_shell(html: str) -> str:
    if 'name="rxm"' not in html:
        headadd = (
            f'<meta name="rxm" content="{RXM_VERSION}">'
            '<link rel="preconnect" href="https://fonts.googleapis.com">'
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&amp;family=Nunito:wght@400;600;700;800&amp;family=Montserrat:wght@800;900&amp;display=swap">'
            f'<link rel="stylesheet" href="{ASSET}rxm-v1.css">'
        )
        if f'<link rel="stylesheet" href="{ASSET}rxm-hd-v1.css">' not in html:
            headadd += f'<link rel="stylesheet" href="{ASSET}rxm-hd-v1.css">'
        html = html.replace("</head>", headadd + "</head>", 1)
    elif f'<link rel="stylesheet" href="{ASSET}rxm-hd-v1.css">' not in html:
        html = html.replace(
            f'<link rel="stylesheet" href="{ASSET}rxm-v1.css">',
            f'<link rel="stylesheet" href="{ASSET}rxm-v1.css">'
            f'<link rel="stylesheet" href="{ASSET}rxm-hd-v1.css">',
            1,
        )

    def bodycls(m: re.Match) -> str:
        tag = m.group(0)
        if re.search(r"\brxm\b", tag):
            return tag
        add = "rxm catalog-pilot rxm-gt"
        if 'class="' in tag:
            return tag.replace('class="', 'class="' + add + " ", 1)
        return tag[:-1] + f' class="{add}">'

    html = re.sub(r"<body\b[^>]*>", bodycls, html, count=1)
    if f'<script src="{ASSET}rxm-v1.js"' not in html and "</body>" in html:
        html = html.replace(
            "</body>",
            f'<script src="{ASSET}rxm-v1.js" defer></script></body>',
            1,
        )
    return html


def sanitize(html: str) -> str:
    html = strip_cultura_css(html)
    html = fix_season_nav(html)
    html = apply_rxm_shell(html)
    assert "/black-friday/" not in html, "black-friday encore present"
    assert "cultura-banner" not in html and "cultura-article-ads" not in html
    assert re.search(r'<body[^>]*\brxm\b', html)
    assert "/rxm/rxm-v1.css" in html
    return html


def main() -> int:
    names = sys.argv[1:] if len(sys.argv) > 1 else list(PILOTS)
    for name in names:
        path = name if os.path.isabs(name) else os.path.join(CAT, name)
        raw = open(path, encoding="utf-8", newline="").read()
        out = sanitize(raw)
        if out != raw:
            open(path, "w", encoding="utf-8", newline="").write(out)
            print("sanitize_owner", os.path.basename(path))
        else:
            print("sanitize_owner", os.path.basename(path), "unchanged")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())