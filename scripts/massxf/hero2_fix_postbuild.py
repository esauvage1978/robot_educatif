#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""hero2-fix : Cultura off, doublons gt-points, conclusions, tableau B1, assets rxm-fx."""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

from bs4 import BeautifulSoup  # noqa: E402

from fix_lib import (  # noqa: E402
    CULTURA_PATHS,
    dedupe_gt_points,
    fix_b1_comparatif,
    fix_conclusion,
    inject_head_bits,
    page_url,
    strip_cultura_blocks,
)

dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist')
dist_rxm = os.path.join(dist, 'rxm')
os.makedirs(dist_rxm, exist_ok=True)
hero2_src = os.path.join(ROOT, 'public', 'rxm', 'hero2')
hero2_dst = os.path.join(dist_rxm, 'hero2')
if os.path.isdir(hero2_src):
    shutil.copytree(hero2_src, hero2_dst, dirs_exist_ok=True)
fx = os.path.join(ROOT, 'public', 'rxm', 'rxm-fx-v1.css')
if os.path.isfile(fx):
    shutil.copy2(fx, os.path.join(dist_rxm, 'rxm-fx-v1.css'))

stats = {
    'cultura_pages': 0,
    'dedupe_pages': 0,
    'dedupe_accordions': 0,
    'conclusion_pages': 0,
    'b1_pages': 0,
    'files': 0,
    'sample_dedupe': [],
}

for root, _, files in os.walk(dist):
    if os.path.relpath(root, dist).split(os.sep)[0] in ('rxm', 'pagefind', '_astro'):
        continue
    for fn in files:
        if fn != 'index.html':
            continue
        p = os.path.join(root, fn)
        url = page_url(dist, p)
        s = open(p, encoding='utf-8', newline='').read()
        s0 = s
        soup = BeautifulSoup(s, 'html.parser')
        strip_cultura_blocks(soup)
        if url in CULTURA_PATHS:
            chk = str(soup)
            if 'cultura-article-ads' not in chk and 'cultura-season' not in chk:
                stats['cultura_pages'] += 1
        if dedupe_gt_points(soup):
            stats['dedupe_pages'] += 1
            stats['dedupe_accordions'] += len(soup.select('div.gt-points__grid'))
            if len(stats['sample_dedupe']) < 12:
                stats['sample_dedupe'].append(url)
        s = str(soup)
        s = inject_head_bits(s)
        s, ch_c = fix_conclusion(s, url)
        if ch_c:
            stats['conclusion_pages'] += 1
        s, ch_b = fix_b1_comparatif(s)
        if ch_b:
            stats['b1_pages'] += 1
        if s != s0:
            open(p, 'w', encoding='utf-8', newline='').write(s)
            stats['files'] += 1

if stats['cultura_pages'] != len(CULTURA_PATHS):
    print('hero2_fix: WARN cultura pages touchées %d attendu %d' % (stats['cultura_pages'], len(CULTURA_PATHS)))
out = os.path.join(ROOT, 'hero2-fix-rapport.json')
open(out, 'w', encoding='utf-8').write(json.dumps(stats, indent=2))
print('hero2_fix_postbuild', stats)