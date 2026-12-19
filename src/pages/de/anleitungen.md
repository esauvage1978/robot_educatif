---
layout: ../../layouts/DePost.astro
title: "Anleitungen: mBlock, mBot und Smart Home Schritt für Schritt"
description: "Schritt-für-Schritt-Anleitungen zu mBlock 5, erstem mBot-Programm, Bluetooth-Problemen, Arduino C, Python-Projekten und Smart-Home-Einstieg — geordnete Pfade."
updated: "19. Dezember 2026"
heroImage: "/images/lot1/mbot-premier-hero.webp"
faqSchema:
  - question: "Wo fange ich mit einem mBot an?"
    answer: "mBlock 5 installieren, Roboterverbindung prüfen, dann das erste Programm-Tutorial durcharbeiten. Die mBot-Blöcke müssen in mBlock aktiv sein."
  - question: "Kosten die Anleitungen etwas?"
    answer: "Nein. Die Artikel sind kostenlos. Bezahlt wird nur Hardware, die Sie selbst kaufen."
  - question: "Geht Smart Home ohne Roboter?"
    answer: "Ja. Die Smart-Home-Rubrik ist unabhängig. Starten Sie mit dem Einstiegsartikel, wenn Sie nur Home Assistant oder Zigbee brauchen."
  - question: "Gibt es Python-Kurse?"
    answer: "Ja — über die Programmier-Hubs (Todo-Notizbuch, Planer-CLI usw.), verlinkt vom Arduino- oder Tutorial-Bereich."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="die-antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p>Diese Seite fasst <strong>alle praktischen Anleitungen</strong> auf robot-educatif.info zusammen: mBlock 5 installieren, erstes mBot-Programm hochladen, Bluetooth reparieren, dann optional Arduino C, Python-Projekte oder Smart Home. Jeder Tabelleneintrag führt zu einer vollständigen Anleitung mit Fehlerreihenfolge — kein undurchsuchbares Videoarchiv.</p>
</div>
<figure class="gt-answer__media"><img src="/images/lot1/mbot-premier-hero.webp" alt="Lernroboter mBot bereit für ein erstes mBlock-Programm" width="960" height="540" /></figure>
</section>

Wählen Sie unten die Spur passend zu Ihrer Hardware: **mBot**, **Arduino** oder **Smart-Home-Zentrale**. Alle Tutorials setzen voraus, dass Sie Programme selbst auf Gerät oder Server kopieren.

## So nutzen Sie diesen Anleitungsindex

Die Tabelle sortiert Artikel nach Thema, damit Sie nicht drei überlappende «Erste Schritte»-Seiten öffnen. **mBlock**-Texte behandeln Download, Treiber und Desktop-App. **mBot**-Texte setzen installierte Blöcke voraus. **Smart Home** erklärt Funk und Zentrale, nicht die Roboter-Verkabelung. Wenn etwas scheitert, lesen Sie die Bluetooth-Anleitung, bevor Sie neues Zubehör bestellen — dort steht die richtige Reihenfolge für USB-Stick und Kopplung.

Nach dem mBot-Pfad führt der [Arduino-Hub](/de/arduino/) zu drei C-Lektionen, die dem Blockcode entsprechen. Für reines Python eignen sich die englischen Projektkurse unter [Python todo](/en/python-todo-course/) und [Tutorials (EN)](/en/tutorials/) — mBlock nicht sofort in den Textmodus zwingen.

## mBlock- und mBot-Reihenfolge (empfohlen)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Artikel</th>
<th scope="col">Thema</th>
</tr></thead><tbody>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/mblock-5-installieren-windows/">mBlock 5 unter Windows installieren</a></span></td>
<td data-label="Thema"><span class="td-val">Download, Treiber, erster Start</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/erstes-mbot-programm/">Das erste mBot-Programm</a></span></td>
<td data-label="Thema"><span class="td-val">Blöcke, speichern, verbinden, hochladen</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/mblock-bluetooth-probleme/">mBlock-Bluetooth-Probleme lösen</a></span></td>
<td data-label="Thema"><span class="td-val">Verbindung in der richtigen Reihenfolge prüfen</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/smart-home/einstieg/">Smart Home für Einsteiger</a></span></td>
<td data-label="Thema"><span class="td-val">wo anfangen, Funkstandards, Zentrale</span></td>
</tr>
<tr>
<td data-label="Artikel"><span class="td-val"><a href="/de/arduino/">Arduino-C-Kurs</a></span></td>
<td data-label="Thema"><span class="td-val">vom Sketch-Aufbau bis zu Sensoren</span></td>
</tr>
</tbody>
</table>
</div>

**Startpunkt:** [mBlock 5 installieren](/de/mblock-5-installieren-windows/), dann [das erste mBot-Programm](/de/erstes-mbot-programm/) bauen. Rechnen Sie mit etwa einer Stunde inklusive Windows-Treiber.

## Arduino, Python und Smart Home im Umfeld

Viele Jugendliche wechseln nach wenigen Wochen zu Textcode. Der [Arduino-Hub](/de/arduino/) behält das Kit, nutzt aber `setup()`, `loop()` und Sensoren in C. Python-Projekte (Todo-Notizbuch, Planer) brauchen keinen Roboter — nur einen Laptop.

Smart-Home-Anleitungen sind getrennt: [Home Assistant auf dem Raspberry Pi](/de/smart-home/home-assistant-raspberry-pi-5-installation/) läuft unabhängig vom mBot. Nur Sprachsteuerung? [Smart-Home-Einstieg](/de/smart-home/einstieg/) zuerst.

## Gewohnheiten für Unterricht und Zuhause

Vor der zweiten Stunde scheitern die meisten Gruppen an **Verbindungen**, nicht an defekten Motoren. Die Bluetooth-Anleitung deckt Adapter, Kopplung und erfolgreichen Upload ab. Firmware einmal pro Halbjahr in mBlock aktualisieren. Den funktionierenden USB-Port notieren — billige Hubs brechen die serielle Verbindung unter Windows ab.

Bei Python-Hausaufgaben pro Kind ein eigenes Projektverzeichnis anlegen; ab Kapitel vier lohnt git, damit Geschwister sich nicht gegenseitig Dateien überschreiben.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p><strong>Erst mBlock installieren und ein Upload auf den mBot schaffen</strong> — dabei den funktionierenden USB-Port notieren (billige Hubs brechen serielle Verbindungen unter Windows). Danach Arduino C in drei Lektionen, ein reines Laptop-Python-Projekt oder Smart Home; nicht alles parallel starten.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wo fange ich mit einem mBot an?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>mBlock 5 installieren, mBot-Blöcke laden, verbinden, dann <a href="/de/erstes-mbot-programm/">erstes Programm</a>. Installationsanleitung und CH340-Treiber nicht überspringen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Brauche ich ein mBlock-Abo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein für lokale Uploads — siehe <a href="/de/mblock-software-welche-waehlen/">Software-Wahl</a>. Cloud-Projekte können ein Konto verlangen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Roboter verbindet sich, fährt aber nicht?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Live-Modus vs. Upload prüfen, dann <a href="/de/mblock-bluetooth-probleme/">Bluetooth-Anleitung</a> oder USB-COM-Port wechseln.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Smart-Home-Artikel nur für Schulen?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — Zielgruppe sind Hausbesitzer mit Home Assistant oder Homey; Roboter-Verkabelung wird dort nicht behandelt.</p></div></details>
</div>
</section>