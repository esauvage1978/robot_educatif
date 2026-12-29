#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Finitions hub 2027 : sommaire (verdict + points clés) et lien conclusion dans le TOC."""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
MASSXF = os.environ.get('MASSXF_DIR') or os.path.dirname(HERE)
sys.path.insert(0, os.path.join(MASSXF, 'vendor'))
sys.path.insert(0, MASSXF)
import massxf as M  # noqa: E402

MARK = 'id="mr27-fix"'


def apply(html_path):
    s0 = open(html_path, encoding='utf-8', newline='').read()
    s = s0
    if MARK in s:
        print('meilleur-robot-2027 : déjà fait')
        return
    if 'name="rxm"' not in s:
        raise AssertionError('meilleur-robot-2027 : attendu HTML massxf')

    toc_needle = '<nav class="atoc" aria-label="Sommaire de l’article">'
    if toc_needle in s and '#cat-answer-title' not in s:
        s = s.replace(
            toc_needle,
            toc_needle.replace(
                '<p>Sommaire</p>',
                '<p>Sommaire</p><a href="#cat-answer-title" class=active>Verdict rapide</a><a href="#gt-points-title">Points 2027</a>',
                1,
            ),
            1,
        )
    if '#gsc-intent-conclusion-title' not in s:
        s = s.replace(
            '<a href="#read-also">À lire aussi</a></nav>',
            '<a href="#read-also">À lire aussi</a><a href="#gsc-intent-conclusion-title">Notre conclusion</a></nav>',
            1,
        )

    css = (
        '<style %s>.catalog-pilot .affiliate-disclosure{background:color-mix(in oklab,var(--accent-warm) 8%%,var(--surface-2));'
        'border-left:4px solid var(--accent-warm);border-radius:6px;margin:0 0 1.25rem;padding:.75rem 1rem;font-size:.82rem}'
        '</style>' % MARK
    )
    s = s.replace('</head>', css + '</head>', 1)
    vb0, va0 = M.values(s0), M.values(s)
    assert set(vb0) <= set(va0), set(vb0) - set(va0)
    open(html_path, 'w', encoding='utf-8', newline='').write(s)
    print('page meilleur-robot-2027 OK')