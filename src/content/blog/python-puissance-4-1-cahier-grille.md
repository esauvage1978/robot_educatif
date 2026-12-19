---
title: "Puissance 4 en Python (1/6) — cahier des charges et grille"
description: "Puissance 4 en Python (1/6) : grille 6×7, constantes, nouvelle_grille et grille_pleine — script console téléchargeable, identique au chapitre."
pubDate: 2026-03-29
updatedDate: "2026-11-02"
heroImage: "../../assets/lot10/puissance4-ch1-terminal-output.webp"
faqSchema:
  - question: "Quelles dimensions pour la grille Puissance 4 en console ?"
    answer: "6 lignes et 7 colonnes : le standard du jeu ; les jetons tombent par gravité dans chaque colonne."
  - question: "Que doit contenir nouvelle_grille() au chapitre 1 ?"
    answer: "Une liste de 6 lignes, chaque ligne 7 cases vides avant tout coup joué."
  - question: "À quoi sert grille_pleine() dès le premier script ?"
    answer: "Elle retourne True quand aucune case vide ne reste — base du match nul au chapitre 5."
  - question: "Faut-il déjà détecter quatre alignés dans le chapitre 1 ?"
    answer: "Non : ce chapitre pose constantes et structure ; la victoire arrive au chapitre 4."
series: Puissance 4
seriesOrder: 1
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Parcours Python"
    href: "/programmation/python/"
  - title: "Partie 2 — affichage et gravité"
    href: "/python-puissance-4-2-affichage-gravite/"
categories:
  - "Python"
  - "Programmation"
  - "Puissance 4"
  - "Projet"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="gt-answer-title">La réponse en 30 secondes</h2>
<p>On initialise le <strong>Puissance 4</strong> console : grille <strong>6×7</strong>, <strong>nouvelle_grille()</strong> et <strong>grille_pleine()</strong> — le script du chapitre 1 pose les fondations sans jouer encore.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/python-puissance-4-1-cahier-grille.webp" alt="Puissance 4 Python — grille 6×7" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Les points à vérifier avant de coder</h2>
<p class="gt-section-intro">Série Puissance 4 (1/6) : quatre constantes à figer.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prérequis</h3><p class="gt-point__text">Listes 2D et boucles for du parcours Python.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Index</h3><p class="gt-point__text">Convention ligne 0 haut ou bas : gardez-la sur six chapitres.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Symboles</h3><p class="gt-point__text">Deux jetons X/O et une case vide lisible.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Téléchargement</h3><p class="gt-point__text">Comparez au puissance4_chapitre_01.py officiel.</p></div>
</div>
</section>

Le **Puissance 4** se joue sur une grille **6 lignes × 7 colonnes** : les jetons tombent dans une colonne jusqu’à la case libre la plus basse. Le premier qui aligne **quatre** pions (horizontal, vertical, diagonal) gagne.

> **Série Puissance 4 (1/6)** — [Sommaire](/programmation/puissance-4/) · suite : [Partie 2 — affichage](/python-puissance-4-2-affichage-gravite/)

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/puissance-4/">Série Puissance 4</a></nav>

Tu travailles dans un **terminal** (PowerShell, invite de commandes, ou terminal intégré de VS Code / Thonny) : tu lances chaque script avec `python nom_du_fichier.py`.

Exemple de grille vide affichée en console :

```
  1 2 3 4 5 6 7
  . . . . . . .
  . . . . . . .
  . . . . . . .
  . . . . . . .
  . . . . . . .
  . . . . . . .
```

![Terminal PowerShell après le script du chapitre 1 : grille 6 × 7 créée, dernière ligne [0, 0, 0, 1, 0, 0, 0], grille pleine False.](/images/lot10/puissance4-ch1-terminal-output.webp)

*Sortie du fichier `puissance4_chapitre_01.py` : le `1` est dans la dernière ligne, colonne 4 (indice 3).*

## 1. Dimensions et symboles internes

- Indices : `ligne` **0** en **haut**, **5** en bas ; `colonne` **0** à gauche, **6** à droite.
- On note **0** = case vide, **1** = joueur 1 (affiché `X` plus tard), **2** = joueur 2 (`O`).

Les constantes **`LIGNES = 6`** et **`COLONNES = 7`** (équivalent ROWS/COLS dans d’autres tutos) ne sont pas là pour décorer : un seul endroit à modifier si vous testez une variante 5×6, des boucles `for _ in range(LIGNES)` lisibles, et des `assert len(g) == LIGNES` qui attrapent une grille mal construite avant le chapitre 2. Le standard **6×7** correspond au plateau physique du Puissance 4 — vos fonctions `jouer_colonne` et `grille_pleine` supposent exactement ces valeurs sur les six chapitres.

### Script complet à l’issue de cette partie

```python
VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7
```

## 2. Créer une grille vide

Une **liste de listes** : chaque **ligne** est une liste de `COLONNES` cases.

### Script complet à l’issue de cette partie

```python
VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]
```

## 3. Grille pleine et démonstration

La partie s’arrête en **match nul** quand la **ligne du haut** n’a plus aucun `0` : aucune colonne n’accepte de nouveau jeton.

### Script complet du chapitre (identique au fichier `.py`)

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 1/6 : constantes, grille 6x7, demo pile dans une colonne.
Lancer : python puissance4_chapitre_01.py
"""

VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]


def grille_pleine(grille):
    """True si la ligne du haut est pleine (plus aucun coup possible)."""
    return all(grille[0][c] != VIDE for c in range(COLONNES))


if __name__ == "__main__":
    g = nouvelle_grille()
    print("Grille", LIGNES, "x", COLONNES, "creee.")
    assert len(g) == LIGNES and len(g[0]) == COLONNES

    # Demo : empiler trois J1 dans la colonne d'indice 3 (colonne 4 pour l'humain)
    col_demo = 3
    for _ in range(3):
        for ligne in range(LIGNES - 1, -1, -1):
            if g[ligne][col_demo] == VIDE:
                g[ligne][col_demo] = J1
                break

    print("Derniere ligne (bas de la grille) :", g[-1])
    print("Grille pleine ?", grille_pleine(g))
    print("OK — passe au chapitre 2 pour l'affichage et jouer_colonne.")
```

## Exercices

1. Vérifie `len(grille) == 6` et `len(grille[0]) == 7` sur une grille neuve.
2. Remplis **à la main** une colonne avec trois `J1` comme dans le script et affiche `g[-1]`.
3. Que retourne `grille_pleine(nouvelle_grille())` ?

## Télécharger ce chapitre

**[puissance4_chapitre_01.py](/downloads/puissance4/puissance4_chapitre_01.py)** — enregistre le fichier, place-le dans un dossier et exécute : `python puissance4_chapitre_01.py`.

## Suite

[Partie 2 — Afficher la grille et faire tomber un jeton](/python-puissance-4-2-affichage-gravite/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Notre conclusion</h2>
<p>Le chapitre 1 ancre dimensions et structure sans se précipiter sur la victoire. Validez LIGNES et COLONNES, puis enchaînez l’affichage en partie 2.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Quelles dimensions pour la grille Puissance 4 en console ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>6 lignes × 7 colonnes avec gravité par colonne.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Que doit contenir nouvelle_grille() au chapitre 1 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Six lignes de sept cases vides.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">À quoi sert grille_pleine() dès le premier script ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Base du match nul au chapitre 5.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Faut-il déjà détecter quatre alignés dans le chapitre 1 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Non : victoire au chapitre 4.</p></div>
</details>
</div>
</section>
