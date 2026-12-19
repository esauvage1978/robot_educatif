---
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (1/6): brief and JSON"
description: "Why JSON fits a console todo notebook, how taches.json stores an id, a title and a done flag, and the five menu actions the later chapters build."
updated: "29 March 2026"
faqSchema:
  - question: "Why store the todo notebook as JSON?"
    answer: "You can open the file in a text editor, edit it by hand, and reuse the same file later in a web or mobile app. Python reads it with the built-in json module."
  - question: "Why does each task have an id instead of a line number?"
    answer: "An id stays put when you delete or reorder tasks. A line number would shift and point at the wrong task. prochain_id hands out the next unused integer."
heroImage: "/images/illustrations/python-carnet-todo-1-cahier-json.webp"
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Why JSON fits a console todo notebook, how taches.json stores an id, a title and a done flag, and the five menu actions the later chapters build.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-1-cahier-json.webp" alt="Python todo notebook (1/6): brief and JSON" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
A **todo notebook** in the console is a program that **adds**, **lists**, **checks off** and **deletes** tasks, and **saves** them to disk so nothing disappears when you close the terminal. **JSON** is readable by a person, widely used, and Python already supports it through the built-in **`json`** module.

The wider path is the [Python course](/programmation/python/).

## 1. Why JSON instead of a binary dump?

- You can **open** the file in a text editor and understand what is inside.
- You can **edit** it by hand when you need to.
- You can reuse it later in a **web app** or a **mobile app** that reads the same file.

## 2. A structure you can start from

File `taches.json`:

```json
{
  "prochain_id": 3,
  "taches": [
    {"id": 1, "titre": "Finish the hangman", "fait": false},
    {"id": 2, "titre": "Groceries", "fait": true}
  ]
}
```

- **`prochain_id`**: an integer used to give each new task a unique **`id`**.
- **`taches`**: a list of **objects** (Python dictionaries) with at least `id`, `titre` and `fait`.

You can add `date_creation` or `priorite` later, as an extension.

## 3. What the menu will do (preview)

1. List the tasks, with a visual checkbox `[ ]` / `[x]`.
2. Add a task (you type the title).
3. Mark a task done or not done (by **id**).
4. Delete a task (by **id**).
5. Quit (the program saves automatically before you leave).

## 4. What you need first

- [Text files](/python-fichiers-texte/) (opening a file, UTF-8).
- [Lists and dictionaries](/python-listes-et-chaines/) — here, mostly **nested dicts**.

## Exercises

1. Write a minimal JSON file by hand with **two** tasks and check it on [jsonlint.com](https://jsonlint.com) (an online checker).
2. Name three **other** serialization formats you know or have heard of (CSV, XML, and so on).
3. Think about this: why does each task have an **`id`** instead of only a line number?

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Key takeaways</h2>
<p class="gt-section-intro">Three checkpoints for this lesson.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Chapter goal</h3><p class="gt-point__text">Run the downloadable script at the bottom before refactoring your copy.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Test early</h3><p class="gt-point__text">Execute after each section and compare terminal output.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Series order</h3><p class="gt-point__text">Keep variable names aligned with the next chapter.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Chapter done</strong> when the script runs cleanly — open the next link in the series.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Why store the todo notebook as JSON?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>You can open the file in a text editor, edit it by hand, and reuse the same file later in a web or mobile app. Python reads it with the built-in json module.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Why does each task have an id instead of a line number?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>An id stays put when you delete or reorder tasks. A line number would shift and point at the wrong task. prochain_id hands out the next unused integer.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">FAQ 3</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>You can open the file in a text editor, edit it by hand, and reuse the same file later in a web or mobile app. Python reads it with the built-in json module.</p></div></details></div></section>



## Next

[Part 2 — Load and save the file with the json module](/en/python-todo-notebook-2-read-write-json/).

## On Amazon

A book search for Python, data and JSON: Check today's price on Amazon.
