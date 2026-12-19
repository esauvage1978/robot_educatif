---
layout: ../../../layouts/DePost.astro
title: "Home Assistant Green vs Raspberry Pi 5: was wählen (2026)?"
description: "Home Assistant Green oder Raspberry Pi 5 als Smart-Home-Zentrale? Offizielle Daten im Vergleich, Lieferumfang, was Sie ergänzen müssen und für wen sich welches Gerät eignet."
heroImage: "/images/products/home-assistant-green.webp"
updated: "17. November 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "Home Assistant Green oder Raspberry Pi 5 für die erste Zentrale?"
    answer: "Green für Plug-and-Play mit Gehäuse, Speicher und Netzteil; Pi 5 4 GB wenn Sie Karte flashen, Kühler und Netzteil kaufen und mehr Leistung oder NVMe wollen."
  - question: "Reichen 4 GB auf dem Green?"
    answer: "Ja für die meisten Wohnungen mit vielen Zigbee-Geräten und wenigen Kameras. Schwere Kamera- oder Add-on-Last kann Pi 5 mit 8 GB brauchen."
  - question: "Brauche ich auf beiden einen Zigbee-USB-Stick?"
    answer: "Ja — keines hat einen Koordinator eingebaut; budgetieren Sie einen Dongle am kurzen USB-Verlängerungskabel."
---

<p><em>Zuletzt aktualisiert am 17. November 2026.</em></p>

<p><strong>Wo kaufen (Partnerlinks):</strong> <a href="/go/az-de-3341464c7e/" rel="sponsored nofollow noopener">Home Assistant Green bei Amazon</a> · <a href="/go/az-de-524be900b3/" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB bei Amazon</a>.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p>Wählen Sie den <strong>Home Assistant Green</strong> für Plug-and-Play (Gehäuse, eMMC, Netzteil). Wählen Sie den <strong>Raspberry Pi 5</strong> für mehr CPU/RAM, <strong>NVMe</strong> oder GPIO — mit Aufwand für OS-Flash, Kühler und Netzteil. Beide brauchen einen <strong>Zigbee-USB-Koordinator</strong>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="kaufkriterien">Was vor dem Kauf prüfen</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Kameralast</h3><p>Schwere Kamera-Add-ons begünstigen Pi 5 <strong>8 GB</strong>; Green reicht für viele Zigbee-Geräte.</p></div>
<div class="gt-point"><h3>Zigbee-Stick</h3><p>Dongle am Verlängerungskabel — <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">bester Zigbee-Stick</a>.</p></div>
<div class="gt-point"><h3>Strom</h3><p>Green mit Universalnetzteil; Pi 5 mit <strong>offiziellem 27-W-Netzteil</strong>.</p></div>
</div>
</section>

Beide laufen mit **Home Assistant OS** und beide sind eine ausgezeichnete lokale Smart-Home-Zentrale. Der Unterschied: **Einrichtungsaufwand gegen Flexibilität**. Die Daten stammen von den offiziellen Seiten: [Home Assistant Green](https://www.home-assistant.io/green/) und [Raspberry Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/) (geprüft am 21. Oktober 2026). Wir haben keine eigenen Benchmarks durchgeführt. Den aktuellen Preis liest man auf diesen Seiten oder im Laden, für das genaue Modell.

## 1. Daten im Vergleich

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Home Assistant Green</th>
<th scope="col"><a href="/de/marke-raspberry-pi/">Raspberry Pi</a> 5 (4 GB oder 8 GB)</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Lieferumfang</span></td>
<td data-label="Home Assistant Green"><span class="td-val">fertiges Gerät: Gehäuse, Speicher, Netzteil</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">nur die Platine</span></td>
</tr>
<tr>
<td><span class="td-val">Prozessor</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Quad-Core Cortex-A55, 1,8 GHz</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">Quad-Core Cortex-A76, 2,4 GHz</span></td>
</tr>
<tr>
<td><span class="td-val">RAM</span></td>
<td data-label="Home Assistant Green"><span class="td-val">4 GB LPDDR4X</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">4 oder 8 GB LPDDR4X (auch 1, 2 und 16 GB)</span></td>
</tr>
<tr>
<td><span class="td-val">Speicher</span></td>
<td data-label="Home Assistant Green"><span class="td-val">32 GB eMMC, eingebaut</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">microSD oder NVMe-SSD über PCIe-Erweiterung</span></td>
</tr>
<tr>
<td><span class="td-val">USB</span></td>
<td data-label="Home Assistant Green"><span class="td-val">2 × USB 2.0</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
</tr>
<tr>
<td><span class="td-val">Ethernet</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Gigabit</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">Gigabit</span></td>
</tr>
<tr>
<td><span class="td-val">WLAN</span></td>
<td data-label="Home Assistant Green"><span class="td-val">keines (nur Ethernet)</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">eingebaut (für eine Zentrale trotzdem Ethernet empfohlen)</span></td>
</tr>
<tr>
<td><span class="td-val">Netzteil</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Universalnetzteil beiliegend</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">offizielles 27-W-USB-C-Netzteil dazukaufen (auch mit EU-Stecker)</span></td>
</tr>
<tr>
<td><span class="td-val">Kühlung</span></td>
<td data-label="Home Assistant Green"><span class="td-val">lüfterlos</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">Active Cooler empfohlen</span></td>
</tr>
<tr>
<td><span class="td-val">Einrichtung</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Ethernet und Strom anschließen, homeassistant.local:8123 öffnen</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">Home Assistant OS mit dem Raspberry Pi Imager aufspielen, dann starten</span></td>
</tr>
<tr>
<td><span class="td-val">Preis</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Preis prüfen</span></td>
<td data-label="[Raspberry Pi](/de/marke-raspberry-pi/) 5 (4 GB oder 8 GB)"><span class="td-val">Preis prüfen (nur Platine: Netzteil, Gehäuse, Speicher ergänzen)</span></td>
</tr>
</tbody>
</table>
</div>

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Green</div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat"><div><h5><span>·</span></h5><p>Green für Plug-and-Play</p></div></div>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-de-3341464c7e/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Angebot ansehen</span></a></div>
<p class="when rx-affl">Partnerlink</p>
</article>
<article class="cmp-c">
<div class="brand"><b>Raspberry Pi</b> · Pi 5</div>
<div><h3 class="pname">Raspberry Pi 5 4 GB</h3></div>
<div class="cmp-body">
<img src="/images/products/raspberry-pi-5-4gb.webp" alt="Raspberry Pi 5 4GB" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat"><div><h5><span>·</span></h5><p>Pi 5 für NVMe und GPIO</p></div></div>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-de-524be900b3/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Angebot ansehen</span></a></div>
<p class="when rx-affl">Partnerlink</p>
</article>
</div></div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Green</div>
<div><span class="pname">Home Assistant Green ohne Basteln</span></div>
<div class="cmp-body">
<a href="/go/az-de-3341464c7e/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/home-assistant-green.webp" alt="Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
<div class="feat"><div><h5><span>·</span></h5><p>Green wenn Sie sofort loslegen wollen; Pi 5 wenn Sie NVMe, 8 GB RAM oder GPIO planen.</p></div></div>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-de-3341464c7e/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Home Assistant Green ohne Basteln</span></a></div>
<p class="when rx-affl">Partnerlink</p>
</article>
</div></div>
</section>

## 2. Für wen eignet sich der Green?

- Sie möchten eine **leise Box, die einfach funktioniert**, mit offiziellem Support von Nabu Casa.
- Sie planen keine aufwendigen Erweiterungen wie Videoanalyse für mehrere Kameras.
- Sie möchten Netzteil, Gehäuse, Kühler und Speicher nicht einzeln kaufen und zusammenbauen.

## 3. Für wen eignet sich ein Raspberry Pi 5?

- Sie besitzen bereits einen Pi 5 oder basteln gern.
- Sie wollen **mehr CPU und RAM** (8 GB) für Erweiterungen oder eine **NVMe-SSD** für langfristige Zuverlässigkeit.
- Sie möchten die 40-polige GPIO-Leiste für eigene Sensoren nutzen.

Unsicher bei der Speichergröße? Lesen Sie [Raspberry Pi 5: welcher RAM?](/de/raspberry-pi-5-welcher-ram/).

## 4. Hinweise für Deutschland, Österreich und die Schweiz

- **Strom**: Das Netzteil des Green ist universell (100–240 V); für den Pi 5 das **offizielle Netzteil mit EU-Stecker** kaufen statt eines Handy-Ladegeräts.
- **Verfügbarkeit**: Beide werden über offizielle Händler im deutschsprachigen Raum verkauft. Der Lagerbestand schwankt, daher Verfügbarkeit auf den oben verlinkten offiziellen Seiten prüfen.

## 5. In jedem Fall: einen Zigbee-Koordinator ergänzen

Keines der beiden Geräte hat Zigbee eingebaut. Stecken Sie einen USB-Koordinator an ein kurzes Verlängerungskabel, um Störungen zu verringern: siehe [der beste Zigbee-Stick für Home Assistant](/de/smart-home/bester-zigbee-stick-home-assistant/).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="faq" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Nachfolger des Green?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Stand Oktober 2026: offizielle Infos auf der <a href="https://www.home-assistant.io/green/">HA-Green-Seite</a>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Green statt Pi 5?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Wenn Sie nur Ethernet, Strom und <code>homeassistant.local:8123</code> wollen. Pi 5 für 8 GB RAM, NVMe oder GPIO.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">WLAN am Green?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — nur Ethernet; für die Zentrale meist vorteilhaft.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zigbee ohne Dongle?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — USB-Koordinator mit Verlängerung, siehe <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">Stick-Vergleich</a>.</p></div></details>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p><a href="/go/az-de-3341464c7e/" rel="sponsored nofollow noopener">Home Assistant Green</a> für Plug-and-Play; <strong>Raspberry Pi 5</strong>, wenn NVMe, GPIO oder mehr CPU zählen — in beiden Fällen den <a href="/de/smart-home/bester-zigbee-stick-home-assistant/">Zigbee-Stick</a> nicht vergessen.</p>
</section>