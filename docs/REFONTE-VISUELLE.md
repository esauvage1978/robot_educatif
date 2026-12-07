# Refonte visuelle RRI-17 — guide de passation agent

Document de référence pour un agent externe chargé de déployer l’identité **« le laboratoire des petits et grands inventeurs »** sur le site Astro `robot_educatif`, sans régression SEO, affiliation ni i18n.

**Branche d’intégration cible :** `cursor/gsc-audit-implementation-f5bd`  
**Nommage des PR :** `cursor/refonte-<gabarit>-<YYYYMMDD>` (ex. `cursor/refonte-homey-20261206`, `cursor/refonte-guide-5ans-20261206`).

---

## 1. Contexte et périmètre

### 1.1 Positionnement

Le site couvre deux **piliers éditoriaux** :

| Pilier | Contenu typique | Gabarits |
|--------|-----------------|----------|
| **Robotique éducative** | Guides par âge, comparatifs, tutoriels Scratch/mBlock/Python | `GuideArticleLayout`, `BlogPost`, `EnPost` / `DePost` / … |
| **Domotique / smart home** | Tests produits, démarrage HA/Homey, ESP32, protocoles | `DomotiquePost`, pages `src/pages/{lang}/smart-home/` ou `domotica/` |

La refonte est **progressive** : thème global (header, footer, accueil, tokens) puis **opt-in** par article via `articleTheme: refonte` et/ou la liste dans `src/lib/articleRefonte.mjs`.

### 1.1bis Identité marquée, sans infographie sur mesure

**Principe (validé 07/12/2026)** : l’identité doit être **forte et reconnaissable**, mais **pas** une composition unique par URL (poster Homey, grille calée sur un seul guide, etc.). Tout nouvel article doit composer des **briques génériques** — classes CSS dans `src/styles/re-ui.css` + composants `src/components/article/` — déjà utilisées par les pilotes Homey et guide 5 ans.

| Élément | Fichier / classe | Quand l’utiliser |
|---------|------------------|------------------|
| Bandes héros encre | `.re-hero-bands` ou `HeroBands.astro` | En-tête refonte (domotique via `ArticleTemplateShell`, guide FR via `GuideArticleLayout`) |
| Kicker mono | `.re-kicker` / `.re-art__kicker` | Sous-titre de section, nom produit dans une fiche |
| Titre H2 souligné | `.re-h2-mark` (optionnel ; sinon style auto sur `.gt-prose h2` en refonte) | Titres de section dans le corps |
| Pastille prix jaune | `.re-price-pill` ou `PricePill.astro` | Montant Amazon / partenaire + relevé, au-dessus du CTA affilié |
| Produit détouré | `.re-product-cutout` ou `ProductCutout.astro` | Images `public/images/products/cutouts/*.webp`, fond transparent, ombre portée — pas de pavé blanc |
| Encadré coloré | `.re-panel` + `--mint` \| `--coral` \| `--yellow` \| `--brief` ou `RePanel.astro` | « En 30 s », alertes, notices |
| Mascotte | `Mascot.astro` / `ArticleMascotTip.astro` | Une mascotte par bloc, variant documenté §4 |
| Tuiles / étapes | `StepCards.astro`, `.re-steps--cards`, `CheckpointGrid.astro` | Procédures et listes à puces visuelles — **mêmes composants** sur toutes les langues |

**Cutouts produits** : placer les WebP transparents dans `public/images/products/cutouts/` et référencer le chemin dans le template guide ou `ProductCutout` / classe sur le conteneur image.

**À ne pas faire** : CSS scoped « uniquement pour le slug X », maquettes Figma recodées page par page, texte interne (`refonte`, `RRI-17`, nom de branche) dans le HTML servi.

### 1.2 Références pilotes (à reproduire avant généralisation)

Comparer le rendu local (`npm run dev`) ou `dist/` aux URLs de production après build.

#### Test Homey Pro (domotique — gabarit « test / déballage »)

| Langue | URL publique | Fichier source |
|--------|--------------|----------------|
| FR | https://robot-educatif.info/domotique/test-homey-pro-deballage-installation/ | `src/content/domotique/test-homey-pro-deballage-installation.mdx` |
| EN | https://robot-educatif.info/en/smart-home/homey-pro-unboxing-setup/ | `src/pages/en/smart-home/homey-pro-unboxing-setup.mdx` |
| DE | https://robot-educatif.info/de/smart-home/homey-pro-auspacken-einrichtung/ | `src/pages/de/smart-home/homey-pro-auspacken-einrichtung.mdx` |
| IT | https://robot-educatif.info/it/domotica/test-homey-pro-unboxing-installazione/ | `src/pages/it/domotica/test-homey-pro-unboxing-installazione.mdx` |
| ES | https://robot-educatif.info/es/domotica/test-homey-pro-unboxing-instalacion/ | `src/pages/es/domotica/test-homey-pro-unboxing-instalacion.mdx` |

Frontmatter commun : `articleTheme: refonte`. Slug FR canonique : `test-homey-pro-deballage-installation`. Layout : **FR** → `DomotiquePost` ; **traductions** → `EnPost` / `DePost` / `ItPost` / `EsPost` selon le chemin `layout:`.

#### Guide « robot 5 ans » (gabarit guide d’achat)

| Langue | URL publique | Fichier source |
|--------|--------------|----------------|
| FR | https://robot-educatif.info/quel-robot-acheter-enfant-5-ans-guide-achat/ | `src/content/blog/quel-robot-acheter-enfant-5-ans-guide-achat.mdx` + données `src/data/guideTemplates/quel-robot-enfant-5-ans.ts` |
| EN | https://robot-educatif.info/en/best-robot-for-a-5-year-old/ | `src/pages/en/best-robot-for-a-5-year-old.mdx` |
| DE | https://robot-educatif.info/de/lernroboter-5-jahre/ | `src/pages/de/lernroboter-5-jahre.md` |
| IT | https://robot-educatif.info/it/robot-programmabile-5-anni/ | `src/pages/it/robot-programmabile-5-anni.md` |
| ES | https://robot-educatif.info/es/robot-programable-5-anos/ | `src/pages/es/robot-programable-5-anos.md` |

**FR** : routage `src/pages/[slug].astro` → `guideTemplateFor('quel-robot-acheter-enfant-5-ans-guide-achat')` → **`GuideArticleLayout`** (blocs héros, points, fiches produits depuis le template TS). **Autres langues** : pages MD/MDX classiques avec `articleTheme: refonte` et composants `src/components/article/` dans le corps ; pas encore le template TS complet partout.

Fichiers techniques associés :

- Registre des gabarits guide : `src/data/guideTemplates/index.ts` (clé `quel-robot-acheter-enfant-5-ans-guide-achat`)
- Styles guide + refonte article : `src/styles/guide-template.css`, `src/styles/article-refonte.css`
- Libellés UI des composants (hors prose éditoriale) : `src/data/articleRefonteI18n.mjs`

### 1.3 Lots déjà livrés (ne pas régresser)

D’après `RRI17_RAPPORT.md` à la racine du dépôt :

1. **Lot 1** — tokens `--re-*`, polices, `Header` / `Footer` bleu nuit, accueil `HomeRefonte` (8 langues).
2. **Lot 2** — accueil v2 (deux portes robotique/domotique, raccourcis, mascotte conditionnelle, 404).
3. **Lot 3 (en cours côté agent)** — articles pilotes ci-dessus + composants `src/components/article/`.

---

## 2. Design system — tokens, polices, contraste, dark mode

### 2.1 Source de vérité CSS

- Bloc principal : `src/styles/global.css` (section `/* ===== RRI-17 — variables communes */`, ~l. 1720+).
- Articles refonte : `src/styles/article-refonte.css` (alias `--art-*` dérivés des `--re-*`).
- Accueil : styles majoritairement scoped dans `src/components/home/HomeRefonte.astro`.

### 2.2 Table des tokens `--re-*`

| Token | Valeur | Usage |
|-------|--------|--------|
| `--re-ink` | `#101C32` | Texte sur fond clair, fonds héros sombres (`.re-dot-grid`), **texte obligatoire sur CTA jaune** |
| `--re-mint` | `#48E5CB` | Accents sur **fond sombre** (header/footer, héros), soulignement `.re-link`, bordures décoratives |
| `--re-mint-strong` | `#087C73` | Liens et boutons ghost sur **fond clair**, titres d’accent article, `.re-btn--teal` base |
| `--re-mint-soft` | `#E1FAF5` | Fonds de bandeaux, en-têtes de tableaux, hover ghost |
| `--re-mint-pale` | `#D9FAF2` | Variante pale (alias `--re-teal-100`) |
| `--re-yellow` | `#FFD35A` | CTA principal `.re-btn` / `.btn` / affiliés `.btn-action` |
| `--re-yellow-hover` | `#F5C84A` | Hover CTA jaune |
| `--re-violet` | `#7957E8` | Anneau de focus clavier (`--re-focus`, `outline` liens/boutons) |
| `--re-coral` | `#FF7868` | Bandeaux d’alerte / dépannage (bordure gauche) |
| `--re-maker` | `#102D35` | Teinte « atelier maker » (héros spécialisés) |
| `--re-paper` | `#F4F7FA` | Fond de page (`--re-bg`) |
| `--re-line` | `#DFE6ED` | Bordures UI |
| `--re-muted` | `#53647A` | Texte secondaire sur fond clair |
| `--re-muted-dark` | `#B4C6D6` | Métadonnées sur fond sombre (ex. accueil héros) |
| `--re-teal` | → `--re-mint-strong` | **Legacy** : compat pages domotique existantes |
| `--re-teal-700` | `#065F58` | Hover liens / ghost |
| `--re-teal-50` / `--re-teal-100` | → mint soft/pale | Fonds legacy |
| `--re-orange` / `--re-orange-hover` / `--re-orange-soft` | → yellow / yellow-hover / mint-soft | **Legacy** nommage « orange » |
| `--re-text` | `#334155` | Corps de texte alternatif |
| `--re-bg` | → `--re-paper` | Fond |
| `--re-surface` | `#FFFFFF` | Cartes, surfaces elevées |
| `--re-space-1` … `--re-space-7` | `0.25rem` … `3rem` | Espacements |
| `--re-section-y` | `clamp(2rem, 4vw, 3.45rem)` | Padding vertical de section |
| `--re-radius-sm` | `8px` | Boutons, petits coins |
| `--re-radius` | `12px` | Défaut cartes |
| `--re-radius-md` | `16px` | Composants article |
| `--re-radius-lg` | `17px` | Variante large |
| `--re-shadow-sm` / `--re-shadow` | ombres légères | Cartes |
| `--re-fs-xs` … `--re-fs-xl` | échelle typo | UI compacte → titres |
| `--re-wrap` | `1240px` | Largeur max conteneurs refonte |
| `--re-focus` | double anneau blanc + violet | Focus `.btn` / `.re-btn` |

Variables racine parallèles (hors préfixe `--re-`) : `--font-heading` (Space Grotesk), `--font-body` (Inter), `--font-mono` (JetBrains Mono), `--page-bg`, `--accent`, etc. — alignées sur la même palette.

### 2.3 Polices (`public/fonts/`)

| Famille | Fichiers servis | Rôle |
|---------|-----------------|------|
| **Inter** | `inter-latin-wght-normal.woff2`, `inter-latin-ext-wght-normal.woff2` | Corps de texte (`--font-body`) |
| **Space Grotesk** | `space-grotesk-latin-wght-normal.woff2`, `space-grotesk-latin-ext-wght-normal.woff2` | Titres (`--font-heading`), boutons |
| **JetBrains Mono** | `jetbrains-mono-latin-wght-normal.woff2` | Kickers `.re-kicker`, badges |
| **Nunito / Nunito Sans** | `nunito-800-*.woff2`, `nunito-sans-400-*.woff2` | **Legacy** vignettes / anciens composants — ne pas supprimer sans audit |
| **Atkinson** | `atkinson-regular.woff`, `atkinson-bold.woff` | Legacy |

Déclarations `@font-face` : tête de `global.css`. **Preload** (priorité LCP typo) dans `src/components/BaseHead.astro` :

- `/fonts/inter-latin-wght-normal.woff2`
- `/fonts/space-grotesk-latin-wght-normal.woff2`

Optionnel par page : `preloadLcpImage` pour l’image héros. Les fichiers `latin-ext` se chargent à la demande via `unicode-range`.

### 2.4 Règles de contraste (WCAG)

| Contexte | Règle |
|----------|--------|
| **CTA jaune** (`.btn`, `.re-btn`, `.btn-action`, `.btn-amazon`, `.aff-btn`, `.tutorial-product-btn`) | Fond `--re-yellow`, texte **`--re-ink` (#101C32)** uniquement — ratio AA garanti |
| **Fond clair** (papier, cartes, prose) | Liens : `--re-mint-strong` (#087C73) via `.re-link` ; éviter le mint clair seul comme couleur de lien |
| **Fond sombre** (`--re-ink`, header/footer, `.re-dot-grid`, héros accueil) | Accents **mint clair** `--re-mint` (#48E5CB), texte secondaire `--re-muted-dark` |
| **Liens `<a>` globaux** | Sur fond clair, `:hover` bascule vers `--accent-warm` (jaune) car `--accent` seul est souvent sous 4.5:1 sur blanc (commentaire dans `global.css`) |
| **Focus** | Violet `--re-violet` (3px) ou `--re-focus` sur boutons |

### 2.5 Mode sombre

Le site utilise `html[data-theme='light']` pour des surcharges explicites (prose, cartes, switch de langue). Beaucoup de correctifs passent par `html:not([data-theme='dark'])` et `prefers-color-scheme: light` pour forcer la lisibilité des cartes claires dans le contenu legacy.

**Ne pas supposer un thème sombre complet sur tout le site** : la refonte RRI-17 reste **mobile-first fond clair** pour les articles ; les zones sombres sont **ponctuelles** (header, footer, héros accueil, grilles à points). Fichier complémentaire : `src/styles/dark-mobile-surfaces-fix.css` (inclus dans les layouts guide et `EnPost`).

### 2.6 Classes boutons globales

Définies en fin de `global.css` :

| Classe | Apparence | Quand l’utiliser |
|--------|-----------|------------------|
| `.re-btn` / `.btn` | Jaune + encre | CTA principal, affiliation visible |
| `.re-btn--ghost` / `.btn.ghost` | Contour teal, fond transparent | Action secondaire |
| `.re-btn--alt` / `.btn.alt` | Fond mint clair + encre | Alternative douce |
| `.re-btn--teal` | Fond `--re-mint-strong`, texte blanc | CTA sur fond très clair si le jaune n’est pas adapté |
| `.re-btn--sm` | Taille réduite | Liens compacts |
| `.re-link` | Lien souligné teal | Liens textuels dans blocs refonte |

Header / footer : fond `--re-ink`, liens en `--re-mint`, logotype texte (SPEC) en tête ; footer conserve encore `logo-a.svg` (écart connu).

---

## 3. Composants et gabarits

### 3.1 Opt-in refonte article

Un article active les styles/composants refonte si **l’une** des conditions suivantes est vraie (`isArticleRefonte` dans `src/lib/articleRefonte.mjs`) :

1. `articleTheme: refonte` dans le frontmatter (collections `blog` / `domotique` ou pages MDX).
2. Slug FR dans `ARTICLE_REFONTE_FR_SLUGS` : `test-homey-pro-deballage-installation`, `quel-robot-acheter-enfant-5-ans-guide-achat`.
3. Slug i18n Homey ou guide 5 ans (sets `HOMEY_I18N_SLUGS`, `GUIDE_5_I18N_SLUGS`).

Effets layout :

- Import `article-refonte.css`
- Classes body `article-refonte--on`, conteneur `guide-tpl--refonte` si applicable
- `DomotiquePost` : `ArticleTemplateShell` avec `variant="domotique-refonte"`

Pour **étendre** la refonte à un nouvel article : ajouter `articleTheme: refonte` **ou** enregistrer le slug FR dans `ARTICLE_REFONTE_FR_SLUGS` et mettre à jour `ARTICLE_REFONTE_WITNESS_PATHS` si la page doit entrer dans l’audit de parité.

### 3.2 Choix du layout

```mermaid
flowchart TD
  A[Contenu article] --> B{Collection ou page?}
  B -->|blog FR| C{guideTemplateFor slug?}
  C -->|oui| G[GuideArticleLayout]
  C -->|non| H[BlogPost]
  B -->|domotique FR| D{domotiqueGuideFor?}
  D -->|oui| G
  D -->|non| I[DomotiquePost]
  B -->|pages en/de/it/es/nl/uk/ca| J[EnPost / DePost / ItPost / EsPost / BlogPost selon layout]
```

| Layout | Fichier | Usage |
|--------|---------|--------|
| **GuideArticleLayout** | `src/layouts/GuideArticleLayout.astro` | Guides d’achat listés dans `src/data/guideTemplates/index.ts` (FR) ou `domotique.ts` ; injecte template TS (breadcrumb, h1, lede, points, fiches, FAQ). Slot MDX = corps long sous les blocs structurés. |
| **DomotiquePost** | `src/layouts/DomotiquePost.astro` | Articles collection `domotique` sans template guide ; hero, JSON-LD, sous-nav, `ArticleByline`, shell domotique. |
| **EnPost** (et **DePost**, **ItPost**, **EsPost**) | `src/layouts/EnPost.astro`, … | Pages traduites `src/pages/{lang}/**` ; même shell article-template que l’anglais pour smart home et guides MDX. |
| **BlogPost** | `src/layouts/BlogPost.astro` | Articles blog FR **sans** entrée dans `GUIDE_TEMPLATES`. |

**Règle pratique :** ne pas migrer un guide d’âge FR vers de simples composants MDX sans passer par `GuideArticleLayout` + entrée dans `guideTemplates/` — c’est le modèle validé pour le **5 ans**.

### 3.3 Primitives CSS (`src/styles/re-ui.css`)

Importées via `article-refonte.css`. Utilisables en MDX (classes sur un `div`) ou implicites dans les composants ci-dessous.

| Classe | Rôle | Exemple |
|--------|------|---------|
| `.re-hero-bands` | Héros fond encre + dégradé | `<header class="gt-hero gt-hero--refonte re-hero-bands">` |
| `.re-price-pill` | Pastille jaune prix + relevé | `<p class="re-price-pill"><strong>129 €</strong> sur Amazon.fr</p>` |
| `.re-product-cutout` | Conteneur image détourée | `<div class="gp-card__media re-product-cutout"><img … /></div>` |
| `.re-panel` / `--mint` / `--coral` / `--yellow` / `--brief` | Encadrés | `<div class="re-panel re-panel--mint">…</div>` |
| `.re-kicker` | Label mono (voir aussi `global.css`) | `<p class="re-art__kicker re-kicker">Zigbee</p>` |
| `.re-h2-mark` | Soulignement menthe sur H2 | `<h2 class="re-h2-mark">Installation</h2>` |

### 3.4 Composants `src/components/article/`

Tous consomment `articleUi(lang)` depuis `articleRefonteI18n.mjs` pour les titres de section (sauf contenu éditorial passé en props). Langues supportées : `fr | en | de | it | es | nl`.

| Composant | Props principales | Slots | Quand l’utiliser |
|-----------|-------------------|-------|------------------|
| **QuickAnswer** | `lang?`, `title?` | **default** (HTML MDX) | Réponse courte en tête d’article (30 s) |
| **TestedProductCard** | `lang?`, `subtitle?`, `transparency?` | **default** | Fiche produit testé ; s’appuie sur `reviewOffers.mjs` — **ne rend rien** si pas d’offre review pour l’URL |
| **InTheBox** | `lang?`, `title?`, `items[]` | **default** (encart alerte), `alert` | Déballage ; liste + paragraphe d’alerte optionnel |
| **BuySeparately** | `lang?`, `title?` | **default** | Accessoires non inclus ; y placer `ProductBox` existant si besoin |
| **ProtocolBadges** | `lang?`, `title?`, `protocols[]` | — | Tags Zigbee, Matter, etc. |
| **StepCards** | `lang?`, `title?`, `steps[{title?, text}]` | — | Installation pas à pas (`text` en HTML) |
| **TroubleshootBox** | `lang?`, `title?` | `problem`, `fix`, `note?` | Galères / solutions |
| **FaqExpress** | `lang?`, `title?`, `items[{question, answer}]` | — | FAQ courte dans le corps (le JSON-LD FAQ peut rester via remark) |
| **KeyTakeaways** | `lang?`, `title?`, `items[]` | — | Bilan en fin d’article |
| **NextPartTeaser** | `lang?`, `title?`, `heading`, `href` | **default** (texte du lien) | Suite série multi-parties |
| **CheckpointGrid** | `lang?`, `title?`, `intro?`, `points[{icon?, title, text}]` | — | Grille « points à vérifier » (icônes `GuideIcon`) |
| **QuickPicks** | `lang?`, `title?`, `picks[{kind, text}]` | — | `kind`: `best` \| `budget` \| `further` |
| **WarningBand** | `html` | — | Réutilise le HTML d’une bande d’avertissement **existante** sans réécrire le texte |
| **ArticleMascotTip** | `variant?`, `lang?`, `label?`, `size?` | **default** | Astuce + mascotte si fichier présent |
| **PricePill** | `class?` | **default** (HTML prix) | Wrapper pastille jaune affiliée |
| **ProductCutout** | `src`, `alt`, `width?`, `height?` | — | Image cutout seule |
| **RePanel** | `variant?`, `class?` | **default** | Encadré générique |
| **HeroBands** | `class?` | **default** | Wrapper héros (rare : préférer classes sur `gt-hero`) |

Importer les composants dans le MDX comme dans le pilote Homey FR.

### 3.5 `Mascot.astro` (hors dossier `article/`)

Voir section 4.

### 3.6 Header / Footer

- **`src/components/Header.astro`** — navigation, recherche, drapeaux i18n (`findPair`), outils (quiz, configurateur domotique), bannière Noël si active ; styles site-header fond `--re-ink`.
- **`src/components/Footer.astro`** — liens légaux, partenaires localisés, trackers affiliés (`AffiliateClickTracker`), consentement cookies ; **ne pas retirer** les commentaires HTML de repère (ex. `<!-- francophone-limitrophe-hubs -->`).

Les deux sont déjà branchés sur la refonte globale ; les agents article n’ont en principe **pas** à les modifier sauf correction de bug bloquant.

---

## 4. Mascotte B0T (validée le 06/12/2026)

- **Statut :** personnage **validé** (B0T v2, Canva). **Interdiction** de modifier les traits, de régénérer ou de substituer une autre illustration IA.
- **Chemin :** `public/images/mascotte/b0t-<variant>.webp` (sources WebP livrées, fond transparent 800×800 sauf `b0t-tete.webp` et `b0t-avatar-rond.webp` en 512).
- **Composant :** `src/components/Mascot.astro` — props `variant`, `size`, `alt`, `class`, `eager`. Si `alt=""`, image décorative (`aria-hidden`). `loading="lazy"` par défaut ; `eager` + `fetchpriority="high"` uniquement si la mascotte est réellement le LCP (éviter sur l’accueil où la photo produit reste le LCP).

### Variants (`variant` prop)

| Fichier | `variant` | Usage sur le site |
|---------|-----------|-------------------|
| `b0t-original.webp` | `original` | Identité générale (défaut composant) |
| `b0t-accueil.webp` | `accueil` | Héros accueil, page `404` (en attendant `oups`) |
| `b0t-code.webp` | `code` | Carte univers « Programmer » (accueil) |
| `b0t-maker.webp` | `maker` | Carte univers « Construire » (accueil) |
| `b0t-smart-home.webp` | `smart-home` | Carte univers domotique / encarts test Homey |
| `b0t-expert.webp` | `expert` | Guides d’achat — bloc « Notre choix rapide » (`QuickPicks`) |
| `b0t-shopping.webp` | `shopping` | Carte univers « Découvrir » / cadeaux (accueil) |
| `b0t-idee.webp` | `idee` | Astuces (`ArticleMascotTip` par défaut) |
| `b0t-alerte.webp` | `alerte` | Encarts d’avertissement (`InTheBox`, `WarningBand`) |
| `b0t-newsletter.webp` | `newsletter` | Bloc newsletter (futur) |
| `b0t-professeur.webp` | `professeur` | Enseignants — **non livré** : rien rendu |
| `b0t-oups.webp` | `oups` | 404 — **non livré** : utiliser `accueil` |

Fichiers annexes (hors `Mascot.astro`) : `b0t-tete.webp`, `b0t-avatar-rond.webp` ; favicons `public/favicon-b0t.ico`, `favicon-b0t-32.png`, `favicon-b0t-192.png`, `favicon-b0t-512.png` (référencés dans `BaseHead.astro`). Les anciens `favicon-a*` restent dans le dépôt pour OG / JSON-LD legacy.

### Tailles (`size`)

`sm` (72px), `md` (112px), `lg` (148px), `hero` (176px) — attributs `width`/`height` fixes ; une mascotte par bloc, jamais dans le header.

### Comportement si fichier absent

Vérification `fs.existsSync` au build Astro : **aucun rendu** (pas de placeholder). Les variants `professeur` et `oups` restent absents jusqu’à livraison Canva.

---

## 5. Règles à ne pas casser

### 5.1 SEO et métadonnées

- **Ne pas modifier** sans instruction explicite : `<title>`, meta `description`, `<link rel="canonical">`, ensemble **hreflang**, **H1** principal (sauf correction typo validée).
- Conserver **JSON-LD** (`StructuredDataArticle`, `StructuredDataBreadcrumb`, `StructuredDataFaq`) — les FAQ accordéon du guide doivent rester cohérentes avec le schéma.
- L’audit `audit-refonte-parite.mjs` échoue si le texte visible chute de **plus de 2 %**, si des href internes disparaissent, ou si canonical/hreflang divergent.

### 5.2 Affiliation et liens `/go/`

- Les liens marchands passent par **`/go/...`** ou composants existants (`ProductBox`, `affiliate-link`, `reviewOffers`).
- **Ne pas ajouter** de nouveaux liens Amazon directs sur l’accueil pour « embellir » une section (parité lot 2).
- Les CTA affiliés gardent les classes **jaune + encre** (voir §2.4).
- Compter les occurrences `/go/` et les mentions « lien affilié » / « affiliate link » : l’audit les compare à `ref-avant`.

### 5.3 i18n (8 locales)

Locales site : **fr** (racine), **en**, **uk**, **ca**, **de**, **es**, **it**, **nl**.

- Tout libellé UI de composant article : prop **`lang`** + `articleRefonteI18n.mjs` — pas de chaînes FR hardcodées dans les `.astro` pour les titres de blocs.
- Paires de traduction : `src/lib/i18n.mjs` (`findPair`) — ne pas casser les URLs des alternates.
- Guides d’âge : UK/CA suivent souvent les slugs EN ; pas de témoin refonte 5 ans UK/CA dans `ARTICLE_REFONTE_WITNESS_PATHS` aujourd’hui.

### 5.4 Photos et médias

- Conserver les **photos réelles** (`/images/domotique/...`, `heroImage`, composant `Photo` dans MDX Homey).
- Ne pas remplacer par des placeholders ou IA sans validation.
- Vignettes produits / `withImageVersion` : ne pas regénérer en masse dans une PR refonte (bruit git).

### 5.5 Texte interne / hors production

Le HTML servi ne doit **pas** exposer le vocabulaire de production : `brief`, `refonte`, `maquette`, `RRI-17`, `passe 1/2/3`, noms de branches, etc. (contrôle fait sur accueil FR lors du lot 1).

Les libellés publics restent orientés lecteur (« La réponse en 30 secondes », « Le produit testé », …).

### 5.6 Signature éditoriale Emmanuel

- Tests domotique : voix à la première personne et signalement **Emmanuel** dans le contenu quand c’était déjà le cas.
- **`ArticleByline`** : photo `/images/authors/emmanuel-sauvage.webp`, lien vers `/about/`, rôle localisé « Éditeur de ROBOT éducatif » — ne pas retirer sur les layouts articles.
- Guides : le template TS peut définir `authorRole` ; rester cohérent avec la ligne éditoriale du site.

### 5.7 Commentaires HTML

- **Conserver** les marqueurs techniques existants : fragment accueil `<!-- 79f61fc50b79ad37 -->` (`src/pages/index.astro`), blocs `<!-- page-rating-v1 -->`, repères footer, commentaires de section sur hubs longs (ESP32, etc.).
- Ne pas injecter de commentaires visibles côté client contenant du jargon interne.

---

## 6. Ordre de déploiement suggéré

1. **Rebase / merge** sur `cursor/gsc-audit-implementation-f5bd` après validation du lot en cours.
2. **Fondations** (déjà faites) : `global.css`, `BaseHead`, `Header`, `Footer`, accueil `HomeRefonte` — vérifier seulement la non-régression.
3. **Pilotes passe 3** : finaliser parité visuelle + audit sur Homey (5 langues) et guide 5 ans (5 langues).
4. **Guides d’âge FR** : étendre `articleTheme: refonte` + composants / `GuideArticleLayout` en suivant `GUIDE_TEMPLATES` (4, 6, 7, 8, 10, 12 ans, etc.) — **un gabarit ou lot d’âges par PR**.
5. **Domotique** : tests type Homey (mini, autres hubs), puis tutoriels à fort trafic GSC.
6. **Pages i18n** : migrer les traductions guide par guide (templates TS localisés seulement quand les données existent dans `src/data/guideTemplates/`).
7. **Blog général** : `BlogPost` / `EnPost` restants via `articleTheme: refonte` sans changer le layout tant que le contenu n’est pas restructuré.
8. **Hubs / outils / catégories** : dernier — styles héritent déjà du thème global.

Chaque étape = **une PR** nommée `cursor/refonte-<gabarit>-<date>` pour faciliter la revue.

---

## 7. Build et checklists d’audit

### 7.1 Build production

```bash
cd C:\grokbot\affiliate-work\rri17-20261206\robot_educatif
npm run build
```

Le build exécute les garde-fous habituels (maillage, go-links, sitemap, hreflang, images, GSC) — corriger toute erreur avant PR.

### 7.2 Référence « avant refonte »

Snapshot JSON des pages témoins (à faire **une fois** par changement de baseline SEO, ou après merge majeur sur la branche d’intégration) :

```bash
npm run build
node scripts/extract-refonte-ref.mjs dist
```

Sortie : `../ref-avant/` (à côté du dossier `robot_educatif`, **hors dépôt** ou non commité).

### 7.3 Audit de parité

```bash
node scripts/audit-refonte-parite.mjs
node scripts/audit-refonte-parite.mjs dist --sample
```

| Commande | Rôle |
|----------|------|
| Sans argument | Compare `dist/` à `ref-avant` pour `WITNESS_PATHS` (accueils 8 langues, guides, promos, pilotes refonte, etc.) |
| `--sample` | Vérifie en plus un **échantillon** d’autres gabarits (`SAMPLE_OTHER_TEMPLATE_PATHS`) : présence HTML + H1 |

Critères d’échec (voir `scripts/audit-refonte-parite.mjs`) : title, metaDesc, canonical, hreflang, h1, compte `/go/`, mentions affilié, href internes perdus, texte visible &lt; 98 %.

Pilotes refonte inclus via `ARTICLE_REFONTE_WITNESS_PATHS` dans `src/lib/articleRefonte.mjs`.

### 7.4 `git status` — quoi exclure des commits

Ne **pas** committer sauf demande explicite :

| Motif | Exemples |
|-------|----------|
| Lock / données volatile | `package-lock.json` (si politique du brief), `prix-du-jour.json` |
| Audits générés | `audit/*.json` |
| Référence locale | `../ref-avant/` |
| Rapports internes | `RRI17_RAPPORT.md`, `.rri17-metrics-*.txt` |
| Assets regénérés en masse | vignettes `blog-thumbnails` non liées à la PR |

Les assets mascotte B0T validés (`public/images/mascotte/*.webp`, `public/favicon-b0t*`) **doivent** être commités avec la PR refonte.

Commits = code source, contenu éditorial ciblé, éventuellement nouvelles entrées `ref-avant` **uniquement** si la équipe décide de versionner la baseline (par défaut : non).

---

## 8. Fichiers clés (index rapide)

| Rôle | Chemin |
|------|--------|
| Opt-in slugs / témoins audit | `src/lib/articleRefonte.mjs` |
| Libellés composants i18n | `src/data/articleRefonteI18n.mjs` |
| Template guide 5 ans | `src/data/guideTemplates/quel-robot-enfant-5-ans.ts` |
| Registre guides | `src/data/guideTemplates/index.ts` |
| Styles article refonte | `src/styles/article-refonte.css` |
| Primitives d’identité réutilisables | `src/styles/re-ui.css` |
| Audit parité | `scripts/audit-refonte-parite.mjs`, `scripts/extract-refonte-ref.mjs` |
| Schéma frontmatter | `src/content.config.ts` (`articleTheme: z.enum(['refonte'])`) |
| Rapport lots 1–2 | `RRI17_RAPPORT.md` (racine, interne) |

---

## 9. Critères de « done » pour une PR agent

- [ ] `npm run build` vert
- [ ] `node scripts/audit-refonte-parite.mjs` vert (et `--sample` si toucher des layouts partagés)
- [ ] Aucun jargon interne dans le HTML des pages modifiées
- [ ] Parité `/go/` et mentions affilié sur les témoins concernés
- [ ] Composants article avec `lang` correct sur chaque locale touchée
- [ ] Pas d’images mascotte inventées
- [ ] PR nommée `cursor/refonte-<gabarit>-<date>` vers `cursor/gsc-audit-implementation-f5bd`
- [ ] Description PR : gabarit, langues, captures ou URLs pilotes, résultat audit

---

## 10. Bibliothèque de blocs (`src/components/blocks/`)

**Catalogue de validation :** https://robot-educatif.info/styleguide/blocs/ (noindex, hors Pagefind et sitemap).

Chaque page pilote ou future compose des **blocs génériques** pilotés par props et données (pas de texte éditorial en dur dans les `.astro`). Registre extensible : `src/data/styleguide/blockRegistry.mjs` + section « réservés » pour les prochains gabarits.

| Bloc | Rôle | Props principales | Maquette pilote |
|------|------|-------------------|-----------------|
| **BrandLogo** | Logo officiel (point unique `brandAssets.mjs`) | `variant`: onDark \| onLight | Accueil |
| **HomeHero** | Héros accueil navy + mascotte + panneaux | `h1`, `lead`, `ctaPrimary`, `robotPanel`, `domoPanel` | Accueil |
| **CategoryTiles** | 4 tuiles colorées rubriques | `tiles[]` | Accueil |
| **ProductCarousel** | Coups de cœur, flèches, étoiles, CTA jaune | `products[]`, `title`, `disclosure` | Accueil |
| **ExploreCardGrid** | Grille éditoriale + **Newsletter** | `cards[]`, `newsletter?` | Accueil |
| **Newsletter** | Encart Restez informé | `title`, `bullets`; form si `NEWSLETTER_ACTION_URL` | Accueil |
| **TrustBar** | 4 piliers confiance | `items[]` (alias IconRow trust) | Accueil |
| **PosterHeader** | En-tête poster article | `h1`, `subtitle`, `author`, `decoIcon` | Homey, guide 5 ans |
| **Answer30s** | La réponse en 30 secondes | `imageSrc?`, `tone` mint \| yellow, slot HTML | Homey, guide 5 ans |
| **TestedProduct** | Produit testé + prix + CTA | `offer?` ou review auto, `subtitle` | Homey |
| **SupplyGrid** + **InTheBox** + **BuySeparately** | Grille 3 colonnes déballage | `items[]`, slot ProductBox | Homey |
| **IconRow** | Protocoles / points à vérifier / confiance | `variant`, listes selon variante | Homey, guide 5 ans |
| **NumberedSteps** | Étapes numérotées | `steps[]` | Homey |
| **TroubleshootPanel** | Problème / solution | slots `problem`, `fix`, `note?` | Homey |
| **ProductCompare** | 2–3 fiches guide | `products[]` (GuideProduct), `columns` | Guide 5 ans |
| **QuickPicks** | Notre choix rapide | `picks[]`, `layout` row \| list | Guide 5 ans |
| **MascotCallout** | Encart B0T alerte / astuce | `variant`, `tone`, slot | Guides, Homey |
| **FaqExpress** | FAQ courte Q/R | `items[]` | Homey |
| **KeyTakeaways** | À retenir | `items[]` | Homey |
| **SeriesNext** | Suite de série | `heading`, `href`, `thumbnailSrc?` | Homey |
| **AffiliateBanner** | Mention affiliation pied | `lang`, `html?` | Articles |

**Styles :** `src/styles/blocks.css` (importé via `global.css`). Les composants historiques `src/components/article/*` sont des enveloppes minces vers `blocks/`.

### Exemple — ajouter un bloc à une page MDX

```mdx
import Answer30s from '../../components/blocks/Answer30s.astro';

<Answer30s lang="fr" imageSrc="/images/…webp" imageAlt="…">
  <p>Résumé éditorial…</p>
</Answer30s>
```

Pour un guide FR enregistré : préférer les données dans `src/data/guideTemplates/` et `GuideArticleLayout` (comme le guide 5 ans).

### Config engagement

- `src/data/siteEngagementConfig.mjs` — `HOME_HERO_VIDEO_URL`, `NEWSLETTER_ACTION_URL`, `NEWSLETTER_FALLBACK_HREF`.

### Navigation principale (maquette accueil)

- `src/data/headerPrimaryNavI18n.mjs` — libellés et hrefs **8 locales** (`fr`, `en`, `uk`, `ca`, `de`, `it`, `es`, `nl`) : Accueil (pastille menthe si actif), menus `NavGuides` / domotique, Programmation, Maker/ESP32, Enseignants.
- Liens secondaires (Black Friday, baisses, accessoires, raccourcis `navMain`, Outils) conservés avec `data-nav-overflow` → menu « Plus » si manque de place.
- Sélecteur de langue : entrée **NL** ajoutée (`findPair` → `/nl/`).

---

*Dernière mise à jour document : 7 décembre 2026 — bibliothèque `src/components/blocks/` + catalogue `/styleguide/blocs/`.*