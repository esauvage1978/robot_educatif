# Live-sync (post-build)

Deterministic patches so `npm run build` matches production HTML using **committed** snapshots in `src/content/live-import/` (no network during build).

## Pipeline

1. `npm run build:site` — Astro + hreflang sitemap + `/go/` table generation
2. `scripts/massxf/postbuild.mjs` — catalogue / RXM transforms (`rxm/*.css` copied from pinned live assets)
3. `scripts/live-sync/run.mjs` — SEO fusion relink, seo-groupe (meta/vitesse/hreflang), `apply_imported_html_parity.py`, US price inject, prune, puis **schema-maillage** (JSON-LD + liens) avant `check-product-jsonld.mjs`

## Refresh snapshots (manual, network)

```bash
node scripts/live-sync/import-live-snapshots.mjs
```

Commit `src/content/live-import/`. Edit those files to change build output.

## Pinned server files (byte-identical)

| File | Source |
|------|--------|
| `public/.htaccess` | `redirects-seo-v1.conf` merged live copy |
| `dist/go-table.php` | `reference/go-table.php.live` after build |
| `scripts/massxf/assets/rxm-v1.css` / `rxm-hd-v1.css` | live server (incl. mobile `gt-points` rule) |

## Compare

```bash
npm run build
node scripts/live-sync/compare-live.mjs
```

Requires network; strips cache-busting and sitemap `lastmod` for comparison.

## Data

- `seo-groupe/mapping.json` — titles/meta (666 pages)
- `schema/build_all.py` + generated `inv.json` — JSON-LD + internal links
- `seo-relink-domotique.py` — merged “guide complet” URLs