#!/usr/bin/env python3
"""Exécute scripts/massxf/pages/**/*.py sur dist/<chemin>/index.html après massxf."""
import importlib.util
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = os.path.join(HERE, 'pages')
ROOT = os.path.dirname(os.path.dirname(HERE))


def iter_page_scripts():
    for dirpath, _, filenames in os.walk(PAGES):
        for name in sorted(filenames):
            if not name.endswith('.py') or name.startswith('_'):
                continue
            rel = os.path.relpath(os.path.join(dirpath, name), PAGES)
            slug = rel[:-3].replace(os.sep, '/')
            yield slug, os.path.join(dirpath, name)


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist')
    for slug, path in iter_page_scripts():
        html = os.path.join(dist, slug, 'index.html')
        if not os.path.isfile(html):
            print('page override: skip (pas de dist)', slug)
            continue
        mod_name = 'massxf_page_' + slug.replace('/', '_').replace('-', '_')
        spec = importlib.util.spec_from_file_location(mod_name, path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        if not hasattr(mod, 'apply'):
            raise SystemExit('page override %s : fonction apply() manquante' % path)
        print('page override:', slug)
        mod.apply(html)


if __name__ == '__main__':
    main()