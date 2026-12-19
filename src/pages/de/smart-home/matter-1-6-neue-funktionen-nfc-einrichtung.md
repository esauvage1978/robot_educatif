---
layout: ../../../layouts/DePost.astro
title: "Matter 1.6 (17. Juni 2026): NFC, Multi-Admin und Smart Home"
description: "Matter 1.6 vom 17. Juni 2026: NFC-Einrichtung, Multi-Admin, neue Geräteklassen. Auswirkungen auf Home Assistant, Hardware und Checkliste für D-A-CH."
updated: "19. Dezember 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Brauche ich Matter 1.6 für Home Assistant?"
    answer: "Nein — bestehende Zigbee- und WLAN-Geräte laufen weiter."
  - question: "Ist NFC Pflicht?"
    answer: "Nein — QR-Codes bleiben; NFC beschleunigt die Einrichtung."
  - question: "Welche Home-Assistant-Version?"
    answer: "2026.10 oder neuer (7. Oktober 2026)."
  - question: "Thread und Zigbee mischen?"
    answer: "Ja — Border Router für Matter, USB-Stick für Zigbee-Sensoren."
---


Einige Links sind Partnerlinks (`/go/`). Preise am 19. Dezember 2026 geprüft — Tagespreis vor dem Kauf prüfen.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">Die Antwort in 30 Sekunden</h2>
<p>Am <strong>17. Juni 2026</strong> veröffentlichte die CSA <strong>Matter 1.6</strong>: schnellere <strong>NFC-Einrichtung</strong>, robusteres <strong>Multi-Admin</strong> zwischen Home Assistant, Apple Home und Google Home sowie erweiterte Energie-Cluster. <strong>Home Assistant 2026.10+</strong> einspielen, <strong>Zigbee-Stick</strong> für Sensoren behalten, Matter-Hardware nur kaufen, wenn 1.6 und lokale Steuerung im Datenblatt stehen.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Home Assistant als Matter- und Zigbee-Zentrale" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

*Französische Version:* [Matter 1.6 (FR)](/domotique/matter-1-6-nouveautes-nfc-maison-connectee/).

Am **17. Juni 2026** veröffentlichte die Connectivity Standards Alliance **Matter 1.6**. Wer ein [lokales Smart Home](/de/smart-home/einstieg/) ohne Pflicht-Cloud will, spürt das bei neuer Hardware und wenn mehrere Ökosysteme dieselbe Steckdose teilen.

## Was Matter 1.6 ändert

### NFC-Einrichtung (Tap-to-Pair)

Koppeln per **NFC-Tag** statt winzigem QR-Code hinter Sicherung oder Lampe. Manche Geräte lassen sich **stromlos** vorkonfigurieren; die Freigabe folgt nach Netzspannung.

### Erweitertes Multi-Admin (Multi-Fabric)

**Multi-Fabric** hält **Apple Home**, **Google Home**, **Alexa** und **Home Assistant** auf demselben Matter-Gerät — ohne jedes Mal Automatisierungen zu löschen, wenn der Hersteller 1.6 sauber umsetzt.

### HVAC, Energie, neue Geräteklassen

Thermostate und Energiegeräte liefern **Lastmanagement** und Tarifsignale einheitlicher. Kamera- und Schloss-Cluster reiften in 1.6-Vorschauen — Datenblatt des exakten SKU vor dem Kauf lesen.

## Thread-Border-Router und Koordinatoren

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Hardware</th><th scope="col">Rolle</th><th scope="col">Hinweis</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee an HA</td><td>Unser Standard, wenn HA die Zentrale ist</td></tr>
<tr><td>Apple TV 4K (3. Gen.)</td><td>Thread-Border-Router</td><td>Stark in Apple-Haushalten</td></tr>
<tr><td>HomePod mini</td><td>Thread-Border-Router</td><td>Gleiches WLAN wie Endgeräte</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Zigbee per USB</td><td>Bestehende Sensoren auf ZHA/Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Auswirkung auf Home Assistant

**Home Assistant 2026.10** (7. Oktober 2026) oder neuer für Matter-Fixes zu 1.6: stabilere Inbetriebnahme, bessere Batterie-Entitäten, Reolink/Tuya (siehe [Release 2026.10](/de/smart-home/home-assistant-2026-10-matter-reolink-tuya-batterien/)). Matter ersetzt Ihr Zigbee-Sensor-Netz nicht — [Zigbee-Stick-Vergleich](/de/smart-home/bester-zigbee-stick-home-assistant/) behalten.

## Checkliste vor dem Kauf

1. Listet das Angebot **Matter over Thread** oder WLAN und **Matter 1.6**?
2. Gibt es einen **Thread-Border-Router** im selben LAN?
3. Steuert Home Assistant das Gerät **lokal**, nicht nur über eine Cloud-Brücke?

## Hardware aus unseren Ratgebern

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Drei Einstiege für lokales Matter</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-de-f13148907f/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green hub" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Fertige lokale Zentrale</li><li>Matter-Controller integriert</li><li>Passend zu unseren Installationsratgebern</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>Tagespreis</b></span><span class="when">Stand 19.12.2026</span><a class="cta v" href="/go/az-de-f13148907f/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-de-268943419b/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA und Zigbee2MQTT</li><li>Hält Zigbee-Sensoren</li><li>USB an Pi oder Green</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 20–45 €</b></span><span class="when">Stand 19.12.2026</span><a class="cta v" href="/go/az-de-268943419b/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">P110M (Matter)</h3></div>
<div class="cmp-body">
<a href="/go/az-de-a088cd7919/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Tapo P110M smarte Steckdose" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter + Verbrauchsmessung</li><li>Guter erster Commissioning-Test</li><li>Parallel zum Zigbee-Mesh</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 22–28 €</b></span><span class="when">Stand 19.12.2026</span><a class="cta v" href="/go/az-de-a088cd7919/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article></div></div>
</section>

## Protokoll-Kontext für 2027

Vor dem Austausch laufender Hardware: [Matter, Thread und Zigbee 2027](/de/smart-home/matter-thread-zigbee-wifi-protokoll-wahl-2027/). NFC und Multi-Admin erleichtern die Einrichtung — ein stabiles Zigbee-Netz bleibt trotzdem wertvoll.

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Matter 1.6 Pflicht für HA?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — bestehende Zigbee- und WLAN-Geräte laufen weiter. 1.6 betrifft vor allem neue Matter-Hardware.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">NFC zwingend?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — QR-Codes bleiben; NFC beschleunigt die Kopplung, wenn der Hersteller einen Tag anbietet.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Welche HA-Version?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>2026.10</strong> (7. Oktober 2026) oder neuer, bevor Sie neue Matter-SKUs kaufen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Thread und Zigbee am Pi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ja: Matter/Thread über Border Router oder ZBT-2; Zigbee-Sensoren am USB-Koordinator.</p></div></details>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p><strong>Home Assistant aktualisieren</strong>, bei Matter-over-Thread einen Border Router einplanen und den <a href="/go/az-de-268943419b/" rel="sponsored nofollow noopener">Zigbee-Stick</a> für Sensoren behalten. Eine Matter-Steckdose lokal in Betrieb nehmen, bevor das System wächst — Pfad im [Smart-Home-Hub](/de/smart-home/).</p>
</section>