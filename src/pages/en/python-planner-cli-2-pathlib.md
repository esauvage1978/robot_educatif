---
layout: ../../layouts/EnPost.astro
title: "CLI planner project (2/6): data, pathlib, and JSON"
description: "Where the planner file lives, how pathlib.Path reads and writes UTF-8 JSON atomically, and what a missing file returns. Twelve exercises."
updated: "2 November 2026"
faqSchema:
  - question: "Why Path.replace instead of overwriting the file directly?"
    answer: "If the process is killed mid-write, a direct overwrite can leave truncated JSON. Write a temporary file in the same folder, then replace. On the same volume that replacement is atomic."
  - question: "Where should the default file live?"
    answer: "Path.home() / \".agenda\" / \"agenda.json\" fits personal use. ./data/agenda.json makes tests and sharing the repository easier. Document the choice in the README."
heroImage: "/images/illustrations/projet-inter-agenda-2-donnees-pathlib.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>CLI planner project (2/6): data, pathlib, and JSON</strong> — Where the planner file lives, how pathlib.Path reads and writes UTF-8 JSON atomically, and what a missing file returns. Twelve exercises.</p>
</div><div class="ans-i"><img src="/images/illustrations/projet-inter-agenda-2-donnees-pathlib.webp" alt="CLI planner project (2/6): data, pathlib, and JSON" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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
<div class="price">Check today’s price · updated November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener">mBot on Amazon.com</a> — programmable robot to practice between tutorial sessions.</p>
</article>


Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/programmation/projet-python-intermediaire-agenda/">Planner CLI project</a> · Part 2/6 — data and pathlib</nav>

> **Direct answer (November 2026)** — Store events in **`~/.agenda/agenda.json`** with **`pathlib.Path`**, **`encoding="utf-8"`**, and an **atomic write** (a temporary file, then `replace`) so a crash mid-save does not leave corrupt JSON.

After the [brief](/en/python-planner-cli-1-brief/), this chapter isolates the **`storage`** module of the [planner CLI project](/programmation/projet-python-intermediaire-agenda/): paths, and reliable JSON reads and writes. Next up: [part 3 — model and classes](/en/python-planner-cli-3-model/).

The **`storage`** module owns everything that touches the **disk**: where the file is, and how to **read** and **write** it. You use **`pathlib.Path`** to build paths (`Path.home() / ".agenda" / "agenda.json"`) and **`json.load` / `json.dump`** with **`encoding="utf-8"`**. To avoid a **corrupt** file if the process dies mid-write, a simple strategy is to write a **temporary file** in the same directory, then **`Path.replace`** (atomic on the same volume in the usual case).

## The `storage` module contract

- **`load_events(path: Path) -> dict`**: if the file does not exist, return **`{"events": []}`** (or an equivalent structure you document).
- **`save_events(path: Path, data: dict) -> None`**: serialize with **`indent=2`** so a Git diff stays readable.
- Create **parent directories** with **`path.parent.mkdir(parents=True, exist_ok=True)`** before writing.

## Exercises (12)

**Exercise 1** — Write the expression **`Path.home() / ".agenda" / "agenda.json"`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from pathlib import Path
p = Path.home() / ".agenda" / "agenda.json"</code></pre>
</div>
</details>

**Exercise 2** — Load JSON with **`json.loads`** from the string **`'{"events":[]}'`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import json
data = json.loads('{"events":[]}')</code></pre>
</div>
</details>

**Exercise 3** — Why **`ensure_ascii=False`** in **`json.dump`** for French text? <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Keep readable Unicode characters instead of escaping them as \uXXXX.</code></pre>
</div>
</details>

**Exercise 4** — Handle **`JSONDecodeError`** on load: a user message and a non-zero CLI exit (sketch). <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">try:
    ...
except json.JSONDecodeError as e:
    print("Invalid JSON file:", e)
    sys.exit(1)</code></pre>
</div>
</details>

**Exercise 5** — Use **`tempfile.NamedTemporaryFile`** or **`mkstemp`** next to the target file, write, then **`replace`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Write to tmp in the same folder; Path(tmp).replace(target) for atomicity.</code></pre>
</div>
</details>

**Exercise 6** — Test **`load_events`** with pytest **`tmp_path`** and a missing file. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def test_load_missing(tmp_path):
    p = tmp_path / "x.json"
    assert load_events(p) == {"events": []}</code></pre>
</div>
</details>

**Exercise 7** — Difference between **`read_text`** and **`open` + `json.load`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># read_text loads everything as str; json.load expects a file opened in text mode.</code></pre>
</div>
</details>

**Exercise 8** — Check that the loaded root really contains the key **`events`** and that it is a **`list`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">if not isinstance(data.get("events"), list):
    raise ValueError("Invalid format")</code></pre>
</div>
</details>

**Exercise 9** — The environment variable **`AGENDA_FILE`** overrides the default path. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import os
from pathlib import Path
def data_path() -> Path:
    return Path(os.environ.get("AGENDA_FILE", Path.home() / ".agenda" / "agenda.json"))</code></pre>
</div>
</details>

**Exercise 10** — **`Path.resolve()`** before you compare paths — a use case. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Normalize .. and symlinks to tell whether two paths point at the same file.</code></pre>
</div>
</details>

**Exercise 11** — **`chmod`** or permissions: why can a file in **`~/.agenda`** be a problem on a multi-user machine? <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">On a shared machine, plan for mode 600 (Unix) — out of scope for v1, but worth noting.</code></pre>
</div>
</details>

**Exercise 12** — Write a test: save, then reload, and you get the **same** data (deep equality). <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def test_roundtrip(tmp_path):
    d = {"events": [{"id": "1", "title": "A", "start": "2026-01-01T12:00:00", "duration_minutes": None, "note": ""}]}
    p = tmp_path / "a.json"
    save_events(p, d)
    assert load_events(p) == d</code></pre>
</div>
</details>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through CLI planner project (2/6): data, pathlib, and JSON step by step on Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>
