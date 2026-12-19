---
title: "Projet Journal CLI (3/6) : décorateurs et métriques"
description: "Mesurer le temps de parsing, journaliser le nombre de lignes, functools.wraps ; 12 exercices."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/blog-heroes/hero-scratch-mblock.webp"
series: Projet Python avancé — Journal CLI
seriesOrder: 3
tags: ["Python", "Projet", "Décorateurs"]
relatedLinks:
  - title: "Partie 2 — parsing"
    href: "/projet-av-journal-2-parse-generateurs/"
  - title: "Partie 4 — asyncio"
    href: "/projet-av-journal-4-asyncio-batch/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Avancé"
faqSchema:
  - question: "À qui s'adresse ce tutoriel ?"
    answer: "Ce guide s'adresse aux débutants ou intermédiaires qui suivent Projet Journal CLI (3/6) : décorateurs et métriques étape par étape sur le site Robot Éducatif."
  - question: "Faut-il tout installer d'un coup ?"
    answer: "Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite."
  - question: "Où trouver de l'aide ?"
    answer: "Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><strong>Projet Journal CLI (3/6) : décorateurs et métriques</strong> — Mesurer le temps de parsing, journaliser le nombre de lignes, functools.wraps ; 12 exercices.</p>
</div><div class="ans-i"><img src="/images/mascotte/b0t-idee.webp" alt="Projet Journal CLI (3/6) : décorateurs et métriques" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Points à vérifier avant de continuer</h2>
<ul>
<li>Relire les prérequis du tutoriel</li>
<li>Tester sur une petite version avant le projet complet</li>
<li>Garder une sauvegarde de vos fichiers</li>
</ul>
</section>

Enveloppe les fonctions **`parse_lines`** et **`aggregate`** avec un décorateur **`@timed`** qui enregistre la durée via **`logging.info`** ou **`print`** en mode debug. Un second décorateur **`@log_calls`** peut compter les invocations — utile pour vérifier que tu ne **repars** pas le parseur dans une boucle par erreur.

Utilise **`functools.wraps`** pour garder **`__name__`** et la docstring, afin que **`pytest`** et **`help()`** restent lisibles.

## Exercices (12)

**Exercice 1** — Décorateur **`timed`** avec **`time.perf_counter`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import time, functools, logging
def timed(f):
    @functools.wraps(f)
    def wrapper(*a, **k):
        t0 = time.perf_counter()
        out = f(*a, **k)
        logging.info("%s took %.4fs", f.__name__, time.perf_counter() - t0)
        return out
    return wrapper</code></pre>
</div>
</details>

**Exercice 2** — Applique **`@timed`** sur **`aggregate`** uniquement — pourquoi pas sur le générateur **sans** le consommer ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># timed sur fonction qui retourne générateur mesure la création, pas le parcours.</code></pre>
</div>
</details>

**Exercice 3** — Décorateur **`count_lines`** sur un générateur qui **incrémente** un **`Counter`** global — piège. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># État global : préférer classe ou closure avec compteur par appel.</code></pre>
</div>
</details>

**Exercice 4** — **`logging.basicConfig(level=logging.DEBUG)`** en **`main`** uniquement. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import logging
logging.basicConfig(level=logging.DEBUG)</code></pre>
</div>
</details>

**Exercice 5** — Test : mock **`logging.info`** et vérifie qu’il est appelé avec **`timed`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def test_timed_logs(caplog):
    @timed
    def f():
        return 1
    with caplog.at_level(logging.INFO):
        f()
    assert "took" in caplog.text</code></pre>
</div>
</details>

**Exercice 6** — **`lru_cache`** sur **`parse_line`** si ligne **seule** — pertinent ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Peut aider si beaucoup de lignes dupliquées ; sinon mémoire.</code></pre>
</div>
</details>

**Exercice 7** — **`singledispatch`** sur type de **source** — fichier vs stdin. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Deux implémentations parse_lines selon Path vs TextIO.</code></pre>
</div>
</details>

**Exercice 8** — Ordre des décorateurs **`@timed`** et **`@log_calls`** sur **`f`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># @timed @log_calls def f → f = timed(log_calls(f)) — log_calls exécuté en premier à l'appel.</code></pre>
</div>
</details>

**Exercice 9** — Évite les **effets de bord** dans les décorateurs : principe. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Un décorateur ne doit pas casser la signature ni les métadonnées (wraps).</code></pre>
</div>
</details>

**Exercice 10** — **`contextmanager`** pour mesurer un **bloc** dans **`main`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from contextlib import contextmanager
@contextmanager
def timer(name):
    t0 = time.perf_counter()
    yield
    print(name, time.perf_counter() - t0)</code></pre>
</div>
</details>

**Exercice 11** — **`__wrapped__`** après **`wraps`** — usage. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Accéder à la fonction originale décorée.</code></pre>
</div>
</details>

**Exercice 12** — Documente en **README** le flag **`--verbose`** activant les logs décoratifs. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">--verbose : niveau DEBUG pour les durées de parse/aggregate.</code></pre>
</div>
</details>

## Suite

[asyncio et batch de fichiers](/projet-av-journal-4-asyncio-batch/)

## Amazon (partenaire)

Un ouvrage sur les **design patterns** ou la stdlib Python (`functools`, logging) complète la série, mais le cœur du chapitre est dans le code et les 12 exercices : le [parcours Python](/programmation/python/) et la leçon [décorateurs avec functools](/python-av-decorateurs-functools/) suffisent pour avancer sans achat obligatoire.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Quand <code>@timed</code> et <code>functools.wraps</code> affichent des durées cohérentes sur <code>aggregate</code> (et pas sur le générateur non consommé), passez à l’I/O asynchrone : [partie 4 — asyncio et batch](/projet-av-journal-4-asyncio-batch/). Gardez le flag <code>--verbose</code> documenté dans le README pour la démo en classe.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">À qui s'adresse ce tutoriel ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ce guide s'adresse aux débutants ou intermédiaires qui suivent Projet Journal CLI (3/6) : décorateurs et métriques étape par étape sur le site Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Faut-il tout installer d'un coup ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non : validez chaque étape (fichier de test, montage ou automatisation) avant de passer à la suite.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Où trouver de l'aide ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Relisez les leçons liées dans « À lire aussi », puis posez une question via le formulaire en bas d'article si un point bloque.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Questions fréquentes</h2>
<div class="ac-grid">
<a href="/programmation/python/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Parcours Python</h3></a>
<a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/domotique/debuter-domotique-par-ou-commencer/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Débuter en domotique</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Restez sur le sujet</h3><p>Tutoriels robotique, Python et domotique sur Robot Éducatif.</p></aside>

