---
layout: ../../../layouts/DePost.astro
title: "10 ESP32-Projekte fürs Smart Home mit ESPHome"
description: "ESP32 Smart-Home-Projekte nach Schwierigkeit: Temperatur, Notfall-Taster, mmWave, CO₂ und mehr für Home Assistant. Übersicht Material, Kostenhinweis und FAQ."
updated: "19. Dezember 2026"
faqSchema:
  - question: "Welches ESP32-Projekt eignet sich für den Einstieg?"
    answer: "Temperatur mit DHT22 oder BME280: wenig Teile, ein bis zwei Stunden, sauberer Einstieg in ESPHome und Home Assistant."
  - question: "Brauche ich Programmierkenntnisse für ESPHome?"
    answer: "Nein. ESPHome wird per YAML konfiguriert; der Code wird automatisch erzeugt und geflasht."
  - question: "ESP32 oder fertiger Zigbee-Sensor?"
    answer: "ESP32: flexibel und oft günstiger pro Funktion, aber USB-Strom nötig. Zigbee: Batterie, Mesh, kein Kabel — dafür Koordinator in Home Assistant."
heroImage: "/images/illustrations/projets-esp32-domotique.webp"
---

> **Kurzantwort** — Starten Sie mit **Projekt 1 (Temperatur BME280/DHT22)** : wenig Teile, ein bis zwei Stunden, sauberer Einstieg in ESPHome. Danach **Notfall-Taster** oder **Status-LED**; für Präsenz **LD2410 (mmWave)**. Board-Empfehlung: [Welche ESP32-Platine?](/de/smart-home/welche-esp32-platine-smart-home/). Flashen: [ESP32 mit ESPHome](/de/smart-home/esp32-esphome-flashen/), Einbindung: [ESPHome in Home Assistant](/de/smart-home/esphome-home-assistant-installieren/).

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>ESPHome + ESP32</strong>: mit Temperatur-Sensor starten, in Home Assistant prüfen, dann Relais oder mmWave.</p>
</div><div class="ans-i"><img src="/images/illustrations/projets-esp32-domotique.webp" alt="10 ESP32-Projekte fürs Smart Home mit ESPHome" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<figure>
<a href="/de/smart-home/electrohobby-esp32-kit-auspacken/"><img src="/images/domotique/electrohobby-unboxing/14-colis-ouvert-cartes-electrohobby.webp" alt="Geöffnetes Paket von ElectroHobby.es mit ESP32-Platinen und Merkkarten" width="1600" height="2133" /></a>
<figcaption><a href="/de/smart-home/electrohobby-esp32-kit-auspacken/">Unboxing des von ElectroHobby.es geschenkten ESP32-Kits</a> — 2 ESP32-DevKit, ESP32-C3 Super Mini und Sensoren.</figcaption>
</figure>

**ESP32 + ESPHome** macht aus einem WLAN-Mikrocontroller Sensoren, Relais oder Displays für Home Assistant. Zehn Projekte nach Schwierigkeit — **Materialpreise variieren**, vor dem Kauf vergleichen (Amazon.de, Reichelt, Berrybase …). Hub: [Smart Home](/de/smart-home/) · [Einstieg](/de/smart-home/einstieg/) · [ESP32-Projekte Übersicht](/de/smart-home/esp32-smart-home-projektideen/) · [Garagentor ESP32](/de/smart-home/garagentor-smartphone-esp32-esphome/).

Board-Tipp: **ESP32-C6 DevKit** — [Welche Platine?](/de/smart-home/welche-esp32-platine-smart-home/). <a href="/go/az-de-a088cd7919/" rel="sponsored nofollow noopener">ESP32-C6-DevKitC-1 bei Amazon.de</a> (Preis beim Händler prüfen).

## Übersicht: Projekt, Schwierigkeit, Material, Protokoll

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">#</th>
<th scope="col">Projekt</th>
<th scope="col">Level</th>
<th scope="col">Typische Teile</th>
<th scope="col">Protokoll / Stack</th>
<th scope="col">Richtwert Material (EUR)*</th>
</tr></thead><tbody>
<tr><td data-label="#"><span class="td-val">1</span></td><td data-label="Projekt"><span class="td-val">Temperatur DHT22 / BME280</span></td><td data-label="Level"><span class="td-val">Einsteiger</span></td><td data-label="Typische Teile"><span class="td-val">DevKit, Sensor, USB</span></td><td data-label="Protokoll / Stack"><span class="td-val">ESPHome → HA (MQTT/API)</span></td><td data-label="Richtwert Material (EUR)*"><span class="td-val">ca. 12–28 €</span></td></tr>
<tr><td data-label="#"><span class="td-val">2</span></td><td data-label="Projekt"><span class="td-val">Notfall-Taster</span></td><td data-label="Level"><span class="td-val">Einsteiger</span></td><td data-label="Typische Teile"><span class="td-val">Taster, Widerstand</span></td><td data-label="Protokoll / Stack"><span class="td-val">ESPHome → HA</span></td><td data-label="Richtwert Material (EUR)*"><span class="td-val">ca. 8–15 €</span></td></tr>
<tr><td data-label="#"><span class="td-val">3</span></td><td data-label="Projekt"><span class="td-val">Status-LED WS2812</span></td><td data-label="Level"><span class="td-val">Einsteiger</span></td><td data-label="Typische Teile"><span class="td-val">LED-Streifen / Pixel</span></td><td data-label="Protokoll / Stack"><span class="td-val">ESPHome → HA</span></td><td data-label="Richtwert Material (EUR)*"><span class="td-val">ca. 10–22 €</span></td></tr>
<tr><td data-label="#"><span class="td-val">4–6</span></td><td data-label="Projekt"><span class="td-val">Wetterstation, Relais, mmWave</span></td><td data-label="Level"><span class="td-val">Mittel</span></td><td data-label="Typische Teile"><span class="td-val">Mehrere I²C-Sensoren, Relais, LD2410</span></td><td data-label="Protokoll / Stack"><span class="td-val">ESPHome, lokal WLAN</span></td><td data-label="Richtwert Material (EUR)*"><span class="td-val">ca. 25–55 €</span></td></tr>
<tr><td data-label="#"><span class="td-val">7–10</span></td><td data-label="Projekt"><span class="td-val">E-Paper, CO₂, Voice, Impuls</span></td><td data-label="Level"><span class="td-val">Fortgeschritten</span></td><td data-label="Typische Teile"><span class="td-val">Display, MH-Z19, Atom Echo …</span></td><td data-label="Protokoll / Stack"><span class="td-val">ESPHome / HA Automationen</span></td><td data-label="Richtwert Material (EUR)*"><span class="td-val">ca. 35–90 €</span></td></tr>
</tbody>
</table>
</div>

*Kosten: nur Richtwerte — Händlerpreise vor Bestellung prüfen; kein fester EUR-Betrag in dieser Tabelle.*

## Einsteiger (1–2 h)

### 1. Temperatur DHT22 / BME280

[Tutorial](/de/smart-home/esp32-esphome-temperatursensor/)

### 2. Notfall-Taster

GPIO-Taster → Event in HA (Alarm, alle Lichter aus).

### 3. Status-LED (WS2812)

Farbe = Hauszustand (z. B. Fenster offen, niemand zu Hause).

## Mittel (2–4 h)

### 4. Wetterstation (BME280 + BH1750)

Lokal wettervorhersagen, Rollläden automatisieren.

### 5. 4-Kanal-Relais

Steuerung von Niederspannungslasten — **kein 230 V ohne Elektrofachkraft**. Fertige WLAN-Relais: Shelly 1 Gen4 (110–240 V, bis 16 A laut [Shelly KB](https://kb.shelly.cloud/knowledge-base/shelly-1-gen4)) nur durch Fachkraft hinter dem Schalter.

### 6. mmWave-Präsenz (LD2410)

Präsenz auch bei Stillstand — besser als PIR im Büro.

## Fortgeschritten (4–8 h)

### 7. E-Paper-Wetterdisplay

### 8. CO₂ (MH-Z19B)

Lüftung/VMC bei > 1000 ppm — präziser CO₂: [SCD41 am Pi](/de/smart-home/raspberry-pi-co2-scd41-home-assistant/)

### 9. Lokaler Sprachassistent (Atom Echo / HA Voice)

Ohne Google/Alexa-Cloud.

### 10. Impulszähler (Wasser/Strom)

Linky/Teleinfo oder Hall-Sensor — Verbrauch in HA.

## Bonus-Ideen

Garagentor ([Tutorial](/de/smart-home/garagentor-smartphone-esp32-esphome/)), [Zigbee-Reichweiten-Tester für Homey Pro](/de/smart-home/zigbee-reichweiten-tester-homey-pro-esp32-c6/), Bewässerung, DIY-Alarm, ESP32-CAM-Türklinge, BME680 + Feinstaub.

## ESP32 vs. Zigbee

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">ESP32</th>
<th scope="col">Zigbee</th>
</tr></thead><tbody>
<tr>
<td data-label="ESP32"><span class="td-val">beliebig erweiterbar, oft günstiger in Teilen</span></td>
<td data-label="Zigbee"><span class="td-val">Batterie, kein Kabel, Mesh</span></td>
</tr>
<tr>
<td data-label="ESP32"><span class="td-val">USB 5 V nötig</span></td>
<td data-label="Zigbee"><span class="td-val">Koordinator nötig</span></td>
</tr>
</tbody>
</table>
</div>

Zigbee-Einstieg: [Temperatursensor](/de/smart-home/zigbee-temperatursensor/), [Stick](/de/smart-home/bester-zigbee-stick-home-assistant/).

Ressourcen: [esphome.io](https://esphome.io), [Home-Assistant-Community](https://community.home-assistant.io).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

## FAQ: ESP32-Projekte fürs Smart Home

### Welches ESP32-Projekt eignet sich für den Einstieg?

Der Temperatursensor mit DHT22 oder BME280. Er braucht wenig Bauteile, dauert ein bis zwei Stunden und zeigt, wie man ESPHome installiert und einen Sensor in Home Assistant einbindet.

### Muss ich programmieren können, um ESPHome zu nutzen?

Nein. ESPHome wird mit einer kurzen YAML-Datei eingerichtet, die Board, WLAN und Sensoren beschreibt. Das Programm wird daraus automatisch erzeugt.

### Ist ESPHome kostenlos?

Ja. ESPHome ist freie Software und lässt sich in Home Assistant als Add-on installieren, ohne Abonnement.

### ESP32 oder ESP8266 für ein neues Projekt?

Der ESP8266 funktioniert weiterhin, für neue Projekte ist der ESP32 aber die bessere Wahl: mehr GPIO-Pins, Bluetooth und neuere Varianten wie der C6 mit Thread-Unterstützung.

### Braucht ein ESP32-Sensor Internet?

Nein. Der ESP32 spricht im lokalen Netz mit Home Assistant. Internet wird nur für die Installation und Updates von ESPHome gebraucht.

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Das Wichtigste</h2>
<p class="gt-section-intro">Drei Punkte vor dem ersten Relais oder 230-V-Anschluss.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">5-V-USB zuerst</h3><p class="gt-point__text">Sensoren und Prototypen nur mit USB-Netzteil testen — 230 V nur durch eine Elektrofachkraft (z. B. Shelly hinter dem Schalter).</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">YAML statt C</h3><p class="gt-point__text">ESPHome beschreibt Board, WLAN und Sensoren deklarativ; flashen mit <a href="/de/smart-home/esp32-esphome-flashen/">Web-Flasher oder Home Assistant</a>.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Ein Knoten stabil</h3><p class="gt-point__text">Erst Temperatur in Home Assistant prüfen, dann den nächsten ESP32 — so vermeiden Sie WLAN-Chaos mit zehn halbfertigen Nodes.</p></div>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Start:</strong> Projekt 1 (Temperatur) — danach Notfall-Taster oder mmWave. Board-Tipp <a href="/de/smart-home/welche-esp32-platine-smart-home/">ESP32-C6 DevKit</a>; Zigbee für Batterie-Sensoren: <a href="/de/smart-home/zigbee-temperatursensor/">Temperatur Zigbee</a>.</p></div></article></div></section>


