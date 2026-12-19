---
heroImage: "/images/illustrations/python-puissance-4-4-quatre-alignes.webp"
faqSchema:
  - question: "Messaggi in francese?"
    answer: "Sì nel file scaricabile, come il tutorial francese."
  - question: "Download?"
    answer: "puissance4_chapitre_04.py in /downloads/puissance4/."
  - question: "Capitoli precedenti?"
    answer: "Consigliati; il cap. 6 riunisce le funzioni."
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python, capitolo 4: quattro in fila"
description: "Riconoscere una vittoria a partire dall’ultima pedina: orizzontale, verticale e le due diagonali."
updated: "19 dicembre 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><code>quatre_alignes</code> controlla orizzontale, verticale e diagonali.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-4-quatre-alignes.webp" alt="forza-quattro-python-4-quattro-in-fila.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Punti chiave</h2><ul><li><strong>Quattro direzioni</strong> dall’ultima mossa.</li><li><strong>Stesso giocatore</strong> in fila.</li><li><strong>Dopo ogni</strong> mossa valida.</li><li><strong>Pareggio</strong> al cap. 5.</li></ul></section>

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

Dopo una caduta valida si guarda solo la casella appena cambiata. Una vittoria sono quattro pedine di quel giocatore di fila. I quattro assi sono orizzontale, verticale e le due diagonali.

`compte_direction(grille, ligne, col, joueur, dl, dc)` conta le pedine consecutive di `joueur` partendo da `(ligne, col)` con il passo `(dl, dc)`. Si ferma al bordo o a un valore diverso. La casella di partenza conta.

Un asse intero è il conteggio in una direzione più il conteggio nella direzione opposta, meno 1, perché la casella di partenza è stata contata due volte. Se il totale è almeno 4, il giocatore ha vinto. L’opposto di `(dl, dc)` è `(-dl, -dc)`.

Chiama il controllo dopo che `jouer_colonne` ha restituito `True`, e prima di cambiare giocatore. Se cambi prima, festeggi la persona sbagliata.

Il test automatico del capitolo costruisce una riga orizzontale di quattro e si aspetta che `victoire` sia vera. In verticale o in diagonale è la stessa funzione con un altro passo.

## Cosa devi vedere

Il test segnala che la riga orizzontale è riconosciuta. Poi due persone possono giocare. Chi completa quattro ferma la partita. Tre pedine in una colonna non devono fermarla.

## Esercizi

1. Scrivi un test che impila quattro O in una colonna e si aspetta la vittoria.
2. Posiziona quattro pedine a mano su una diagonale e controlla `victoire`.
3. Se la riga dell’ultima pedina è −1, la caduta è fallita. In quel caso non chiamare `victoire`.

## Lo script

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

## Scarica

<strong>[puissance4_chapitre_04.py](/downloads/puissance4/puissance4_chapitre_04.py)</strong>

## Dopo

[Capitolo 5 — il pareggio](/it/forza-quattro-python-5-pareggio/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Messaggi in francese?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sì nel file scaricabile, come il tutorial francese.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Download?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_04.py in /downloads/puissance4/.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Capitoli precedenti?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Consigliati; il cap. 6 riunisce le funzioni.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
