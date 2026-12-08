#!/usr/bin/env python3
"""Exécute scripts/massxf/pages/<slug>.py sur dist/<slug>/index.html après massxf."""
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = os.path.join(HERE, 'pages')
ROOT = os.path.dirname(os.path.dirname(HERE))


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist')
    for name in sorted(os.listdir(PAGES)):
        if not name.endswith('.py') or name.startswith('_'):
            continue
        slug = name[:-3].replace('__', '/')   # « domotique__test-x.py » -> dist/domotique/test-x/
        html = os.path.join(dist, slug, 'index.html')
        if not os.path.isfile(html):
            print('page override: skip (pas de dist)', slug)
            continue
        path = os.path.join(PAGES, name)
        spec = importlib.util.spec_from_file_location('massxf_page_' + re.sub(r'\W', '_', slug), path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        if not hasattr(mod, 'apply'):
            raise SystemExit('page override %s : fonction apply() manquante' % name)
        print('page override:', slug)
        mod.apply(html)


if __name__ == '__main__':
    main()