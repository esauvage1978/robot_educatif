---
title: "Projet Journal CLI (5/6) — typage et vérification mypy"
description: "Projet Journal CLI (5/6) : TypedDict, Protocol, Literal pour les lignes de log ; montée en mypy strict — douze exercices corrigés pas à pas."
pubDate: 2026-03-29
updatedDate: "2026-12-19"
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Quand utiliser TypedDict plutôt qu’un dataclass pour le rapport JSON ?"
    answer: "TypedDict décrit un dict déjà sérialisable en JSON ; dataclass convient aux objets mémoire avec méthodes — choisissez selon votre sortie CLI."
  - question: "Protocol sert à quoi dans le parseur de logs ?"
    answer: "Il définit SupportsReadLines : toute source (Path, StringIO, mock) qui expose readlines est acceptable sans héritage rigide."
  - question: "Comment monter en mypy strict sans tout casser ?"
    answer: "Activez disallow_untyped_defs fichier par fichier, commencez par parser.py, gardez des ignore localisés avec un commentaire TODO daté."
  - question: "Literal pour les niveaux INFO, WARN, ERROR : pourquoi ?"
    answer: "Literal restreint les chaînes autorisées ; mypy détecte une faute de frappe dans un niveau avant l’exécution."
series: Projet Python avancé — Journal CLI
seriesOrder: 5
tags: ["Python", "Projet", "typing"]
relatedLinks:
  - title: "Partie 4 — asyncio"
    href: "/projet-av-journal-4-asyncio-batch/"
  - title: "Partie 6 — package"
    href: "/projet-av-journal-6-package-pyproject/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Avancé"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Vous figez le contrat du <strong>Journal CLI</strong> avec <strong>TypedDict</strong>, <strong>Protocol</strong> et <strong>Literal</strong>, puis vous faites valider le tout par <strong>mypy</strong> en mode strict progressif — moins de bugs sur les niveaux de log et le rapport JSON final.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-av-journal-5-typing-mypy.webp" alt="Projet Journal CLI — typage statique et mypy" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Épisode 5 — typage : quatre réflexes avant les douze exercices mypy.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Batch asyncio fonctionnel ; structure src/ du projet Journal déjà en place.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Any</h3><p class="gt-point__text">Remplacez les Any par str | int ou TypedDict dès que la forme du JSON est connue.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Imports</h3><p class="gt-point__text">from __future__ import annotations simplifie les références avant dans les annotations.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">CI locale</h3><p class="gt-point__text">Ajoutez une commande mypy dans le README avant de packager l’outil en partie 6.</p></div>
</div>
</section>

Définis un **`TypedDict`** pour le **rapport JSON** final : **`{"total": int, "by_level": dict[str, int], ...}`**. Utilise **`Literal["INFO", "ERROR", "WARN"]`** pour le niveau dans **`LogLine`**. Un **`Protocol`** **`SupportsReadLines`** peut décrire les sources **testables** sans dépendre de **`Path`** uniquement.

**`mypy`** sur le dossier **`src/`** : commence avec **`disallow_untyped_defs = False`** puis resserre. Intègre **`mypy`** dans **CI** (GitHub Actions ou équivalent) pour **bloquer** les régressions de types.

## Exercices (12)

**Exercice 1** — Annoter **`def merge_reports(a: Counter, b: Counter) -> Counter`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from collections import Counter

def merge_reports(a: Counter, b: Counter) -> Counter:
    c = Counter(a)
    c.update(b)
    return c</code></pre>
</div>
</details>

**Exercice 2** — **`Report` TypedDict** avec clés **`total`**, **`by_level`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from typing import TypedDict

class Report(TypedDict):
    total: int
    by_level: dict[str, int]</code></pre>
</div>
</details>

**Exercice 3** — Commande **`mypy src journal_stats`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">mypy src</code></pre>
</div>
</details>

**Exercice 4** — **`# type: ignore`** — quand c’est acceptable ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Lib mal typée ; commenter avec ticket ou lien.</code></pre>
</div>
</details>

**Exercice 5** — **`assert isinstance`** pour **narrowing** après **`json.loads`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def f(x: object) -> dict[str, object]:
    assert isinstance(x, dict)
    return x</code></pre>
</div>
</details>

**Exercice 6** — **`from __future__ import annotations`** — rappel. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Annotations stockées comme chaînes ; forward refs faciles.</code></pre>
</div>
</details>

**Exercice 7** — **`Protocol`** avec **`def readlines(self) -> list[str]`** — mock en test. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">class Fake:
    def readlines(self):
        return ["2026-01-01 00:00:00 INFO hi\n"]</code></pre>
</div>
</details>

**Exercice 8** — **`TypedDict`** avec **`total=False`** pour clés optionnelles. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">class R(TypedDict, total=False):
    errors: int</code></pre>
</div>
</details>

**Exercice 9** — **`py.typed`** marker **PEP 561** — pourquoi dans le wheel ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Indique que le package fournit des stubs ou annotations.</code></pre>
</div>
</details>

**Exercice 10** — **`reveal_type`** en debug mypy. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">reveal_type(x)  # type: ignore[misc]</code></pre>
</div>
</details>

**Exercice 11** — CI : **`mypy`** échoue sur **warning** — stratégie. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">--strict progressivement ; pas de warnings ignorés en masse.</code></pre>
</div>
</details>

**Exercice 12** — **`Final`** pour le **nom du package** en constante. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from typing import Final
NAME: Final = "journal-stats"</code></pre>
</div>
</details>

## Suite

[Package et pyproject](/projet-av-journal-6-package-pyproject/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Le typage transforme le Journal CLI d’un script fragile en outil maintenable : niveaux Literal, sources Protocol, rapport TypedDict, mypy en garde-fou. Une fois vert, passez au packaging pyproject pour livrer journal-stats comme commande installable.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quand utiliser TypedDict plutôt qu’un dataclass pour le rapport JSON ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>TypedDict pour un dict déjà JSON ; dataclass pour des objets avec comportement en mémoire.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Protocol sert à quoi dans le parseur de logs ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Décrit toute source qui expose readlines — Path, mock ou buffer — sans héritage imposé.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Comment monter en mypy strict sans tout casser ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Module par module, disallow_untyped_defs sur parser.py d’abord ; ignore localisés en dernier recours.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Literal pour les niveaux INFO, WARN, ERROR : pourquoi ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>mypy signale une typo de niveau avant l’exécution du CLI.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Python typing
