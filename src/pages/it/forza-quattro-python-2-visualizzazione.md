---
heroImage: "/images/illustrations/python-puissance-4-2-affichage-gravite.webp"
faqSchema:
  - question: "Messaggi in francese?"
    answer: "Sì nel file scaricabile, come il tutorial francese."
  - question: "Download?"
    answer: "puissance4_chapitre_02.py in /downloads/puissance4/."
  - question: "Capitoli precedenti?"
    answer: "Consigliati; il cap. 6 riunisce le funzioni."
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python, capitolo 2: visualizzazione e gravità"
description: "Stampare il tavoliere con . X O e far cadere una pedina nella casella libera più bassa di una colonna."
updated: "19 dicembre 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><code>afficher_grille</code> stampa la griglia; <code>jouer_colonne</code> fa cadere il gettone nella cella libera più in basso.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-2-affichage-gravite.webp" alt="forza-quattro-python-2-visualizzazione.md" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Punti chiave</h2><ul><li><strong>SYM</strong> per . X O.</li><li><strong>Colonne 1–7</strong> mostrate.</li><li><strong>colonne_jouable</strong> se piena.</li><li><strong>False</strong> se caduta impossibile.</li></ul></section>

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

Il capitolo 1 memorizza la griglia. Questo capitolo la rende leggibile e fa cadere una pedina.

`afficher_grille` stampa i numeri di colonna da 1 a 7, poi ogni riga. Il dizionario `SYM` trasforma `0`, `1` e `2` in `.`, `X` e `O`. Le persone contano le colonne da 1. Le liste usano ancora gli indici da 0 a 6. Il numero stampato è l’indice più uno.

`colonne_jouable` rifiuta una colonna fuori da 0–6 e una colonna la cui casella in alto (`grille[0][col]`) è già occupata. Se l’alto è pieno, non c’è più posto.

`jouer_colonne` percorre le righe dal basso: `range(LIGNES - 1, -1, -1)` vale 5, 4, 3, 2, 1, 0. Scrive il numero del giocatore nella prima casella vuota e restituisce `True`. Se nessuna casella è libera restituisce `False`. Un lancio fallito non è una mossa. Il capitolo 3, in quel caso, lascia lo stesso giocatore.

La dimostrazione lascia cadere tre pedine nella colonna di indice 3: X, poi O, poi X. Sullo schermo è la colonna 4, impilata dal basso.

## Cosa devi vedere

Le tre caselle in basso della colonna 4 mostrano X, O e X, con X in fondo. Le altre restano `.`. Se una pedina compare in alto, il ciclo parte dall’alto.

## Esercizi

1. Aggiungi una quarta pedina nella stessa colonna e ristampa la griglia.
2. Scrivi `hauteur_colonne(grille, col)`: quante caselle di quella colonna non sono vuote.
3. Chiama `jouer_colonne` otto volte sulla stessa colonna. Le ultime due chiamate devono restituire `False` e la griglia non deve crescere.

## Lo script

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

## Scarica

<strong>[puissance4_chapitre_02.py](/downloads/puissance4/puissance4_chapitre_02.py)</strong>

## Dopo

[Capitolo 3 — leggere una colonna e alternare i turni](/it/forza-quattro-python-3-turni/). [Capitolo 1](/it/forza-quattro-python-1-griglia/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2>
<p>Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Messaggi in francese?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sì nel file scaricabile, come il tutorial francese.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Download?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_02.py in /downloads/puissance4/.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Capitoli precedenti?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Consigliati; il cap. 6 riunisce le funzioni.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
