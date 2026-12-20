---
layout: ../../../layouts/DePost.astro
title: "ESP32-Temperatursensor mit ESPHome für Home Assistant (Tutorial)"
description: "DHT22 oder BME280 Temperatursensor am ESP32 mit ESPHome und Home Assistant: 3,3-V-Verdrahtung, YAML und Automationen."
updated: "2. November 2026"
shareTitle: "ESP32-Temperatursensor mit ESPHome"
shareDescription: "DHT22 oder BME280 verdrahten, in Home Assistant einbinden, typische Fehler vermeiden."
heroImage: "/images/domotique/esp32/esp32-c6-devkitc.webp"
faqSchema:
  - question: "Werte springen?"
    answer: "Kurzes Kabel, gute USB-Versorgung."
  - question: "Sensor fehlt?"
    answer: "I²C-Adresse und Pins im YAML."
  - question: "Montageort?"
    answer: "Schatten, weg von Wärme."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>Sensor an <strong>3,3 V</strong> und freie GPIO, ESPHome flashen, in Home Assistant einbinden, Schwellwert testen.</p>
</div><div class="ans-i"><img src="/images/domotique/esp32/esp32-c6-devkitc.webp" alt="ESP32 DevKitC" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Die wichtigsten Punkte</h2>
<ul>
<li>Kein <strong>5 V</strong> direkt an GPIO</li>
<li>BME280 per I²C oft stabiler als DHT22</li>
<li>Entitäten nacheinander in Logs prüfen</li>
</ul>
</section>

<nav class="breadcrumb" aria-label="Brotkrumen"><a href="/de/smart-home/">Smart Home</a> · ESP32-Temperatursensor</nav>

**Kurzantwort (November 2026)** — Mit **ESP32** (*Espressif 32-Bit-Mikrocontroller mit WLAN*) und **ESPHome** (Firmware-Generator für Sensoren) bauen Sie einen **Raumtemperatur-Sensor**, der automatisch in **Home Assistant** (Smart-Home-Zentrale) erscheint. Sie brauchen nur **2,4-GHz-WLAN** — kein Eingriff in die Schuko-Installation.

Dieses Tutorial gehört zu unserem [Smart-Home-Hub](/de/smart-home/) mit [Zigbee-Temperatursensor](/de/smart-home/zigbee-temperatursensor/), [ESP32-Projektideen](/de/smart-home/esp32-smart-home-projektideen/) und [ESP32-Platinen-Vergleich](/de/smart-home/welche-esp32-platine-smart-home/).

![ESP32-C6 mit Temperatursensor — Verdrahtungsreferenz](/images/illustrations/esp32-esphome-capteur-temperature.webp)

*Werbelinks: Preise beim Händler prüfen — keine festen Beträge hier.*

## Material

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Teil</th>
<th scope="col">Rolle</th>
</tr></thead><tbody>
<tr>
<td data-label="Teil"><span class="td-val"><strong>ESP32-C6 DevKit</strong> (oder S3/classic)</span></td>
<td data-label="Rolle"><span class="td-val">WLAN, ESPHome — <a href="/de/smart-home/welche-esp32-platine-smart-home/">Platinen-Vergleich</a></span></td>
</tr>
<tr>
<td data-label="Teil"><span class="td-val"><strong>DHT22</strong></span></td>
<td data-label="Rolle"><span class="td-val">einfach, 1-Draht-Bus, ±0,5 °C typisch</span></td>
</tr>
<tr>
<td data-label="Teil"><span class="td-val"><strong>BME280</strong></span></td>
<td data-label="Rolle"><span class="td-val">I2C, genauer, plus <strong>Luftdruck</strong></span></td>
</tr>
<tr>
<td data-label="Teil"><span class="td-val">Breadboard, Dupont-Kabel, USB-Netzteil 5 V (Schuko-Adapter)</span></td>
<td data-label="Rolle"><span class="td-val">Prototyp oder Dauerbetrieb</span></td>
</tr>
</tbody>
</table>
</div>

Suche: <a href="/go/az-de-a088cd7919/" rel="sponsored nofollow noopener">ESP32-C6 bei Amazon.de</a>, [BME280 Modul](https://www.amazon.de/dp/B01M8KJ3VY?tag=roboteducat00-21) (Werbelinks).

## ESPHome in Home Assistant

*Einstellungen → Add-ons → ESPHome* installieren und starten. Offizielle Anleitung: [ESPHome getting started](https://esphome.io/guides/getting_started_hassio.html).

## Verdrahtung DHT22

DHT22 VCC  →  ESP32 3,3 V
DHT22 DATA →  GPIO4
DHT22 GND  →  GND

Optional 4,7 kΩ zwischen VCC und DATA bei langen Leitungen.

## BME280 (I2C)

VCC → 3,3 V | GND → GND | SDA → GPIO6 | SCL → GPIO7

Adresse oft `0x76` oder `0x77` — im YAML anpassen. Pinout am DevKit prüfen (C6 weicht manchmal ab).

## Gerät anlegen und flashen

1. ESPHome → **Neues Gerät** → Name `sensor-wohnzimmer` → Chip **ESP32-C6**
2. **2,4-GHz-WLAN** (ESP32 nutzt kein 5-GHz-WLAN)
3. USB am PC → **Install** → Port wählen (BOOT-Taste halten, falls nötig)
4. Danach erscheint das Gerät unter *Geräte & Dienste*

## YAML-Ausschnitt (DHT22)

sensor:
  - platform: dht
    pin: GPIO4
    model: DHT22
    temperature:
      name: "Temperatur Wohnzimmer"
    humidity:
      name: "Luftfeuchte Wohnzimmer"
    update_interval: 60s

BME280: Plattform `bme280_i2c` mit `address: 0x76`.

Nach **Speichern → Wireless install** OTA-Updates ohne Kabel.

## Automatisierung

Heizung oder [Zigbee-Steckdose](/de/smart-home/smarte-steckdosen/) bei &lt; 19 °C — siehe [Zigbee-Temperatursensor](/de/smart-home/zigbee-temperatursensor/) für YAML-Beispiele (Entitätsnamen anpassen).

## Fehlerbehebung

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Symptom</th>
<th scope="col">Lösung</th>
</tr></thead><tbody>
<tr>
<td data-label="Symptom"><span class="td-val"><strong>WLAN</strong></span></td>
<td data-label="Lösung"><span class="td-val">Nur 2,4 GHz; Gastnetz-Isolation am Router prüfen</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val"><strong>NaN am DHT22</strong></span></td>
<td data-label="Lösung"><span class="td-val">Verdrahtung, anderes GPIO, <code>update_interval</code> ≥ 60 s</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val"><strong>BME280 fehlt</strong></span></td>
<td data-label="Lösung"><span class="td-val">I2C-Adresse und SDA/SCL tauschen testen</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val"><strong>Zu warm gemessen</strong></span></td>
<td data-label="Lösung"><span class="td-val">Sensor vom ESP32-Körper entfernen (Kabel verlängern)</span></td>
</tr>
</tbody>
</table>
</div>

<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Werte springen?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Kurzes Kabel, gute USB-Versorgung.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Sensor fehlt?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>I²C-Adresse und Pins im YAML.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Montageort?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Schatten, weg von Wärme.</p></div></details></div></section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Messwerte in Home Assistant bestätigen, dann Heiz-Automationen.</p></div></article></div></section>


