---
title: "Puissance 4 en Python (4/6) — détecter quatre alignés"
description: "Console, compte_direction et victoire ; test automatique + partie avec arret sur gagnant ; .py telechargeable."
pubDate: 2026-03-29
updatedDate: 2026-03-29
heroImage: "../../../public/images/illustrations/python-puissance-4-4-quatre-alignes.webp"
series: Puissance 4
seriesOrder: 4
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Hub Puissance 4 (6 parties)"
    href: "/programmation/puissance-4/"
  - title: "Partie 3 — alternance"
    href: "/python-puissance-4-3-coup-alternance/"
  - title: "Partie 5 — match nul"
    href: "/python-puissance-4-5-match-nul/"
  - title: "Parcours Python"
    href: "/programmation/python/"
categories:
  - "Python"
  - "Programmation"
  - "Puissance 4"
  - "Projet"
faqSchema:
  - question: "Vérifier toute la grille ?"
    answer: "Inutile : seule la dernière case peut créer un alignement."
  - question: "Diagonale montante ?"
    answer: "Incluez les deux pentes (+1,+1) et (+1,-1)."
  - question: "Match nul avant victoire ?"
    answer: "Tester victoire avant remis en partie 6."

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><code>quatre_alignes</code> teste horizontal, vertical et les deux diagonales après chaque coup.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-4-quatre-alignes.webp" alt="python-puissance-4-4-quatre-alignes" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Points clés à retenir</h2>
<ul>
<li><strong>4 directions</strong> depuis la dernière case jouée.</li>
<li><strong>Compteur</strong> de jetons consécutifs du même joueur.</li>
<li><strong>Appel</strong> après jouer_colonne réussi.</li>
<li><strong>Prépare</strong> le match nul partie 5.</li>
</ul>
</section>
On teste les **quatre directions** (horizontal, vertical, deux diagonales) à partir de la **dernière case jouée** : on compte les pions consécutifs du même joueur dans chaque sens sur un axe. Ce chapitre appartient au [projet Puissance 4](/programmation/puissance-4/) (six parties) ; prérequis : [partie 3 — alternance](/python-puissance-4-3-coup-alternance/).

> **Réponse rapide** — Ajoute `compte_direction` puis `victoire` : pour chaque axe, additionne les pions dans les deux sens et soustrais 1 (double compte du dernier pion). Si `total >= 4`, la partie s’arrête.

## 1. Compter dans une direction

### Script complet à l’issue de cette partie

Reprends le chapitre 3 **sans** la fonction `demo_partie_rapide`, et ajoute `ligne_du_dernier_pion` + `compte_direction` :

```python
def ligne_du_dernier_pion(grille, col):
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] != VIDE:
            return ligne
    return -1


def compte_direction(grille, ligne, col, joueur, dl, dc):
    n = 0
    l, c = ligne, col
    while 0 <= l < LIGNES and 0 <= c < COLONNES and grille[l][c] == joueur:
        n += 1
        l += dl
        c += dc
    return n
```

## 2. Victoire sur les quatre axes

Pour chaque paire `(dl, dc)` et `(-dl, -dc)`, la longueur de la ligne est `total = a + b - 1` (le pion central compté deux fois).

### Script complet à l’issue de cette partie

Ajoute :

```python
def victoire(grille, ligne, col, joueur):
    for dl, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]:
        total = (
            compte_direction(grille, ligne, col, joueur, dl, dc)
            + compte_direction(grille, ligne, col, joueur, -dl, -dc)
            - 1
        )
        if total >= 4:
            return True
    return False
```

## 3. Script complet du chapitre

Inclut un **test automatique** (4 `X` horizontaux) puis une **partie** qui s’arrête dès qu’un joueur gagne.

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 4/6 : detection de 4 alignes + partie interactive avec victoire.
Lancer : python puissance4_chapitre_04.py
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


def ligne_du_dernier_pion(grille, col):
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] != VIDE:
            return ligne
    return -1


def compte_direction(grille, ligne, col, joueur, dl, dc):
    n = 0
    l, c = ligne, col
    while 0 <= l < LIGNES and 0 <= c < COLONNES and grille[l][c] == joueur:
        n += 1
        l += dl
        c += dc
    return n


def victoire(grille, ligne, col, joueur):
    for dl, dc in [(0, 1), (1, 0), (1, 1), (1, -1)]:
        total = (
            compte_direction(grille, ligne, col, joueur, dl, dc)
            + compte_direction(grille, ligne, col, joueur, -dl, -dc)
            - 1
        )
        if total >= 4:
            return True
    return False


def demander_colonne():
    while True:
        raw = input(f"Colonne (1-{COLONNES}) ? ").strip()
        try:
            c = int(raw)
        except ValueError:
            print("Entre un nombre entier.")
            continue
        if 1 <= c <= COLONNES:
            return c - 1
        print("Hors plage.")


def sym(joueur):
    return "X" if joueur == J1 else "O"


def test_auto_horizontal():
    g = nouvelle_grille()
    for c in range(4):
        assert jouer_colonne(g, c, J1)
    ligne = ligne_du_dernier_pion(g, 3)
    assert victoire(g, ligne, 3, J1)
    print("Test auto : 4 X en ligne horizontale — OK")


def partie_avec_victoire():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        print(f"Joueur {sym(joueur)}")
        col = demander_colonne()
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            print(f"Joueur {sym(joueur)} a gagne !")
            break
        joueur = J2 if joueur == J1 else J1


if __name__ == "__main__":
    test_auto_horizontal()
    print("\nPartie a deux (Ctrl+C pour arreter) :\n")
    partie_avec_victoire()
```

## Exercices

1. Écris `test_auto_vertical()` : empile 4 `O` dans une même colonne.
2. Vérifie une **diagonale** avec un petit script qui pose les pions manuellement.
3. Que se passe-t-il si `ligne_du_dernier_pion` retourne `-1` ?

## Télécharger ce chapitre

**[puissance4_chapitre_04.py](/downloads/puissance4/puissance4_chapitre_04.py)**

## Suite

[Partie 5 — Match nul, messages et fin de partie](/python-puissance-4-5-match-nul/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Testez une victoire horizontale et une diagonale avant d’enchaîner sur grille_pleine.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Vérifier toute la grille ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Inutile : seule la dernière case peut créer un alignement.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Diagonale montante ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Incluez les deux pentes (+1,+1) et (+1,-1).</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Match nul avant victoire ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Tester victoire avant remis en partie 6.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

