---
layout: ../../../layouts/DePost.astro
title: "Zigbee2MQTT oder ZHA in Home Assistant: welche Lösung?"
description: "Home Assistant: ZHA oder Zigbee2MQTT? Unterschiede bei Einrichtung, MQTT-Broker, Geräteunterstützung und Wechsel, USB-Stick und typische Fehler im Überblick."
updated: "19. Dezember 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/home-assistant-zigbee2mqtt-ou-zha.webp"
faqSchema:
  - question: "ZHA oder Zigbee2MQTT für Einsteiger?"
    answer: "Meist ZHA — in Home Assistant integriert, kein MQTT-Broker nötig."
  - question: "ZHA und Zigbee2MQTT auf einem Stick?"
    answer: "Nein. Ein Koordinator, ein Stack."
  - question: "Welcher SONOFF-Dongle auf Amazon.de?"
    answer: "ZBDongle-E — /go/ Link, ember vs zstack zum Modell passen."
---



Einige Links sind Partnerlinks. Wir können eine Provision erhalten, ohne Mehrkosten für Sie.

<nav class="breadcrumb" aria-label="Brotkrumen"><a href="/de/smart-home/">Smart Home</a> · Zigbee2MQTT vs ZHA</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">Die Antwort in 30 Sekunden</h2>
<p><strong>Standard:</strong> <strong>ZHA</strong> in Home Assistant. <strong>MQTT-Tüftler:</strong> <strong>Zigbee2MQTT</strong> mit Mosquitto. <strong>Nie</strong> beides auf demselben USB-Koordinator.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-zigbee2mqtt-ou-zha.webp" alt="Zigbee und Home Assistant" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Vor der Stack-Wahl</h2>
<ul>
<li><strong>Ein Stick, ein Stack:</strong> ZHA <em>oder</em> Zigbee2MQTT.</li>
<li><strong>MQTT:</strong> Zigbee2MQTT nur mit Broker-Lust.</li>
<li><strong>Geräte:</strong> Kompatibilität vor dem Kauf prüfen.</li>
<li><strong>USB:</strong> kurzes Verlängerungskabel weg vom WLAN.</li>
<li><strong>Dongle:</strong> <a href="/go/az-de-cb0f773ca9/">SONOFF ZBDongle-E</a> — Stand 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Koordinator auf einen Blick</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-de-cb0f773ca9/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA und Zigbee2MQTT</li><li>Externe Antenne</li></ul><p><strong>−</strong></p><ul><li>Treiber ember vs zstack beachten</li></ul><p><strong>Hauptnachteil:</strong> Falsche Firmware frustriert Einsteiger.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>Tagespreis</b></span><span class="when">Stand 19/12/2026</span><a class="cta v" href="/go/az-de-cb0f773ca9/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article></div></div>
</section>

Sie haben einen **Zigbee-Stick** am Raspberry Pi oder Home Assistant Green — Home Assistant bietet **ZHA** und **Zigbee2MQTT**. Beide verbinden Sensoren und Schuko-Steckdosen mit HA, auf unterschiedliche Weise. Basierend auf [ZHA-Doku](https://www.home-assistant.io/integrations/zha/) und [Zigbee2MQTT](https://www.zigbee2mqtt.io/guide/getting-started/) (Oktober 2026).

<p>Smart-Home-Hub: <a href="/de/smart-home/">alle Ratgeber</a> · Stick-Vergleich: <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">bester Zigbee-Stick 2026</a> · Protokolle: <a href="/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/">Zigbee, Wi-Fi, Thread, Matter</a>.</p>

![SONOFF ZBDongle-E — USB-Zigbee-Koordinator mit externer Antenne](/images/products/sonoff-zbdongle-e.webp)

<p><em>SONOFF ZBDongle-E — funktioniert mit ZHA und Zigbee2MQTT; Stick per <strong>USB-Verlängerung</strong> vom Pi entfernen (2,4-GHz-Störungen).</em></p>

## Architektur-Kurzüberblick

- **Schnell starten:** **ZHA** — integriert, kein MQTT-Broker nötig.
- **Tüfteln, exotische Geräte, MQTT auch außerhalb HA:** **Zigbee2MQTT** — eigene Weboberfläche, Gerätekatalog online.
- **Nur eines gleichzeitig pro Stick** — ein Koordinator pro Netz.

ZHA:           Sensor → USB-Stick → Home Assistant
Zigbee2MQTT:   Sensor → Stick → Z2M → Mosquitto → Home Assistant

## Tabelle

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col"><strong>ZHA</strong></th>
<th scope="col"><strong>Zigbee2MQTT</strong></th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Läuft in</span></td>
<td data-label="**ZHA**"><span class="td-val">Home Assistant</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">separate App / Container</span></td>
</tr>
<tr>
<td><span class="td-val">MQTT</span></td>
<td data-label="**ZHA**"><span class="td-val">nein</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Mosquitto nötig</span></td>
</tr>
<tr>
<td><span class="td-val">Installation</span></td>
<td data-label="**ZHA**"><span class="td-val">wenige Klicks</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Mosquitto, Repo, App, Assistent</span></td>
</tr>
<tr>
<td><span class="td-val">Sticks</span></td>
<td data-label="**ZHA**"><span class="td-val">Silicon Labs, TI, deCONZ, ZiGate</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">TI (zStack), Silicon Labs (ember) empfohlen</span></td>
</tr>
<tr>
<td><span class="td-val">Geräte außerhalb HA</span></td>
<td data-label="**ZHA**"><span class="td-val">nein</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">ja (MQTT)</span></td>
</tr>
<tr>
<td><span class="td-val">Hardware</span></td>
<td data-label="**ZHA**"><span class="td-val">wie HA</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">mindestens Pi 4 empfohlen für Z2M-App</span></td>
</tr>
</tbody>
</table>
</div>

Stick-Vergleich: [bester Zigbee-Stick](/de/smart-home/bester-zigbee-stick-home-assistant/). **SONOFF ZBDongle-E** funktioniert mit beiden Stacks. Der Preis steht auf der Seite des Händlers.

**Tipp:** Stick per **USB-Verlängerung** (Abstand 30–50 cm zum Pi/Router) — weniger Störung durch USB-3.0 und WLAN 2,4 GHz. Foto oben: ZBDongle-E mit externer Antenne.

![SONOFF Dongle Lite — kompakter Koordinator](/images/products/sonoff-dongle-lite-mg21.webp)

## ZHA einrichten

1. Stick einstecken (Verlängerung)
2. *Einstellungen → Geräte & Dienste → Integration hinzufügen → ZHA*
3. Seriellen Port wählen (EZSP für ZBDongle-E)
4. Gerät koppeln: *Einstellungen → Konnektivität → Zigbee → Gerät hinzufügen*

## Zigbee2MQTT (Home Assistant OS)

1. **Mosquitto broker** installieren und starten
2. Repo `https://github.com/zigbee2mqtt/hassio-zigbee2mqtt` in der App-Store-Depotliste
3. App **Zigbee2MQTT** (stable) installieren
4. Assistent: Stick wählen, WLAN-Kanal berücksichtigen
5. Geräte in der Z2M-Weboberfläche koppeln

Wenn ZHA den Stick nutzt: **ZHA zuerst entfernen**.

Beispiel ZBDongle-E:

adapter: ember
port: /dev/serial/by-id/usb-…-if00-port0

## Wechsel zwischen ZHA und Z2M

Migration **ohne Neukopplung** ist offiziell nur **innerhalb ZHA** (Stick tauschen mit Backup). Wechsel ZHA ↔ Z2M bedeutet praktisch **Neu-Pairing** — vorher entscheiden. Vollständiges HA-Backup anlegen.

## Häufige Fehler

- ZHA und Z2M gleichzeitig auf einem Stick
- Geräte fallen raus: WLAN-Kanal fixieren, **netzbetriebene Zigbee-Repeater** (Schuko-Steckdosen) hinzufügen; Lampe am Wandschalter aus = schwaches Mesh
- Auf Debian/Ubuntu: `modemmanager` kann USB blockieren — ZHA-Doku

## Profil

- **5–20 Standardgeräte:** ZHA
- **MQTT-Skripte** (z. B. [Türsensor Pi](/de/smart-home/raspberry-pi-tuersensor-benachrichtigung/)): Zigbee2MQTT
- **Konkretes Modell:** in [Z2M-Geräteliste](https://www.zigbee2mqtt.io/supported-devices/) und ZHA-Kompatibilität suchen

Weiter: [Home Assistant Pi 5](/de/smart-home/home-assistant-raspberry-pi-5-installation/), [Temperatursensor](/de/smart-home/zigbee-temperatursensor/), [Steckdosen](/de/smart-home/smarte-steckdosen/).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ZHA oder Zigbee2MQTT für Einsteiger?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>ZHA</strong> — eingebaut, kein MQTT-Broker nötig.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Beides auf einem Stick?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>Nein</strong> — ein Koordinator, ein Stack gleichzeitig.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SONOFF-Dongle bei Amazon.de?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/go/az-de-cb0f773ca9/">ZBDongle-E</a> — Firmware <code>ember</code> vs. <code>zstack</code> je nach Modell.</p></div></details>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Mit <strong>ZHA</strong> starten, solange kein MQTT-Workflow geplant ist. Zu <strong>Zigbee2MQTT</strong> wechseln, wenn ein konkretes Gerät nur dort läuft — vorher Z2M-Liste prüfen, Neu-Pairing einkalkulieren.</p></div></article></div>
</section>
