---
title: "Python avancé — asyncio : concurrence et I/O non bloquants"
description: "Event loop, async/await, Task, gather, sleep ; différences avec threads ; limites du GIL côté CPU ; ressources ; 20 exercices avec solutions repliables."
pubDate: 2026-03-29
updatedDate: "2026-12-19"
series: Python avancé
seriesOrder: 4
tags: ["Python", "Programmation", "Avancé"]
relatedLinks:
  - title: "Leçon 3 — context managers"
    href: "/python-av-context-managers/"
  - title: "Leçon 5 — typage avancé"
    href: "/python-av-typing-avance/"
categories:
  - "Python"
  - "Programmation"
  - "Tutoriel"
  - "Avancé"
heroImage: "../../assets/lot2/python-input-console.webp"
faqSchema:
  - question: "asyncio accélère-t-il un calcul CPU intensif en Python ?"
    answer: "Non : le GIL reste. asyncio coordonne surtout l’attente I/O ; pour du calcul parallèle CPU, utilisez multiprocessing ou ProcessPoolExecutor."
  - question: "Quelle différence entre await asyncio.sleep et time.sleep ?"
    answer: "asyncio.sleep cède le contrôle à la boucle et laisse d’autres coroutines tourner ; time.sleep bloque tout le thread courant."
  - question: "Quand utiliser gather plutôt que créer des Task à la main ?"
    answer: "gather regroupe plusieurs coroutines et attend qu’elles finissent ; pratique pour lancer plusieurs lectures réseau ou fichiers en parallèle coopératif."
  - question: "Où placer asyncio.run dans un script ?"
    answer: "Une fois au point d’entrée (main) ; à l’intérieur des coroutines, utilisez await et get_running_loop plutôt que run imbriqué."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p><strong>asyncio</strong> exécute des coroutines <strong>async def</strong> sur une boucle d’événements : les <strong>await</strong> libèrent le fil pendant l’I/O. Idéal pour beaucoup de connexions ou fichiers ; pas pour saturer le CPU.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-av-asyncio.webp" alt="Python avancé — asyncio et concurrence I/O" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Leçon asyncio : quatre précautions avant les vingt exercices.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Context managers et notion de fonction async ; Python 3.10+ conseillé.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">I/O vs CPU</h3><p class="gt-point__text">asyncio ne parallélise pas un calcul CPU lourd — le GIL reste.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">await obligatoire</h3><p class="gt-point__text">Sans await sur une coroutine, rien ne s’exécute — RuntimeWarning fréquent.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Point d’entrée</h3><p class="gt-point__text">asyncio.run(main()) une seule fois au lancement du script.</p></div>
</div>
</section>

Ce chapitre complète le <a href="/projet-av-journal-4-asyncio-batch/">batch asyncio du Journal CLI</a> et toute tâche où l’on attend surtout le réseau ou le disque.

Le module **`asyncio`** fournit une **boucle d’événements** (event loop) pour exécuter des **coroutines** — fonctions déclarées avec **`async def`** et invoquées avec **`await`**. Contrairement aux **threads** du système d’exploitation, les coroutines sont **coopératives** : elles cèdent le contrôle aux points **`await`**, ce qui convient surtout à l’**I/O** (réseau, disque avec libs async) et à la **concurrence** de nombreuses connexions **sans** créer des milliers de threads.

**Important** : **`asyncio` ne parallélise pas le calcul CPU pur** sur plusieurs cœurs — le **GIL** reste ; pour du calcul parallèle CPU, voir **`multiprocessing`** ou **`concurrent.futures.ProcessPoolExecutor`**.

## 1. Première coroutine

```python
import asyncio

async def main():
    print("début")
    await asyncio.sleep(0.1)
    print("fin")

asyncio.run(main())
```

**`asyncio.run`** crée la boucle, exécute **`main()`** jusqu’à la fin et ferme proprement.

## 2. Tâches et `gather`

**`asyncio.create_task(coro)`** planifie une coroutine en **Task** concurrente. **`await asyncio.gather(a(), b())`** lance plusieurs coroutines et attend **toutes** les fins (exceptions regroupées).

## 3. Ne pas bloquer la boucle

Appeler une fonction **bloquante** (`time.sleep`, gros calcul) **dans** une coroutine **bloque toute** la boucle : les autres tâches ne s’exécutent pas. Utilise **`await asyncio.sleep`** ou **`loop.run_in_executor`** pour déléguer au **thread pool**.

## Ressources externes

- **[asyncio — documentation](https://docs.python.org/fr/3/library/asyncio.html)** (FR)
- **[Coroutines and Tasks](https://docs.python.org/3/library/asyncio-task.html)**

## Exercices (20)

### Niveau simple

**Exercice 1** — Programme minimal avec **`asyncio.run(hello())`** où **`hello`** **`await asyncio.sleep(0)`** puis **`print("ok")`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio

async def hello():
    await asyncio.sleep(0)
    print("ok")

asyncio.run(hello())</code></pre>
</div>
</details>

**Exercice 2** — **`await asyncio.gather(sleep(0.1), sleep(0.1))`** et mesure que le temps total est **&lt; 0.2** s (ordre de grandeur). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio, time
async def main():
    t0 = time.perf_counter()
    await asyncio.gather(asyncio.sleep(0.1), asyncio.sleep(0.1))
    print(time.perf_counter() - t0)
asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 3** — Crée **`asyncio.create_task`** sur une coroutine qui compte jusqu’à 3 avec **`await sleep(0)`** entre chaque **`print`**. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio

async def count():
    for i in range(1, 4):
        await asyncio.sleep(0)
        print(i)

async def main():
    t = asyncio.create_task(count())
    await t

asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 4** — Différence entre **`async def`** et fonction normale qui retourne une coroutine ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># async def définit une coroutine ; l'appel retourne un objet coroutine, exécuté par la boucle.</code></pre>
</div>
</details>

**Exercice 5** — Pourquoi **`time.sleep(1)`** dans **`async def`** est une **mauvaise idée** ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Bloque le thread de la boucle d'événements ; toutes les tâches async sont gelées.</code></pre>
</div>
</details>

**Exercice 6** — Utilise **`asyncio.TimeoutError`** conceptuellement avec **`wait_for`** sur une coroutine qui dort trop longtemps. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio

async def lent():
    await asyncio.sleep(10)

async def main():
    try:
        await asyncio.wait_for(lent(), timeout=0.05)
    except asyncio.TimeoutError:
        print("timeout")

asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 7** — Que fait **`asyncio.run`** par rapport à **`loop.run_until_complete`** (niveau utilisateur) ? <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># run est l'API haut niveau recommandée : crée et ferme la boucle proprement.</code></pre>
</div>
</details>

### Niveau intermédiaire

**Exercice 8** — **`asyncio.Semaphore(2)`** pour limiter à **2** appels concurrents simulés. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio

async def work(i, sem):
    async with sem:
        print("start", i)
        await asyncio.sleep(0.05)
        print("end", i)

async def main():
    sem = asyncio.Semaphore(2)
    await asyncio.gather(*(work(i, sem) for i in range(5)))

asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 9** — **`asyncio.Queue`** : producteur qui **`put`**, consommateur qui **`get`**. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio

async def prod(q):
    await q.put(1)
    await q.put(2)

async def cons(q):
    print(await q.get())
    print(await q.get())

async def main():
    q = asyncio.Queue()
    await asyncio.gather(prod(q), cons(q))

asyncio.run(main())</code></pre>
</div>
</details>

**Exercice 10** — **`return_exceptions=True`** dans **`gather`** : comportement. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Les exceptions deviennent des valeurs de retour au lieu de remonter.</code></pre>
</div>
</details>

**Exercice 11** — Démarre un **`asyncio.Server`** TCP minimal (lecture doc) — esquisse. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># async def handle(reader, writer): ... ; asyncio.start_server(handle, host, port) ; serve forever.</code></pre>
</div>
</details>

**Exercice 12** — **`asyncio.shield`** : à quoi sert-il ? <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Protège une tâche d'annulation en cascade ; annulation ne remonte pas directement.</code></pre>
</div>
</details>

**Exercice 13** — **`run_in_executor`** pour appeler **`requests.get`** bloquant — schéma. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># loop = asyncio.get_running_loop(); await loop.run_in_executor(None, requests.get, url)</code></pre>
</div>
</details>

**Exercice 14** — Différence **concurrence** vs **parallélisme** en une phrase. <span class="exo-badge exo-badge--inter">Intermédiaire</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Concurrence : entrelacement ; parallélisme : exécution simultanée sur plusieurs cœurs.</code></pre>
</div>
</details>

### Niveau difficile

**Exercice 15** — Pattern **producer/consumer** avec **`Queue`** et **`sentinel`** pour arrêter. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Mettre None en fin ; consommateur break sur None.</code></pre>
</div>
</details>

**Exercice 16** — **`asyncio.CancelledError`** : quand est-elle levée ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Lorsque la tâche est annulée par task.cancel().</code></pre>
</div>
</details>

**Exercice 17** — Pourquoi **`asyncio.get_event_loop()`** en dehors d’un contexte async est déconseillé en 3.10+ ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Préférer get_running_loop() dans une coroutine pour éviter les boucles ambiguës.</code></pre>
</div>
</details>

**Exercice 18** — **`asyncio.TaskGroup`** (3.11+) : avantage sur **`gather`**. <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Gestion structurée des sous-tâches et annulation en cascade (syntaxe async with).</code></pre>
</div>
</details>

**Exercice 19** — Mesure **wall time** vs **CPU time** pour une coroutine qui fait surtout du **`sleep`** — lequel reflète l’attente I/O ? <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Wall time (time.perf_counter) augmente ; CPU time peu car pas de travail CPU.</code></pre>
</div>
</details>

**Exercice 20** — Quand choisir **`anyio`** / **`trio`** plutôt qu’**`asyncio`** seul ? (réponse courte). <span class="exo-badge exo-badge--hard">Difficile</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Afficher la solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Bibliothèques tierces pour API unifiées, timeouts structurés, nursery patterns — selon écosystème.</code></pre>
</div>
</details>

## Suite du parcours

[Typage statique avancé](/python-av-typing-avance/) : Protocol, generics, Literal.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>asyncio structure la concurrence coopérative autour de l’I/O : une boucle, des await explicites, gather pour paralléliser les attentes. Gardez multiprocessing pour le CPU ; cette leçon prépare le batch du projet Journal CLI.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">asyncio accélère-t-il un calcul CPU intensif en Python ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Non : le GIL reste. asyncio coordonne surtout l’attente I/O.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quelle différence entre await asyncio.sleep et time.sleep ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>asyncio.sleep cède le contrôle ; time.sleep bloque le thread.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quand utiliser gather plutôt que créer des Task à la main ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>gather regroupe plusieurs coroutines et attend qu’elles finissent.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Où placer asyncio.run dans un script ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Une fois au point d’entrée ; utilisez await dans les coroutines.</p></div>
</details>
</div>
</section>

## Amazon (partenaire)

- Python asyncio
