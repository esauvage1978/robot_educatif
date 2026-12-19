---
title: "Puissance 4 en Python (2/6) — affichage et gravité"
description: "Puissance 4 en Python, partie 2 : afficher la grille dans la console, poser un jeton et appliquer la gravité. Script complet à télécharger et à relancer."
pubDate: 2026-03-29
updatedDate: 2026-03-28
heroImage: "../../../public/images/illustrations/python-puissance-4-2-affichage-gravite.webp"
series: Puissance 4
seriesOrder: 2
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 1 — cahier des charges"
    href: "/python-puissance-4-1-cahier-grille/"
  - title: "Partie 3 — coup et alternance"
    href: "/python-puissance-4-3-coup-alternance/"
categories:
  - "Python"
  - "Programmation"
  - "Puissance 4"
  - "Projet"
faqSchema:
  - question: "Pion en haut ?"
    answer: "La boucle part du mauvais sens — parcourez depuis la ligne du bas."
  - question: "Colonne 8 ?"
    answer: "Rejetée par colonne_jouable (hors 0–6)."
  - question: "Script téléchargeable ?"
    answer: "puissance4_chapitre_02.py dans /downloads/puissance4/."

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><code>afficher_grille</code> en ASCII, <code>jouer_colonne</code> pour la gravité : le pion tombe dans la case libre la plus basse.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-2-affichage-gravite.webp" alt="python-puissance-4-2-affichage-gravite" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Points clés à retenir</h2>
<ul>
<li><strong>SYM</strong> pour . X O.</li>
<li><strong>Colonnes 1–7</strong> affichées, indices 0–6 en code.</li>
<li><strong>colonne_jouable</strong> refuse colonne pleine.</li>
<li><strong>False</strong> si chute impossible — garde le joueur en partie 3.</li>
</ul>
</section>
Tu reprends la grille du [chapitre 1](/python-puissance-4-1-cahier-grille/). Ce chapitre ajoute l’**affichage** lisible dans le terminal et la fonction **`jouer_colonne`** : le pion tombe à la **plus basse** case libre de la colonne.

## 1. Affichage ASCII

Le joueur lit les colonnes **1 à 7** ; en interne on utilise les indices **0 à 6**. Le dictionnaire `SYM` associe chaque valeur à un caractère.

### Script complet à l’issue de cette partie

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-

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
```

## 2. Gravité : jouer dans une colonne

On parcourt les lignes **de bas en haut** (`range(LIGNES - 1, -1, -1)`) et on place le jeton dans la première case encore `VIDE`. Si `grille[0][col]` est pleine, la colonne refuse tout nouveau pion.

### Script complet à l’issue de cette partie

Même fichier que ci-dessus, plus :

```python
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
```

## 3. Script complet du chapitre (démonstration)

Le bloc suivant est **identique** au fichier téléchargeable : trois coups dans la colonne 4 (indice 3), puis affichage.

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

## Exercices

1. Ajoute un quatrième coup dans la même colonne et réaffiche la grille.
2. Écris `hauteur_colonne(grille, col)` : nombre de cases non vides dans cette colonne.
3. Que se passe-t-il si on appelle `jouer_colonne` **8 fois** dans la même colonne ?

## Télécharger ce chapitre

**[puissance4_chapitre_02.py](/downloads/puissance4/puissance4_chapitre_02.py)**

## Suite

[Partie 3 — Alterner les joueurs et lire une colonne valide](/python-puissance-4-3-coup-alternance/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Exécutez puissance4_chapitre_02.py : trois pions empilés en colonne 4 confirment gravité et affichage.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pion en haut ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>La boucle part du mauvais sens — parcourez depuis la ligne du bas.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Colonne 8 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Rejetée par colonne_jouable (hors 0–6).</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Script téléchargeable ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_02.py dans /downloads/puissance4/.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

