---
title: "Projet Journal CLI (4/6) : asyncio et batch"
description: "Projet Journal CLI (4/6) : asyncio gather, sémaphore et run_in_executor pour lire plusieurs fichiers log sans bloquer la boucle — douze exercices guidés."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "Pourquoi open() bloque asyncio même avec async def ?"
    answer: "La lecture fichier standard est synchrone et monopolise le thread. Déléguez à run_in_executor ou utilisez une lib async pour ne pas figer la boucle."
  - question: "À quoi sert un Semaphore dans le batch de logs ?"
    answer: "Il limite le nombre de fichiers lus en parallèle pour ne pas saturer le disque ni ouvrir cent descripteurs d’un coup."
  - question: "gather ou TaskGroup pour agréger les stats ?"
    answer: "Les deux regroupent des tâches ; gather reste répandu, TaskGroup (3.11+) gère mieux l’annulation en cascade."
  - question: "Faut-il garder un mode synchrone --no-async ?"
    answer: "Oui pour déboguer ou environnements restreints : documentez un fallback séquentiel qui reproduit le même résultat."
series: Projet Python avancé — Journal CLI
seriesOrder: 4
tags: ["Python", "Projet", "asyncio"]
relatedLinks:
  - title: "Partie 3 — décorateurs"
    href: "/projet-av-journal-3-decorateurs/"
  - title: "Partie 5 — typage"
    href: "/projet-av-journal-5-typing-mypy/"
categories:
  - "Python"
  - "Programmation"
  - "Projet"
  - "Avancé"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>Cette partie du <strong>Journal CLI</strong> lance plusieurs analyses de fichiers log en parallèle avec <strong>asyncio.gather</strong>, un <strong>Semaphore</strong> pour limiter la charge, et <strong>run_in_executor</strong> pour les lectures disque synchrones — sans bloquer la boucle d’événements.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-av-journal-4-asyncio-batch.webp" alt="Projet Journal CLI — asyncio et traitement batch de logs" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Épisode 4 du projet Journal : quatre choix d’architecture avant les douze exercices.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Parties 1 à 3 terminées : parseur, générateurs et décorateurs de mesure.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">I/O sync</h3><p class="gt-point__text">Ne mettez pas open/read directement dans une coroutine sans exécuteur — la boucle resterait bloquée.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Limite</h3><p class="gt-point__text">Fixez une valeur de sémaphore (ex. 4) et mesurez le temps wall sur un dossier de test.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Fallback</h3><p class="gt-point__text">Prévoyez un mode séquentiel pour comparer les résultats et faciliter le débogage.</p></div>
</div>
</section>

Quand tu analyses **plusieurs gros fichiers**, tu peux **paralléliser** le travail : **`asyncio.gather`** pour lancer des tâches qui **attendent** des I/O. **Attention** : la lecture fichier avec **`open()`** synchrone **bloque** la boucle — pattern courant : **`await loop.run_in_executor(None, parse_file_sync, path)`** où **`parse_file_sync`** lit et agrège en **thread** (I/O disque libère le GIL souvent).

En alternative minimaliste, rester **100 % synchrone** avec **`concurrent.futures.ThreadPoolExecutor`** pour ce projet — mais **documente** le choix : le **cours avancé** demande d’illustrer **`asyncio`**.

## Schéma recommandé

```python
async def process_paths(paths: list[Path]) -> Report:
    loop = asyncio.get_running_loop()
    sem = asyncio.Semaphore(4)

    async def one(p: Path):
        async with sem:
            return await loop.run_in_executor(None, parse_and_count, p)

    parts = await asyncio.gather(*[one(p) for p in paths])
    return merge_reports(parts)
```

## Exercices (12)

**Exercice 1** — Écris **`asyncio.run`** + coroutine **`main()`** qui **`await asyncio.sleep(0)`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio
async def main():
    await asyncio.sleep(0)
asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 2** — Limite **4** fichiers simultanés avec **`Semaphore(4)`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">sem = asyncio.Semaphore(4)
async with sem:
    ...</code></pre>
</div>
</details>

**Exercice 3** — Pourquoi **`run_in_executor`** pour **`open`** / lecture ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Évite de bloquer la boucle d'événements sur I/O synchrone.</code></pre>
</div>
</details>

**Exercice 4** — Fusionne deux **`Counter`** avec **`sum`** ou **`counter.update`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from collections import Counter
a = Counter({"INFO": 1})
a.update(Counter({"INFO": 2, "ERROR": 1}))</code></pre>
</div>
</details>

**Exercice 5** — **`gather`** avec **`return_exceptions=True`** : cas d’un fichier **manquant**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Récupérer FileNotFoundError dans la liste pour rapport d'erreurs.</code></pre>
</div>
</details>

**Exercice 6** — **`asyncio.run`** ne doit pas être appelé **dans** une coroutine — pourquoi ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Boucles imbriquées interdites ; utiliser await sur coroutines.</code></pre>
</div>
</details>

**Exercice 7** — Benchmark : version **sync** vs **async+executor** sur 10 fichiers — quand le gain est nul ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Sur disque lent ou fichiers minuscules ; overhead de scheduling.</code></pre>
</div>
</details>

**Exercice 8** — **`aiofiles`** (tiers) — quand l’ajouter ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Lecture/écriture async native sans thread pool ; dépendance pip.</code></pre>
</div>
</details>

**Exercice 9** — **`uvloop`** — contexte (Linux/macOS). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Boucle alternative plus rapide ; optionnel.</code></pre>
</div>
</details>

**Exercice 10** — **`asyncio.to_thread`** (3.9+) — équivalent à `run_in_executor`. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">await asyncio.to_thread(parse_and_count, path)</code></pre>
</div>
</details>

**Exercice 11** — **`main`** synchrone appelle **`asyncio.run`** une fois — **point d’entrée** unique. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def main():
    return asyncio.run(amain())</code></pre>
</div>
</details>

**Exercice 12** — Documente le **fallback** : si **`--no-async`**, traitement séquentiel synchrone. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Compatibilité environnements restreints ; debug plus simple.</code></pre>
</div>
</details>

## Suite

[Typage et mypy](/projet-av-journal-5-typing-mypy/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Le batch asyncio du Journal CLI montre le pattern réel : coroutines pour orchestrer, threads pour l’I/O disque, sémaphore pour rester courtois avec le système. Documentez un mode synchrone de secours, puis enchaînez sur le typage mypy pour figer les contrats de vos rapports JSON.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Pourquoi open() bloque asyncio même avec async def ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>La lecture fichier standard est synchrone. Déléguez à run_in_executor pour ne pas figer la boucle.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">À quoi sert un Semaphore dans le batch de logs ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Il limite le parallélisme pour ne pas saturer le disque ni ouvrir trop de fichiers à la fois.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">gather ou TaskGroup pour agréger les stats ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Les deux regroupent des tâches ; TaskGroup gère mieux l’annulation en cascade sous Python 3.11+.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Faut-il garder un mode synchrone --no-async ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Oui pour déboguer : un traitement séquentiel doit produire le même agrégat JSON.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Python asyncio livre
