---
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (5/6): persistence"
description: "Save the todo notebook after each change or only on exit, recover from a broken JSON file, and keep an optional backup copy before you overwrite it."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-carnet-todo-5-persistance.webp"
faqSchema:
  - question: "When should a small notebook be saved?"
    answer: "After each change. Extra disk writes are not a problem at this size, and you keep the data if the program stops unexpectedly."
  - question: "What if the JSON file cannot be read?"
    answer: "charger_securise catches JSONDecodeError, tells you, and starts from an empty notebook. Renaming the old file to taches.json.broken keeps the broken copy."
  - question: "Is save-on-exit enough for homework?"
    answer: "Only if you accept losing the last action on a crash. For classroom machines, save after each menu action is simpler."
  - question: "Why copy to taches.json.bak before write?"
    answer: "A backup helps if the process dies mid-write; with tiny files the cost is negligible."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Part 5 wires <strong>persistence</strong>: call <code>sauvegarder</code> after each successful menu action (or only on exit—your choice), wrap mutations with <code>avec_sauvegarde</code>, and use <code>charger_securise</code> to recover from corrupt <code>taches.json</code> with an optional <code>.bak</code> copy.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-carnet-todo-5-persistance.webp" alt="Python todo notebook JSON persistence flow" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Persistence choices</h2>
<ul>
<li><strong>Eager save:</strong> after add, toggle, delete—best for crashes and classrooms.</li>
<li><strong>Exit save:</strong> fewer writes; risk losing the last edit on power loss.</li>
<li><strong>Safe load:</strong> catch <code>JSONDecodeError</code>, start empty, keep <code>.broken</code> rename.</li>
<li><strong>Backup:</strong> <code>shutil.copy2</code> to <code>taches.json.bak</code> before overwrite (optional).</li>
<li><strong>Next:</strong> <a href="/en/python-todo-notebook-6-complete/">part 6 — assemble main()</a>.</li>
</ul>
</section>

Without a **save**, closing the terminal throws the work away. Two common strategies:

1. **On every change**: after an add, a toggle or a delete, call `sauvegarder(chemin, data)`. Simple, and you keep the data if the program crashes.
2. **Only on exit**: fewer writes to disk. You can lose the latest changes if the power cuts out.

For a small notebook, **saving often** is not a problem.

## 1. Wrap the changes

```python
def avec_sauvegarde(chemin, data, fonction, *args):
    ok = fonction(data, *args)
    if ok:
        sauvegarder(chemin, data)
    return ok
```

Or call `sauvegarder` yourself after each menu branch that changes `data`.

## 2. A corrupt file

```python
import json

def charger_securise(chemin):
    try:
        return charger(chemin)
    except json.JSONDecodeError:
        print("Unreadable JSON file — starting empty. Save the old file first if you need it.")
        return {"prochain_id": 1, "taches": []}
```

Renaming `taches.json` to `taches.json.broken` before you overwrite it can help the person using the program.

## 3. A backup copy (optional)

Before you write, copy `taches.json` to `taches.json.bak` with `shutil.copy2`. That helps if the program is interrupted during the write. With small files, that interruption is rare.

## Exercises

1. Print **"saved"** only when `sauvegarder` has succeeded.
2. Add a **read-only** mode: an environment variable, or the argument `python todo.py --dry-run` (show the notebook, do not save).
3. Measure the **size** of the JSON after 100 fake tasks (a test loop).

## Next

[Part 6 — Put the project together: main() and extensions](/en/python-todo-notebook-6-complete/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Default to save-after-each-action for school laptops, then deliberately break <code>taches.json</code> once to prove <code>charger_securise</code> recovers—part 6 only glues the menu; persistence is what makes the notebook trustworthy.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>When to save?</summary><p>After every change for small files—crash-safe and simple for beginners.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Corrupt JSON?</summary><p>Load empty state, warn the user, rename the old file to <code>.broken</code> if they need to inspect it.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Save only on quit?</summary><p>Acceptable at home; risky when someone pulls power mid-session.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Why .bak?</summary><p>One-line backup before overwrite catches rare interrupted writes.</p></details>
</section>

## On Amazon

A book search for Python and JSON data: Check today's price on Amazon.
