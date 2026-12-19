---
layout: ../../layouts/EnPost.astro
title: "Advanced Python: six lessons"
description: "Advanced Python in six lessons: generators, decorators, context managers, asyncio, typing and pyproject packaging — after intermediate Python and the planner."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-av-packaging-pyproject.webp"
faqSchema:
  - question: "Is asyncio the place to start?"
    answer: "No. Read generators and context managers first. asyncio is lesson 4."
  - question: "Which project uses these lessons?"
    answer: "The log journal CLI. Its six chapters follow the same order, and the last one builds the package."
  - question: "Do I need the planner CLI finished?"
    answer: "Strongly recommended — pytest and argparse from the planner reappear with stricter typing and packaging."
  - question: "Which Python version for typing?"
    answer: "3.10+ matches the snippets; mypy is introduced in the journal track."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Six <strong>advanced lessons</strong> — generators, decorators, context managers, asyncio, typing, <code>pyproject.toml</code> packaging — mirrored by the <strong>journal CLI</strong> six-chapter project after intermediate Python and the planner.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-av-packaging-pyproject.webp" alt="Advanced Python packaging course" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

1. [Generators and itertools](/en/python-advanced-generators/)
2. [Decorators](/en/python-advanced-decorators/)
3. [Context managers](/en/python-advanced-context-managers/)
4. [asyncio](/en/python-advanced-asyncio/)
5. [Typing](/en/python-advanced-typing/)
6. [Packaging with pyproject.toml](/en/python-packaging-pyproject/)

Project: [log journal CLI](/en/python-journal-course/). The step before this is [intermediate Python](/en/python-intermediate-course/).

## How to study this hub

Read lesson 1 before touching asyncio — pupils who skip generators often paste `await` without understanding event loops. Lesson 3’s context managers pair naturally with file and network cleanup in the journal CLI. Lesson 6 is short on theory but long on hygiene: keep secrets in environment variables, not in git.

If you are teaching, assign the [planner](/en/python-planner-course/) first; use this hub as parallel reading, then the journal as the graded capstone.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Complete intermediate Python and the planner, then pair each lesson here with the matching journal chapter.</strong> Packaging and typing are the employability slice — worth the slower pace.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Start with asyncio?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — generators and context managers first.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Matching project?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Log journal CLI, six chapters.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Planner required?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Strongly recommended for pytest/argparse habits.</p></div></details></div></section>
