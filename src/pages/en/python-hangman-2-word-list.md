---
layout: ../../layouts/EnPost.astro
title: "Hangman in Python (2/6): words from a file"
description: "Read a UTF-8 text file with one word per line, skip every blank line, then pick the secret hangman word at random with random.choice for each game."
updated: "28 March 2026"
faqSchema:
  - question: "Why encoding=\"utf-8\"?"
    answer: "So you can read accented words later. At the start, words without accents mean fewer surprises."
  - question: "Relative path or absolute path?"
    answer: "In class, put mots.txt in the same folder as the script. The files lesson covers how those paths work."
heroImage: "/images/illustrations/python-pendu-2-mots-depuis-fichier.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Hangman in Python (2/6): words from a file</strong> — Read a UTF-8 text file with one word per line, skip every blank line, then pick the secret hangman word at random with random.choice for each game.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-2-mots-depuis-fichier.webp" alt="Hangman in Python (2/6): words from a file" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Things to check before you continue</h2>
<ul>
<li>Read the prerequisites for this lesson</li>
<li>Try a minimal version before the full project</li>
<li>Keep a backup copy of your files</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Check today’s price · updated November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener">mBot on Amazon.com</a> — programmable robot to practice between tutorial sessions.</p>
</article>


Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

You already know how the [mask](/en/python-hangman-1-masked-word/) works. To vary the games, the words come from a **file**: one **line** = one **word** (no spaces). You reuse the file reading from the [files lesson](/python-fichiers-texte/) and the [hangman hub](/programmation/pendu/).

> **Quick answer** — Create `mots.txt` (one word per line), load it as **UTF-8**, drop blank lines, then use `random.choice` to draw the secret word. Sample file: **`/examples/mots-pendu.txt`**.

![Python terminal illustration](/images/illustrations/python-pendu-2-mots-depuis-fichier.webp)

## 1. File format

Example (`mots.txt`):

```text
ROBOT
PYTHON
LISTE
```

- No accents at first, so encoding surprises stay out of the way. You can add `unicodedata` later.
- Blank lines: **skip** them with `strip()` and `if ligne:`.

## 2. Load the list

```python
def charger_mots(chemin):
    with open(chemin, "r", encoding="utf-8") as f:
        lignes = f.read().splitlines()
    mots = [L.strip().upper() for L in lignes if L.strip()]
    if not mots:
        raise ValueError("No words in the file.")
    return mots
```

## 3. Pick a word at random

```python
import random

mots = charger_mots("mots.txt")
secret = random.choice(mots)
```

On this site a small sample file is available as a static file: **`/examples/mots-pendu.txt`**. Locally, copy it into your working folder or adjust the path (see [files](/python-fichiers-texte/) and relative paths).

## 4. Error handling

If the file **does not exist**, you get `FileNotFoundError`. Wrap the call in `try` / `except` ([errors](/python-erreurs-debogage/)) and print a clear message.

## Exercises

1. Count how many words are in your file after loading.
2. Filter out words shorter than **3** letters before `random.choice`.
3. Ask for the file **path** with `input()` at startup.

## Files and hangman FAQ

**Why `encoding="utf-8"`?**  
So you can read accented words later. At the start, words without accents mean fewer surprises.

**Relative path or absolute path?**  
In class, put `mots.txt` in the same folder as the script; see [file paths](/python-fichiers-texte/).

**How does this relate to the todo notebook?**  
Same file logic: [Todo notebook part 1](/en/python-todo-notebook-1-brief-and-json/).

## Next

[Part 3 — Show the mask, the guessed letters, and a simple hangman](/en/python-hangman-3-display/).

## Full script for this chapter

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Hangman — Chapter 2/6: load words from mots_pendu.txt (UTF-8).
Run: python pendu_chapitre_02.py from this folder, or put mots_pendu.txt next to the script.
"""

import random
from pathlib import Path

BASE = Path(__file__).resolve().parent
CHEMIN_MOTS = BASE / "mots_pendu.txt"


def charger_mots(chemin):
    with open(chemin, "r", encoding="utf-8") as f:
        lignes = f.read().splitlines()
    mots = [L.strip().upper() for L in lignes if L.strip()]
    if not mots:
        raise ValueError("No words in the file.")
    return mots


def main():
    try:
        mots = charger_mots(CHEMIN_MOTS)
    except FileNotFoundError:
        print("File not found:", CHEMIN_MOTS)
        print("Copy mots_pendu.txt into the same folder as this script.")
        return
    secret = random.choice(mots)
    print(len(mots), "words loaded. (A real game does not show the secret.)")
    print("Length of the drawn word:", len(secret))


if __name__ == "__main__":
    main()
```

## Download this chapter

**[pendu_chapitre_02.py](/downloads/pendu/pendu_chapitre_02.py)** — also download **[mots_pendu.txt](/downloads/pendu/mots_pendu.txt)** and put both in the same local folder.

## On Amazon

A book search for Python, data and files: Check today's price on Amazon.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through Hangman in Python (2/6): words from a file step by step on Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>
