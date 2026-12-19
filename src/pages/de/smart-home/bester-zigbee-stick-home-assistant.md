---
layout: ../../../layouts/DePost.astro
title: "Bester Zigbee-Stick für Home Assistant (2026) im Vergleich"
description: "SONOFF ZBDongle-E, Home Assistant Connect ZBT-2, SONOFF Dongle Lite MG21 oder ConBee II? Chips, Thread-Unterstützung, Kompatibilität mit ZHA und Zigbee2MQTT im Vergleich."
heroImage: "/images/products/sonoff-zbdongle-e.webp"
updated: "22. Oktober 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "Welcher Zigbee-Stick für Home Assistant?"
    answer: "Für die meisten der SONOFF ZBDongle-E. Für Thread und offiziellen Nabu-Casa-Support der Home Assistant Connect ZBT-2."
  - question: "ZHA oder Zigbee2MQTT?"
    answer: "ZHA ist in Home Assistant eingebaut. Zigbee2MQTT bietet mehr Gerätedetails, braucht aber einen MQTT-Broker."
  - question: "Warum ein USB-Verlängerungskabel?"
    answer: "Hält den Stick vom PC und USB-3-Ports fern und reduziert Störungen auf 2,4 GHz."
---

Für Zigbee in **Home Assistant** brauchen Sie einen **USB-Koordinator**. Zigbee läuft weltweit auf **2,4 GHz** — Sticks gelten in DE, AT und CH gleich; nur Shop und Lager variieren. Chips und Features laut Hersteller; keine eigenen Reichweitenmessungen.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p>Für die meisten: <strong>SONOFF ZBDongle-E</strong> mit externer Antenne. Wer offiziellen Nabu-Casa-Support und <strong>Thread</strong> will, nimmt den <strong>Home Assistant Connect ZBT-2</strong>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="kaufkriterien">Was vor dem Kauf prüfen</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>ZHA oder MQTT</h3><p><strong>ZHA</strong> ist integriert; <strong>Zigbee2MQTT</strong> braucht einen Broker, unterstützt aber sehr viele Geräte.</p></div>
<div class="gt-point"><h3>USB-Verlängerung</h3><p>~1 m Abstand zum PC und von USB-3-Anschlüssen — weniger 2,4-GHz-Störung.</p></div>
<div class="gt-point"><h3>Mesh verstärken</h3><p>Früh netzbetriebene Zigbee-Steckdosen als Repeater einplanen.</p></div>
</div>
</section>

<div class="article-toc" role="navigation" aria-label="TOC">
<p class="article-toc-title">Inhalt</p><ul><li><a href="#tabelle">Tabelle</a></li><li><a href="#faq">FAQ</a></li></ul>
</div>

## 1. Vergleichstabelle

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Modell</th>
<th scope="col">Chip</th>
<th scope="col">Antenne</th>
<th scope="col">Thread / Matter</th>
<th scope="col">ZHA</th>
<th scope="col">Zigbee2MQTT</th>
<th scope="col">Ideal für</th>
</tr></thead><tbody>
<tr>
<td data-label="Modell"><span class="td-val"><strong><a href="/de/marke-sonoff/">SONOFF</a> ZBDongle-E</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenne"><span class="td-val">extern</span></td>
<td data-label="Thread / Matter"><span class="td-val">nicht standardmäßig (Zigbee-Firmware)</span></td>
<td data-label="ZHA"><span class="td-val">ja</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">ja</span></td>
<td data-label="Ideal für"><span class="td-val">die meisten: gut dokumentiert</span></td>
</tr>
<tr>
<td data-label="Modell"><span class="td-val"><strong>Home Assistant Connect ZBT-2</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs MG24</span></td>
<td data-label="Antenne"><span class="td-val">intern, in optimiertem Gehäuse</span></td>
<td data-label="Thread / Matter"><span class="td-val">ja (Thread-Firmware wählbar)</span></td>
<td data-label="ZHA"><span class="td-val">ja</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">ja</span></td>
<td data-label="Ideal für"><span class="td-val">offizieller Support von Nabu Casa, Thread-fähig</span></td>
</tr>
<tr>
<td data-label="Modell"><span class="td-val"><strong>SONOFF Dongle Lite MG21</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenne"><span class="td-val">intern</span></td>
<td data-label="Thread / Matter"><span class="td-val">nicht standardmäßig</span></td>
<td data-label="ZHA"><span class="td-val">ja</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">ja</span></td>
<td data-label="Ideal für"><span class="td-val">kleinstes Budget, kleine Wohnungen</span></td>
</tr>
<tr>
<td data-label="Modell"><span class="td-val"><strong>ConBee II</strong> (dresden elektronik)</span></td>
<td data-label="Chip"><span class="td-val">deCONZ-Firmware</span></td>
<td data-label="Antenne"><span class="td-val">intern</span></td>
<td data-label="Thread / Matter"><span class="td-val">nein</span></td>
<td data-label="ZHA"><span class="td-val">ja</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">ja</span></td>
<td data-label="Ideal für"><span class="td-val">wer bereits deCONZ / Phoscon nutzt</span></td>
</tr>
</tbody>
</table>
</div>

Offizielle Seiten: [SONOFF ZBDongle-E](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e), [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [ConBee II](https://phoscon.de/en/conbee2) (dresden elektronik ist ein Hersteller aus Dresden). Preise ändern sich oft: Preis prüfen beim Händler. Aktuelle Angebote: [SONOFF ZBDongle-E bei Amazon.de](/go/az-de-cb0f773ca9/).

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-de-cb0f773ca9/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Angebot ansehen</span></a></div>
<p class="when rx-affl">Partnerlink</p>
</article>
<article class="cmp-c">
<div class="brand"><b>Nabu Casa</b> · ZBT-2</div>
<div><h3 class="pname">Home Assistant Connect ZBT-2</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="Home Assistant Connect ZBT-2" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat"><div><h5><span>·</span></h5><p>Thread-fähig, offizieller Nabu-Casa-Support — Verfügbarkeit beim Händler prüfen.</p></div></div>
</div>
<div class="cmp-foot"><a class="cta" href="https://www.home-assistant.io/connect/zbt-2/" target="_blank" rel="noopener"><span>Offizielle Seite</span></a></div>
</article>
</div></div>

## 2. ZHA oder Zigbee2MQTT?

- **ZHA** ist in Home Assistant eingebaut: der einfachste Weg für Einsteiger.
- **Zigbee2MQTT** unterstützt eine sehr große Geräteliste und liefert mehr Details, braucht aber ein MQTT-Broker-Add-on.

Alle vier Sticks oben funktionieren mit beiden.

## 3. Tipps zur Einrichtung

1. Ein **USB-Verlängerungskabel** (etwa 1 m) verwenden, um den Stick vom Computer und von USB-3-Anschlüssen fernzuhalten, die 2,4 GHz stören.
2. Zigbee- und WLAN-Kanäle trennen (zum Beispiel Zigbee-Kanal 15, 20 oder 25).
3. Früh **Zigbee-Geräte mit Netzstrom** (Steckdosen) ergänzen: Sie arbeiten als Repeater und stärken das Mesh.

## 4. Wo kaufen?

Hardware von SONOFF und Home Assistant wird über offizielle Händler und große Online-Marktplätze auch im deutschsprachigen Raum verkauft. Verfügbarkeit vor der Bestellung auf den offiziellen Seiten oben prüfen.

Sie suchen eine Zentrale? Siehe [Home Assistant Green vs Raspberry Pi 5](/de/smart-home/home-assistant-green-vs-raspberry-pi-5/).

[Alle Smart-Home-Ratgeber](/de/smart-home/)

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="faq" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Welcher Stick für die meisten?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>ZBDongle-E</strong> (externe Antenne). Thread und Nabu-Support: <strong>Connect ZBT-2</strong>. Budget/kleine Wohnung: <strong>Dongle Lite MG21</strong>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Alternative zum ZBT-2?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>SONOFF ZBDongle-E — gleicher Chiphersteller, kein Thread out of the box. Siehe Tabelle oben.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ZHA oder Zigbee2MQTT?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>ZHA = eingebaut. Zigbee2MQTT = mehr Geräte, MQTT-Broker nötig. Alle vier Sticks unterstützen beides.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Montage-Tipps?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>1 m USB-Verlängerung, weg von USB 3. Kanal 15/20/25 zu WLAN; netzbetriebene Steckdosen als Repeater.</p></div></details>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p>Für D-A-CH-Haushalte reicht meist der <a href="/go/az-de-cb0f773ca9/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a> mit Verlängerungskabel und zwei Zigbee-Steckdosen als Mesh. Thread-Pläne: <strong>Connect ZBT-2</strong> statt Bastelfirmware.</p>
</section>
