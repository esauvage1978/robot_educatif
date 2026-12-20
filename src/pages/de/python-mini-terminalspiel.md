---
layout: ../../layouts/DePost.astro
title: "Python-Terminalspiel: Zahlraten (Miniprojekt)"
description: "Ein Python-Zahlratespiel im Terminal bauen: random, while, input, try/except. Vollständiger Code, Tests und Varianten."
updated: "31. Oktober 2026"
faqSchema:
  - question: "Wie erstelle ich ein einfaches Python-Spiel?"
    answer: "Zahlratespiel: random.randint, input, while, try/except für ungültige Eingaben — nur Python 3 im Terminal."
  - question: "Brauche ich einen Roboter?"
    answer: "Nein — nur ein Terminal und Python 3 auf dem PC."
  - question: "Welche Lektion ist das?"
    answer: "Lektion 10 der Python-Serie; bei Bedarf Datentypen oder pathlib wiederholen."
heroImage: "/images/lot2/python-plus-ou-moins-terminal.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>Zahlraten</strong> (1–100) mit <code>random</code>, <code>while</code> und <code>try/except</code> — Skript als <code>zahlraten.py</code> starten mit <code>python zahlraten.py</code>.</p>
</div><div class="ans-i"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Python Zahlraten im Terminal" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Zu prüfen</h2>
<ul>
<li>ValueError bei abc abfangen</li>
<li>Versuchszähler testen</li>
<li>Skript als zahlraten.py speichern</li>
</ul>
</section>


Du willst ein einfaches **Python-Spiel**, das du sofort im **Terminal** spielst (das Textfenster, in dem du `python` startest)? Dieses Zahlrate-Miniprojekt wiederholt **`input`**, **`int`**, **`while`**, **`if` / `elif` / `else`**, **`random`** und **`try` / `except`** ([Fehlerbehandlung mit try/except](/python-erreurs-debogage/)).

Speichere das Skript als `zahlraten.py` und starte:

```bash
python zahlraten.py
```


**Kurs.** Das ist **Lektion 10** der Python-Serie. Bei Bedarf [Datentypen und Eingabe](/de/python-datentypen-eingabe/) oder [pathlib](/de/python-pathlib/) erneut öffnen. Gesamtübersicht: [Python-Kurs](/programmation/python/).


## 1. Spielregeln

- Der Computer wählt eine **Geheimzahl** zwischen **1** und **100** (einschließlich).
- Du tippst **Ganzzahlen**; nach jedem Versuch antwortet das Programm **zu klein**, **zu groß** oder meldet den Sieg.
- Am Ende zeigt es **die Anzahl der Versuche**.

## 2. Entwurfsschritte (bevor alles auf einmal kodiert wird)

1. Geheimzahl mit **`random.randint(1, 100)`**.
2. Zähler **`versuche = 0`** initialisieren.
3. Schleife: Tipp lesen, Zähler erhöhen, vergleichen, bei Treffer **`break`**.
4. Keine Ganzzahl → **nicht abstürzen**: `except ValueError`, klare Meldung, `continue`.

## 3. Referenzlösung

```python
import random

secret = random.randint(1, 100)
versuche = 0

while True:
    try:
        tipp = int(input("Deine Zahl (1-100)? "))
    except ValueError:
        print("Bitte eine ganze Zahl eingeben.")
        continue

    versuche += 1
    if tipp < secret:
        print("Zu klein.")
    elif tipp > secret:
        print("Zu groß.")
    else:
        print(f"Gewonnen in {versuche} Versuch(en)!")
        break
```

### Beispielsitzung

```text
Deine Zahl (1-100)? 50
Zu klein.
Deine Zahl (1-100)? 75
Zu groß.
Deine Zahl (1-100)? abc
Bitte eine ganze Zahl eingeben.
Deine Zahl (1-100)? 62
Gewonnen in 3 Versuch(en)!
```

## 4. Schnelle manuelle Tests

- In **einem** Versuch gewinnen: Zähler zeigt **1**.
- **`abc`** tippen: Meldung, Schleife **ohne** Absturz.
- **Zu klein** dann **zu groß**: weiter führen bis zur richtigen Zahl.

## Übungen zum Vertiefen

1. **Versuchslimit** (z. B. **7**): bei Erschöpfung Geheimzahl und „verloren“ anzeigen.
2. **Zwei Stufen**: Bereich **1–50** oder **1–200**.
3. **Bestscore** in **`record.txt`** — siehe [Textdateien lesen und schreiben](/python-fichiers-texte/).
4. Alle 5 Versuche einen **Hinweis**.
5. **Nochmal spielen** mit ja/nein am Ende.

## Weiter im Kurs

Weitere Textspiele: [Galgenmännchen](/programmation/pendu/), [Schiffe versenken](/programmation/bataille-navale/), [Vier gewinnt](/programmation/puissance-4/). Zurück zum [Python-Kurs](/programmation/python/).

*Autor: Emmanuel Sauvage · Stand 31. Oktober 2026.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><code>while</code>, <code>random</code> und <code>try/except</code> in einem Rutsch — danach [if/else](/de/python-bedingungen-if-else/) und [Vier gewinnt](/de/python-vier-gewinnt-1-gitter/) ohne neue Syntax-Überraschungen.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wie erstelle ich ein einfaches Python-Spiel?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Zahlratespiel: random.randint, input, while, try/except für ungültige Eingaben — nur Python 3 im Terminal.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Brauche ich einen Roboter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — nur ein Terminal und Python 3 auf dem PC.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Welche Lektion ist das?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Lektion 10 der Python-Serie; bei Bedarf Datentypen oder pathlib wiederholen.</p></div></details></div></section>
