# RRI-17 lot 1 — Rapport refonte visuelle (design system + accueil)

Date : 6 décembre 2026  
Worktree : `robot_educatif` (branche `cursor/refonte-visuelle-theme-accueil-20261206`)  
Référence avant : `C:\grokbot\affiliate-work\rri17-20261206\ref-avant\` (extrait après `npm run build` complet sur HEAD, avant refonte).

## Résumé

Application de l’identité « le laboratoire des petits et grands inventeurs » : tokens CSS RRI-17, polices Inter / Space Grotesk / JetBrains Mono auto-hébergées, header et footer bleu nuit, boutons CTA jaune, accueil restructuré (héros sombre à points, 4 univers, cartes âge NIVEAU, sections existantes conservées) dans les 8 langues via `HomeRefonte` + i18n.

## Fichiers modifiés ou ajoutés

| Zone | Fichiers |
|------|----------|
| Design system | `src/styles/global.css`, `src/styles/dark-mobile-surfaces-fix.css` |
| Head / polices | `src/components/BaseHead.astro`, `public/fonts/*.woff2` (5 fichiers pack) |
| Header / footer | `src/components/Header.astro`, `src/components/Footer.astro`, `src/data/brandI18n.mjs` |
| Accueil | `src/components/home/HomeRefonte.astro`, `src/data/homeRefonteI18n.mjs`, `src/data/homeUniversI18n.mjs` |
| Audits | `scripts/audit-refonte-parite.mjs`, `scripts/extract-refonte-ref.mjs` |

## Vérifications

| Contrôle | Résultat |
|----------|----------|
| `npm run build` | OK (maillage strict, go-links, sitemap, hreflang, images, GSC) |
| `node scripts/audit-refonte-parite.mjs` | OK — 22/22 pages témoins |
| Accueils `fr/en/uk/ca/de/es/it/nl` dans `dist/` | Présents |
| Polices `/fonts/inter-latin-wght-normal.woff2`, `space-grotesk-latin-wght-normal.woff2` | Référencées dans le HTML |
| `awin1.com` visible dans le corps des pages | Non (seulement motifs de filtrage dans scripts de tracking, inchangé) |
| Mots internes (brief, refonte, maquette, …) | Non détectés sur l’accueil FR |

## Parité SEO / éditoriale (audit)

Comparaison `ref-avant` ↔ `dist` après refonte : **title**, **meta description**, **canonical**, **hreflang**, **H1**, **nombre de liens `/go/`**, **mentions affilié**, **href internes** (aucune perte), **texte visible ≥ 98 %** — conformes sur toutes les pages témoins.

Pages témoins : accueils 8 langues, guides âge, comparatifs FR/EN, cadeaux, Black Friday, codes promo, pages ELEGOO/ECOVACS FR+EN, mBlock, rubrique ESP32, outil quiz robot.

## Poids

| Métrique | Avant | Après | Écart |
|----------|-------|-------|-------|
| `src/styles/global.css` (octets) | 48 654 | 51 694 | **+6,3 %** (≤ +20 %) |
| Somme `public/fonts/*.woff2` | ~596 ko | ~596 ko + ~215 ko nouvelles graisses | Nunito conservé (vignettes) ; Inter/Space Grotesk/JetBrains ajoutés |

## Écarts connus / limites

- Logo SVG historique (`logo-a.svg`) encore utilisé dans le **footer** (image) ; le **header** utilise le logotype texte SPEC.
- Variables legacy `--re-teal` / `--re-orange` réassignées aux tokens menthe/jaune pour compatibilité avec les pages domotique et composants existants.
- Le motif `awin` dans le JavaScript de suivi des clics affiliés est inchangé (pas d’URL Awin exposée dans le HTML éditorial).
- Fichier rapport et métriques `.rri17-metrics-*.txt` : **non commités** (instruction brief).

## Commits locaux

Un commit regroupe le design system, les polices, l’accueil multilingue et les scripts d’audit (sans `package-lock.json`, `prix-du-jour.json`, `audit/*.json`, vignettes régénérées).

---

## Passe 2 — Accueil v2 (SPEC §10.1) + mascotte B0T (§10.3)

Date : 6 décembre 2026 (soir).

### Résumé passe 2

- Accueil multilingue aligné sur la maquette **accueil v2** : kicker « inventeurs du quotidien », **deux portes** robotique / domotique sous le H1 (H1, title, meta, canonical, hreflang **inchangés**), rangée de **4 raccourcis** (quiz, configurateur domotique, comparatif robots, baisses de prix), panneaux **Apprendre** / **Connecter**, sélection produits avec **filtre Robotique / Domotique** (domotique en cartes vers guides internes, sans lien `/go/` supplémentaire pour préserver la parité), bloc **Laboratoire domotique**, section **Aller plus loin** (ESP32 + robotique). Sections lot 1 conservées (univers, âges détaillés, projets, enseignants, `HomeSmartHome`, derniers guides, etc.).
- Composant `Mascot.astro` : affichage conditionnel d’images locales uniquement.
- Page **404** : emplacement mascotte variant `oups`.

### Fichiers (passe 2)

| Zone | Fichiers |
|------|----------|
| Accueil v2 | `src/components/home/HomeRefonte.astro`, `src/data/homeAccueilV2I18n.mjs` |
| Mascotte | `src/components/Mascot.astro`, `src/pages/404.astro` |
| Catalogue accueil | `src/lib/homePopularProducts.mjs` (refactor cartes ; `buildHomeSelectionProducts` disponible mais non utilisé sur l’accueil pour la parité `/go/`) |

### Mascotte — fichiers WebP attendus (Canva / Manu)

Dossier : `public/images/mascotte/`

| Fichier | Variant prop | Usage prévu |
|---------|----------------|---------------|
| `b0t-original.webp` | `original` | Héros accueil |
| `b0t-smart-home.webp` | `smart-home` | Encarts domotique (futur) |
| `b0t-maker.webp` | `maker` | Maker / ESP32 (futur) |
| `b0t-code.webp` | `code` | Programmation (futur) |
| `b0t-expert.webp` | `expert` | Tests / comparatifs (futur) |
| `b0t-shopping.webp` | `shopping` | Bons plans (futur) |
| `b0t-professeur.webp` | `professeur` | Enseignants (futur) |
| `b0t-oups.webp` | `oups` | Page 404 |
| `b0t-idee.webp` | `idee` | Astuces (futur) |

Aucun fichier mascotte présent au build : le composant ne rend **rien** (pas de placeholder).

### Vérifications passe 2

| Contrôle | Résultat |
|----------|----------|
| `npm run build` | OK |
| `node scripts/audit-refonte-parite.mjs` | OK — 22/22 (liens `/go/` accueils identiques à `ref-avant`) |
| `src/styles/global.css` | 51 694 octets (identique passe 1 ; styles accueil v2 en scoped `HomeRefonte.astro`) |

### Note parité produits domotique

Le filtre **Domotique** affiche deux repères (SNZB-02D, ZBDongle-E) avec liens vers les **guides existants** (`capteur-temperature-zigbee`, `meilleur-dongle-zigbee-home-assistant` et équivalents localisés), pas de nouvelles cartes Amazon sur l’accueil.

---

## Passe 3 — Articles pilotes (gabarit opt-in) + `docs/REFONTE-VISUELLE.md`

Date : 6 décembre 2026 (nuit).

### Résumé

- Composants réutilisables `src/components/article/` (SPEC §10.2) : `QuickAnswer`, `TestedProductCard`, `InTheBox`, `BuySeparately`, `ProtocolBadges`, `StepCards`, `TroubleshootBox`, `FaqExpress`, `KeyTakeaways`, `NextPartTeaser`, `CheckpointGrid`, `QuickPicks`, `WarningBand`, `ArticleMascotTip`.
- Opt-in : `articleTheme: refonte`, `src/lib/articleRefonte.mjs`, `article-refonte.css`, layouts `DomotiquePost`, `GuideArticleLayout`, `EnPost` / `DePost` / `EsPost` / `ItPost`.
- **Homey Pro** : restructuration MDX/MD (FR + EN/DE/IT/ES) avec le contenu existant uniquement.
- **Guide 5 ans** : FR via `GuideArticleLayout` + template `quel-robot-enfant-5-ans.ts` (`quickPicks`, bande d’avertissement) ; traductions avec `articleTheme: refonte` (EN en `.mdx`, URL inchangée `/en/best-robot-for-a-5-year-old/`).
- Guide passation : `docs/REFONTE-VISUELLE.md` (tokens, composants, règles SEO/affiliation, checklists).
- Audit étendu : `ARTICLE_REFONTE_WITNESS_PATHS` (10 pages pilotes) + échantillon 10 autres gabarits (`--sample`).

### URL touchées (pilotes)

| Langue | Homey Pro | Guide 5 ans |
|--------|-----------|-------------|
| FR | `/domotique/test-homey-pro-deballage-installation/` | `/quel-robot-acheter-enfant-5-ans-guide-achat/` |
| EN | `/en/smart-home/homey-pro-unboxing-setup/` | `/en/best-robot-for-a-5-year-old/` |
| DE | `/de/smart-home/homey-pro-auspacken-einrichtung/` | `/de/lernroboter-5-jahre/` |
| IT | `/it/domotica/test-homey-pro-unboxing-installazione/` | `/it/robot-programmabile-5-anni/` |
| ES | `/es/domotica/test-homey-pro-unboxing-instalacion/` | `/es/robot-programable-5-anos/` |

### Vérifications passe 3

| Contrôle | Résultat |
|----------|----------|
| `npm run build` | OK |
| `node scripts/audit-refonte-parite.mjs dist` | OK — 32/32 témoins (22 lot 1–2 + 10 pilotes, réf. pilotes via `seed-refonte-pilot-ref.mjs`) |
| `node scripts/audit-refonte-parite.mjs dist --sample` | OK — 10/10 échantillons autres gabarits |
| Parité title/meta/canonical/hreflang/H1/`/go/` | Conforme sur témoins |
| `src/styles/global.css` | 51 694 octets |
| `src/styles/article-refonte.css` | 7 887 octets (nouveau) |

---

## Passe 4 — Mascotte B0T validée + favicons

Date : 6 décembre 2026 (nuit).

### Résumé

- Copie des WebP livrés vers `public/images/mascotte/` (12 fichiers) et favicons B0T vers `public/favicon-b0t.*`.
- `Mascot.astro` : variants `accueil`, `alerte`, `newsletter` + comportement décoratif (`alt=""` → `aria-hidden`).
- Emplacements : héros accueil (`accueil`), 404 (`accueil`), cartes univers accueil (`shopping` / `maker` / `code` / `smart-home`), alertes article (`InTheBox`, `WarningBand`), choix rapide guide (`QuickPicks` + `expert`), astuces (`ArticleMascotTip`).
- `BaseHead.astro` : favicons B0T en priorité ; `favicon-a*` conservés en icônes secondaires (parité audit maillage interne + manifest legacy).
- `site.webmanifest` : icônes B0T 192/512, `theme_color` `#101C32`.
- `docs/REFONTE-VISUELLE.md` : section mascotte passée en statut **validée**.

### Poids

| Métrique | Valeur |
|----------|--------|
| Somme `public/images/mascotte/*.webp` | ~354 ko |
| `global.css` | 51 694 octets (inchangé) |

### Vérifications passe 4

| Contrôle | Résultat |
|----------|----------|
| `dist/favicon-b0t.ico`, `dist/images/mascotte/b0t-accueil.webp` | Présents |
| `awin1.com` dans le corps éditorial | Non (motif JS tracking inchangé) |
| Mots internes sur accueil FR | Non détectés |

### Commits locaux (passe 3+4)

Deux commits : pilotes + docs, puis mascotte/favicons/accueil (non poussés).

---

## Passe 5 — Corrections visuelles (captures)

Date : 6 décembre 2026 (nuit).

### Défauts corrigés

| Zone | Action |
|------|--------|
| **Header desktop (1024–1920 px)** | Menu compact repoussé à 1023 px ; resserrement typo/espacements 1024–1440 px ; menu **Plus** avec repli JS (inline + `flex-shrink: 0` sur les liens) pour éviter chevauchement avec recherche/CTA tout en conservant Guides d’achat, Domotique, mBot, Python, Blog et Outils. |
| **Accueil — héros** | Grille héros + **deux portes pleine largeur** sous le bandeau (image au-dessus, texte sur fond sombre opaque) ; **un seul** CTA jaune primaire « Trouver le bon robot » (lien secondaire sur la porte robotique en `re-link`) ; compteur **158 guides** en contraste clair sur fond navy ; carte mBot2 conservée. |
| **`TestedProductCard`** | Titre H2 hors de la grille ; carte horizontale photo ≤ 220 px + corps fluide (plus de colonne 100 px / image géante). |
| **Pilotes `articleTheme: refonte`** | Fond `#F4F7FA`, titres **Space Grotesk** (`.gt-title`, réponse 30 s, H1 domotique), corps **Inter** ; inchangé hors opt-in. |

### Fichiers touchés

`src/components/Header.astro`, `src/components/home/HomeRefonte.astro`, `src/components/article/TestedProductCard.astro`, `src/styles/article-refonte.css`, `src/layouts/DomotiquePost.astro`.

### Preuves visuelles

Captures après corrections dans `C:\grokbot\affiliate-work\rri17-20261206\verif\` (`apres-*-ordinateur.png`, `apres-*-mobile.png`, pleine page `*-page.png`) — **débordement horizontal 0** sur les 7 URLs témoins × 2 viewports (script `captures.mjs`, port 4391).

| Contrôle | Résultat |
|----------|----------|
| `npm run build` | OK |
| `node scripts/audit-refonte-parite.mjs dist` (+ `--sample`) | OK |
| Accueil FR 1440 : nav complète sans chevauchement | OK (capture) |
| Accueil FR 390 : CTA + compteur lisibles, portes sous le hero | OK (capture) |
| Homey FR : titre sans serif beige, fiche produit testé horizontale | OK (capture + HTML `re-tested__card`) |
| Guide 5 ans FR : H1 Space Grotesk, fond minéral | OK (capture) |

---

## Passe 6 — Très visuel (maquettes pack-v2)

Date : 7 décembre 2026.

### Résumé passe 6

Alignement des **3 pages pilotes** sur les maquettes `pack-v2` (héros plein bandeau, B0T XL, tuiles pastel, cartes produit grandes, en-têtes bleu nuit articles, panneaux colorés) sans intégrer les PNG de maquette ni toucher aux autres pages.

| Zone | Changements |
|------|-------------|
| **Accueil** | Héros diagonal 3 colonnes (texte + B0T ≈ 360 px + mBot2 cliquable + panneau domotique avec icônes flottantes), bande 4 univers pastel, sélection produits `pc--visual`, bande réassurance (textes existants des sections âges/produits/enseignants/auteur), projets « très image » + encart navy B0T `newsletter` vers les derniers guides. |
| **Guide 5 ans** | En-tête poster navy + pastille chapeau, réponse 30 s avec illustration à droite, cartes points pastel, fiches produit 2 colonnes bord menthe/violet, titres surlignés. |
| **Homey Pro** | Shell domotique `guide-tpl--refonte`, en-tête navy + pastille description, styles renforcés sur composants MDX existants (protocoles, étapes, FAQ, à retenir). |
| **Commun** | `ReIcon.astro`, `HomeVisualDecor.astro`, taille mascotte `xl`, styles `article-refonte.css` étendus. |

### Fichiers (passe 6)

`src/components/home/HomeRefonte.astro`, `HomeVisualDecor.astro`, `src/components/icons/ReIcon.astro`, `Mascot.astro`, `ProductCardRe.astro`, `GuideArticleLayout.astro`, `ArticleTemplateShell.astro`, `DomotiquePost.astro`, `article-refonte.css`.

### Preuves visuelles

Captures : `C:\grokbot\affiliate-work\rri17-20261206\verif6\` (`apres-accueil-fr-ordinateur-page.png`, `apres-guide-age-5-ans-ordinateur-page.png`, `apres-article-homey-pro-ordinateur-page.png`, + mobile). Débordement horizontal **0** sur les 7 URLs témoins × 2 viewports.

| Contrôle | Résultat |
|----------|----------|
| `npm run build` | OK |
| `audit-refonte-parite.mjs dist` — accueils, guide 5 ans, Homey (FR/EN/DE/IT/ES) | OK |
| Échecs audit | 2 pages promo ECOVACS Noël (écarts `/go/` vs `ref-avant` déjà présents hors lot pilote ; non modifiées en passe 6) |

### Écarts assumés (maquette vs rendu)

- H1 accueil et textes éditoriaux **inchangés** (pas le wording marketing des maquettes Canva).
- Pas de carrousel avec flèches sur la sélection produits (grille 4 colonnes conservée pour parité).
- Mention « Lien affilié » sous chaque carte accueil non ajoutée (parité compteur mentions vs `ref-avant`).
- Formulaire newsletter : lien vers la liste des guides (aucun formulaire existant sur l’accueil).
- Sections bas de page accueil (âges détaillés, enseignants, etc.) restent présentes mais moins « poster » que le haut de page.
- Homey : maquettes téléphone/appli des encarts Wi-Fi déjà partiellement couvertes par les composants MDX ; affinage pixel-perfect reporté.