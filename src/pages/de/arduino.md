---
layout: ../../layouts/DePost.astro
title: "Arduino: Bausätze und ein C-Programmierkurs"
description: "Arduino für Kinder und Einsteiger: Roboterbausatz wählen und kostenloser C-Kurs in drei Lektionen mit Übungen — vom Sketch bis zu Sensoren."
updated: "19. Dezember 2026"
heroImage: "/images/illustrations/c-arduino-environnement-structure-sketch.webp"
faqSchema:
  - question: "Brauche ich zuerst mBlock?"
    answer: "Hilfreich, aber nicht Pflicht. Wer Blöcke kennt, versteht setup() und loop() schneller. Sonst Lektion 1 von null starten."
  - question: "Welcher Bausatz passt zu Kindern?"
    answer: "Der Roboterbausatz-Ratgeber vergleicht Motoren, Sensoren und Alter — vor Lektion 2 bestellen."
  - question: "Läuft Arduino IDE auf dem Schul-Laptop?"
    answer: "Die Lektionen zeigen die klassische IDE; prüfen Sie Admin-Rechte für USB-Treiber."
  - question: "Was nach Lektion 3?"
    answer: "Eigenes Projekt mit digitalRead/analogRead oder zurück zu mBot-Projektideen auf der Tutorial-Seite."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="die-antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p>Hier startet der <strong>Arduino-C-Pfad</strong>: einen passenden Roboter- oder Sensor-Bausatz wählen, dann drei Lektionen in Reihenfolge — Sketch-Aufbau, Datentypen, Bedingungen und Sensoren. Jede Lektion schließt mit Übungen ab; der Bausatz-Ratgeber steht separat, damit Sie nicht zweimal Hardware kaufen.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/c-arduino-environnement-structure-sketch.webp" alt="Arduino-IDE mit einfachem Sketch-Aufbau auf dem Bildschirm" width="960" height="540" /></figure>
</section>

Echter Code auf dem Mikrocontroller: zuerst Hardware, dann die drei Lektionen. Der Kurs setzt grundlegende Tastatur-Maus-Fähigkeiten voraus, keine Vorkenntnisse in C.

## Kursübersicht und Reihenfolge

Die Lektionen bauen aufeinander auf. Lektion 1 erklärt `setup()`, `loop()` und den Seriellen Monitor — ohne das gehen Sensoren in Lektion 3 nicht zu debuggen. Lektion 2 führt `int`, `float` und `bool` ein, damit Messwerte nicht in falschen Variablen landen. Lektion 3 koppelt `if/else` mit `digitalRead` und `analogRead`, typisch für Linienfollower und Abstandssensoren am mBot-Klon.

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Artikel</th>
<th scope="col">Thema</th>
</tr></thead><tbody>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/arduino-roboter-bausatz-fuer-kinder/">Arduino-Roboterbausatz für Kinder</a></span></td>
<td data-label="Thema"><span class="td-val">welcher Bausatz passt</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/arduino-c-sketch-aufbau-serial/">Lektion 1: Sketch-Aufbau und Serial</a></span></td>
<td data-label="Thema"><span class="td-val">setup(), loop(), serieller Monitor</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/arduino-c-datentypen-variablen/">Lektion 2: Datentypen und Variablen</a></span></td>
<td data-label="Thema"><span class="td-val">int, float, bool, Gültigkeitsbereich</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/arduino-c-bedingungen-sensoren/">Lektion 3: Bedingungen und Sensoren</a></span></td>
<td data-label="Thema"><span class="td-val">if/else, digitalRead, analogRead</span></td>
</tr>
</tbody>
</table>
</div>

**Unsere Empfehlung:** Bausatz mit dem [Arduino-Bausatz-Ratgeber](/de/arduino-roboter-bausatz-fuer-kinder/) wählen, dann die drei Lektionen der Reihe nach bearbeiten.

## Hardware vor dem ersten Sketch

Nicht jeder «Arduino»-Karton enthält denselben Mikrocontroller. Der Ratgeber vergleicht Motor-Treiber, verbaute Sensoren und Zielalter. Für Schulen zählen USB-Kabel im Karton und ob 5-V-Servos ohne externes Netzteil laufen. Ein einzelner UNO reicht für Lektion 1 am Schreibtisch; der Roboter-Chassis wird für Lektion 3 gebraucht.

## Was Sie nach dem Kurs erwarten dürfen

Nach Lektion 3 können Lernende einen Taster auslesen, eine LED schalten und analoge Werte filtern — genug für einfache Labyrinth- oder Hindernis-Logik. Tiefer geht es über mBot-Projektliste oder den Python-Kurs, wenn Text auf dem PC interessanter ist als am Board.

Typische Fehler: Seriellen Monitor nicht auf 9600 Baud, `delay()` blockiert alles, oder Sensor-Pin als OUTPUT konfiguriert. Die Lektionen nennen die Checks explizit.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p><strong>Kit laut <a href="/de/arduino-roboter-bausatz-fuer-kinder/">Bausatz-Ratgeber</a> bestellen, dann Lektion 1–3 in Reihenfolge.</strong> Kriterium für Lektion 3: Serieller Monitor zeigt Sensorwerte bei 9600 Baud, bevor der Motor am Chassis hängt. UNO-Klon reicht am Schreibtisch; am Roboter braucht es ein Motor-Shield mit ausreichend Stromreserve.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Brauche ich zuerst mBlock?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Hilfreich für `setup()`/`loop()`, aber nicht Pflicht. Direktstart mit Lektion 1 möglich.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Reicht ein billiger UNO-Klon?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Für Lektionen 1–2 ja. Mit Motoren: Shield und Treiber im Ratgeber prüfen — Überhitzung vermeidet Ausfälle in der ersten Stunde.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Welches Alter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ab ~10 mit Begleitung, ab ~12 selbstständig — Arduino-IDE-Fehlertexte sind oft Englisch.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Musterlösungen?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>In den Einzellektionen verlinkt; zuerst selbst debuggen trainiert mehr als sofortiges Kopieren.</p></div></details>
</div>
</section>