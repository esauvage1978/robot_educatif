---
title: "Projet Journal CLI (6/6) — package, pyproject et livraison"
description: "Projet Journal CLI (6/6) : pyproject.toml, entrée console journal-stats, README, tests et livraison du package — douze exercices finaux."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Pourquoi préférer le src layout pour journal-stats ?"
    answer: "Le code sous src/ évite d’importer le package non installé depuis le dossier courant — les tests reflètent mieux l’installation pip."
  - question: "Où déclarer journal-stats dans pyproject.toml ?"
    answer: "Dans [project.scripts] : journal-stats = journal_stats.cli:main pointe vers la fonction main importable après install."
  - question: "pip install -e . ou build wheel pour tester ?"
    answer: "L’editable (-e) accélère le développement local ; le wheel valide le packaging comme en publication PyPI."
  - question: "Quels fichiers minimum dans le README final ?"
    answer: "Installation, exemple de commande sur un .log, sortie JSON attendue, et comment lancer pytest plus mypy."
series: Projet Python avancé — Journal CLI
seriesOrder: 6
tags: ["Python", "Projet", "packaging"]
relatedLinks:
  - title: "Hub projet Journal CLI"
    href: "/programmation/projet-python-avance-journal/"
  - title: "Leçon packaging — Python avancé"
    href: "/python-av-packaging-pyproject/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Avancé"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Dernière étape du <strong>Journal CLI</strong> : <strong>pyproject.toml</strong>, arborescence <strong>src/</strong>, point d’entrée <strong>journal-stats</strong>, README et tests — pour installer l’outil comme un vrai package Python et le partager.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="Projet Journal CLI — packaging pyproject et livraison" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Épisode 6 — livraison : quatre contrôles avant de publier le package.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Typage mypy vert sur les modules parser, stats et cli du projet.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Nom PyPI</h3><p class="gt-point__text">Vérifiez que le nom project.name n’est pas déjà pris si vous publiez publiquement.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Version</h3><p class="gt-point__text">Semver simple 0.1.0 ; incrémentez à chaque changement de format JSON de sortie.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Tests</h3><p class="gt-point__text">pytest sur un log d’exemple + smoke test journal-stats --help après pip install -e .</p></div>
</div>
</section>

## Back-ends PEP 517 (repère)

| Back-end | `build-backend` | Convient surtout à |
| --- | --- | --- |
| setuptools | `setuptools.build_meta` | Packages classiques, scripts console, src layout |
| hatchling | `hatchling.build` | pyproject.toml court, wheels rapides |
| flit | `flit_core.buildapi` | Petites libs uniques sur PyPI |
| poetry-core | `poetry.core.masonry.api` | Lock deps et publication intégrés |

<div class="rx"><article class="cmp-c v"><div class="brand"><b>PyPA · build</b></div><div><h3 class="pname">python -m build</h3></div><img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="" width="176" height="176" loading="lazy" decoding="async" data-nozoom /><p>Outil officiel wheel + sdist. <strong>0 €</strong> (open source) — relevé le 19 décembre 2026.</p><div class="cmp-foot"><a class="cta v sm" href="/go/az-fr-1d10774f85/" target="_blank" rel="nofollow sponsored noopener">Voir le matériel Python sur Amazon</a></div></article></div>

Finalise le **`pyproject.toml`** : **`[project]`** avec **`name = "journal-stats"`** (nom à adapter si déjà pris sur PyPI), **`version`**, **`requires-python`**, **`dependencies`**, **`[project.scripts]`** pour **`journal-stats = "journal_stats.cli:main"`**. Structure **`src/journal_stats/`** pour le **src layout**.

**`python -m build`** produit wheel + sdist ; **`twine upload dist/*`** vers **TestPyPI** pour un essai. Le **README** documente : installation, exemple **`journal-stats analyze a.log b.log`**, options **`--async` / `--no-async`**, **`--json`** pour sortie machine.

## Exercices (12)

**Exercice 1** — Table **`[project.scripts]`** pour **`journal-stats`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.scripts]
journal-stats = "journal_stats.cli:main"</code></pre>
</div>
</details>

**Exercice 2** — **`packages = { find = {} }`** sous **`[tool.setuptools]`** avec **`where = ["src"]`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[tool.setuptools.packages.find]
where = ["src"]</code></pre>
</div>
</details>

**Exercice 3** — **`pip install -e .`** puis **`journal-stats --help`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">.venv\Scripts\activate ; pip install -e . ; journal-stats --help</code></pre>
</div>
</details>

**Exercice 4** — **`[project.optional-dependencies]`** : **`dev`** avec **`mypy`**, **`pytest`**, **`ruff`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.optional-dependencies]
dev = ["mypy>=1.8", "pytest>=8", "ruff>=0.3"]</code></pre>
</div>
</details>

**Exercice 5** — **`python -m build`** prérequis — paquet **`build`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pip install build</code></pre>
</div>
</details>

**Exercice 6** — **`twine check dist/*`** — rôle. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Vérifie longue description README et métadonnées.</code></pre>
</div>
</details>

**Exercice 7** — **`[project.urls]`** Home, Repository. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.urls]
Homepage = "https://example.org"
Repository = "https://github.com/..."</code></pre>
</div>
</details>

**Exercice 8** — Évite de publier **secrets** `.pypirc` — où les stocker ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">~/.pypirc hors dépôt ; tokens CI secrets.</code></pre>
</div>
</details>

**Exercice 9** — **`uvx`** ou **`pipx install`** pour **CLI isolée** — avantage. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Environnement par outil sans polluer le Python système.</code></pre>
</div>
</details>

**Exercice 10** — **`CHANGELOG.md`** — première entrée **0.1.0**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-markdown">## 0.1.0
- Analyse multi-fichiers, stats par niveau, sortie JSON optionnelle.</code></pre>
</div>
</details>

**Exercice 11** — Comparer ce projet au **projet Agenda** — compétence nouvelle. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Réponse personnelle — asyncio, typage strict, packaging.</code></pre>
</div>
</details>

**Exercice 12** — Poursuivre vers des **contributions open source** — suggestion. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Choisir un bon first issue sur un projet Python typé.</code></pre>
</div>
</details>

## Bilan

Tu disposes du **fil conducteur** pour un **outil de log** complet : **générateurs**, **décorateurs**, **asyncio** + exécuteur, **typing**, **package**. Adapte le format de ligne à tes vrais fichiers.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Le Journal CLI est un parcours bout en bout : du parseur ligne à ligne jusqu’à une commande journal-stats installable. Un pyproject.toml soigné, un README exécutable et des tests automatisés transforment l’exercice en outil réutilisable sur vos propres fichiers log.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi préférer le src layout pour journal-stats ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>src/ évite les imports accidentels depuis le répertoire de travail — les tests imitent une vraie install pip.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Où déclarer journal-stats dans pyproject.toml ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Dans [project.scripts] : journal-stats pointe vers journal_stats.cli:main.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">pip install -e . ou build wheel pour tester ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Editable pour le quotidien ; wheel pour valider le packaging avant publication.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quels fichiers minimum dans le README final ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Installation, exemple CLI sur un .log, format JSON de sortie, pytest et mypy documentés.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Python packaging professionnel
