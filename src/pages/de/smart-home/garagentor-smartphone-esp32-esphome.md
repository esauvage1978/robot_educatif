---
layout: ../../../layouts/DePost.astro
title: "Garagentor per Smartphone: ESP32, ESPHome und Home Assistant"
description: "Sicherer Anleitung: Relais am Taster-Eingang der Torantrieb-Niederspannung, Reed-Kontakt, Cover in der HA-App — keine 230-V-Arbeiten, Bestätigung vor Öffnen."
updated: "24. Oktober 2026"
faqSchema:
  - question: "Für wen ist dieses Tutorial?"
    answer: "Für Einsteiger und Fortgeschrittene, die Garagentor per Smartphone: ESP32, ESPHome und Home Assistant Schritt für Schritt nacharbeiten."
  - question: "Alles auf einmal installieren?"
    answer: "Nein — testen Sie jeden Schritt einzeln, bevor Sie weitermachen."
  - question: "Wo Hilfe finden?"
    answer: "Verlinkte Lektionen lesen oder unten auf der Seite eine Frage stellen."
heroImage: "/images/blog-thumbnails/domotique-hub.png"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>ESP32 + ESPHome</strong>: Relais parallel zum Tor-Taster (Niederspannung), Reed für Zustand, <strong>Cover</strong> in HA — ohne 230-V-Griff, mit Bestätigung vor Öffnen.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/domotique-hub.png" alt="Garagentor per Smartphone: ESP32, ESPHome und Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Was Sie vorher prüfen sollten</h2>
<ul>
<li>Taster-Spannung am Antrieb messen — nur Niederspannung am Relais</li>
<li>Relais und Reed erst auf dem Tisch testen</li>
<li>YAML und OTA-Passwort sichern</li>
</ul>
</section>


Das Garagentor vom Handy öffnen und **sehen, ob es offen steht**, ist eines der nützlichsten Projekte. Prinzip: **Relais parallel zum Wandtaster** (Kurzimpuls wie Fingerdruck) plus **Reed-Kontakt** für zu/offen — Anzeige als Garagentor in Home Assistant.

## Sicherheit zuerst

- In der **Bedienungsanleitung des Antriebs** muss ein Eingang **Taster / potentialfreier Kontakt / Schritt** existieren. Sonst abbrechen.
- **230 V der Antriebsversorgung** nur durch Elektrofachkraft — hier nur **Niederspannungs-Tasterklemmen**.
- Sicherheitsfunktionen ( Lichtschranke, Aufschlag-Erkennung) **nie überbrücken**.
- Fernzugriff: **VPN (Tailscale)** oder Home Assistant Cloud, **2FA** — kein offenes HA im Internet.
- **Bestätigung in der App** vor Öffnen; nur auslösen, wenn unter dem Tor niemand stehen kann.

## Ablauf (Kurz)

1. Taster-Klemmen in der Anleitung finden
2. Antrieb spannungsfrei schalten (Hauptschalter)
3. ESPHome flashen, Relais + Reed verdrahten
4. Test mit Wandtaster, dann per HA
5. Automatisierung „offen geblieben“

Dauer: etwa 2–3 h, Niveau: mittel. **Keine Preise** — ESP32, Relais (3,3-V-Steuerung!) und Reed sind Standardteile ([ESP32](https://www.amazon.de/dp/B0B3Z7Z24M?tag=roboteducat00-21), Reed Garagentor, Werbelinks).

## Material

- ESP32 DevKit
- Relais 1 Kanal, **Steuerung 3,3 V** zuverlässig (Datenblatt lesen)
- Reed-Kontakt mit Magnet
- USB-Netzteil 5 V

Alternative: Shelly mit **Trockenkontakt** laut Hersteller — gleiche Taster-Parallelschaltung.

## Verdrahtung

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Element</th>
<th scope="col">Anschluss</th>
</tr></thead><tbody>
<tr>
<td data-label="Element"><span class="td-val">Relais IN</span></td>
<td data-label="Anschluss"><span class="td-val">GPIO26</span></td>
</tr>
<tr>
<td data-label="Element"><span class="td-val">Relais COM/NO</span></td>
<td data-label="Anschluss"><span class="td-val">parallel zum Wandtaster (potentialfrei)</span></td>
</tr>
<tr>
<td data-label="Element"><span class="td-val">Reed</span></td>
<td data-label="Anschluss"><span class="td-val">GPIO27 und GND (Pull-up, Reed bei „Tor zu“ geschlossen)</span></td>
</tr>
</tbody>
</table>
</div>

Impulsdauer **0,5–1 s** — Wert aus Antriebsanleitung.

## ESPHome

Vollständiges Beispiel-YAML liegt im Repository unter `/code/esphome/porte-garage.yaml` (Französischer Pfad — gleiche Logik). Kern:

- `switch` mit Impuls, `restore_mode: ALWAYS_OFF`
- `cover` template mit `open_action` → Script Impuls
- Reed als `binary_sensor` „Tor geschlossen“

Nach Flash: Gerät in HA, Karte mit **Bestätigung** für `cover.open`.

## Automatisierung „Tor offen“

Benachrichtigung aufs Handy, wenn Reed länger als X Minuten „offen“ meldet.

Details ESPHome: [Temperatur-Tutorial](/de/smart-home/esp32-esphome-temperatursensor/), [Projektideen](/de/smart-home/esp32-smart-home-projektideen/).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Für wen ist dieses Tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Für Einsteiger und Fortgeschrittene, die Garagentor per Smartphone: ESP32, ESPHome und Home Assistant Schritt für Schritt nacharbeiten.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Alles auf einmal installieren?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — testen Sie jeden Schritt einzeln, bevor Sie weitermachen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wo Hilfe finden?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Verlinkte Lektionen lesen oder unten auf der Seite eine Frage stellen.</p></div></details>
</div></section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Relais nur an der <strong>Niederspannungs-Taste</strong>, Reed für Zustand, in HA mit Bestätigung vor <code>cover.open</code> — dann OTA für Wartung ohne Leiter.</p></div></article></div></section>

<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Lesen Sie auch</h2>
<div class="ac-grid">
<a href="/de/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart Home</h3></a>
<a href="/de/smart-home/smart-home-glossar/"><img src="/images/products/sonoff-zbdongle-e.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Glossar</h3></a>
<a href="/de/smart-home/smart-home-mietwohnung-ohne-bohren/"><img src="/images/products/tapo-p110.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Mietwohnung</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Bleiben Sie dran</h3><p>Lernroboter-, Python- und Smart-Home-Tutorials auf Robot Éducatif.</p></aside>

