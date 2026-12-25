---
layout: ../../layouts/ItPost.astro
title: "Forza 4 in Python (1/6) — griglia 6×7 e modello dati"
description: "Griglia 6×7 come lista di liste, costanti VIDE/J1/J2, grille_pleine — puissance4_chapitre_01.py scaricabile, serie Forza 4, ottobre 2026."
updated: "31 ottobre 2026"
schemaUpdated: "2026-10-31"
faqSchema:
  - question: "Perché una griglia 6×7 nel Forza 4?"
    answer: "È il tabellone classico: i gettoni cadono in una colonna fino alla cella libera più bassa. Sei righe e sette colonne sono lo standard."
  - question: "Cosa significano VIDE = 0, J1 = 1 e J2 = 2?"
    answer: "Costanti per cella vuota, giocatore 1 (poi X), giocatore 2 (O). I numeri semplificano la logica nella lista."
  - question: "Come verifico il capitolo 1?"
    answer: "Esegui python puissance4_chapitre_01.py: messaggio Grille 6 x 7 creee, ultima riga con un 1 all’indice 3 (tre gettoni nella stessa colonna), Grille pleine ? False, OK verso il capitolo 2."
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="risposta-in-30-secondi">La risposta in 30 secondi</h2><p><strong>Capitolo 1/6</strong>: tabellone <strong>6×7</strong>, costanti <code>VIDE</code>/<code>J1</code>/<code>J2</code>, <code>nouvelle_grille()</code> e <code>grille_pleine()</code> — scaricate <code>puissance4_chapitre_01.py</code>.</p></div><figure class="gt-answer__media"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Output cap. 1" width="920" height="520" loading="eager" decoding="async" /></figure></section>

Alcuni link sono affiliati. <strong>Amazon.it</strong> è il negozio predefinito. Controlla il prezzo del giorno — non inventiamo importi.

<strong>In sintesi (ottobre 2026)</strong> — Poni le <strong>basi</strong> del <strong>Forza 4</strong> in <strong>Python 3</strong>: <strong>griglia 6×7</strong> come <strong>lista di liste</strong>, <strong>costanti</strong> (`VIDE`, `J1`, `J2`) e <strong>`grille_pleine`</strong> per un futuro <strong>pareggio</strong>. Nessuna grafica ancora: lavori nel <strong>terminale</strong> (finestra testo con `python file.py`). Scarica <strong>`puissance4_chapitre_01.py`</strong>; poi [capitolo 2 — visualizzazione e gravità](/python-puissance-4-2-affichage-gravite/).

<strong>Serie Forza 4 (6 parti)</strong> — [Hub](/programmation/puissance-4/) · <strong>1 — griglia (questa pagina)</strong> · [2](/python-puissance-4-2-affichage-gravite/) · [3](/python-puissance-4-3-coup-alternance/) · [4](/python-puissance-4-4-quatre-alignes/) · [5](/python-puissance-4-5-match-nul/) · [6 — gioco completo](/it/python-forza-4-6-gioco-completo/)

| Voce | Dettaglio |
| --- | --- |
| <strong>Obiettivo</strong> | Costanti, `nouvelle_grille()`, `grille_pleine()` |
| <strong>Livello</strong> | Principiante (dopo liste e basi Python) |
| <strong>Tempo</strong> | 30–45 min |
| <strong>Materiale</strong> | PC con <strong>Python 3</strong> |
| <strong>Prerequisiti</strong> | [Percorso Python](/programmation/python/), [liste e stringhe](/python-listes-et-chaines/), [if/else](/it/python-condizioni-if-else/) |
| <strong>Risultato</strong> | Script che crea griglia, demo colonna, « non piena » |

<figure class="article-figure">
  <img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Terminale: output di puissance4_chapitre_01.py, griglia creata, riga inferiore con valori 1." width="920" height="520" loading="eager" decoding="async" />
  <figcaption>Output ricostruito dallo script del capitolo 1 (messaggi in francese nel file). Credit: Emmanuel Sauvage, Robot Éducatif — ottobre 2026.</figcaption>
</figure>

## Il gioco che stai programmando

<strong>Forza 4</strong> (Connect Four / <strong>Puissance 4</strong>): gettoni in <strong>colonne</strong>, <strong>gravità</strong>, <strong>quattro in fila</strong> per vincere; tabellone pieno senza vincitore = <strong>pareggio</strong>.

Questo capitolo prepara solo la <strong>struttura dati</strong> (i capitoli 2–6 la estendono). Dal [mini-gioco terminale](/it/python-mini-gioco-terminale/) conosci già la console; qui aggiungi una <strong>griglia 2D</strong>.

## Avviare il terminale

Windows: PowerShell, eventualmente `py`. Mac/Linux: `python3`. <strong>VS Code</strong> / <strong>Thonny</strong>: terminale integrato.

## 1. Dimensioni e simboli

| Costante | Valore | Ruolo |
| --- | --- | --- |
| `LIGNES` | 6 | righe |
| `COLONNES` | 7 | colonne |
| `VIDE` | 0 | vuoto |
| `J1` / `J2` | 1 / 2 | giocatore 1 (X) / 2 (O) |

Riga <strong>0</strong> = <strong>alto</strong>, <strong>5</strong> = <strong>basso</strong>. Colonna <strong>0</strong> a sinistra. Demo: `col_demo = 3`.

## 2. `nouvelle_grille()`

```python
def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]
```

Ripassa [liste e stringhe](/python-listes-et-chaines/) e [cicli](/python-boucles-for-while/) se serve.

## 3. `grille_pleine()`

```python
def grille_pleine(grille):
    return all(grille[0][c] != VIDE for c in range(COLONNES))
```

Usata al [capitolo 5](/python-puissance-4-5-match-nul/).

## 4. Script completo

Uguale a <strong>[puissance4_chapitre_01.py](/downloads/puissance4/puissance4_chapitre_01.py)</strong> (nomi funzione in francese per tutta la serie).

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
VIDE, J1, J2 = 0, 1, 2
LIGNES, COLONNES = 6, 7

def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]

def grille_pleine(grille):
    return all(grille[0][c] != VIDE for c in range(COLONNES))

if __name__ == "__main__":
    g = nouvelle_grille()
    print("Grille", LIGNES, "x", COLONNES, "creee.")
    assert len(g) == LIGNES and len(g[0]) == COLONNES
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

## 5. Eseguire e verificare

Nessun traceback; messaggi come nello screenshot.

## 6. Risoluzione problemi

| Sintomo | Causa | Azione |
| --- | --- | --- |
| `python` non trovato | PATH | Reinstalla Python 3 o usa `py` |
| `IndentationError` | tab | 4 spazi per blocco |
| Riga bassa tutta zero | demo assente | controlla il doppio `for` |
| `grille_pleine` True su griglia nuova | test invertito | la riga alta deve avere ancora `0` |

## 7. Esercizi

1. `len(g)` e `len(g[0])` → <strong>6</strong> e <strong>7</strong>.  
2. `grille_pleine(nouvelle_grille())` → <strong>False</strong>.  
3. Due `J2` in colonna 0 dal basso → `g[5][0]` e `g[4][0]` valgono <strong>2</strong>.

Altre serie: [impiccato](/programmation/pendu/), [battaglia navale](/programmation/bataille-navale/), [capitolo 6](/it/python-forza-4-6-gioco-completo/).

## Download

<strong>[puissance4_chapitre_01.py](/downloads/puissance4/puissance4_chapitre_01.py)</strong>

## Prossimo passo

[Capitolo 2 — visualizzazione e gravità](/python-puissance-4-2-affichage-gravite/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><p>Non passate al cap. 2 finché griglia e <code>grille_pleine</code> sono chiari.</p>
<p><strong>Consiglio pratico:</strong> Eseguite lo script da terminale nella cartella del capitolo; gli errori di indentazione sono quasi sempre spazi misti a tab.</p>
</section>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2><details class="gt-fold gt-fold--faq"><summary>Griglia 6×7?</summary><p>Standard Forza 4.</p></details><details class="gt-fold gt-fold--faq"><summary>VIDE/J1/J2?</summary><p>Costanti per celle e giocatori.</p></details><details class="gt-fold gt-fold--faq"><summary>Verifica?</summary><p><code>python puissance4_chapitre_01.py</code></p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">Da leggere anche</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/python-puissance-4-2-affichage-gravite/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Cap. 2" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Cap. 2</h3></div></a><a class="ac" href="/it/python-forza-4-6-gioco-completo/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Cap. 6" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Cap. 6</h3></div></a><a class="ac" href="/it/python-condizioni-if-else/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="if/else" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>if/else</h3></div></a></div></section>

## Amazon (partner)

- <a href="/go/az-it-544bd1b424" rel="sponsored nofollow noopener" class="affiliate-link">Libri su progetti e giochi Python su Amazon.it</a>

*Emmanuel Sauvage — aggiornamento 31 ottobre 2026.*
