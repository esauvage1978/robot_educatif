---
layout: ../../layouts/EnPost.astro
title: "CLI planner project (4/6): tests with pytest"
description: "tmp_path fixtures, service tests, storage mocks, and coverage of errors such as an empty title or corrupt JSON. Twelve pytest exercises."
updated: "29 March 2026"
faqSchema:
  - question: "Why monkeypatch the current time?"
    answer: "Freezing datetime.now() keeps the test deterministic and avoids flaky failures that depend on the clock."
  - question: "When should you use xfail?"
    answer: "To document a failure you expect until it is fixed. Do not use it to hide real bugs."
heroImage: "/images/illustrations/python-environnement-developpement.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>CLI planner project (4/6): tests with pytest</strong> — tmp_path fixtures, service tests, storage mocks, and coverage of errors such as an empty title or corrupt JSON. Twelve pytest exercises.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-environnement-developpement.webp" alt="CLI planner project (4/6): tests with pytest" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Things to check before you continue</h2>
<ul>
<li>Read the prerequisites for this lesson</li>
<li>Try a minimal version before the full project</li>
<li>Keep a backup copy of your files</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Check today's price · updated November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener">mBot on Amazon.com</a> — programmable robot to practice coding between pytest sessions.</p>
</article>

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

Tests **isolate** **`AgendaService`** with a **temporary file** per test (`tmp_path`, provided by pytest) or an in-memory **fake** `storage`. Aim for **one assertion per behavior**: a successful add, an empty list, deleting an unknown ID, invalid JSON.

Previous chapter: [domain model](/en/python-planner-cli-3-model/).

## `tests/` layout

- **`test_storage.py`**: round trip, missing file.
- **`test_service.py`**: business rules with controlled data.
- **`test_cli.py`** (optional): **click**'s `CliRunner` if you move to click later. With **argparse**, use `subprocess`, or refactor `main()` so you can inject dependencies.

## Exercises (12)

**Exercise 1** — The command that runs pytest in verbose mode. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pytest -v</code></pre>
</div>
</details>

**Exercise 2** — A pytest fixture that returns an **`AgendaService`** pointing at **`tmp_path / "a.json"`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import pytest

@pytest.fixture
def svc(tmp_path):
    return AgendaService(tmp_path / "a.json")</code></pre>
</div>
</details>

**Exercise 3** — A test with **`pytest.raises(ValueError)`** on an empty title. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">with pytest.raises(ValueError):
    svc.add_event(title=" ", ...)</code></pre>
</div>
</details>

**Exercise 4** — Why **`monkeypatch`** the current time in a deterministic test? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Freeze datetime.now() to avoid flaky tests.</code></pre>
</div>
</details>

**Exercise 5** — Parametrize three cases for **`from_dict`** (ok, missing key, invalid date). <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">@pytest.mark.parametrize("raw,exc", [(good, None), (bad, KeyError)])
def test_from_dict(raw, exc): ...</code></pre>
</div>
</details>

**Exercise 6** — **`coverage run -m pytest`** — what is it for? <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Measure which lines ran; spot branches that were never tested.</code></pre>
</div>
</details>

**Exercise 7** — An integration test: CLI **`add`** then **`list`** with **subprocess** and `tmp_path`. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># subprocess.run([sys.executable, "-m", "agenda_cli", "add", ...], env={**os.environ, "AGENDA_FILE": str(p)})</code></pre>
</div>
</details>

**Exercise 8** — Avoid **order-dependent tests** on UUIDs if you compare **sets** of IDs. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">assert {e.id for e in events} == expected_ids</code></pre>
</div>
</details>

**Exercise 9** — **`xfail`** for a known bug — when do you use it? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Document an expected failure until it is fixed; do not hide real bugs.</code></pre>
</div>
</details>

**Exercise 10** — **`conftest.py`**: its role at the root of the tests. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Fixtures and hooks shared by every test module.</code></pre>
</div>
</details>

**Exercise 11** — Mock **`save_events`** to check that **you do not save** when validation fails. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def save_events(*a, **k):
    raise AssertionError("should not save")
# with mock.patch.object(storage, "save_events", save_events)</code></pre>
</div>
</details>

**Exercise 12** — A checklist before a PR: green tests, **lint**, **format**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pytest ; ruff check ; optionally black --check</code></pre>
</div>
</details>

## Next

[CLI with argparse](/en/python-planner-cli-5-argparse/)

## Amazon

Check today's price on Amazon

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through CLI planner project (4/6): tests with pytest step by step on Robot Éducatif.</p></div></details>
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

