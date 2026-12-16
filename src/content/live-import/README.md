# Live HTML import (offline build source)

Committed snapshots imported **once** from production. The static build (`npm run build`) applies these files locally; it does **not** contact `robot-educatif.info`.

## Regenerate (manual only, needs network)

```bash
node scripts/live-sync/import-live-snapshots.mjs
npm run import:live-sitemap   # sitemap-0.xml, sitemap-index.xml, robots.txt (minus live-404 PDFs)
```

This refreshes:

- `heads/*.html.gz` — document prefix through `</head>` (legacy partial parity)
- `guide-suffix/*.html.gz` — `guide-tpl` body tail (legacy partial parity)
- `full/*.html.gz` — **full page HTML** when Astro cannot match prod; build replaces `dist/**/index.html` (see `manifest.json` → `fullDocumentPaths`)
- `css-parity/*_index.html` — reference HTML for `ensure-inline-css-live-parity.mjs`

After `COMPARE_LIVE_FULL=1 npm run compare:live`, import drift pages:

```bash
npm run import:live-full-diffs
```

Then rebuild `live-sync` (offline). Verify snapshots: `npm run compare:import-offline`.

Edit any file here to change build output; commit like normal source.

## Manifest

`manifest.json` records import date, counts, and total bytes (uncompressed).