---
layout: ../../layouts/EnPost.astro
title: "CLI journal project (6/6): package, pyproject, and shipping"
description: "Finish pyproject.toml, the journal-stats script entry, the README, tests, and a trial upload to TestPyPI. Twelve exercises before you ship the CLI."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/projet-av-journal-6-package-pyproject.webp"
faqSchema:
  - question: "What does twine check dist/* check?"
    answer: "It checks the long description from the README and the package metadata before you upload."
  - question: "Where should PyPI credentials live?"
    answer: "In ~/.pypirc outside the repository, or in CI secrets. Do not commit them."
  - question: "Why use the src layout for journal-stats?"
    answer: "It prevents importing the package from the repo root by mistake during tests—install editable or build from src/journal_stats."
  - question: "Why upload to TestPyPI first?"
    answer: "It validates metadata and install commands without claiming a real project name on production PyPI."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Chapter 6 ships the journal tool: complete <strong>pyproject.toml</strong>, <code>[project.scripts]</code> entry for <code>journal-stats</code>, README, tests, then <code>python -m build</code> and a <strong>TestPyPI</strong> trial with twine—credentials stay outside git.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="pyproject.toml packaging for journal-stats CLI" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Shipping checklist</h2>
<ul>
<li><strong>Layout:</strong> <code>src/journal_stats/</code> package tree.</li>
<li><strong>Console script:</strong> <code>journal-stats = "journal_stats.cli:main"</code>.</li>
<li><strong>Build:</strong> <code>python -m build</code> → wheel + sdist in <code>dist/</code>.</li>
<li><strong>Checks:</strong> <code>twine check dist/*</code> before upload.</li>
<li><strong>Secrets:</strong> PyPI tokens in CI or <code>~/.pypirc</code>, never in the repo.</li>
</ul>
</section>

## PEP 517 build backends (reference)

| Backend | `build-backend` | Best for |
| --- | --- | --- |
| setuptools | `setuptools.build_meta` | Classic packages, console scripts, src layout |
| hatchling | `hatchling.build` | Short pyproject files, fast wheels |
| flit | `flit_core.buildapi` | Small single-module libraries |
| poetry-core | `poetry.core.masonry.api` | Locked deps and integrated publish |

<div class="rx"><article class="cmp-c v"><div class="brand"><b>PyPA · build</b></div><div><h3 class="pname">python -m build</h3></div><img src="/images/illustrations/projet-av-journal-6-package-pyproject.webp" alt="" width="176" height="176" loading="lazy" decoding="async" data-nozoom /><p>Official wheel + sdist tool. <strong>0 €</strong> (open source) — price check 19 December 2026.</p><div class="cmp-foot"><a class="cta v sm" href="/go/az-fr-1d10774f85/" target="_blank" rel="nofollow sponsored noopener">See Python gear on Amazon</a></div></article></div>

Finish **`pyproject.toml`**: a **`[project]`** table with **`name = "journal-stats"`** (change the name if it is already taken on PyPI), **`version`**, **`requires-python`**, **`dependencies`**, and **`[project.scripts]`** so **`journal-stats = "journal_stats.cli:main"`**. Use a **`src/journal_stats/`** tree for the **src layout**.

**`python -m build`** produces a wheel and an sdist; **`twine upload dist/*`** sends them to **TestPyPI** for a trial. The **README** documents installation, an example **`journal-stats analyze a.log b.log`**, the **`--async` / `--no-async`** options, and **`--json`** for machine-readable output.

The packaging lesson is [pyproject.toml](/en/python-packaging-pyproject/). Project hub: [advanced Python journal CLI](/programmation/projet-python-avance-journal/).

## Exercises (12)

**Exercise 1** — A **`[project.scripts]`** table for **`journal-stats`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.scripts]
journal-stats = "journal_stats.cli:main"</code></pre>
</div>
</details>

**Exercise 2** — **`packages = { find = {} }`** under **`[tool.setuptools]`** with **`where = ["src"]`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[tool.setuptools.packages.find]
where = ["src"]</code></pre>
</div>
</details>

**Exercise 3** — **`pip install -e .`** then **`journal-stats --help`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">.venv\Scripts\activate ; pip install -e . ; journal-stats --help</code></pre>
</div>
</details>

**Exercise 4** — **`[project.optional-dependencies]`**: a **`dev`** extra with **`mypy`**, **`pytest`**, and **`ruff`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.optional-dependencies]
dev = ["mypy>=1.8", "pytest>=8", "ruff>=0.3"]</code></pre>
</div>
</details>

**Exercise 5** — **`python -m build`** needs the **`build`** package. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">pip install build</code></pre>
</div>
</details>

**Exercise 6** — **`twine check dist/*`** — what it does. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Checks the README long description and the metadata.</code></pre>
</div>
</details>

**Exercise 7** — **`[project.urls]`** for Home and Repository. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-toml">[project.urls]
Homepage = "https://example.org"
Repository = "https://github.com/..."</code></pre>
</div>
</details>

**Exercise 8** — Do not publish **secrets** from `.pypirc` — where do you store them? <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">~/.pypirc outside the repo; CI secret tokens.</code></pre>
</div>
</details>

**Exercise 9** — **`uvx`** or **`pipx install`** for an **isolated CLI** — the advantage. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">One environment per tool, without polluting the system Python.</code></pre>
</div>
</details>

**Exercise 10** — A **`CHANGELOG.md`** — the first **0.1.0** entry. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-markdown">## 0.1.0
- Multi-file analysis, stats by level, optional JSON output.</code></pre>
</div>
</details>

**Exercise 11** — Compare this project with the **planner project** — a skill that is new here. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">A personal answer — asyncio, strict typing, packaging.</code></pre>
</div>
</details>

**Exercise 12** — Keep going toward **open-source contributions** — a suggestion. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Pick a good first issue on a typed Python project.</code></pre>
</div>
</details>

## Wrap-up

You now have the **through-line** for a complete **log tool**: **generators**, **decorators**, **asyncio** plus an executor, **typing**, and a **package**. Adapt the line format to your real files.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Install your wheel locally with <code>pip install dist/*.whl</code> and run <code>journal-stats --help</code> before any real PyPI upload—if TestPyPI accepts the metadata, you have a portfolio-ready CLI, not only homework scripts.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>What does twine check do?</summary><p>Validates README rendering and package metadata before upload.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Where do PyPI tokens go?</summary><p>CI secrets or <code>~/.pypirc</code>—never commit them.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Why src layout?</summary><p>Forces installing the package so imports match what users get from pip.</p></details>
<details class="gt-fold gt-fold--faq"><summary>TestPyPI first?</summary><p>Yes—exercises a full publish flow without squatting a production name.</p></details>
</section>

## Amazon

Check today's price on Amazon
