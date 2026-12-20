---
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python, capitolo 3: colonne e turni"
description: "Leggere una colonna da 1 a 7, rifiutare un dato sbagliato e cambiare giocatore solo dopo una caduta riuscita."
updated: "19 dicembre 2026"
heroImage: "/images/lot10/puissance4-ch1-terminal-output.webp"
faqSchema:
  - question: "Perché messaggi in francese?"
    answer: "Stesso script della pagina FR — spiegazione qui in italiano."
  - question: "Quando cambia giocatore?"
    answer: "Solo se jouer_colonne restituisce True."
  - question: "Vittoria in questo capitolo?"
    answer: "No — arriva al capitolo 4."
---

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Capitolo <strong>3/6</strong>: colonna 1–7, input non validi respinti, alternanza J1/J2 dopo mossa valida — senza vittoria.</p>
</div><div class="ans-i"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Forza Quattro Python capitolo 3" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Da verificare</h2>
<ul>
<li>4 poi 4: X sotto, O sopra</li>
<li>abc non deve chiudere il programma</li>
<li>Scarica puissance4_chapitre_03.py</li>
</ul>
</section>


Il tavoliere può ricevere una pedina. Questo capitolo chiede a una persona quale colonna usare e alterna X e O. Non sa ancora chi ha vinto. Quel controllo è il capitolo 4.

`demander_colonne` ripete la domanda finché non arriva un intero da 1 a 7. `input` restituisce testo, `int` lo converte. Una parola, una riga vuota o un numero fuori da 1–7 viene rifiutato. La funzione restituisce l’indice, cioè il numero digitato meno uno.

Il ciclo dei turni chiama `jouer_colonne`. Solo un risultato `True` cambia giocatore: `joueur = J2 if joueur == J1 else J1`. Se la colonna è piena, tocca ancora allo stesso giocatore. Cambiare lo stesso regalerebbe un turno all’avversario.

Il capitolo si ferma dopo un numero fisso di mosse, perché non riconosce la vittoria. Non alzare quel limite aspettandoti l’annuncio di un vincitore.

## Cosa devi vedere

Digita `4`, poi di nuovo `4`. La prima pedina è X in fondo alla colonna 4, la seconda è O subito sopra, e la domanda torna al primo giocatore. `abc` non deve far crashare il programma.

## Esercizi

1. Permetti di uscire con `q`: `demander_colonne` restituisce `None` e il ciclo si ferma.
2. Stampa il numero della mossa a ogni turno.
3. Gioca una partita lunga senza messaggio di vittoria. Il messaggio arriva al capitolo 4.

## Lo script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 3/6 : saisie colonne, alternance J1/J2 (sans detection victoire).
Lancer : python puissance4_chapitre_03.py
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


def demo_partie_rapide():
    """Quelques coups en alternance (pas encore de victoire detectee)."""
    grille = nouvelle_grille()
    joueur = J1
    nb_coups = 0
    max_coups = 8
    while nb_coups < max_coups:
        afficher_grille(grille)
        print(f"Tour du joueur {sym(joueur)}")
        col = demander_colonne()
        if not jouer_colonne(grille, col, joueur):
            print("Colonne pleine ou invalide — rejoue.")
            continue
        nb_coups += 1
        joueur = J2 if joueur == J1 else J1
    afficher_grille(grille)
    print("Demo terminee (chapitre 4 : detection des 4 alignes).")


if __name__ == "__main__":
    demo_partie_rapide()
```

## Scarica

<strong>[puissance4_chapitre_03.py](/downloads/puissance4/puissance4_chapitre_03.py)</strong>

## Dopo

[Capitolo 4 — riconoscere quattro in fila](/it/forza-quattro-python-4-quattro-in-fila/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Perché messaggi in francese?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Stesso script della pagina FR — spiegazione qui in italiano.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quando cambia giocatore?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Solo se jouer_colonne restituisce True.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Vittoria in questo capitolo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — arriva al capitolo 4.</p></div></details></div></section>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
