---
title: "Puissance 4 en Python (6/6) — jeu complet et IA aléatoire"
description: "Console, menu deux humains ou vs IA ; script final telechargeable ; pistes d'extension."
pubDate: 2026-03-29
updatedDate: "2026-11-02"
heroImage: "../../../public/images/illustrations/python-puissance-4-6-jeu-complet.webp"
series: Puissance 4
seriesOrder: 6
tags: ["Python", "Programmation", "Projet"]
relatedLinks:
  - title: "Partie 5 — match nul"
    href: "/python-puissance-4-5-match-nul/"
  - title: "Sommaire — Puissance 4"
    href: "/programmation/puissance-4/"
categories:
  - "Python"
  - "Programmation"
  - "Puissance 4"
  - "Projet"
faqSchema:
  - question: "IA forte ?"
    answer: "Non — colonne aléatoire ; Minimax serait un bonus."
  - question: "Messages en français ?"
    answer: "Oui dans le fichier téléchargeable, volontairement."
  - question: "Besoin des chapitres 1–5 ?"
    answer: "Recommandé pour comprendre ; le ch. 6 regroupe tout."

---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La réponse en 30 secondes</h2>
<p><code>puissance4_chapitre_06.py</code> : menu deux joueurs ou <strong>humain vs IA aléatoire</strong>, détection victoire et nul, touche <code>q</code> pour quitter.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-6-jeu-complet.webp" alt="python-puissance-4-6-jeu-complet" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points">
<h2 id="points">Points clés à retenir</h2>
<ul>
<li><strong>Menu</strong> 1 = deux humains, 2 = vs IA.</li>
<li><strong>IA</strong> : random.choice sur colonnes jouables.</li>
<li><strong>Boucle</strong> : coup → victoire → nul → tour suivant.</li>
<li><strong>q</strong> pour abandonner proprement.</li>
</ul>
</section>
Ce dernier chapitre ajoute un **menu** (`1` = deux humains, `2` = toi contre une **IA** qui choisit une colonne jouable au **hasard**), et la possibilité de quitter avec **`q`** pendant ta partie.

> **Série Puissance 4 (6/6)** — [Sommaire](/programmation/puissance-4/) · [Partie 5 — match nul](/python-puissance-4-5-match-nul/) · [Partie 1 — grille](/python-puissance-4-1-cahier-grille/)

<nav class="breadcrumb" aria-label="Fil d'Ariane"><a href="/programmation/puissance-4/">Série Puissance 4</a></nav>

![Terminal après le chapitre 6 : menu 1 deux humains ou 2 contre l’IA, choix 2, colonne 4, l’IA joue aussi la colonne 4.](/images/lot10/puissance4-ch6-terminal-session.webp)

*Sortie de `puissance4_chapitre_06.py` : le joueur pose un X en colonne 4, l’IA aléatoire répond par un O dans la même colonne.*

## 0. Aperçu du rendu console

Voici le type de sortie attendu en terminal (grille numérotée + symboles `.`, `X`, `O`) :

```
  1 2 3 4 5 6 7
  . . . . . . .
  . . . . . . .
  . . . X . . .
  . . O X . . .
  . O O X . . .
  O X X O . . .
Joueur 1 (X), colonne (1-7 ou q) ?
```

## 1. Rappel : boucle complète deux humains

Voir le [chapitre 5](/python-puissance-4-5-match-nul/) : la fonction `partie_deux_humains()` gère victoire, match nul et colonnes pleines.

## 2. IA aléatoire

```python
import random

def choix_ia(grille):
    jouables = [c for c in range(COLONNES) if colonne_jouable(grille, c)]
    return random.choice(jouables)
```

L’IA joue les `O` (`J2`) ; toi les `X` (`J1`). Après son coup, affiche la colonne choisie pour que tu voies ce qui se passe.

### Script complet à l’issue de cette partie

Combine `partie_deux_humains()` (version avec `q` pour abandon) et `partie_vs_ia()` + `main()` comme dans le fichier ci-dessous.

## 3. Script complet du chapitre (jeu final)

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 6/6 : menu, deux humains ou Humain (X) vs IA aleatoire (O).
Lancer : python puissance4_chapitre_06.py
"""

import random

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


def grille_pleine(grille):
    return all(grille[0][c] != VIDE for c in range(COLONNES))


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
        raw = input(f"Colonne (1-{COLONNES}) ou q pour quitter ? ").strip().lower()
        if raw == "q":
            return None
        try:
            c = int(raw)
        except ValueError:
            print("Entre un nombre entier.")
            continue
        if 1 <= c <= COLONNES:
            return c - 1
        print("Hors plage.")


def choix_ia(grille):
    jouables = [c for c in range(COLONNES) if colonne_jouable(grille, c)]
    return random.choice(jouables)


def sym(joueur):
    return "X" if joueur == J1 else "O"


def partie_deux_humains():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        print(f"Joueur {sym(joueur)}")
        col = demander_colonne()
        if col is None:
            print("Partie abandonnee.")
            return
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            print(f"Joueur {sym(joueur)} a gagne !")
            return
        if grille_pleine(grille):
            afficher_grille(grille)
            print("Match nul.")
            return
        joueur = J2 if joueur == J1 else J1


def partie_vs_ia():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        if joueur == J1:
            print("Toi = X")
            col = demander_colonne()
            if col is None:
                print("Abandon.")
                return
        else:
            col = choix_ia(grille)
            print(f"IA (O) joue la colonne {col + 1}")
        if not jouer_colonne(grille, col, joueur):
            if joueur == J1:
                print("Colonne pleine.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            if joueur == J1:
                print("Tu as gagne !")
            else:
                print("L'IA a gagne.")
            return
        if grille_pleine(grille):
            afficher_grille(grille)
            print("Match nul.")
            return
        joueur = J2 if joueur == J1 else J1


def main():
    print("1 = Deux humains   2 = Toi (X) contre IA (O)")
    choix = input("Ton choix ? ").strip()
    if choix == "2":
        partie_vs_ia()
    else:
        partie_deux_humains()


if __name__ == "__main__":
    main()
```

## Extensions

- IA qui **bloque** un alignement adverse de 3, ou complète ses 3 pions.
- **Undo** avec une pile des derniers coups.
- [Sommaire Puissance 4](/programmation/puissance-4/) — autre série : [Carnet Todo](/programmation/carnet-todo/).

## Télécharger ce chapitre

**[puissance4_chapitre_06.py](/downloads/puissance4/puissance4_chapitre_06.py)**
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Notre conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Jouez une partie mode 2 jusqu’à victoire : vous validez toute la série Puissance 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Questions fréquentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">IA forte ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Non — colonne aléatoire ; Minimax serait un bonus.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Messages en français ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Oui dans le fichier téléchargeable, volontairement.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Besoin des chapitres 1–5 ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Recommandé pour comprendre ; le ch. 6 regroupe tout.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

