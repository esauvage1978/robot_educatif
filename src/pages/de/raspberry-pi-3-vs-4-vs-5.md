---
layout: ../../layouts/DePost.astro
title: "Raspberry Pi 3 vs 4 vs 5: welchen 2026 kaufen?"
description: "Raspberry Pi 3 Model B, Pi 4 Model B und Pi 5 im Vergleich: CPU, RAM, USB, Ethernet, PCIe und Stromversorgung. Datentabelle und eine klare Empfehlung für jeden Einsatz."
updated: "19. Dezember 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp"
faqSchema:
  - question: "Lohnt 2026 noch ein Raspberry Pi 3?"
    answer: "Nur bei Weiterverwendung oder sehr leichten GPIO-Skripten. Neu kaufen: Pi 4 oder Pi 5 wegen USB 3 und RAM."
  - question: "Pi 4 oder Pi 5 für Home Assistant?"
    answer: "Pi 5 mit 4 GB und Zigbee-Stick als DIY-Weg; Home Assistant Green als fertige Alternative."
  - question: "Wo kaufen Leser in DE einen Pi 5?"
    answer: "Offizielle Händler oder Amazon.de über /go/ — Revision und Zubehör prüfen."
---

Einige Links sind Partnerlinks. Wir können eine Provision erhalten, ohne Mehrkosten für Sie.

<nav class="breadcrumb" aria-label="Brotkrumen"><a href="/de/">Start</a> · <a href="/de/vergleiche/">Vergleiche</a> · Raspberry Pi 3 vs 4 vs 5</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">Die Antwort in 30 Sekunden</h2>
<p><strong>Nur Weiterverwenden:</strong> Pi 3. <strong>Preis/Leistung Server:</strong> Pi 4 (4 GB+). <strong>CPU, PCIe, 16 GB:</strong> Pi 5 mit Kühlung und 27-W-Netzteil.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="Raspberry Pi im Vergleich" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Was zwischen den Generationen wechselt</h2>
<ul>
<li><strong>USB und Ethernet:</strong> Pi 4/5 bringen USB 3 und echtes Gigabit.</li>
<li><strong>RAM:</strong> Pi 3 stoppt bei 1 GB; Pi 5 bis 16 GB.</li>
<li><strong>PCIe:</strong> nur Pi 5 — NVMe will Kühlung und Netzteil.</li>
<li><strong>Wärme:</strong> Pi 5 braucht aktive Kühlung.</li>
<li><strong>Amazon.de:</strong> <a href="/go/az-de-eac07b1bad/">Pi 5 8 GB</a> — Stand 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Empfohlene Neukauf-Platine</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Raspberry Pi</b></div>
<div><h3 class="pname">Raspberry Pi 5 (8 GB)</h3></div>
<div class="cmp-body">
<a href="/go/az-de-eac07b1bad/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/raspberry-pi-5-8gb.webp" alt="Raspberry Pi 5 8 GB" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Cortex-A76, PCIe</li><li>Home Assistant, Desktop, Teen-Linux</li></ul><p><strong>−</strong></p><ul><li>Nur Platine — Netzteil, Gehäuse, microSD extra</li><li>Heizt ohne Kühler</li></ul><p><strong>Hauptnachteil:</strong> Gesamtbudget höher als Pi 4.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>Tagespreis</b></span><span class="when">Stand 19/12/2026</span><a class="cta v" href="/go/az-de-eac07b1bad/" rel="sponsored nofollow noopener" target="_blank">Amazon.de</a></div>
</article></div></div>
</section>

Zwischen **[Raspberry Pi](/de/marke-raspberry-pi/) 3 Model B**, **Pi 4 Model B** und **Pi 5** liegt nicht nur ein Preisunterschied: **USB 3**, **echtes Gigabit-Ethernet**, **zwei Bildschirmausgänge**, dann **PCIe** und bis zu **16 GB RAM** beim Pi 5 verändern, was ein Projekt leisten kann. Die Daten stammen von den offiziellen Produktseiten von Raspberry Pi ([Pi 3 B](https://www.raspberrypi.com/products/raspberry-pi-3-model-b/), [Pi 4 B](https://www.raspberrypi.com/products/raspberry-pi-4-model-b/), [Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/)).

## 1. Datentabelle

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col"><strong>Pi 3 Model B</strong></th>
<th scope="col"><strong>Pi 4 Model B</strong></th>
<th scope="col"><strong>Raspberry Pi 5</strong></th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">SoC</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">Broadcom BCM2837</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">Broadcom BCM2711</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Broadcom BCM2712</span></td>
</tr>
<tr>
<td><span class="td-val">CPU</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">4 × Cortex-A53, 1,2 GHz</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">4 × Cortex-A72, 1,8 GHz</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">4 × Cortex-A76, 2,4 GHz</span></td>
</tr>
<tr>
<td><span class="td-val">GPU / Video</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">VideoCore IV, 1 × HDMI (Standardgröße)</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">VideoCore VI, 2 × Micro-HDMI (4K)</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">VideoCore VII, 2 × Micro-HDMI (4Kp60)</span></td>
</tr>
<tr>
<td><span class="td-val">RAM</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">1 GB LPDDR2</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">1 / 2 / 4 / 8 GB LPDDR4-3200</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">1 / 2 / 4 / 8 / 16 GB LPDDR4X-4267</span></td>
</tr>
<tr>
<td><span class="td-val">Ethernet</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">100 Mbit/s</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">Gigabit</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Gigabit</span></td>
</tr>
<tr>
<td><span class="td-val">WLAN / Bluetooth</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">802.11n, BT 4.1</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">802.11ac, BT 5.0</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">802.11ac, BT 5.0</span></td>
</tr>
<tr>
<td><span class="td-val">USB</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">4 × USB 2.0</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
</tr>
<tr>
<td><span class="td-val">PCIe</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">nein</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">nein</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">PCIe 2.0 ×1</span></td>
</tr>
<tr>
<td><span class="td-val">Stromversorgung</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">Micro-USB 5 V, 2,5 A</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">USB-C 5 V, 3 A</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">USB-C 5 V, 5 A empfohlen</span></td>
</tr>
<tr>
<td><span class="td-val">GPIO</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">40 Pins</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">40 Pins</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">40 Pins</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Was sich im Alltag ändert

- **Pi 3**: gebraucht leicht zu finden und sehr gut dokumentiert, aber **1 GB RAM** und **kein USB 3** bremsen Surfen, Kompilieren und Datenübertragung.
- **Pi 4**: **USB 3 + echtes Gigabit** machen ihn ab 4 GB zu einem ordentlichen kleinen NAS, Server oder Linux-Desktop.
- **Pi 5**: neuere CPU, bis zu **16 GB**, **PCIe** für schnellen Speicher, aber anspruchsvoller bei **Kühlung** und **Stromversorgung**.

## 3. Preise

Die Preise für Raspberry Pi schwanken oft (Lagerbestand, Händlermargen, Mehrwertsteuer). Vergleichen Sie den **aktuellen Preis** bei einem [zugelassenen Händler](https://www.raspberrypi.com/resellers/). Prüfen Sie immer die Revision der Platine und den Lieferumfang (Netzteil, Kühler).

## 4. Welcher Raspberry Pi für welchen Zweck?

**Beim Pi 3 bleiben**, wenn Sie vorhandene Hardware weiterverwenden oder ein sehr leichtes Projekt betreiben (GPIO, ein Sensor, ein kleines Skript).

**Zum Pi 4 greifen** für ein bescheidenes Selbstbau-NAS, einen Server mit Durchsatzbedarf, USB-3-Laufwerke oder einen günstigen Linux-Desktop für den Alltag.

**Den Pi 5 wählen**, wenn Sie CPU-Reserven, 8 GB oder mehr oder den PCIe-Bus brauchen. Planen Sie aktive Kühlung und das 27-W-Netzteil ein. Unsicher bei der Speichergröße? Lesen Sie [Raspberry Pi 5: welcher RAM?](/de/raspberry-pi-5-welcher-ram/).

**Für Home Assistant** funktioniert ein Pi 5 mit 4 GB plus Zigbee-Stick gut; die fertige Alternative ist Home Assistant Green (siehe [Vergleich](/de/smart-home/home-assistant-green-vs-raspberry-pi-5/)).

**Für Jugendliche zwischen nackter Platine und Roboter** verbindet ein Pi-basierter Bausatz wie der [SunFounder PiCar-X](https://www.sunfounder.com/products/picar-x?ref=tpytgtyp) (Affiliate-Link, Pi nicht enthalten) beides.

## 5. Wo kaufen in Deutschland, Österreich und der Schweiz?

Raspberry Pi führt seine zugelassenen Händler Land für Land auf der [offiziellen Händlerseite](https://www.raspberrypi.com/resellers/). Achten Sie beim offiziellen Netzteil auf die Version mit **EU-Stecker**.

**Kurz gesagt:** Pi 3 = die historische Referenz, heute knapp bemessen; Pi 4 = der beste Kompromiss für Netzwerk und USB; Pi 5 = höchste Leistung und meiste RAM, auf Kosten von Wärme und Preis.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p>Neukauf 2026: <strong>Pi&nbsp;5</strong> (4–8&nbsp;GB) für Desktop, Home Assistant oder Teen-Projekte. <strong>Pi&nbsp;4</strong> wenn der Bestand reicht und USB/Netz reichen. <strong>Pi&nbsp;3</strong> nur weiterverwenden, nicht neu kaufen — Details: [RAM Pi&nbsp;5](/de/raspberry-pi-5-welcher-ram/).</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Häufige Fragen</h2>
<details class="gt-fold gt-fold--faq"><summary>Pi 3 2026 noch kaufen?</summary><p>Nur Weiterverwendung oder leichte Skripte. Neu: Pi 4 oder Pi 5.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Pi 4 oder Pi 5 für Home Assistant?</summary><p>Pi 5 4 GB + Zigbee-Stick DIY; <a href="/de/smart-home/home-assistant-green-vs-raspberry-pi-5/">Green</a> weniger Tuning.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Pi 5 auf Amazon.de?</summary><p><a href="/go/az-de-eac07b1bad/">Listing</a> oder <a href="https://www.raspberrypi.com/resellers/">Händler</a>.</p></details>
</section>
