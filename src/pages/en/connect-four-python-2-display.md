---
layout: ../../layouts/EnPost.astro
title: "Connect Four in Python, chapter 2: display and gravity"
description: "Connect Four in Python (2/6): print the board with . X O, apply gravity and jouer_colonne — script puissance4_chapitre_02.py to download."
updated: "11 November 2026"
faqSchema:
  - question: "Token on top row?"
    answer: "Loop order wrong — scan from bottom row upward."
  - question: "French messages?"
    answer: "Same script as the French tutorial — intentional."
  - question: "Download?"
    answer: "puissance4_chapitre_02.py under /downloads/puissance4/."
heroImage: "/images/illustrations/python-puissance-4-2-affichage-gravite.webp"

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><code>afficher_grille</code> prints the board; <code>jouer_colonne</code> drops a token to the lowest free cell.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-2-affichage-gravite.webp" alt="connect-four-python-2-display" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Key points</h2>
<ul>
<li><strong>SYM</strong> maps cells to . X O.</li>
<li><strong>Columns 1–7</strong> shown for humans.</li>
<li><strong>colonne_jouable</strong> blocks full columns.</li>
<li><strong>False</strong> on failed drop — same player in ch. 3.</li>
</ul>
</section>

The downloadable script is the same file as on the French page, so its messages stay in French.

Chapter 1 stored the board. This chapter makes it readable and lets a token fall.

`afficher_grille` prints the column numbers 1 to 7, then each row. The dictionary `SYM` turns `0`, `1` and `2` into `.`, `X` and `O`. Humans count columns from 1. The lists still use indexes 0 to 6, so the printed number is the index plus one.

`colonne_jouable` refuses a column that is outside 0–6, and a column whose top cell (`grille[0][col]`) is already taken. If the top is full, there is nowhere left to fall.

`jouer_colonne` walks the rows from the bottom: `range(LIGNES - 1, -1, -1)` is 5, 4, 3, 2, 1, 0. It writes the player’s number into the first empty cell and returns `True`. If no cell is free it returns `False`. A failed drop must not be treated as a move. Chapter 3 uses that `False` to keep the same player.

The demonstration drops three tokens into column index 3: X, then O, then X. On screen that is column 4, stacked from the bottom.

## What you should see

The bottom three cells of column 4 show X, O and X, with X at the bottom. The other cells stay `.`. If a token appears at the top, the loop is running from the top downward.

## Exercises

1. Drop a fourth token in the same column and print the board again.
2. Write `hauteur_colonne(grille, col)`: how many cells in that column are not empty.
3. Call `jouer_colonne` eight times on the same column. The last two calls must return `False`, and the board must not grow.

## The script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 2/6 : affichage ASCII, gravite, jouer_colonne.
Lancer : python puissance4_chapitre_02.py
"""

VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7
SYM = {0: ".", 1: "X", 2: "O"}


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]


def afficher_grille(grille):
    print("  " + " ".join(str(c + 1) for c in range(COLONNES)))
    for ligne in grille:
        print("  " + " ".join(SYM[cell] for cell in ligne))


def colonne_jouable(grille, col):
    return 0 <= col < COLONNES and grille[0][col] == VIDE


def jouer_colonne(grille, col, joueur):
    if not colonne_jouable(grille, col):
        return False
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] == VIDE:
            grille[ligne][col] = joueur
            return True
    return False


if __name__ == "__main__":
    g = nouvelle_grille()
    jouer_colonne(g, 3, J1)
    jouer_colonne(g, 3, J2)
    jouer_colonne(g, 3, J1)
    print("Exemple : trois pions dans la colonne 4 (indice 3)\n")
    afficher_grille(g)
```

## Download

**[puissance4_chapitre_02.py](/downloads/puissance4/puissance4_chapitre_02.py)**

## Next

[Chapter 3 — read a column and take turns](/en/connect-four-python-3-turns/). [Chapter 1](/en/python-connect-four-1-grid-setup/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Run puissance4_chapitre_02.py and stack three tokens in column 4 before chapter 3.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Token on top row?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Loop order wrong — scan from bottom row upward.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">French messages?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Same script as the French tutorial — intentional.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Download?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_02.py under /downloads/puissance4/.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

