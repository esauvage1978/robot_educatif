# Live-sync (post-build)

Deterministic patches so `npm run build` matches production HTML at https://robot-educatif.info after the Dec 2026 on-server edits.

## Pipeline

1. `npm run build:site` — Astro + hreflang sitemap + `/go/` table generation
2. `scripts/massxf/postbuild.mjs` — catalogue / RXM transforms (`rxm/*.css` copied from pinned live assets)
3. `scripts/live-sync/run.mjs` — schema-maillage, SEO fusion relink, seo-groupe (meta/vitesse/hreflang), Amazon v3 pin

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