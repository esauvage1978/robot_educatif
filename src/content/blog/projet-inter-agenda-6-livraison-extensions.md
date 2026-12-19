---
title: "Projet Agenda CLI (6/6) — livraison, qualité et extensions"
description: "requirements.txt ou pyproject, entrée console, README, idées d’extensions (export ICS, rappels) ; 12 exercices."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Projet Python intermédiaire — Agenda CLI
seriesOrder: 6
tags: ["Python", "Projet", "packaging"]
relatedLinks:
  - title: "Hub du projet"
    href: "/programmation/projet-python-intermediaire-agenda/"
  - title: "Parcours Python avancé"
    href: "/programmation/python-avance/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Intermédiaire"
---
Le **projet est livré** quand un tiers peut **cloner**, créer un venv, **`pip install -e .`** (ou **`pip install -r requirements.txt`**), lancer **`python -m agenda_cli`** ou la commande **`agenda`**, et suivre le **README** sans te poser de questions. Ajoute une **Licence** (MIT si tu veux du simple), un **`.gitignore`** (`.venv`, `__pycache__`, fichiers locaux de test).

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p>Livraison : <code>pyproject.toml</code> avec entrée console <code>agenda</code>, README d’installation, checklist release ; extensions possibles export <strong>.ics</strong> ou sortie <code>--json</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/projet-inter-agenda-6-livraison-extensions.webp" alt="Projet Agenda CLI (6/6) — livraison, qualité et extensions" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
## Extensions possibles

- Export **iCalendar** (`.ics`) pour importer dans un calendrier.
- Mode **`--json`** pour sortie machine (automation).
- **Synchronisation** distante (hors scope : API HTTP + auth).

## Exercices (12)

**Exercice 1** — Ligne **`[project.scripts]`** pour commande **`agenda`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.scripts]
agenda = "agenda_cli.cli:main"</code></pre>
</div>
</details>

**Exercice 2** — Checklist **release** : tag Git, version dans **`pyproject.toml`**, changelog. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Bump version ; git tag v0.2.0 ; notes de version dans CHANGELOG.md</code></pre>
</div>
</details>

**Exercice 3** — Pourquoi **`pip install -e .`** facilite le **développement** ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Le code source reste la source de vérité ; pas de réinstall à chaque édition.</code></pre>
</div>
</details>

**Exercice 4** — Idée d’**export ICS** : quelle bibliothèque ou format minimal sans dépendance ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Générer texte VEVENT minimal RFC 5545 à la main pour un prototype.</code></pre>
</div>
</details>

**Exercice 5** — **`pre-commit`** avec **ruff** — intérêt en équipe. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Hooks avant commit pour style et erreurs évidentes.</code></pre>
</div>
</details>

**Exercice 6** — Critère **« projet terminé »** personnel : trois cases à cocher. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Tests verts ; README à jour ; commandes add/list/remove OK sur machine vierge.</code></pre>
</div>
</details>

**Exercice 7** — Publier sur **PyPI** test — nom de module **unique** requis. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">test.pypi.org pour essais ; nom agenda-cli-<pseudo> souvent libre.</code></pre>
</div>
</details>

**Exercice 8** — **`python -m agenda_cli`** vs script console : différence pour l’utilisateur. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Console ajoute le répertoire Scripts au PATH ; -m nécessite le package importable.</code></pre>
</div>
</details>

**Exercice 9** — **Dockerfile** optionnel : une ligne `CMD` pour l’image. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-dockerfile">CMD ["agenda", "list", "--from", "...", "--to", "..."]</code></pre>
</div>
</details>

**Exercice 10** — Rétrospective : qu’as-tu appris sur **pathlib** vs ce projet ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Réponse personnelle — manipulation de chemins utilisateur.</code></pre>
</div>
</details>

**Exercice 11** — Lien vers le **projet avancé** : pourquoi l’agenda reste **synchrone** ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">I/O fichier local rapide ; pas besoin d'async pour ce périmètre.</code></pre>
</div>
</details>

**Exercice 12** — Prochaine étape pédagogique : [Journal CLI avancé](/programmation/projet-python-avance-journal/). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Suivre la série « Projet Python avancé — Journal CLI ».</code></pre>
</div>
</details>

## Projet suivant

[Analyseur de journal — projet avancé](/programmation/projet-python-avance-journal/)

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Checklist livraison</h2>
<ul>
<li>Un tiers clone, <code>pip install -e .</code> et lance <code>agenda</code> sans vous appeler</li>
<li><code>.gitignore</code> : <code>.venv</code>, <code>__pycache__</code>, fichiers de test locaux</li>
<li>README : Python minimal, commandes install et exemple <code>agenda list</code></li>
</ul>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Le projet est terminé quand l’installation est reproductible et le README suffit. Pour aller plus loin : <a href="/programmation/projet-python-avance-journal/">Journal CLI avancé</a> (asyncio, typage).</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">pip install -e . ou requirements.txt ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><code>-e .</code> installe le package en mode éditable pour le dev ; <code>requirements.txt</code> fige les versions pour une prod simple.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quelle extension en premier ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Export <code>.ics</code> minimal ou flag <code>--json</code> — pas de sync cloud dans le périmètre de base.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Suite pédagogique ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Série <a href="/programmation/projet-python-avance-journal/">Journal CLI avancé</a> pour logs, asyncio et packaging.</p></div></details></div></section>
