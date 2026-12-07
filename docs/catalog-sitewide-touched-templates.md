# Gabarits / composants touchés — déploiement catalogue site-wide

## Activation globale

- `src/lib/catalogSite.mjs` — `isCatalogActive()` (hors styleguide, stats interne)
- `src/lib/articleRefonte.mjs` — `isCatalogPilot()` → tout le site
- `src/components/BaseHead.astro` — `CatalogPilotAssets` + `html.catalog-pilot`
- `src/styles/catalog-extra.css` — hotfix-full validé (owner full6)
- `src/components/catalog/CatalogPilotAssets.astro` — extra.css + script `hotfix-stfit`

## Articles

- `src/components/article-template/ArticleTemplateShell.astro` — C3/C4/C2/C1 catalogue + `CatalogEngage`
- `src/layouts/BlogPost.astro`
- `src/layouts/GuideArticleLayout.astro`
- `src/layouts/DomotiquePost.astro`
- `src/layouts/DePost.astro`, `EnPost.astro`, `EsPost.astro`, `ItPost.astro`

## Chrome

- `src/components/Footer.astro` — classe `rx-footer` + `.ft`
- `src/components/EditorialReadAlso.astro`
- `src/styles/catalog-blocks.css`

## Corrections exceptions.md

- `src/pages/politique-de-confidentialite.astro` — liens `cookiesUrl` / `mentionsUrl`
- `src/components/MakeblockCompatMatrix.astro` — `buyUrl(row)`
- `src/components/RaspberryPiHatMatrix.astro` — `buyUrl(row)`, `withBase(row.guide)`
- `src/data/homeAccueilV2I18n.mjs` — lien hub EN corrigé

## Scripts QA / déploiement

- `scripts/pack-o2switch-full-dist.mjs`
- `scripts/screenshot-vs-owner-validated.mjs`
- `scripts/audit-catalog-samples.mjs`