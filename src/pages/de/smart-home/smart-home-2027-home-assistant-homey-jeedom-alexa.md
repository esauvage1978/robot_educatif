---
layout: ../../../layouts/DePost.astro
heroImage: /images/illustrations/home-assistant-green-vs-raspberry-pi-5.webp
title: 'Smart Home 2027: Home Assistant, Homey, Jeedom oder Alexa im Vergleich'
description: >-
  Vergleich 2027: Home Assistant, Homey Pro, Jeedom und Alexa/Google. Kosten, Local-first, Protokolle und Bedienung — die
  richtige Zentrale wählen, bevor Sie die Installation erweitern oder ein vollständig lokales Zuhause aufbauen.
updated: 28. Oktober 2026
answer30: >-
  <strong>Home Assistant</strong> für offene Local-first-Steuerung; <strong>Homey</strong> für einfachere
  Multi-Funk-Alltagspflege; <strong>Jeedom</strong> für Plugin-Zentren; <strong>Alexa/Google</strong>, wenn Sprache
  wichtiger als Datenschutz ist.
points:
  - icon: home
    title: Daten zuhause
    text: 'Prüfen Sie, was ohne Pflicht-Cloud läuft und was ein US-Konto braucht.'
  - icon: cart
    title: Gesamtkosten
    text: 'Box, Dongles, optionale Abos und Einrichtungszeit zählen mit.'
  - icon: wifi
    title: Protokolle
    text: 'Zigbee, Thread, Matter und Z-Wave zu vorhandenen Geräten passend wählen.'
  - icon: tools
    title: DIY-Niveau
    text: ESP32 und YAML sind nicht dasselbe wie eine fertige Homey-App.
conclusion: >-
  Wer YAML, MQTT und eigene Daten mag, bleibt bei <strong>Home Assistant</strong> (oft auf Green oder Pi). <strong>Homey
  Pro</strong> passt, wenn alle zu Hause eine App ohne Forum wollen. <strong>Jeedom</strong> lohnt sich mit
  Plugin-Denke. <strong>Alexa oder Google</strong> nur, wenn Sprachshortcuts wichtiger sind als lokale Kontrolle — einen
  lokalen Hub später für hartnäckige Zigbee-Geräte nachrüsten.
faq:
  - question: Von Alexa zu Home Assistant?
    answer: >-
      <strong>Raum für Raum</strong> oder Protokoll für Protokoll migrieren. Alexa kann Sprachfrontend bleiben, während
      Home Assistant oder Homey die Automatisierung steuert. Siehe <a
      href="/de/smart-home/home-assistant-jeedom-homey-welches-system/">Hub-Vergleich</a> für eine realistische
      Reihenfolge.
  - question: Homey-Abo?
    answer: >-
      <strong>Homey Pro</strong> läuft ohne Pflicht-Homey-Cloud-Abo. Einzelne Apps können kostenpflichtig sein — vor
      Heizungs- oder Sicherheitsautomatisierung prüfen.
  - question: Matter 2027?
    answer: >-
      Matter erleichtert neue Geräte über Ökosysteme hinweg, ersetzt aber keine Zigbee- oder Z-Wave-Koordinatoren für
      bestehende Netze.
---
*Auch auf [Französisch](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

Im **Jahr 2027** zählen noch vier Stacks: **Home Assistant**, **Homey Pro**, **Jeedom** und **Alexa/Google**. Vergleichen Sie Gesamtkosten, Local-first und Protokolle, bevor Sie [100 Projekte](/domotique/configurateur-projet-domotique/) skalieren oder ein [vollständig lokales Zuhause](/domotique/debuter-en-domotique-guide-complet/) aufbauen.

Für Energiezähler im Schaltschrank oder lokale Kameras nutzen wir auch [Shelly](https://www.awin1.com/cread.php?awinmid=114660&awinaffid=3126073&ued=https%3A%2F%2Fwww.shelly.com%2Fde%2Fproducts%2Fshelly-pro-3em-v2) und [IMOU](https://www.awin1.com/cread.php?awinmid=125816&awinaffid=3126073&ued=https%3A%2F%2Fstore.imou.com%2Fde-de/) — weitere Partner: [Conrad](https://www.awin1.com/cread.php?awinmid=11447&awinaffid=3126073&ued=https%3A%2F%2Fwww.conrad.de%2F) · [ELV CH](https://www.awin1.com/cread.php?awinmid=12513&awinaffid=3126073&ued=https%3A%2F%2Fwww.elv.ch%2F) · [MediaMarkt CH](https://www.awin1.com/cread.php?awinmid=14040&awinaffid=3126073&ued=https%3A%2F%2Fwww.mediamarkt.ch%2F) · [Geekbuying](https://www.awin1.com/cread.php?awinmid=10951&awinaffid=3126073&ued=https%3A%2F%2Fwww.geekbuying.com%2F).

## Vergleich 2027 nach acht Kriterien

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Kriterium</th>
<th scope="col">Home Assistant</th>
<th scope="col">Homey Pro</th>
<th scope="col">Jeedom</th>
<th scope="col">Alexa / Google</th>
</tr></thead><tbody>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>100 % lokal ohne Internet-Ausfall</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Ausgezeichnet</span></td>
<td data-label="Homey Pro"><span class="td-val">Sehr gut</span></td>
<td data-label="Jeedom"><span class="td-val">Sehr gut</span></td>
<td data-label="Alexa / Google"><span class="td-val">Teilweise (Cloud)</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Kein Pflicht-Abo</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Ja (Nabu Casa optional)</span></td>
<td data-label="Homey Pro"><span class="td-val">Ja</span></td>
<td data-label="Jeedom"><span class="td-val">Plugins teils kostenpflichtig</span></td>
<td data-label="Alexa / Google"><span class="td-val">Ja, aber Cloud-Daten</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Matter / Thread / Zigbee / Z-Wave</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Voll mit Dongles</span></td>
<td data-label="Homey Pro"><span class="td-val">Integriert</span></td>
<td data-label="Jeedom"><span class="td-val">Über Plugins</span></td>
<td data-label="Alexa / Google"><span class="td-val">Matter teilweise</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Lernkurve / DIY</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Mittel</span></td>
<td data-label="Homey Pro"><span class="td-val">Gering</span></td>
<td data-label="Jeedom"><span class="td-val">Mittel</span></td>
<td data-label="Alexa / Google"><span class="td-val">Sehr gering</span></td>
</tr>
<tr>
<td data-label="Kriterium"><span class="td-val"><strong>Anschaffungskosten Hardware</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">≈ 110–250 €</span></td>
<td data-label="Homey Pro"><span class="td-val">≈ 400–500 €</span></td>
<td data-label="Jeedom"><span class="td-val">≈ 150–350 €</span></td>
<td data-label="Alexa / Google"><span class="td-val">≈ 0–80 €</span></td>
</tr>
</tbody>
</table>
</div>

## Home Assistant 2027

Am **flexibelsten**: Matter 1.6, Reolink, Tuya lokal, ESPHome. Monatliche Updates kosten Zeit. Siehe [Green vs Raspberry Pi 5](/de/smart-home/home-assistant-green-vs-raspberry-pi-5/).

## Homey und Jeedom

Homey bleibt der König des **Plug-and-play** mit mehreren Funkarten; Jeedom überzeugt mit dem Plugin-Market auf Französisch. Langfristig oft teurer als Pi 5 plus Zigbee-Stick.

## Alexa und das Smart Home

Stark für Sprache, schwächer bei **Energie** und Offline-Szenarien. Matter mit Home Assistant kombinieren, wenn Sie beides wollen.

## Hubs und Boxen für 2027

<div class="tableau empile">
<table>
<thead><tr><th>Produkt</th><th>Einsatz</th><th>Richtpreis</th><th></th></tr></thead>
<tbody>
<tr>
<td data-label="Produkt"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Einsatz">HA OS fertig</td>
<td data-label="Richtpreis"><span class="td-val" data-amazon-price="1">Tagespreis prüfen</span></td>
<td data-label=""><a href="https://www.amazon.de/dp/B0CXVKSG19?tag=robotedude-21" rel="sponsored nofollow noopener" target="_blank">Angebot →</a></td>
</tr>
<tr>
<td data-label="Produkt"><span class="td-val">Homey Pro (2023)</span></td>
<td data-label="Einsatz">Flows, integrierte Radios</td>
<td data-label="Richtpreis"><span class="td-val">≈ 399–449 €</span></td>
<td data-label=""><a href="https://www.amazon.de/dp/B0CDY2962D?tag=robotedude-21" rel="sponsored nofollow noopener" target="_blank">Angebot →</a></td>
</tr>
</tbody>
</table>
</div>

- [Smart Home einsteigen](/de/smart-home/welche-smart-home-zentrale-fuer-einsteiger/)
- [Protokolle 2027](/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/)

**Fazit:** HA für Kontrolle; Homey für Einfachheit; Jeedom für FR-Plugins; Sprachassistenten nur ergänzend.

[Protokolle](/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/) · [Ratgeber](/de/smart-home/)
