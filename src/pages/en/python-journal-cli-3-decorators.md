---
layout: ../../layouts/EnPost.astro
title: "CLI journal project (3/6): decorators and metrics"
description: "Time parse_lines and aggregate, log how many lines you saw, and keep __name__ with functools.wraps. Twelve decorator exercises for the journal CLI."
updated: "29 March 2026"
faqSchema:
  - question: "Why not put @timed on the generator function alone?"
    answer: "If the function only returns a generator, the decorator times creation of that generator, not the walk over the lines."
  - question: "What does functools.wraps keep?"
    answer: "It copies __name__ and the docstring onto the wrapper so pytest and help() still show the original function."
heroImage: "/images/illustrations/python-environnement-developpement.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>CLI journal project (3/6): decorators and metrics</strong> — Time parse_lines and aggregate, log how many lines you saw, and keep __name__ with functools.wraps. Twelve decorator exercises for the journal CLI.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-environnement-developpement.webp" alt="CLI journal project (3/6): decorators and metrics" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Things to check before you continue</h2>
<ul>
<li>Read the prerequisites for this lesson</li>
<li>Try a minimal version before the full project</li>
<li>Keep a backup copy of your files</li>
</ul>
</section>


Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

Wrap **`parse_lines`** and **`aggregate`** with a **`@timed`** decorator that records the duration through **`logging.info`** or **`print`** in debug mode. A second decorator, **`@log_calls`**, can count invocations — useful when you want to check that you are not **parsing again** inside a loop by mistake.

Use **`functools.wraps`** so **`__name__`** and the docstring stay intact, and so **`pytest`** and **`help()`** remain readable.

Previous chapter: [parsing with generators](/en/python-journal-cli-2-generators/).

## Exercises (12)

**Exercise 1** — A **`timed`** decorator with **`time.perf_counter`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 2** — Apply **`@timed`** to **`aggregate`** only — why not to the generator **without** consuming it? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># timed on a function that returns a generator measures creation, not the walk.</code></pre>
</div>
</details>

**Exercise 3** — A **`count_lines`** decorator on a generator that **increments** a global **`Counter`** — the trap. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Global state: prefer a class, or a closure with a counter per call.</code></pre>
</div>
</details>

**Exercise 4** — **`logging.basicConfig(level=logging.DEBUG)`** in **`main`** only. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import logging
logging.basicConfig(level=logging.DEBUG)</code></pre>
</div>
</details>

**Exercise 5** — Test: mock **`logging.info`** and check that it is called with **`timed`**. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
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

**Exercise 6** — **`lru_cache`** on **`parse_line`** when the line is **alone** — is it relevant? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Can help when many lines are duplicates; otherwise it costs memory.</code></pre>
</div>
</details>

**Exercise 7** — **`singledispatch`** on the **source** type — file versus stdin. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Two parse_lines implementations, one for Path and one for TextIO.</code></pre>
</div>
</details>

**Exercise 8** — Order of the decorators **`@timed`** and **`@log_calls`** on **`f`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># @timed @log_calls def f → f = timed(log_calls(f)) — log_calls runs first on the call.</code></pre>
</div>
</details>

**Exercise 9** — Avoid **side effects** in decorators: the principle. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">A decorator must not break the signature or the metadata (wraps).</code></pre>
</div>
</details>

**Exercise 10** — A **`contextmanager`** to time a **block** inside **`main`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from contextlib import contextmanager
@contextmanager
def timer(name):
    t0 = time.perf_counter()
    yield
    print(name, time.perf_counter() - t0)</code></pre>
</div>
</details>

**Exercise 11** — **`__wrapped__`** after **`wraps`** — what it is for. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Reach the original decorated function.</code></pre>
</div>
</details>

**Exercise 12** — Document in the **README** the **`--verbose`** flag that turns the decorator logs on. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">--verbose: DEBUG level for parse and aggregate durations.</code></pre>
</div>
</details>

## Next

[asyncio and a batch of files](/en/python-journal-cli-4-asyncio/)

## Amazon

Check today's price on Amazon

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through CLI journal project (3/6): decorators and metrics step by step on Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a>
<a href="/en/python-variables-and-print/"><img src="/images/blog-thumbnails/python-variables-affichage.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Variables and print</h3></a>
<a href="/en/python-errors-and-debugging/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Errors and debugging</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>

