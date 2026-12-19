---
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python, capitolo 5: il pareggio"
description: "Chiudere la partita con quattro in fila o con il tavoliere pieno. Controllare la vittoria prima del pareggio."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Prerequisiti?"
    answer: "Python 3.10+ e i capitoli collegati in testa."
  - question: "Quanto tempo?"
    answer: "30–45 minuti per leggere ed eseguire lo script."
  - question: "E dopo?"
    answer: "Seguire il link al capitolo successivo in fondo."
heroImage: "/images/illustrations/python-puissance-4-5-match-nul.webp"
---

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>Vittoria prima del pareggio.</strong> Dopo ogni mossa legale: se c’è quattro in fila, fermatevi; altrimenti se la griglia è piena, dichiarate pareggio; altrimenti cambiate giocatore.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-5-match-nul.webp" alt="Forza Quattro in Python, capitolo 5: il pareggio" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
Una partita finisce in due modi. Qualcuno ha quattro in fila, oppure il tavoliere è pieno e nessuno li ha. Il tavoliere contiene 42 pedine. Se tutte e 42 sono state giocate senza una vittoria, la partita è un pareggio.

L’ordine dei controlli è il senso di questo capitolo. Dopo una caduta riuscita:

1. Se `victoire` è vera, annuncia il giocatore che ha appena mosso e fermati.
2. Altrimenti, se `grille_pleine` è vera, annuncia il pareggio e fermati.
3. Altrimenti cambia giocatore e chiedi un’altra colonna.

Controllare prima il tavoliere pieno trasformerebbe l’ultima mossa vincente in un pareggio. La 42ª pedina può chiudere una riga.

I messaggi nel file sono in francese (`gagne`, `match nul`). La regola qui sopra è ciò che quei messaggi devono rispettare.

## Cosa devi vedere

Completa quattro pedine: compare il messaggio di vittoria e l’avversario non viene più interrogato. Riempi il tavoliere senza quattro in fila: il messaggio di pareggio compare una volta sola.

## Esercizi

1. Conta le mosse e stampane il numero alla fine.
2. Pulisci il terminale tra un turno e l’altro con `os.system("cls")` su Windows o `clear` su macOS e Linux.
3. Chiedi, a partita finita, se si vuole giocare ancora.

## Lo script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 5/6 : match nul si grille pleine, messages clairs.
Lancer : python puissance4_chapitre_05.py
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


def partie_deux_humains():
    grille = nouvelle_grille()
    joueur = J1
    while True:
        afficher_grille(grille)
        print(f"Joueur {sym(joueur)} — a toi.")
        col = demander_colonne()
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine — choisis une autre colonne.")
            continue
        ligne = ligne_du_dernier_pion(grille, col)
        if victoire(grille, ligne, col, joueur):
            afficher_grille(grille)
            print(f"Bravo : le joueur {sym(joueur)} a aligne 4 !")
            return
        if grille_pleine(grille):
            afficher_grille(grille)
            print("Match nul : grille pleine, personne n'a 4 alignes.")
            return
        joueur = J2 if joueur == J1 else J1


if __name__ == "__main__":
    partie_deux_humains()
```

## Scarica

<strong>[puissance4_chapitre_05.py](/downloads/puissance4/puissance4_chapitre_05.py)</strong>

## Dopo

[Capitolo 6 — partita completa e avversario casuale](/it/forza-quattro-python-6-partita-completa/).

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti chiave</h2>

<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Ordine dei test</h3><p class="gt-point__text">Controllate la vittoria prima del pieno — l’ultima pedina può vincere.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">42 caselle</h3><p class="gt-point__text">Griglia piena senza quattro in fila = pareggio.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">File scaricabile</h3><p class="gt-point__text">Lo script .py mantiene i messaggi in francese; la logica è la stessa.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Prerequisiti?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Python 3.10+ e i capitoli collegati in testa.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quanto tempo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>30–45 minuti per leggere ed eseguire lo script.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">E dopo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Seguire il link al capitolo successivo in fondo.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
