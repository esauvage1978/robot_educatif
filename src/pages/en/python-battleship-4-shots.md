---
layout: ../../layouts/EnPost.astro
title: "Python Battleship (4/6): shots and grid marks"
description: "Apply a shot to the opponent's defense grid, update radar and defense marks, and refuse a second shot on the same square in this Python chapter."
updated: "2 November 2026"
faqSchema:
  - question: "Why two grids (defense and radar)?"
    answer: "The defender sees their hidden # cells. The shooter only sees ?, O, and X on their radar."
  - question: "What if a player types the same square again?"
    answer: "Return \"deja\" or \"case_deja_jouee\" without changing the grid. That is the anti-cheat rule."
heroImage: "/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Python Battleship (4/6): shots and grid marks</strong> — Apply a shot to the opponent's defense grid, update radar and defense marks, and refuse a second shot on the same square in this Python chapter.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp" alt="Python Battleship (4/6): shots and grid marks" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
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

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/programmation/bataille-navale/">Battleship series</a> · Part 4/6</nav>

> **Battleship series (4/6)** — [Series contents](/programmation/bataille-navale/) · [Part 3](/python-bataille-navale-3-placement-bateaux/) · [Part 5](/python-bataille-navale-5-coule-et-victoire/)

You have a **fleet** placed on a defense grid ([part 3](/python-bataille-navale-3-placement-bateaux/)). This article describes what happens when a player **fires** at a square `(row, column)`. If you are new to Python, review [lists and strings](/python-listes-et-chaines/) and [if/else conditions](/en/python-conditions-if-else/) first.

![Radar and defense grids after several shots](/images/illustrations/python-bataille-navale-4-tirs-et-marques.webp)

## 1. Defender’s side: update *my* grid

A reminder of the symbols ([part 1](/en/python-battleship-1-brief/)):

- `#` → `X` when a ship is hit on that square.
- `.` → `o` when the opponent fires into the water (on *your* grid you record the miss).

```python
VIDE = "."
NAVIRE = "#"
TOUCHE = "X"
MANQUE_DEFENSE = "o"

def appliquer_tir_defense(grille_defense, ligne, col):
    cell = grille_defense[ligne][col]
    if cell == NAVIRE:
        grille_defense[ligne][col] = TOUCHE
        return "touche"
    if cell == VIDE:
        grille_defense[ligne][col] = MANQUE_DEFENSE
        return "manque"
    # already played (# should not remain if shots are handled; X or o = a repeat shot)
    return "deja"
```

In a **serious game**, you refuse a shot on a square that is already `X` or `o`: return `"deja"` **before** you change anything, or test the shooter’s radar.

## 2. Attacker’s side: update the radar

The radar does not know the hidden `#` cells: only `?`, `O`, and `X`.

```python
RADAR_INCONNU = "?"
RADAR_MANQUE = "O"
RADAR_TOUCHE = "X"

def appliquer_tir_radar(grille_radar, ligne, col, resultat):
    if grille_radar[ligne][col] != RADAR_INCONNU:
        return False  # square already played on the attacker’s side
    if resultat == "touche":
        grille_radar[ligne][col] = RADAR_TOUCHE
    elif resultat == "manque":
        grille_radar[ligne][col] = RADAR_MANQUE
    else:
        return False
    return True
```

The **defender** announces `touche` / `manque` (and soon `coule` — [part 5](/python-bataille-navale-5-coule-et-victoire/)); the **shooter** updates **their** radar to match.

## 3. A minimal sequence in a `tour` function

```python
def executer_tir(grille_defense_cible, grille_radar_tireur, ligne, col):
    if grille_radar_tireur[ligne][col] != RADAR_INCONNU:
        return "case_deja_jouee"

    etat = grille_defense_cible[ligne][col]
    if etat in (TOUCHE, MANQUE_DEFENSE):
        return "incoherent_defenseur"

    if etat == NAVIRE:
        grille_defense_cible[ligne][col] = TOUCHE
        appliquer_tir_radar(grille_radar_tireur, ligne, col, "touche")
        return "touche"

    grille_defense_cible[ligne][col] = MANQUE_DEFENSE
    appliquer_tir_radar(grille_radar_tireur, ligne, col, "manque")
    return "manque"
```

Adjust this if you prefer **not** to expose the defender’s internal state to the shooter (in a real paper game, the defender answers without showing their grid).

## 4. “Same player shoots again after a hit” (optional)

Classic version: after a **hit**, the same player **shoots again** until they miss. That is a simple condition in your game loop ([part 6](/python-bataille-navale-6-jeu-complet/)): if `executer_tir` returns `touche`, do not switch players.

## Exercises

1. Create two mini **3×3** grids by hand, simulate three shots, and display defense + radar after each shot.
2. Write a function `tir_valide(radar, ligne, col)` that is `True` only when the square is still `?`.
3. Fire **twice** at the same square: your program must refuse it or print a clear message.

## Next

[Part 5 — Detect “sunk” and the end of the game](/python-bataille-navale-5-coule-et-victoire/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Follow the steps in order, test each change, then use the links below to continue without skipping prerequisites.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Who is this tutorial for?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Beginners and improvers working through Python Battleship (4/6): shots and grid marks step by step on Robot Éducatif.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Install everything at once?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — validate each step before moving on.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get help?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Read the linked lessons below or use the question form at the end of the article.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>
