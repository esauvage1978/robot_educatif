---
title: "Projet Agenda CLI (2/6) — données, pathlib et JSON"
description: "Chemin du fichier agenda, pathlib.Path, lecture et écriture atomique, encodage UTF-8 ; 12 exercices."
pubDate: 2026-03-29
updatedDate: 2026-11-02
heroImage: "../../assets/lot2/python-input-console.webp"
series: Projet Python intermédiaire — Agenda CLI
seriesOrder: 2
tags: ["Python", "Projet", "pathlib"]
relatedLinks:
  - title: "Partie 1 — cahier des charges"
    href: "/projet-inter-agenda-1-cahier-des-charges/"
  - title: "Partie 3 — modèle et POO"
    href: "/projet-inter-agenda-3-modele-poo/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Intermédiaire"
faqSchema:
  - question: "À qui s’adresse ce tutoriel ?"
    answer: "Ce guide s’adresse aux débutants ou intermédiaires qui suivent Projet Agenda CLI (2/6) — données, pathlib et JSON étape par étape sur Robot Éducatif."
  - question: "Faut-il tout installer d’un coup ?"
    answer: "Non : validez chaque étape avant de passer à la suite."
  - question: "Où trouver de l’aide ?"
    answer: "Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Projet Agenda CLI (2/6) — données, pathlib et JSON</strong> — Chemin du fichier agenda, pathlib.Path, lecture et écriture atomique, encodage UTF-8 ; 12 exercices.</p>
</div><div class="ans-i"><img src="/images/illustrations/projet-inter-agenda-2-donnees-pathlib.webp" alt="Projet Agenda CLI (2/6) — données, pathlib et JSON" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Relire les prérequis du tutoriel</li>
<li>Tester sur une petite version avant le projet complet</li>
<li>Garder une sauvegarde de vos fichiers</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Prix du jour · relevé novembre 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-fr-1d10774f85/" rel="sponsored nofollow noopener">mBot sur Amazon.fr</a> — robot programmable pour pratiquer entre les séances du tutoriel.</p>
</article>


<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/projet-python-intermediaire-agenda/">Projet Agenda CLI</a> · Partie 2/6 — données et pathlib</nav>

> **Réponse directe (novembre 2026)** — Stockez les événements dans **`~/.agenda/agenda.json`** avec **`pathlib.Path`**, **`encoding="utf-8"`** et une **écriture atomique** (fichier temporaire puis `replace`) pour éviter un JSON corrompu si le script s’arrête en plein enregistrement.

Après le [cahier des charges](/projet-inter-agenda-1-cahier-des-charges/), ce chapitre isole le module **`storage`** du [projet agenda CLI](/programmation/projet-python-intermediaire-agenda/) : chemins, lecture et écriture JSON fiables. Suite prévue : [partie 3 — modèle et POO](/projet-inter-agenda-3-modele-poo/).

Le module **`storage`** isole tout ce qui touche au **disque** : où se trouve le fichier, comment le **lire** et l’**écrire**. On utilise **`pathlib.Path`** pour composer les chemins (`Path.home() / ".agenda" / "agenda.json"`) et **`json.load` / `json.dump`** avec **`encoding="utf-8"`**. Pour éviter un fichier **corrompu** si le processus meurt en pleine écriture, une stratégie simple est d’écrire dans un **fichier temporaire** dans le même répertoire puis **`Path.replace`** (atomique sur le même volume en général).

## Contrat du module `storage`

- **`load_events(path: Path) -> dict`** : si le fichier n’existe pas, retourner **`{"events": []}`** (ou structure équivalente documentée).
- **`save_events(path: Path, data: dict) -> None`** : sérialiser avec **`indent=2`** pour un diff Git lisible.
- Créer les **répertoires parents** avec **`path.parent.mkdir(parents=True, exist_ok=True)`** avant écriture.

## Exercices (12)

**Exercice 1** — Écris l’expression **`Path.home() / ".agenda" / "agenda.json"`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
p = Path.home() / ".agenda" / "agenda.json"</code></pre>
</div>
</details>

**Exercice 2** — Charge un JSON avec **`json.loads`** depuis une chaîne **`'{"events":[]}'`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import json
data = json.loads('{"events":[]}')</code></pre>
</div>
</details>

**Exercice 3** — Pourquoi **`ensure_ascii=False`** dans **`json.dump`** pour le français ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Préserve les caractères Unicode lisibles au lieu d'échapper en \uXXXX.</code></pre>
</div>
</details>

**Exercice 4** — Gère **`JSONDecodeError`** lors du chargement : message utilisateur et sortie non zéro en CLI (schéma). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">try:
    ...
except json.JSONDecodeError as e:
    print("Fichier JSON invalide:", e)
    sys.exit(1)</code></pre>
</div>
</details>

**Exercice 5** — Utilise **`tempfile.NamedTemporaryFile`** ou **`mkstemp`** à côté du fichier cible pour écriture puis **`replace`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Écrire dans tmp dans le même dossier ; Path(tmp).replace(cible) pour atomicité.</code></pre>
</div>
</details>

**Exercice 6** — Teste **`load_events`** avec un **`tmp_path`** pytest et fichier absent. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def test_load_missing(tmp_path):
    p = tmp_path / "x.json"
    assert load_events(p) == {"events": []}</code></pre>
</div>
</details>

**Exercice 7** — Différence **`read_text`** vs **`open` + `json.load`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># read_text charge tout en str ; json.load attend un fichier ouvert en texte.</code></pre>
</div>
</details>

**Exercice 8** — Valide que la racine chargée contient bien la clé **`events`** de type **`list`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">if not isinstance(data.get("events"), list):
    raise ValueError("Format invalide")</code></pre>
</div>
</details>

**Exercice 9** — Variable d’environnement **`AGENDA_FILE`** pour surcharger le chemin par défaut. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import os
from pathlib import Path
def data_path() -> Path:
    return Path(os.environ.get("AGENDA_FILE", Path.home() / ".agenda" / "agenda.json"))</code></pre>
</div>
</details>

**Exercice 10** — **`Path.resolve()`** avant comparaison de chemins — cas d’usage. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Normaliser .. et symlinks pour savoir si deux chemins pointent au même fichier.</code></pre>
</div>
</details>

**Exercice 11** — **`chmod`** ou permissions : pourquoi le fichier dans **`~/.agenda`** peut poser question en multi-utilisateur ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Sur machine partagée, prévoir droits 600 (Unix) — hors scope v1 mais à noter.</code></pre>
</div>
</details>

**Exercice 12** — Écrit un test : sauvegarde puis rechargement donne les **mêmes** données (égalité profonde). <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def test_roundtrip(tmp_path):
    d = {"events": [{"id": "1", "title": "A", "start": "2026-01-01T12:00:00", "duration_minutes": None, "note": ""}]}
    p = tmp_path / "a.json"
    save_events(p, d)
    assert load_events(p) == d</code></pre>
</div>
</details>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Suivez les étapes dans l’ordre, testez chaque modification, puis explorez les liens ci-dessous pour aller plus loin sans vous disperser.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s’adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s’adresse aux débutants ou intermédiaires qui suivent Projet Agenda CLI (2/6) — données, pathlib et JSON étape par étape sur Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d’un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape avant de passer à la suite.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l’aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées ci-dessous ou utilisez le formulaire en bas d’article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter la domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>
