# massxf (postbuild)

Transformation HTML statique au format catalogue validé (`rxm-v1`), appliquée **après** `astro build` sur `dist/`.

## Build

Le hook est chaîné dans `npm run build` via `scripts/massxf/postbuild.mjs` :

1. Copie des pilotes owner (`full6-index.html`, `homey7-index.html`) vers `dist/`
2. `build_assets.py` → `scripts/massxf/assets/` puis copie dans `dist/rxm/`
3. `massxf.py --src dist --out dist --strict` (parallèle `--jobs`, allowlist `allow-left.txt`)

BeautifulSoup4 est **vendorisé** (`scripts/massxf/vendor/`). Sur la machine Windows de publication : Python 3.12 en `python`, sans pip.

## Sources owner

- `src/catalog-owner/full6-index.html`
- `src/catalog-owner/homey7-index.html`
- `scripts/massxf/a22.html` (logo pied de page)

## QA prod

```bash
node scripts/massxf/compare-prod.mjs --list urls.txt --out rapport-comparaison-prod.json
```

Les seules différences de texte tolérées en validation manuelle sont les **prix du jour** régénérés par le build Astro.