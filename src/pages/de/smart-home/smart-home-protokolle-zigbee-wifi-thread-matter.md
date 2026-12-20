---
layout: ../../../layouts/DePost.astro
title: "Smart-Home-Protokolle: Zigbee, WLAN, Z-Wave, Thread und Matter erklärt"
description: "Welches Funkprotokoll passt zu Ihrem Zuhause? Frequenzen, Mesh, Gateway, Stromverbrauch und Home-Assistant-Kompatibilität im Vergleich — für Deutschland, Österreich und die Schweiz."
updated: "24. Oktober 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>Für <strong>Zigbee-Sensoren</strong> starten Sie mit <strong>USB-Koordinator</strong> an Home Assistant. <strong>WLAN</strong> für Steckdosen. <strong>Matter</strong> vereinheitlicht Ökosysteme — Katalog noch kürzer als Zigbee. <a href="/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/">Kompatibilitätsmatrix</a>.</p>
</div><div class="ans-i"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="1200" height="800" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Checkliste</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Gateway</h3><p>Zigbee/Z-Wave/Thread brauchen Koordinator.</p></div>
<div class="gt-point"><h3>2,4 GHz</h3><p>Dongle per USB-Verlängerung vom Router weg.</p></div>
<div class="gt-point"><h3>Lokal</h3><p>Home-Assistant-Integrationen ohne Pflicht-Cloud.</p></div>
</div>
</section>

<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div><div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-de-cb0f773ca9/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>~20–45 €</b></span><span class="when">Stand 19. Dezember 2026</span><a class="cta v" href="/go/az-de-cb0f773ca9/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article></div></div>

Bevor Sie den ersten Sensor kaufen, entscheiden Sie, **welche Sprache Ihre Geräte sprechen**. Eine WLAN-Steckdose (Schuko), ein Zigbee-Sensor und eine Matter-Lampe lassen sich nicht gleich anschließen — und diese Wahl bestimmt, welche Zentrale Sie brauchen. Diese Seite fasst die fünf Protokolle zusammen, die Sie im Handel sehen, anhand der offiziellen Dokumentationen ([Connectivity Standards Alliance](https://csa-iot.org/all-solutions/matter/), [Thread Group](https://www.threadgroup.org/What-is-Thread/Overview), [Z-Wave Alliance](https://z-wavealliance.org/), [Home-Assistant-Integrationen](https://www.home-assistant.io/integrations/)).

## Das Wichtigste in einer Tabelle

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Protokoll</th>
<th scope="col">Frequenz (Europa)</th>
<th scope="col">Netz</th>
<th scope="col">Gateway nötig</th>
<th scope="col">Verbrauch</th>
<th scope="col">In Home Assistant</th>
</tr></thead><tbody>
<tr>
<td data-label="Protokoll"><span class="td-val"><strong>WLAN</strong></span></td>
<td data-label="Frequenz (Europa)"><span class="td-val">2,4 GHz (manchmal 5 GHz)</span></td>
<td data-label="Netz"><span class="td-val">Stern um den Router</span></td>
<td data-label="Gateway nötig"><span class="td-val">nein</span></td>
<td data-label="Verbrauch"><span class="td-val">hoch: Geräte am Netz</span></td>
<td data-label="In Home Assistant"><span class="td-val">je nach Marke (lokal oder Cloud)</span></td>
</tr>
<tr>
<td data-label="Protokoll"><span class="td-val"><strong>Zigbee</strong></span></td>
<td data-label="Frequenz (Europa)"><span class="td-val">2,4 GHz (IEEE 802.15.4)</span></td>
<td data-label="Netz"><span class="td-val">Mesh: netzbetriebene Geräte leiten weiter</span></td>
<td data-label="Gateway nötig"><span class="td-val">ja: Koordinator (USB-Stick)</span></td>
<td data-label="Verbrauch"><span class="td-val">sehr niedrig: Sensoren monatelang mit Knopfzelle</span></td>
<td data-label="In Home Assistant"><span class="td-val">ZHA (integriert) oder Zigbee2MQTT</span></td>
</tr>
<tr>
<td data-label="Protokoll"><span class="td-val"><strong>Z-Wave</strong></span></td>
<td data-label="Frequenz (Europa)"><span class="td-val">868,4 MHz</span></td>
<td data-label="Netz"><span class="td-val">Mesh</span></td>
<td data-label="Gateway nötig"><span class="td-val">ja: Z-Wave-Controller</span></td>
<td data-label="Verbrauch"><span class="td-val">sehr niedrig</span></td>
<td data-label="In Home Assistant"><span class="td-val">Z-Wave JS</span></td>
</tr>
<tr>
<td data-label="Protokoll"><span class="td-val"><strong>Thread</strong></span></td>
<td data-label="Frequenz (Europa)"><span class="td-val">2,4 GHz (IEEE 802.15.4)</span></td>
<td data-label="Netz"><span class="td-val">Mesh, IPv6</span></td>
<td data-label="Gateway nötig"><span class="td-val">ja: Border Router</span></td>
<td data-label="Verbrauch"><span class="td-val">sehr niedrig</span></td>
<td data-label="In Home Assistant"><span class="td-val">Thread- und Matter-Integrationen</span></td>
</tr>
<tr>
<td data-label="Protokoll"><span class="td-val"><strong>Matter</strong></span></td>
<td data-label="Frequenz (Europa)"><span class="td-val">über WLAN, Thread oder Ethernet</span></td>
<td data-label="Netz"><span class="td-val">gemeinsame Anwendungsschicht</span></td>
<td data-label="Gateway nötig"><span class="td-val">hängt vom Transport ab</span></td>
<td data-label="Verbrauch"><span class="td-val">hängt vom Transport ab</span></td>
<td data-label="In Home Assistant"><span class="td-val">Matter-Integration</span></td>
</tr>
</tbody>
</table>
</div>

**Unser Tipp für den Einstieg: Zigbee** mit einem Koordinator-Stick an Home Assistant. Das Sortiment ist groß, Sensoren sind günstig und halten lange mit der Batterie, alles bleibt lokal. Stick-Vergleich: [bester Zigbee-Stick für Home Assistant](/de/smart-home/bester-zigbee-stick-home-assistant/).

## WLAN: am einfachsten, nicht am sparsamsten

Ein WLAN-Gerät verbindet sich direkt mit dem Router — kein Gateway. Ideal für eine [smarte Steckdose (Schuko)](/de/smart-home/smarte-steckdosen/) oder eine Kamera. Für kleine Batterie-Sensoren ist WLAN zu stromhungrig, und jedes Gerät belegt einen Platz im WLAN. Viele Einsteiger-WLAN-Produkte laufen über die Cloud des Herstellers: Prüfen Sie vor dem Kauf eine **lokale** Integration.

## Zigbee: der Standard für Sensoren

Zigbee nutzt IEEE 802.15.4 bei 2,4 GHz. Netzbetriebene Geräte (Steckdosen, Lampen) **leiten** Nachrichten weiter — je mehr Sie haben, desto weiter reicht das Netz. Ein **Koordinator** (meist USB-Stick) und Home Assistant mit ZHA oder Zigbee2MQTT steuern das Netz. Details: [Zigbee2MQTT oder ZHA](/de/smart-home/zigbee2mqtt-oder-zha-home-assistant/). Beispiel: [Zigbee-Temperatursensor](/de/smart-home/zigbee-temperatursensor/) hält monatelang mit einer Knopfzelle.

**Achtung:** Zigbee und WLAN teilen sich 2,4 GHz. Entfernen Sie den Stick per USB-Verlängerung vom Router und wählen Sie nicht überlappende Kanäle.

## Z-Wave: robust, schmaler Katalog

Z-Wave sendet bei **868,4 MHz** in Europa — weg vom WLAN. Das Netz ist gemischt und zertifiziert. Dafür ist die Auswahl kleiner und Module oft teurer als Zigbee-Äquivalente. Die Frequenz ist regional unterschiedlich (908,4 MHz in den USA): Ein US-Modul funktioniert in Deutschland nicht.

## Thread und Matter: die nächste Generation

**Thread** ist ein stromsparendes Mesh auf IEEE 802.15.4 mit IPv6; ein **Border Router** verbindet es mit dem Heimnetz (manche Router und Lautsprecher haben einen eingebaut).

**Matter** ist keine Funktechnik, sondern eine gemeinsame Sprache ([CSA](https://csa-iot.org/all-solutions/matter/), Version 1.0 seit Oktober 2022) über WLAN, Thread oder Ethernet. Ein Matter-Gerät kann von mehreren Ökosystemen gleichzeitig gesteuert werden. Die Geräteliste wächst, ist aber noch kürzer als bei Zigbee — Kategorie vor dem Kauf prüfen.

## Empfehlung nach Situation

- **Einstieg mit Home Assistant:** Zigbee für Sensoren, lokales WLAN für Steckdosen und Kameras.
- **Apple, Google und Amazon gleichzeitig:** Matter-Geräte bevorzugen.
- **Beton, große Distanzen:** Z-Wave oder Zigbee mit vielen Steckdosen als Repeater.
- **Eigene Sensoren basteln:** [ESP32 mit ESPHome](/de/smart-home/esp32-esphome-temperatursensor/) (WLAN; manche Boards auch Thread — [welche ESP32-Platine](/de/smart-home/welche-esp32-platine-smart-home/)).

Weiter: [Smart Home für Einsteiger](/de/smart-home/einstieg/), [Home Assistant, Jeedom, Homey](/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/), [Smart Home in der Mietwohnung](/de/smart-home/smart-home-mietwohnung-ohne-bohren/).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Brauche ich ein Zigbee-Gateway?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ja — USB-Koordinator am Pi oder Green; Stick-Vergleich im <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">Kaufbericht</a>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Matter statt Zigbee?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Matter ist die App-Schicht; der Zigbee-Katalog für Sensoren ist 2026 noch breiter.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zentrale und Protokolle?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/">Kompatibilitätsmatrix</a> nach Hub und Funk.</p></div></details>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Mit <strong>Home Assistant</strong> zuerst <strong>Zigbee</strong> für Batterie-Sensoren und lokales WLAN für Steckdosen — Matter lohnt, wenn Alexa, Google und Apple dieselben Geräte steuern sollen.</p></div></article></div></section>
