---
title: "Projet Agenda CLI (1/6) — cahier des charges et arborescence"
description: "Projet Agenda CLI (1/6) : objectifs, arborescence src/, format JSON des événements et critères de réussite — douze exercices pour cadrer le projet."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Quel format de date pour les événements de l’agenda CLI ?"
    answer: "ISO 8601 (2026-03-29T14:00:00) ou un format court documenté dans le README — l’important est la cohérence et la validation en partie 3."
  - question: "Où stocker agenda.json par défaut ?"
    answer: "Choisissez ~/.agenda/agenda.json ou ./data/agenda.json et documentez le choix ; pathlib gère le chemin en partie 2."
  - question: "Faut-il une base de données pour ce projet intermédiaire ?"
    answer: "Non : un fichier JSON unique suffit pour apprendre CRUD, validation et CLI sans surcharger l’installation."
  - question: "Quelles commandes minimum au cahier des charges ?"
    answer: "Ajouter un événement, lister par plage de dates, supprimer par id — les sous-commandes argparse viennent en partie 5."
series: Projet Python intermédiaire — Agenda CLI
seriesOrder: 1
tags: ["Python", "Projet", "CLI"]
relatedLinks:
  - title: "Hub du projet Agenda CLI"
    href: "/programmation/projet-python-intermediaire-agenda/"
  - title: "Partie 2 — données et pathlib"
    href: "/projet-inter-agenda-2-donnees-pathlib/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Intermédiaire"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Avant de coder l’<strong>agenda CLI</strong>, on fixe les <strong>commandes</strong>, le <strong>JSON</strong> des événements, l’arborescence <strong>src/</strong> et les <strong>critères de réussite</strong> — pour six articles cohérents de la saisie au pytest.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-inter-agenda-1-cahier-des-charges.webp" alt="Projet Agenda CLI — cahier des charges et structure" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Épisode 1 Agenda CLI : quatre décisions à figer avant les douze exercices.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Parcours Python intermédiaire : fonctions, dict, fichiers JSON de base.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Périmètre</h3><p class="gt-point__text">Pas d’interface graphique ni sync cloud — un CLI texte suffit pour l’apprentissage.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Identifiants</h3><p class="gt-point__text">Prévoyez un id unique par événement (entier ou UUID string) dès le JSON exemple.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">README</h3><p class="gt-point__text">Listez les commandes futures même si le code n’existe pas encore — le fil rouge du projet.</p></div>
</div>
</section>

Avant d’écrire du code, on **fixe le périmètre** : quoi faire, pour qui, avec quelles **données** et quels **fichiers**. Ce premier article pose le **cahier des charges** de l’**agenda CLI** : gestion d’**événements** (titre, date-heure début, durée optionnelle, note), stockage dans un **fichier JSON** unique par utilisateur (chemin par défaut `~/.agenda/agenda.json` ou `./data/agenda.json` selon ton choix documenté), et **commandes** : ajouter, lister par plage de dates, supprimer par identifiant.

## Objectifs fonctionnels

1. **Ajouter** un événement avec date ISO 8601 (`2026-03-29T14:00:00`) ou format simplifié que tu documentes.
2. **Lister** les événements entre deux dates (incluses).
3. **Supprimer** un événement par **`id`** stable (UUID ou entier incrémenté — à trancher et à justifier).
4. **Erreurs** : messages clairs si le fichier est absent (première exécution), JSON corrompu, date invalide.

## Arborescence recommandée

```
agenda_cli/
  pyproject.toml        (optionnel pour ce cours ; peut rester requirements.txt)
  README.md
  src/
    agenda_cli/
      __init__.py
      __main__.py       (point d’entrée python -m agenda_cli)
      model.py          (structures de données / validation minimale)
      storage.py        (lecture/écriture JSON + pathlib)
      service.py        (logique métier)
      cli.py            (argparse)
tests/
  test_model.py
```

Cette séparation prépare les **tests unitaires** sans lancer la CLI à chaque fois.

## Modèle de données (v1)

Chaque événement est un **objet JSON** avec au minimum : **`id`**, **`title`**, **`start`** (chaîne ISO), **`duration_minutes`** (entier ou `null`), **`note`** (chaîne, peut être vide). La racine du fichier est un **objet** avec une clé **`events`** : liste d’objets.

## Exercices (12)

Les **solutions** sont indicatives ; adapte à tes choix de format.

### Application

**Exercice 1** — Rédige en **trois phrases** l’objectif utilisateur de l’agenda CLI. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Exemple : consulter depuis le terminal les rendez-vous à venir ; ajouter sans interface graphique ; tout stocker localement dans un fichier JSON portable.</code></pre>
</div>
</details>

**Exercice 2** — Liste **deux** risques si tout le code est dans **un seul** `main.py`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Tests difficiles ; pas de réutilisation ; mélange UI / persistance / règles métier.</code></pre>
</div>
</details>

**Exercice 3** — Propose un **exemple JSON** valide avec **2** événements et la clé **`events`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-json">{
  "events": [
    {"id": "1", "title": "Réunion", "start": "2026-03-29T10:00:00", "duration_minutes": 60, "note": ""},
    {"id": "2", "title": "Sport", "start": "2026-03-30T18:00:00", "duration_minutes": null, "note": "piscine"}
  ]
}</code></pre>
</div>
</details>

**Exercice 4** — Justifie l’usage d’**UUID** pour les **`id`** vs entiers auto-incrémentés. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">UUID : unicité sans coordinateur central si fusion de fichiers ; entiers : plus lisibles en petit projet local.</code></pre>
</div>
</details>

**Exercice 5** — Critère de réussite : comment vérifier **sans** interface graphique que « lister entre deux dates » fonctionne ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Tests automatisés sur service.list_between(d1, d2) avec données en mémoire ou fichier temporaire.</code></pre>
</div>
</details>

**Exercice 6** — Nomme un **fichier** à exclure du dépôt Git pour l’environnement virtuel. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">.venv/</code></pre>
</div>
</details>

**Exercice 7** — Quelle **PEP** rappelle l’ordre des imports ? (rappel intermédiaire). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">PEP 8 (section imports)</code></pre>
</div>
</details>

**Exercice 8** — Écris le **sommaire** d’un README : installation venv, lancement, commandes principales. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-markdown"># Agenda CLI
## Installation
python -m venv .venv && pip install -e .
## Usage
agenda add … / python -m agenda_cli …
</code></pre>
</div>
</details>

**Exercice 9** — Définis une **erreur métier** (ex. chevauchement) que tu peux **reporter** en v2 plutôt qu’en v1. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">V1 : pas de détection de chevauchement ; V2 : avertissement ou refus.</code></pre>
</div>
</details>

**Exercice 10** — Schéma **fichier de config** optionnel : pourquoi séparer **chemin data** et code ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Permet chemins utilisateur sans recompiler ; tests avec répertoire temporaire.</code></pre>
</div>
</details>

**Exercice 11** — Tableau **fonctionnalité → module** (model / storage / service / cli). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Validation des champs → model ; lire/écrire fichier → storage ; règles lister/supprimer → service ; argparse → cli.</code></pre>
</div>
</details>

**Exercice 12** — **Definition of Done** : trois critères avant de passer à la partie 2. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Arborescence créée ; JSON exemple validé à la main ; README avec commandes prévues.</code></pre>
</div>
</details>

## Suite

[Données, pathlib et chargement JSON](/projet-inter-agenda-2-donnees-pathlib/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Un cahier des charges clair évite de recoder trois fois le format JSON : objectifs, arborescence et critères de test guident les cinq épisodes suivants. Une fois le squelette et l’exemple agenda.json validés, enchaînez pathlib et chargement en partie 2.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quel format de date pour les événements de l’agenda CLI ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>ISO 8601 ou format court documenté — la validation datetime arrive en partie 3.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Où stocker agenda.json par défaut ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>~/.agenda/agenda.json ou ./data/agenda.json : choisissez et documentez dans le README.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Faut-il une base de données pour ce projet intermédiaire ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Non : un fichier JSON unique suffit pour CRUD, validation et CLI.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quelles commandes minimum au cahier des charges ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Ajouter, lister par dates, supprimer par id — argparse en partie 5.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

Les manuels « projets Python » ou guides CLI sont utiles en bibliothèque, mais ce cahier des charges se complète surtout avec le [hub Agenda CLI](/programmation/projet-python-intermediaire-agenda/) et les bases [fichiers JSON](/python-fichiers-texte/) du parcours. Aucun matériel robotique n’est requis : un PC avec Python 3.10+ suffit.
