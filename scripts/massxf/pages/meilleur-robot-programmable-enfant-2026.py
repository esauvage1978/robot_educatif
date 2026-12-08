#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Hook FR meilleur-robot-2026 : intro pleine largeur après retrait Cultura."""
import re
import sys

HERE = __file__
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(__file__))))
from bs4 import BeautifulSoup


def apply(html_path: str) -> None:
    s = open(html_path, encoding='utf-8').read()
    assert 'cultura-article-ads' not in s, 'bandeau Cultura encore présent'
    soup = BeautifulSoup(s, 'html.parser')
    for div in list(soup.select('div.gt-prose.prose.rx-prose.rxm-card')):
        if div.get_text(strip=True):
            continue
        if not div.find(['p', 'ul', 'ol', 'h2', 'h3', 'table', 'img', 'article']):
            div.decompose()
    s = str(soup)
    s = re.sub(
        r'<div class="gt-prose prose[^"]*rxm-card">\s*</div>\s*(?=<div class="rx rxm-h">)',
        '',
        s,
        count=3,
    )
    open(html_path, 'w', encoding='utf-8').write(s)
    print('meilleur-robot-2026 OK', html_path)