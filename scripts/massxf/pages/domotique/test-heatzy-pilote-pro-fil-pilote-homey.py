#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Hook FR test Heatzy : vérifs layout post hero2-fix."""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(__file__))))


def apply(html_path: str) -> None:
    s = open(html_path, encoding='utf-8').read()
    assert 'name="rxm"' in s or 'rxm-hd-v1' in s, 'page Heatzy : HTML massxf attendu'
    assert '<div class="gt-points__list">' not in s, 'gt-points__list doublon'
    assert 'gsc-intent-conclusion' in s
    print('heatzy OK', html_path)