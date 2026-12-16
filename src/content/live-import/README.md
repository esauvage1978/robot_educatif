# Live HTML import (offline build source)

Committed snapshots imported **once** from production. The static build (`npm run build`) applies these files locally; it does **not** contact `robot-educatif.info`.

## Regenerate (manual only, needs network)

```bash
node scripts/live-sync/import-live-snapshots.mjs
```

This refreshes:

- `heads/*.html.gz` — document prefix through `</head>` (inline CSS parity)
- `guide-suffix/*.html.gz` — `guide-tpl` `<main>` through end of body inner HTML
- `full/*.html.gz` — full pages listed in `manifest.json` → `fullDocumentPaths`
- `css-parity/*_index.html` — reference HTML for `ensure-inline-css-live-parity.mjs`

Edit any file here to change build output; commit like normal source.

## Manifest

`manifest.json` records import date, counts, and total bytes (uncompressed).