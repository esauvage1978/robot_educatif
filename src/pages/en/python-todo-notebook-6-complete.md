---
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (6/6): the complete project"
description: "Todo notebook finale: main(), default taches.json or CLI path, checklist and extensions — priority, ISO due dates and CSV export after the six-chapter series."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-carnet-todo-6-projet-complet.webp"
faqSchema:
  - question: "How do you choose which JSON file to open?"
    answer: "main uses the first command-line argument when you pass one. Otherwise it uses Path(\"taches.json\")."
  - question: "What can you add after the basic notebook works?"
    answer: "A priority from 1 to 3, an ISO due date such as 2026-04-01, and a CSV export with one row per task. Syncing to another device is left for later."
  - question: "Should saves run in a finally block?"
    answer: "If you already save on every menu action, finally only confirms; otherwise it guarantees the last state is written."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Last step of the <strong>todo notebook</strong>: a <code>main()</code>, default <code>taches.json</code> (or CLI path), menu loop plus save, then extensions (priority, dates, CSV).</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-6-projet-complet.webp" alt="Complete Python todo notebook project" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="gt-points-title">Ship checklist</h2><ul><li><strong>Path:</strong> <code>sys.argv[1]</code> or default <code>taches.json</code> via <code>pathlib.Path</code>.</li><li><strong>UTF-8</strong> on load and dump; <code>ensure_ascii=False</code>.</li><li><strong>finally:</strong> optional if you already save after each menu action.</li><li><strong>One extension:</strong> priority 1–3, ISO due date, or CSV export—not all three at once.</li></ul></section>

## 1. Entry point

```python
import json
import sys
from pathlib import Path

def main():
    chemin = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("taches.json")
    data = charger_securise(chemin)
    try:
        boucle(data, chemin)
    finally:
        sauvegarder(chemin, data)
        print("Goodbye — data saved.")

if __name__ == "__main__":
    main()
```

Adjust this to match your save strategy. If you already save **on every** action, `finally` can only confirm the last version, or you can remove it.

Do not forget `import json` in the file that defines `charger_securise`.

## 2. A file layout you can use

- `todo.py` — everything in one file while you are starting
- or a `todo/` folder with `storage.py`, `model.py` and `cli.py`

## 3. Checklist

- [ ] UTF-8 everywhere.
- [ ] `ensure_ascii=False` when you dump.
- [ ] Unique ids, and a `prochain_id` that still matches them.
- [ ] Errors from `int(input)` are handled.
- [ ] A message when the file is created on the first run.

## 4. Extensions

- **Priority**: `1` to `3` on each task, and sort when you display the list.
- **Due date**: an ISO string such as `2026-04-01`. You do not need a date module at first.
- **CSV export**: one line per task, so a spreadsheet can open it.
- **Sync**: out of scope for a first project. JSON still makes a later API easier.

[Todo notebook contents](/programmation/carnet-todo/) — other series: [Hangman](/programmation/pendu/), [Connect Four](/en/connect-four-python/), [Battleship](/programmation/bataille-navale/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Run the checklist, then pick <strong>one</strong> extension (priority or CSV) — a finished CLI beats half-implemented sync code.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Which JSON file?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>First CLI arg or default taches.json.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">After it works?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Priority 1–3, ISO dates, CSV rows.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">finally block?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Optional if you save on every action.</p></div></details></div></section>
