---
layout: ../../layouts/EnPost.astro
title: "Intermediate Python: six lessons"
description: "Modules, virtual environments, pathlib, classes, pytest and regular expressions—six lessons after the beginner path, before large CLI projects."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-inter-modules-imports.webp"
faqSchema:
  - question: "Do I need the beginner lessons first?"
    answer: "Yes. Functions, lists and files are assumed. The beginner course covers them."
  - question: "Where is the project that uses this?"
    answer: "The planner CLI. It uses pathlib, classes, pytest and argparse across six chapters."
  - question: "Must I learn regex?"
    answer: "Chapter 6 is optional for some readers but required before the journal CLI project."
  - question: "How long does the track take?"
    answer: "Roughly two weeks at one lesson per evening with short exercises."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Six <strong>intermediate Python lessons</strong> after the basics: package imports, virtual environments, pathlib, classes, pytest and regular expressions. Complete them before the [planner CLI](/en/python-planner-course/) or any multi-file homework that expects tests and folders.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-inter-modules-imports.webp" alt="Python project structure with modules and imports diagram" width="960" height="540" /></figure>
</section>

1. [Modules and imports](/en/python-intermediate-modules/)
2. [venv and pip](/en/python-intermediate-venv-pip/)
3. [pathlib](/en/python-pathlib/)
4. [Classes](/en/python-intermediate-classes/)
5. [Tests](/en/python-intermediate-tests/)
6. [Regular expressions](/en/python-intermediate-regex/)

Project: [planner CLI](/en/python-planner-course/). After this, [advanced Python](/en/python-advanced-course/). Back to the [beginner path](/en/python-course/).

## Why each lesson exists

**Modules** stop copy-paste across homework files. **venv** keeps school laptops from polluting system Python. **pathlib** is the style used in every project course on this site. **Classes** model real tasks (events, journal entries) without dict soup. **pytest** catches regressions when teachers ask for “one change, nothing else breaks”. **Regex** parses log lines in the advanced journal project.

Skip lesson 2 (<code>venv</code>) only if you enjoy debugging `pip` conflicts on shared school laptops.

## Study rhythm

One lesson per session works well: read, type the snippets, run pytest where introduced. Do not merge lessons 4 and 5—the jump from objects to failing tests is already steep. If classes confuse, build a tiny `Task` class mirroring the todo notebook before opening the planner brief.

## Links to project courses

The [todo notebook](/en/python-todo-course/) only needs lessons 1–3. The planner needs 1–5. The [journal CLI](/en/python-journal-course/) on the advanced path expects regex comfort from lesson 6.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Finish all six lessons, then start the planner CLI.</strong> You avoid rewriting half the planner when imports or tests were never practised.</p>
</section>

## Frequently asked questions

### Do I need the beginner lessons first?

Yes. If loops feel shaky, pause and finish the beginner path.

### Is pathlib redundant with lesson 1?

No. Lesson 1 imports modules; lesson 3 is filesystem paths and `Path.read_text`.

### Which editor?

Any editor is fine; VS Code or Cursor with the Python extension is common in schools.

### Can I skip regex?

Only if you will not read the journal course; even then, lesson 6 is short insurance.