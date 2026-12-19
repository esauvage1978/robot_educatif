---
title: "Python avancé — packaging moderne avec pyproject.toml"
description: "Packaging Python moderne : pyproject.toml, métadonnées PEP 621, wheel et commande console. Vingt exercices pour livrer un petit outil utilisable en console."
pubDate: 2026-03-29
updatedDate: 2026-12-04
series: Python avancé
seriesOrder: 6
tags: ["Python", "Programmation", "Avancé"]
relatedLinks:
  - title: "Leçon 5 — typage avancé"
    href: "/python-av-typing-avance/"
  - title: "Hub Python avancé"
    href: "/programmation/python-avance/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Avancé"
heroImage: "../../assets/programmation/python-outils.svg"
faqSchema:
  - question: "Niveau simple"
    answer: "Exercice 1 — Nomme les deux fichiers d’artefacts courants produits par `python -m build`. <span class=\"exo-badge exo-badge--simple\">Simple</span>"
  - question: "Niveau intermédiaire"
    answer: "Exercice 8 — Commande `pip install` avec extra `dev`. <span class=\"exo-badge exo-badge--inter\">Intermédiaire</span>"
  - question: "Niveau difficile"
    answer: "Exercice 15 — `dynamic = [\"version\"]` avec `setuptools-scm` — idée. <span class=\"exo-badge exo-badge--hard\">Difficile</span>"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Le fichier <strong>pyproject.toml</strong> (PEP 621) décrit nom, version et dépendances ; un <strong>build backend</strong> produit un <strong>wheel</strong> et un point d’entrée <code>console_scripts</code> pour installer votre CLI avec <code>pip install .</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-av-packaging-pyproject.webp" alt="Python avancé — packaging moderne avec pyproject.toml" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant d’emballer</h2>
<p class="gt-section-intro">Python avancé — packaging : quatre pièges fréquents sur un premier pyproject.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Arborescence</h3><p class="gt-point__text">Préférez <code>src/mon_pkg/</code> pour éviter d’importer le dossier courant par accident.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Entry point</h3><p class="gt-point__text">La clé <code>[project.scripts]</code> doit pointer vers une fonction <code>main()</code> testée.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">venv</h3><p class="gt-point__text">Construisez et installez dans un environnement virtuel dédié.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Version</h3><p class="gt-point__text">Incrémentez <code>version</code> à chaque wheel publiée — pip ne « devine » pas le contenu.</p></div>
</div>
</section>

Distribuer une bibliothèque ou une **application en ligne de commande** suppose de **empaqueter** le code Python de façon **standard** : métadonnées (nom, version, dépendances), arborescence **`src/`** ou plate, point d’entrée **`console_scripts`**, construction de **wheels** (`.whl`) pour installation rapide. Le fichier **`pyproject.toml`** (PEP 621) centralise aujourd’hui cette configuration ; **`setuptools`**, **`hatchling`**, **`flit`**, **`poetry`** sont des **build backends** possibles.

## 1. Minimal `pyproject.toml` (concept)

```toml
[build-system]
requires = ["setuptools>=61"]
build-backend = "setuptools.build_meta"

[project]
name = "monoutil"
version = "0.1.0"
dependencies = ["requests>=2.28"]

[project.scripts]
monoutil = "monoutil.cli:main"
```

## 2. Installation en mode éditable

**`pip install -e .`** installe le package en **développement** : les modifications du code source sont **visibles** sans réinstaller à chaque fois — idéal pendant le développement.

## 3. Wheel et sdist

- **wheel** : archive préconstruite, installation rapide.
- **sdist** : archive source, build locale à l’install.

## 4. Versions et dépendances

**Semantic versioning** (`MAJOR.MINOR.PATCH`) est la convention usuelle ; **`~=`**, **`>=`**, **`<`** dans les dépendances expriment des **contraintes** pour le résolveur de **`pip`**.

## Ressources externes

- **[Packaging Python](https://packaging.python.org/)**
- **[PEP 621](https://peps.python.org/pep-0621/)** — projet dans `pyproject.toml`
- **[setuptools](https://setuptools.pypa.io/)**

## Exercices (20)

### Niveau simple

**Exercice 1** — Nomme les **deux** fichiers d’artefacts courants produits par **`python -m build`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">.whl (wheel) et .tar.gz (sdist)</code></pre>
</div>
</details>

**Exercice 2** — Que fait **`pip install -e .`** ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Install editable : lien vers les sources du projet courant.</code></pre>
</div>
</details>

**Exercice 3** — Où déclare-t-on une **CLI** `foo` pointant vers **`pkg.cli:main`** ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.scripts]
foo = "pkg.cli:main"</code></pre>
</div>
</details>

**Exercice 4** — Différence **`install_requires`** (historique setuptools) vs **`[project] dependencies`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># PEP 621 unifie dans pyproject [project] ; setuptools mappe vers metadata.</code></pre>
</div>
</details>

**Exercice 5** — Pourquoi **`src/` layout** est-il recommandé ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Évite d'importer accidentellement le mauvais paquet depuis le répertoire courant.</code></pre>
</div>
</details>

**Exercice 6** — Fichier **`MANIFEST.in`** : à quoi sert-il ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Inclure des fichiers non-Python dans le sdist (données, templates).</code></pre>
</div>
</details>

**Exercice 7** — **`[project.optional-dependencies]`** : exemple **`dev`** avec **`pytest`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.optional-dependencies]
dev = ["pytest>=7"]</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — Commande **`pip install`** avec **extra** `dev`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pip install ".[dev]"</code></pre>
</div>
</details>

**Exercice 9** — Rôle de **`__version__`** dans **`__init__.py`** vs **`importlib.metadata.version("pkg")`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># metadata lit la version installée depuis les métadonnées du dist — source de vérité post-install.</code></pre>
</div>
</details>

**Exercice 10** — **`requires-python = ">=3.10"`** dans **`[project]`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">requires-python = ">=3.10"</code></pre>
</div>
</details>

**Exercice 11** — Pourquoi **`twine upload`** plutôt que **`pip`** pour PyPI ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Outil dédié, vérifications, uploads sécurisés vers l'index.</code></pre>
</div>
</details>

**Exercice 12** — **`packages = ["pkg"]`** en setuptools vs **`find:`** automatique. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># find découvre sous-packages ; manuel si structure simple.</code></pre>
</div>
</details>

**Exercice 13** — Nomme un **build backend** alternatif à **setuptools**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">hatchling, flit, poetry-core, pdm-backend</code></pre>
</div>
</details>

**Exercice 14** — **`LICENSE`** file et **`[project] license`** — importance légale. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Clarifie les droits de réutilisation ; obligatoire pour publication sérieuse.</code></pre>
</div>
</details>

### Niveau difficile

**Exercice 15** — **`dynamic = ["version"]`** avec **`setuptools-scm`** — idée. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Version dérivée des tags Git plutôt que figée à la main.</code></pre>
</div>
</details>

**Exercice 16** — Conflit **`pip install`** résout **deux** versions d’un même paquet — comment **`pip`** choisit (concept de résolveur). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Backtracking sur contraintes ; erreur si graphe impossible.</code></pre>
</div>
</details>

**Exercice 17** — **`[tool.setuptools.package-data]`** pour fichiers **non `.py`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[tool.setuptools.package-data]
"pkg" = ["data/*.json"]</code></pre>
</div>
</details>

**Exercice 18** — **`pip install --no-deps`** : risque. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Environnement incomplet ; crash à l'exécution si dépendances manquantes.</code></pre>
</div>
</details>

**Exercice 19** — **`uv`** / **`pip-tools compile`** : intérêt pour **`requirements.txt`** figé. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Résolution reproductible avec hashes pour déploiements.</code></pre>
</div>
</details>

**Exercice 20** — Schéma **namespace packages** (`pkg.ns`) — un cas d’usage. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Plugins distribués séparément sous le même namespace logique.</code></pre>
</div>
</details>

## Fin du parcours avancé

Projet guidé : [Analyseur de journal CLI](/programmation/projet-python-avance-journal) — met en œuvre packaging, typage et modules avancés.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><p>Un <code>pyproject.toml</code> cohérent et un wheel testé en venv préparent le Journal CLI et tout outil console : reliez cette leçon au <a href="/projet-av-journal-6-package-pyproject/">packaging du projet journal</a>.</p></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau simple</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 1 — Nomme les deux fichiers d’artefacts courants produits par `python -m build`. <span class="exo-badge exo-badge--simple">Simple</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau intermédiaire</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 8 — Commande `pip install` avec extra `dev`. <span class="exo-badge exo-badge--inter">Intermédiaire</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Niveau difficile</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercice 15 — `dynamic = ["version"]` avec `setuptools-scm` — idée. <span class="exo-badge exo-badge--hard">Difficile</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pourquoi passer à pyproject.toml ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>C’est le fichier unique reconnu par les outils modernes (pip, build, setuptools, hatch, uv) pour les métadonnées et la compilation. Un `setup.py` seul ne suffit plus pour un paquet propre.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Comment déclarer une commande console ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Dans `[project.scripts]` (PEP 621) : `mon-outil = "monpkg.cli:main"`. Après `pip install .`, la commande est disponible dans l’environnement.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>
