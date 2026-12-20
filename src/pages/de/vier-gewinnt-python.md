---
layout: ../../layouts/DePost.astro
title: "Vier gewinnt in Python: sechs Kapitel im Terminal"
description: "Vier gewinnt in Python im Terminal: sechs Kapitel von Raster und Schwerkraft bis Komplettspiel mit zufälliger KI — ohne Pygame, nur Standardbibliothek."
updated: "11 November 2026"
heroImage: "/images/lot10/puissance4-ch6-terminal-session.webp"
faqSchema:
  - question: "Brauche ich Pygame für diese Vier-gewinnt-Serie ?"
    answer: "Nein. Alles läuft im Terminal mit Listen, Schleifen und if — nur Python 3 nötig."
  - question: "In welcher Sprache sind die Meldungen in den Skripten ?"
    answer: "Französisch (Grille, Colonne) — der Python-Code ist sprachneutral; die DE-Seiten erklären die Schritte auf Deutsch."
  - question: "Wie lange dauert die ganze Serie ?"
    answer: "Rechnen Sie mit 20 bis 40 Minuten pro Kapitel, sechs Kapitel insgesamt."
---

Die herunterladbare Datei ist dieselbe wie auf der französischen Seite, deshalb bleiben die Meldungen auf Französisch.

Zwei Spieler lassen Steine in Spalten fallen. Wer zuerst vier in einer Reihe hat, gewinnt. Das Spiel entsteht in Python 3 im Terminal, ohne Pygame und ohne zusätzliche Bibliothek.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>Sechs Kapitel</strong> bauen Vier gewinnt im Terminal: 6×7-Gitter, Anzeige, Züge, Sieg, Remis, dann Menü mit <strong>Zufalls-KI</strong> — jeweils ein lauffähiges Skript pro Schritt.</p>
</div><div class="ans-i"><img src="/images/lot10/puissance4-ch6-terminal-session.webp" alt="Vier gewinnt Python Serie" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

Sie brauchen Listen, Schleifen mit `for` und `while`, und `if`. Die Reihe hat sechs Kapitel. Jedes endet mit einem lauffähigen Skript, das nächste Kapitel baut darauf auf.

Die Meldungen in den Dateien sind auf Französisch (`Grille`, `Colonne`, `Ton choix`). Der Python-Code ist in jeder Sprache derselbe. Die Bilder in Kapitel 1 und 6 zeigen genau diese französische Ausgabe.

Rechnen Sie mit 20 bis 40 Minuten je Kapitel. Am Ende von Kapitel 6 spielen zwei Menschen, oder ein Mensch gegen einen Gegner, der eine noch freie Spalte zufällig wählt. Dieser Gegner rechnet nicht voraus.

## Die sechs Kapitel

1. [Das Raster 6×7](/de/vier-gewinnt-python-1-raster/): leere Felder, Spieler 1 und 2, und warum Zeile 0 oben liegt.
2. [Anzeige und Schwerkraft](/de/vier-gewinnt-python-2-anzeige/): das Brett ausgeben und den Stein ins unterste freie Feld legen.
3. [Züge](/de/vier-gewinnt-python-3-zuege/): eine Spalte einlesen und nur nach einem gültigen Zug wechseln.
4. [Vier in einer Reihe](/de/vier-gewinnt-python-4-vier-in-einer-reihe/): von letzten Stein aus in vier Richtungen zählen.
5. [Unentschieden](/de/vier-gewinnt-python-5-unentschieden/): volles Brett, und warum der Sieg zuerst geprüft wird.
6. [Die ganze Partie](/de/vier-gewinnt-python-6-komplettes-spiel/): Menü, Beenden mit `q`, zufälliger Gegner.

## So prüfen Sie den Anfang

`python puissance4_chapitre_01.py` soll ein Brett 6×7 melden, die unterste Zeile `[0, 0, 0, 1, 0, 0, 0]` und `False` für ein volles Brett. Eine andere Zeile heißt: der Demonstrationsstein liegt nicht in Spaltenindex 3.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Starten Sie mit <a href="/de/vier-gewinnt-python-1-raster/">Kapitel 1</a> und arbeiten Sie bis <a href="/de/vier-gewinnt-python-6-komplettes-spiel/">Kapitel 6</a> — jedes lauffähige Skript ist die Abnahme für das nächste.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pygame nötig ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — nur Terminal und Python 3.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Sprache der Ausgabe ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Französisch in den Dateien; Erklärung hier auf Deutsch.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Dauer ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Etwa 20–40 Minuten pro Kapitel.</p></div></details></div></section>

