---
layout: ../../layouts/DePost.astro
title: "Vier gewinnt in Python, Kapitel 3: Spalten und Züge"
description: "Eine Spalte von 1 bis 7 einlesen, eine ungültige Eingabe ablehnen und nur nach einem echten Wurf den Spieler wechseln."
updated: "11 November 2026"
heroImage: "/images/lot10/puissance4-ch1-terminal-output.webp"
faqSchema:
  - question: "Warum Französisch in der Ausgabe?"
    answer: "Dieselbe Skriptdatei wie auf der FR-Seite — Erklärung hier auf Deutsch."
  - question: "Wann wechselt der Spieler?"
    answer: "Nur wenn jouer_colonne True liefert — volle Spalte = gleicher Spieler."
  - question: "Gewinn in diesem Kapitel?"
    answer: "Nein — Siegmeldung kommt in Kapitel 4."
---

Die herunterladbare Datei ist dieselbe wie auf der französischen Seite, deshalb bleiben die Meldungen auf Französisch.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>Kapitel <strong>3/6</strong>: Spalte 1–7 einlesen, ungültige Eingaben ablehnen, J1/J2 nur nach gültigem Wurf wechseln — noch ohne Siegprüfung.</p>
</div><div class="ans-i"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Vier gewinnt Python Kapitel 3" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Zu prüfen</h2>
<ul>
<li>4 dann 4: X unten, O darüber</li>
<li>abc darf nicht abstürzen</li>
<li>puissance4_chapitre_03.py herunterladen</li>
</ul>
</section>


Das Brett kann einen Stein aufnehmen. Dieses Kapitel fragt einen Menschen nach der Spalte und wechselt zwischen X und O. Es erkennt noch keinen Sieg. Das ist Kapitel 4.

`demander_colonne` wiederholt die Frage, bis eine ganze Zahl von 1 bis 7 kommt. `input` liefert Text, `int` wandelt ihn um. Ein Wort, eine leere Zeile oder eine Zahl außerhalb von 1–7 wird abgelehnt. Die Funktion gibt den Index zurück, also die getippte Nummer minus eins.

Die Zugschleife ruft `jouer_colonne` auf. Nur ein Ergebnis `True` wechselt den Spieler: `joueur = J2 if joueur == J1 else J1`. Ist die Spalte voll, ist derselbe Spieler wieder an der Reihe. Ein Wechsel trotzdem würde dem Gegner einen Zug schenken.

Das Kapitel endet nach einer festen Anzahl von Zügen, weil es den Sieg noch nicht kennt. Erhöhen Sie diese Grenze nicht in der Erwartung, dass ein Gewinner gemeldet wird.

## Was Sie sehen sollen

Tippen Sie `4`, dann noch einmal `4`. Der erste Stein ist X unten in Spalte 4, der zweite ist O direkt darüber, und die Frage geht an den ersten Spieler zurück. `abc` darf das Programm nicht abstürzen lassen.

## Übungen

1. Erlauben Sie das Beenden mit `q`: `demander_colonne` gibt `None` zurück und die Schleife stoppt.
2. Geben Sie bei jedem Zug die Zugnummer aus.
3. Spielen Sie eine lange Partie ohne Siegmeldung. Die Meldung kommt in Kapitel 4.

## Das Skript

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 3/6 : saisie colonne, alternance J1/J2 (sans detection victoire).
Starten: python puissance4_chapitre_03.py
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

## Herunterladen

**[puissance4_chapitre_03.py](/downloads/puissance4/puissance4_chapitre_03.py)**

## Weiter

[Kapitel 4 — vier in einer Reihe erkennen](/de/vier-gewinnt-python-4-vier-in-einer-reihe/).

<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Ungültige Spalte?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Erneut abfragen, bis 1–7 und die Spalte nicht voll ist.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Warum Französisch in der Ausgabe?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Dieselbe Skriptdatei wie auf der FR-Seite — Erklärung hier auf Deutsch.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wann wechselt der Spieler?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nur wenn <code>jouer_colonne</code> True liefert — volle Spalte = gleicher Spieler.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Gewinn in diesem Kapitel?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — Siegprüfung kommt in Kapitel 4.</p></div></details></div></section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Weiter mit Kapitel 4, sobald Spaltenwahl und Spielerwechsel ohne Endlosschleife laufen.</p></div></article></div></section>
