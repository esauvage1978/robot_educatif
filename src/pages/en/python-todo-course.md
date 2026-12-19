---
layout: ../../layouts/EnPost.astro
title: "A todo notebook in Python, six chapters"
description: "Store tasks as JSON: brief, read and write files, data model, CLI menu, persistence and the finished notebook—six linked chapters for beginners."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-carnet-todo-1-cahier-json.webp"
faqSchema:
  - question: "Which file format does the notebook use?"
    answer: "JSON. Chapter 1 sets the shape of a task. Chapter 2 reads and writes the file."
  - question: "When is the file saved?"
    answer: "Chapter 5. The menu in chapter 4 changes the list in memory only."
  - question: "Do I need the beginner course first?"
    answer: "Yes—functions, lists and files from the main Python path are assumed."
  - question: "Is there a graphical interface?"
    answer: "No. The project stays in the terminal to focus on data and file handling."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>This hub lists <strong>six chapters</strong> that build a command-line todo notebook in Python: define JSON tasks, load and save them, shape the in-memory model, expose a text menu, handle bad files, then assemble the complete script. Finish them in order—each chapter links to the next.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-carnet-todo-1-cahier-json.webp" alt="Python terminal todo notebook concept with JSON file" width="960" height="540" /></figure>
</section>

You will use [pathlib](/en/python-pathlib/) from chapter 2 onward. The [planner CLI](/en/python-planner-course/) reuses similar patterns for a bigger project.

## Chapter list and skills per step

1. [Brief and JSON](/en/python-todo-notebook-1-brief-and-json/) — fields of a task, why JSON fits disk storage.
2. [Read and write JSON](/en/python-todo-notebook-2-read-write-json/) — open, parse, serialize, pretty-print.
3. [The data model](/en/python-todo-notebook-3-data-model/) — lists of dicts, validation, stable keys.
4. [The command-line menu](/en/python-todo-notebook-4-cli-menu/) — add, list, mark done without saving yet.
5. [Saving, and what happens if the file is bad](/en/python-todo-notebook-5-persistence/) — atomic write patterns, corrupt file recovery.
6. [The complete project](/en/python-todo-notebook-6-complete/) — single entry point, tidy structure.

Allow one or two evenings for chapters 1–4, another for 5–6. Keep one `tasks.json` in the project folder so relative paths stay predictable.

## Prerequisites and how this fits the site

Readers should finish the [beginner Python course](/en/python-course/) sections on functions, lists and text files. No classes are required until you choose the planner follow-up. If JSON feels abstract, skim chapter 1 twice—the later code never re-explains key names.

Teachers can use the notebook as a bridge between “print hello” exercises and a graded mini-project: the menu in chapter 4 is easy to demo live; chapter 5 introduces real-world file errors pupils will see at home.

## After the notebook

Students ready for types, tests and packaging should open the [intermediate track](/en/python-intermediate-course/) and the [planner CLI](/en/python-planner-course/). Those reuse pathlib and pytest without repeating the JSON menu mechanics.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Work the six chapters in order and keep one JSON file under version control by chapter 5.</strong> You end with a small CLI tool that is genuinely useful—not a toy script deleted after class.</p>
</section>

## Frequently asked questions

### Which file format does the notebook use?

JSON, as fixed in chapter 1. CSV is mentioned only as a contrast; the lessons do not implement it.

### When is the file saved?

After chapter 5. Chapter 4 resets on restart—by design, to separate UI from persistence.

### Can I use SQLite instead?

The pedagogy targets JSON files first. SQLite belongs to a later project of your own.

### What Python version?

3.10+ matches the snippets on the site; `pathlib` and f-strings are used throughout.
