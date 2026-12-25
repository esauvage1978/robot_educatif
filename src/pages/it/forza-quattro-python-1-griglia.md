---
layout: ../../layouts/ItPost.astro
title: "Forza Quattro in Python, capitolo 1: la griglia 6×7"
description: "Capitolo 1: una lista di sei liste da sette numeri. 0 è vuoto, 1 e 2 sono i giocatori."
updated: "19 dicembre 2026"
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2><p><strong>Capitolo 1</strong> Forza Quattro in <strong>Python</strong>: griglia <strong>6×7</strong> come liste, <code>nouvelle_grille()</code> e <code>grille_pleine()</code>; gravità al capitolo 2.</p></div><figure class="gt-answer__media"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Terminale cap. 1" width="920" height="520" loading="eager" decoding="async" /></figure></section>

Il file da scaricare è lo stesso della pagina francese, quindi i messaggi restano in francese.

Un tavoliere di Forza Quattro ha 6 righe e 7 colonne. Questo capitolo costruisce solo la griglia. Non c’è ancora una stampa di gioco e niente cade: la gravità è il capitolo 2.

Una casella è un intero. `0` è vuota, `1` è il primo giocatore, `2` il secondo. I numeri si confrontano più facilmente dei testi `"X"` e `"O"`.

`nouvelle_grille` restituisce una lista di 6 liste, ognuna con 7 zeri. L’indice esterno è la riga. <strong>La riga 0 è in alto</strong>, la riga 5 è in basso. Nel capitolo 2 la ricerca parte dal basso e si ferma alla prima casella vuota.

`grille_pleine` è vera solo quando nella riga 0 non resta nessuno zero. Se la riga in alto è piena, ogni colonna è piena, perché le pedine cadono sempre il più in basso possibile. Il capitolo 5 userà la funzione per il pareggio.

La dimostrazione scrive un `1` alla riga 5, colonna di indice 3. Per una persona è l’ultima riga, colonna 4, perché la tastiera userà le colonne da 1 a 7.

![PowerShell dopo il capitolo 1: griglia creata, ultima riga [0, 0, 0, 1, 0, 0, 0], griglia non piena.](/images/lot10/puissance4-ch1-terminal-output.webp)

*Output di `puissance4_chapitre_01.py`. I messaggi sono in francese perché è il file pubblicato con la serie. L’`1` è nell’ultima riga, quarta colonna.*

## Esecuzione

Salva lo script come `puissance4_chapitre_01.py` oppure scarica il file. Nella cartella del file:

```text
python puissance4_chapitre_01.py
```

Devi leggere `Grille 6 x 7 creee.`, poi l’ultima riga `[0, 0, 0, 1, 0, 0, 0]`, poi `Grille pleine ? False`.

## Esercizi

1. Stampa tutta la griglia, una riga per volta, prima di passare al capitolo 2.
2. Metti una seconda pedina alla riga 4, stessa colonna, e controlla che stia subito sopra la prima.
3. Cosa restituisce `grille_pleine` se riempi solo la riga 5? Deve restare falsa: la riga in alto è ancora vuota.

## Lo script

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
    print("OK — passa al capitolo 2 per la visualizzazione e giocare_colonna.")
```

## Scarica

<strong>[puissance4_chapitre_01.py](/downloads/puissance4/puissance4_chapitre_01.py)</strong>

## Dopo

[Capitolo 2 — mostrare il tavoliere e far cadere una pedina](/it/forza-quattro-python-2-visualizzazione/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><p>Validate griglia e <code>grille_pleine</code> prima del capitolo 2.</p>
<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2><details class="gt-fold gt-fold--faq"><summary>Perché 6×7?</summary><p>Tabellone standard.</p></details><details class="gt-fold gt-fold--faq"><summary>0, 1, 2?</summary><p>Vuoto e due giocatori.</p></details><details class="gt-fold gt-fold--faq"><summary>Test?</summary><p><code>python puissance4_chapitre_01.py</code></p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">Da leggere anche</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/it/forza-quattro-python-2-visualizzazione/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Cap. 2" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Cap. 2</h3></div></a><a class="ac" href="/it/python-condizioni-if-else/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Condizioni" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Condizioni</h3></div></a><a class="ac" href="/programmation/puissance-4/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Hub serie" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Hub serie</h3></div></a></div></section>

