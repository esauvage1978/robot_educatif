---
layout: ../../layouts/EnPost.astro
title: "Python todo notebook (2/6): read and write JSON"
description: "Todo notebook chapter 2: load and save tasks.json with json.load and json.dump, UTF-8, indent 2, and an empty notebook when the file is missing."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-carnet-todo-2-lire-ecrire-json.webp"
faqSchema:
  - question: "What happens if taches.json does not exist?"
    answer: "charger returns a ready empty notebook: prochain_id set to 1 and an empty taches list."
  - question: "Why pass ensure_ascii=False and indent=2 to json.dump?"
    answer: "ensure_ascii=False keeps accented letters in the file instead of \\u escapes. indent=2 adds line breaks and indentation so a person can read the JSON."
  - question: "How do I handle malformed JSON?"
    answer: "json.load raises JSONDecodeError — wrap in try/except and restart from an empty notebook or show a clear message."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

The **`json`** module converts between **JSON text** and **Python objects** (`dict`, `list`, `str`, `bool`, `int`, `float`, `None`).

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>json.load</strong> reads <code>taches.json</code> in UTF-8; if the file is missing, return an empty structure. <strong>json.dump</strong> saves with <code>ensure_ascii=False</code> and <code>indent=2</code>.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-carnet-todo-2-lire-ecrire-json.webp" alt="Python todo notebook JSON read and write" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="gt-points-title">JSON notebook habits</h2><ul><li><strong>Missing file:</strong> return <code>prochain_id: 1</code> and <code>taches: []</code>—do not crash.</li><li><strong>Dump:</strong> <code>ensure_ascii=False</code> keeps accents; <code>indent=2</code> keeps git diffs readable.</li><li><strong>Corrupt file:</strong> catch <code>JSONDecodeError</code> and restart empty or warn the user.</li></ul></section>

## 1. Load

```python
import json
from pathlib import Path

def charger(chemin: Path):
    if not chemin.exists():
        return {"prochain_id": 1, "taches": []}
    with chemin.open("r", encoding="utf-8") as f:
        return json.load(f)
```

If the file **does not exist**, return an **empty** structure that is ready to use.

## 2. Save

```python
def sauvegarder(chemin: Path, data):
    with chemin.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
```

- **`ensure_ascii=False`**: keeps accented letters in the file instead of `\u` escapes.
- **`indent=2`**: **readable** JSON, with line breaks and indentation.

## 3. Errors you may hit

- **Malformed JSON**: `json.JSONDecodeError`. You can print a message and start again from an empty notebook ([try/except](/python-erreurs-debogage/)).
- A **locked file** or a full disk: rare in an exercise, and still worth remembering.

## 4. pathlib (optional, and cleaner)

`Path("taches.json")` avoids mixing Windows and Unix slashes. `chemin.exists()` says clearly what you are testing. The [pathlib lesson](/en/python-pathlib/) goes further if you want the whole module.

## Exercises

1. Create `test.json` by hand, load it and print `type(data)`.
2. Save a dictionary that contains a **list of numbers**, then open it again.
3. Try an **empty** file: what does `json.load` do? Wrap the call in `try` / `except`.

## Next

[Part 3 — Data model: add a task and increment the id](/en/python-todo-notebook-3-data-model/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Two functions <code>charger</code> and <code>sauvegarder</code> power the whole todo series — test them before adding the menu in chapter 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Missing file?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Return prochain_id 1 and an empty taches list.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ensure_ascii and indent?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Keep accents and human-readable JSON.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Bad JSON?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Catch JSONDecodeError and restart empty.</p></div></details></div></section>
