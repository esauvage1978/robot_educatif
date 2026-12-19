---
heroImage: "/images/illustrations/projet-av-journal-1-architecture.webp"
layout: ../../layouts/EnPost.astro
title: "CLI journal project (1/6): architecture and scope"
description: "A CLI that reads log files line by line. This chapter sets the parser, stats, and CLI modules, the line format, memory limits, and what done looks like."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
faqSchema:
  - question: "Why an Iterator instead of a list for a 1 GB log?"
    answer: "An iterator keeps memory roughly constant and processes the file as a stream. A list would hold every line in memory at once."
  - question: "Where does a date-range filter belong?"
    answer: "In the parser, or in a generator derived from it, so stats already receives filtered lines."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>journal-stats</strong> splits <code>parser</code> → <code>stats</code> → <code>cli</code>: stream lines with an <code>Iterator</code>, aggregate counts, expose argparse—twelve exercises set scope before code.</p>
</div><div class="ans-i"><img src="/images/illustrations/projet-av-journal-1-architecture.webp" alt="python-journal-cli-1-architecture.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Architecture spec</h2><ul><li><strong>Line format:</strong> <code>YYYY-MM-DD HH:MM:SS LEVEL message</code> (see exercise 1).</li><li><strong>Memory:</strong> <code>Iterator[LogLine]</code>—never <code>read().splitlines()</code> on gigabyte logs.</li><li><strong>Modules:</strong> <code>parser.py</code>, <code>stats.py</code>, <code>cli.py</code>; packaging in part 6.</li><li><strong>Filter dates</strong> inside parser/generator, not in <code>print</code> debugging.</li><li><strong>Hub:</strong> <a href="/programmation/projet-python-avance-journal/">journal CLI course</a>.</li></ul></section>

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

The **`journal-stats`** tool (the tutorial's made-up name) reads one or more **text files** in a **log-like** format: one line per event, an optional timestamp prefix **`YYYY-MM-DD HH:MM:SS`**, and a level such as **`INFO`** or **`ERROR`**. The program produces **statistics**: line counts by level, the top messages, and errors by hour. The architecture splits **`parser`** (a generator of lines / records), **`stats`** (aggregation), **`cli`** (arguments, **several files**), and optionally **`io_async`** (a sketch of concurrent reading).

Project hub: [advanced Python journal CLI](/programmation/projet-python-avance-journal/).

## Planned modules

- **`journal_stats/parser.py`**: `parse_lines(path) -> Iterator[LogLine]`
- **`journal_stats/stats.py`**: `aggregate(lines: Iterable[LogLine]) -> Report`
- **`journal_stats/cli.py`**: `main()` with argparse
- **`pyproject.toml`**: the entry point (part 6)

## Exercises (12)

**Exercise 1** — Define the **minimum format** of an accepted line (regex or split). <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">2026-03-29 14:00:00 INFO free-form message</code></pre>
</div>
</details>

**Exercise 2** — Why an **`Iterator`** rather than a **`list`** when reading a **1 GB** file? <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Constant memory; stream processing.</code></pre>
</div>
</details>

**Exercise 3** — Name **two** risks if everything lives in **`cli.py`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Hard to test; no reuse; layers mixed together.</code></pre>
</div>
</details>

**Exercise 4** — **`TypedDict`** or **`dataclass`** for **`LogLine`** — the advantage of each. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">dataclass: methods and validation; TypedDict: a JSON-like dict.</code></pre>
</div>
</details>

**Exercise 5** — A text **UML** sketch: **`cli` → `stats` → `parser`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">cli calls stats.aggregate(parser.parse(path))</code></pre>
</div>
</details>

**Exercise 6** — A **performance** criterion: process **100 MB** without using **more than 500 MB** of RAM — what strategy? <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Iterate line by line; integer counters; do not keep a list of every line.</code></pre>
</div>
</details>

**Exercise 7** — **Binary files** are out of scope — how do you document that? <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">README: UTF-8 text only; error if decoding fails.</code></pre>
</div>
</details>

**Exercise 8** — The tool's own **logging** versus analyzing logs — a mix-up to avoid. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Use logging for debug; stdout for the user report.</code></pre>
</div>
</details>

**Exercise 9** — **Extension**: filter by **date range** — where in the architecture? <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">In the parser or a derived generator; stats already receives filtered lines.</code></pre>
</div>
</details>

**Exercise 10** — An empty **`__init__.py`** is enough for a **package** — when do you use **`__all__`**? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># from pkg import * — avoid it; __all__ limits what is exposed.</code></pre>
</div>
</details>

**Exercise 11** — **Compatibility** with Python **3.10+**: which typing feature should you use? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">X | None, list[str], ParamSpec if you need it.</code></pre>
</div>
</details>

**Exercise 12** — **Definition of Done** for part 1. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Tree created; line format documented; README with the goals.</code></pre>
</div>
</details>

## Next

[Parsing with generators](/en/python-journal-cli-2-generators/)

## Amazon

Check today's price on Amazon
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Freeze the module layout before writing parse_lines in chapter 2.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Why an Iterator instead of a list for a 1 GB log?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>An iterator keeps memory roughly constant and processes the file as a stream. A list would hold every line in memory at once.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where does a date-range filter belong?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>In the parser, or in a generator derived from it, so stats already receives filtered lines.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

