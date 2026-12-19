---
layout: ../../layouts/EnPost.astro
title: "Hangman in Python (3/6): display, letters and ASCII hangman"
description: "Hangman chapter 3: present the masked word, remaining lives, sorted guessed letters and step-by-step ASCII hangman art in the terminal."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/python-pendu-3-affichage-lettres.webp"
faqSchema:
  - question: "How do the ASCII stages line up with remaining lives?"
    answer: "If you start with 7 lives and each mistake costs one, the drawing index is 7 minus vies, from 0 through 6."
  - question: "Why sort the guessed letters before printing them?"
    answer: "A set has no stable order. sorted(essayees) gives the player a readable A-to-Z list."
  - question: "When is the full game loop added?"
    answer: "Chapter 4 wires input and win/lose tests; chapter 3 focuses on display only."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Show the <strong>masked word</strong>, sorted guessed letters and optional <strong>ASCII hangman</strong> stages.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-pendu-3-affichage-lettres.webp" alt="python-hangman-3-display.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Display rules</h2><ul><li><strong>Call <code>afficher_etat</code></strong> before every guess in later chapters.</li><li><strong><code>sorted(essayees)</code></strong> — sets are unordered.</li><li><strong>Drawing index:</strong> <code>erreurs = VIES_MAX - vies</code>, clamp with <code>min(..., len(PENDU_ETAPES)-1)</code>.</li><li><strong>Chapter 4</strong> adds the infinite loop; this file is display-only.</li></ul></section>

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

This chapter is **presentation only**: masked word, lives, guessed letters, and optional **ASCII hangman** stages—no full game loop yet.

## 1. Turn header

```python
def afficher_etat(masque, vies, essayees):
    print("\n" + " ".join(masque))
    print(f"Lives: {vies}")
    print("Letters guessed:", " ".join(sorted(essayees)))
```

`sorted(essayees)` turns the set into a sorted list for display.

## 2. Hangman stages (7 mistakes → 7 drawings)

Store **7** multiline strings in a list `PENDU_ETAPES[0]` … `PENDU_ETAPES[6]`: at stage `k`, print `PENDU_ETAPES[k]` where `k = erreurs` (from 0 to 6). You can start with a minimal drawing:

```python
PENDU_ETAPES = [
    "",
    " O ",
    " O\n | ",
    " O\n/| ",
    " O\n/|\\\n",
    # ... fill in through stage 6
]
```

Each string can use **newline** characters `\n`. Test with `print(etape)`.

## 3. Keeping mistakes and lives in sync

If you start with **7 lives** and one mistake removes 1 life, the drawing to show can be `PENDU_ETAPES[7 - vies]` (indices 0 to 6).

## Exercises

1. Draw the **7 stages by hand** on paper, then turn them into strings.
2. Add a **`===` border** around the game screen to separate turns.
3. Hide the **exact** life count and show only a **bar** `█████░░` (5 blocks out of 7).

## Next

[Part 4 — Main loop and input checks](/en/python-hangman-4-game-loop/).

## Full script for this chapter

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Hangman — Chapter 3/6: display and ASCII hangman (7 stages).
Run: python pendu_chapitre_03.py
"""

import random
from pathlib import Path

BASE = Path(__file__).resolve().parent
CHEMIN_MOTS = BASE / "mots_pendu.txt"

PENDU_ETAPES = [
    "",
    " O ",
    " O\n | ",
    " O\n/| ",
    " O\n/|\\\n",
    " O\n/|\\\n/",
    " O\n/|\\\n/ \\",
]

VIES_MAX = 7


def charger_mots(chemin):
    with open(chemin, "r", encoding="utf-8") as f:
        lignes = f.read().splitlines()
    mots = [L.strip().upper() for L in lignes if L.strip()]
    if not mots:
        raise ValueError("No words in the file.")
    return mots


def afficher_etat(masque, vies, essayees):
    erreurs = VIES_MAX - vies
    etape = min(erreurs, len(PENDU_ETAPES) - 1)
    if PENDU_ETAPES[etape]:
        print(PENDU_ETAPES[etape])
    print("\n" + " ".join(masque))
    print(f"Lives: {vies}")
    print("Letters guessed:", " ".join(sorted(essayees)))


def main():
    try:
        mots = charger_mots(CHEMIN_MOTS)
    except FileNotFoundError:
        print("Put mots_pendu.txt next to the script.")
        return
    secret = random.choice(mots)
    masque = ["_"] * len(secret)
    essayees = set()
    vies = VIES_MAX
    afficher_etat(masque, vies, essayees)
    print("(Demo: one display only — the loop arrives in chapter 4.)")


if __name__ == "__main__":
    main()
```

## Download this chapter

**[pendu_chapitre_03.py](/downloads/pendu/pendu_chapitre_03.py)** — with **[mots_pendu.txt](/downloads/pendu/mots_pendu.txt)** in the same folder.

## On Amazon

A book search for Python exercises: Check today's price on Amazon.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Run pendu_chapitre_03.py once the display is clear before the full loop.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">How do the ASCII stages line up with remaining lives?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>If you start with 7 lives and each mistake costs one, the drawing index is 7 minus vies, from 0 through 6.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Why sort the guessed letters before printing them?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>A set has no stable order. sorted(essayees) gives the player a readable A-to-Z list.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

