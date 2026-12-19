---
layout: ../../layouts/DePost.astro
title: "Vier gewinnt in Python, Kapitel 5: Unentschieden"
description: "Eine Partie bei vier in einer Reihe oder bei vollem Brett beenden. Den Sieg vor dem Unentschieden prüfen."
updated: "11 November 2026"
faqSchema:
  - question: "Voraussetzungen?"
    answer: "Python 3.10+ und die genannten Grundlagen-Kapitel."
  - question: "Wie lange?"
    answer: "Etwa 30–45 Minuten zum Lesen und Ausführen des Skripts."
  - question: "Weiter?"
    answer: "Dem Link zum nächsten Kapitel am Seitenende folgen."
heroImage: "/images/illustrations/python-puissance-4-5-match-nul.webp"
---

Die herunterladbare Datei ist dieselbe wie auf der französischen Seite, deshalb bleiben die Meldungen auf Französisch.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>Sieg vor Remis.</strong> Nach jedem Zug zuerst Viererreihe prüfen, dann volles Brett — nie umgekehrt.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-5-match-nul.webp" alt="Vier gewinnt in Python, Kapitel 5: Unentschieden" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
Eine Partie endet auf zwei Arten. Jemand hat vier in einer Reihe, oder das Brett ist voll und niemand hat es. Das Brett fasst 42 Steine. Sind alle 42 gelegt und niemand hat gewonnen, ist die Partie unentschieden.

Die Reihenfolge der Prüfungen ist der Inhalt dieses Kapitels. Nach einem erfolgreichen Wurf:

1. Ist `victoire` wahr, den Spieler nennen, der gerade gelegt hat, und stoppen.
2. Sonst, wenn `grille_pleine` wahr ist, Unentschieden melden und stoppen.
3. Sonst den Spieler wechseln und wieder nach einer Spalte fragen.

Prüfen Sie zuerst das volle Brett, wird aus einem siegreichen letzten Stein ein Unentschieden. Der 42. Stein kann eine Reihe schließen.

Die Meldungen in der Datei sind französisch (`gagne`, `match nul`). Die Regel oben ist das, was diese Meldungen ausdrücken müssen.

## Was Sie sehen sollen

Schließen Sie eine Viererreihe: die Siegmeldung erscheint, und der Gegner wird nicht mehr gefragt. Füllen Sie das Brett ohne Viererreihe: die Unentschieden-Meldung erscheint einmal, nicht bei jedem Zug.

## Übungen

1. Zählen Sie die Züge und geben Sie die Zahl am Ende aus.
2. Leeren Sie das Terminal zwischen den Zügen mit `os.system("cls")` unter Windows oder `clear` unter macOS und Linux.
3. Fragen Sie nach der Partie, ob noch einmal gespielt wird.

## Das Skript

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

## Herunterladen

**[puissance4_chapitre_05.py](/downloads/puissance4/puissance4_chapitre_05.py)**

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Das Wichtigste</h2>
<p class="gt-section-intro">Drei Punkte für dieses Kapitel.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Check order</h3><p class="gt-point__text">Win test before full-board test — the last token can win.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">42 cases</h3><p class="gt-point__text">Un plateau plein sans quatre alignés = nul.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Messages FR</h3><p class="gt-point__text">Le fichier téléchargeable garde les textes français ; la logique reste la même.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Dieses Kapitel</strong> ist bestanden, wenn das Skript ohne Traceback läuft — dann das nächste Kapitel öffnen.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Voraussetzungen?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Python 3.10+ und die genannten Grundlagen-Kapitel.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wie lange?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Etwa 30–45 Minuten zum Lesen und Ausführen des Skripts.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Weiter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Dem Link zum nächsten Kapitel am Seitenende folgen.</p></div></details></div></section>



## Weiter

[Kapitel 6 — ganze Partie und zufälliger Gegner](/de/vier-gewinnt-python-6-komplettes-spiel/).

