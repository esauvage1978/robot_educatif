---
layout: ../../layouts/EnPost.astro
title: "A planner CLI in Python, six chapters"
description: "Intermediate project: brief, pathlib and JSON, classes, pytest, argparse and shipping—a six-chapter CLI planner built after the intermediate lessons."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-inter-pathlib.webp"
faqSchema:
  - question: "What should I know first?"
    answer: "Functions, lists, and reading a text file. The beginner Python course covers those."
  - question: "Which chapter adds the tests?"
    answer: "Chapter 4, with pytest. Earlier chapters are still worth running by hand."
  - question: "Does it replace the todo notebook?"
    answer: "It extends similar ideas with classes, tests and a richer CLI."
  - question: "Is argparse required?"
    answer: "Chapter 5 introduces it so the tool feels like real desktop software."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Six chapters to build a <strong>planner command-line app</strong>: folders and JSON storage, a small domain model, pytest coverage, argparse flags, then packaging notes. It is the capstone of the [intermediate Python course](/en/python-intermediate-course/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-inter-pathlib.webp" alt="Python pathlib and JSON folders for a planner CLI" width="960" height="540" /></figure>
</section>

1. [Brief and folders](/en/python-planner-cli-1-brief/)
2. [Data, pathlib and JSON](/en/python-planner-cli-2-pathlib/)
3. [The model and classes](/en/python-planner-cli-3-model/)
4. [Tests with pytest](/en/python-planner-cli-4-pytest/)
5. [argparse](/en/python-planner-cli-5-argparse/)
6. [Shipping and extensions](/en/python-planner-cli-6-shipping/)

Related lessons: [pathlib](/en/python-pathlib/), [classes](/en/python-intermediate-classes/), [tests](/en/python-intermediate-tests/). The harder follow-up is the [log journal](/en/python-journal-course/).

## Architecture in plain terms

Early chapters keep data in dated JSON files under a `data/` tree—mirroring how desktop apps shard storage without a database yet. The class layer in chapter 3 isolates “what is an event” from printing and parsing. Tests in chapter 4 lock behaviour before argparse multiplies entry points.

Teachers can grade chapter 4 alone if time is short: a green pytest run plus readable model code shows more than a flashy menu with no tests.

## Common student pitfalls

Mixing absolute and relative paths breaks chapter 2 on shared lab machines—standardise on pathlib from the brief. argparse in chapter 5 tempts learners to stuff business logic into `main()`; the brief asks for thin handlers calling the model. Shipping in chapter 6 mentions zip/entry points without requiring PyPI accounts.

## After the planner

The [journal CLI](/en/python-journal-course/) adds asyncio, typing and packaging depth. [Battleship](/en/python-battleship-course/) stays grid-based for learners who want games instead of productivity tools.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Complete the intermediate lessons, then ship the planner chapter by chapter.</strong> You finish with tests and a CLI—artifacts worth showing in a portfolio or science fair README.</p>
</section>

## Frequently asked questions

### What should I know first?

Beginner Python plus intermediate lessons 1–3 minimum before chapter 3 of this project.

### Which chapter adds the tests?

Chapter 4. Run pytest after every model change from then on.

### Can teams pair-program it?

Yes—split model vs CLI after chapter 3, merge before chapter 5.

### Windows or Linux?

pathlib snippets work on both; mind line endings in JSON only if hand-editing files.
