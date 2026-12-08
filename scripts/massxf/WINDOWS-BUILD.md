# Publication Windows (GMKtec, 00:00 et 06:25)

Les tâches planifiées exécutent `npm update && npm run build`, puis déploient **tout** `dist/` (suppression côté serveur de ce qui n’est pas dans dist).

## Dépendances

| Outil | Version |
|-------|---------|
| Node.js | ≥ 22.12.0 (`engines` dans `package.json`) |
| Python | **3.12** (commande **`python`** dans le PATH) |

**Aucun `pip install` sur la machine de build** : BeautifulSoup4 est **vendorisé** dans `scripts/massxf/vendor/`.

## Où massxf s’exécute

Dans `package.json`, **`npm run build`** enchaîne :

1. `prebuild` (miniatures, maillage, vérifs source)
2. `build:site` (astro build + sitemap, go-links, vérifs dist, …)
3. **`node scripts/massxf/postbuild.mjs`** → `dist/rxm/rxm-v1.css`, `rxm-v1.js`, sprite + HTML transformé

Puis la publication lance en général **`npx astro check`** (hors script npm `build`).

## Regénérer le vendor (développeur uniquement)

```bash
pip install beautifulsoup4 -t scripts/massxf/vendor
```

Sous Linux/CI, le postbuild utilise `python3` ; sous Windows, `python`. Override : `MASSXF_PYTHON=python3.12`.