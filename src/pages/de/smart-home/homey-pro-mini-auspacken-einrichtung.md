---
layout: ../../../layouts/DePost.astro
title: "Homey Pro mini: Auspacken und Einrichtung (Teil 1)"
description: "Homey Pro mini von Athom: Lieferumfang, Ethernet, App-Einrichtung Schritt für Schritt — etwa 15 Minuten bis „Alles bereit!“ für Smart-Home-Nutzer in DE, AT und CH."
updated: "24. Oktober 2026"
---

*Test begonnen am 23. Oktober 2026.*

Der **Homey Pro mini** ist die kompakte Zentrale von Athom: Zigbee, Matter, Thread, Z-Wave, 433 MHz und Infrarot ohne extra Funk-Sticks. Dieser erste Teil beschreibt **Lieferumfang und Einrichtung** von der Box bis zum Bildschirm „Alles bereit!“ in der App.


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>Zum Lieferumfang des Homey Pro mini gehören ein flaches Ethernet-Kabel und ein USB‑C-Netzteil. Bis die App „Alles bereit!“ meldet, dauert es etwa 15 Minuten.</p>
</div><div class="ans-i"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey Pro mini" width="900" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Worauf Sie vor dem Kauf achten sollten</h2>
<p class="gt-section-intro">Vor dem Kauf oder Anschluss lohnen sich diese drei Checks.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">RJ45</h3><p class="gt-point__text">Der Homey Pro mini hat bereits einen Ethernet-Anschluss. Den USB‑C-Adapter des großen Homey Pro brauchen Sie nicht.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Standort</h3><p class="gt-point__text">Planen Sie Platz in der Nähe Ihres Routers oder Switches ein.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Protokolle</h3><p class="gt-point__text">Prüfen Sie, ob die geplanten Geräte Zigbee, Matter oder Thread unterstützen.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Das getestete Produkt im Überblick</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Athom</b></div>
<div><h3 class="pname">Homey Pro mini</h3></div>
<div class="cmp-body">
<a href="/go/az-de-2285c95e2d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey Pro mini" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Kompakt</li><li>Ethernet-Kabel inklusive</li><li>Gleiche Funkstandards wie die Pro-Reihe</li></ul><p><strong>−</strong></p><ul><li>Weniger CPU-Reserve</li><li>Für sehr große Häuser ungeeignet</li></ul><p><strong>Hauptnachteil:</strong> Bei sehr großen Installationen bietet er weniger Leistungsreserven als der große Homey Pro.</p></div>
</div>
<div class="cmp-foot"><span class="when">Stand vom 7. November 2026</span><a class="cta v" href="/go/az-de-2285c95e2d/" rel="sponsored nofollow noopener" target="_blank">Bei Amazon ansehen</a> </div>
</article></div></div>
</section>

Vergleich mit anderen Systemen: [Home Assistant, Jeedom, Homey](/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/).

## Kurzfassung

**Bisher positiv**
- Sehr **einfache, geführte Einrichtung** (ca. 15 Minuten)
- Software-Update startet automatisch (bei uns etwa 4 Minuten)
- **Ethernet RJ45** und flaches Netzwerkkabel in der Box
- Hausstruktur (Etagen, Räume) gleich am Anfang
- Beim Gerät hinzufügen: 433 MHz, IR, Matter, Z-Wave, Zigbee

**Noch offen**
- Mitgeliefertes Ethernet-Adapter-Kit ist für den **großen** Homey Pro gedacht, nicht für den Homey Pro mini (eigenes RJ45)
- Noch keine Geräte gekoppelt — Reichweite und Flows folgen in Teil 2

## Lieferumfang

1. Homey Pro mini
2. Flaches Ethernet-Kabel
3. USB-C-Kabel
4. USB-Netzteil (Schuko/EU je nach Shop)
5. Hinweise „Legal & Safety“ mit QR zu [setup.homey.app](https://setup.homey.app)

Kleines schwarzes Gehäuse, LED an der Front — passt neben Router oder Fritzbox.

## Anschlüsse

Hinten: **RJ45** und **USB-C** (Strom). Wi-Fi geht auch; für eine feststehende Box ist **Ethernet** stabiler.

Der separate „Homey Pro Ethernet Adapter“ (USB-C → LAN) brauchen Sie **nur beim großen Homey Pro** ohne LAN-Buchse. Der Test dieses Modells: [Auspacken und Einrichtung](/de/smart-home/homey-pro-auspacken-einrichtung/).

## Einrichtung in der App

1. App installieren (QR auf dem Beileger)
2. Homey-Konto anlegen
3. Automatisches **Firmware-Update** — währenddessen nicht trennen
4. Anzahl Etagen und Räume wählen (Keller, Dach, Garage, Garten …)
5. **Thread-Netz** konfigurieren (Berechtigung in der App)
6. „Alles bereit!“ — dann „Neues Gerät“ mit Protokollwahl

Rechnen Sie mit **etwa 15 Minuten** inklusive Update.

Offizielle Produktseite: [Homey Pro mini](https://homey.app/de-de/homey-pro-mini/) (Preis beim Hersteller).

## FAQ

**Ethernet-Adapter für den Homey Pro mini?** Nein — RJ45 ist eingebaut.

**Dauer?** Ca. 15 Minuten in unserem Test.

**Welches Protokoll zuerst?** [Zigbee, WLAN, Thread, Matter](/de/smart-home/smart-home-protokolle-zigbee-wifi-thread-matter/).

**Teil 2:** Matter auf Thread und Zigbee-Geräte koppeln, erste Flows.

Weiter: [Smart Home Einstieg](/de/smart-home/einstieg/). Homey Pro mini [bei Amazon.de](/go/az-de-3b70aa74e6/) (Werbelink, Verfügbarkeit prüfen).

[Alle Smart-Home-Ratgeber](/de/smart-home/)
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Braucht der Homey Pro mini den USB-Ethernet-Adapter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Nein. Der Homey Pro mini hat einen eigenen RJ45-Anschluss, und ein flaches Kabel liegt bei.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Ethernet oder WLAN?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Beides ist möglich. Wir sind wegen der höheren Stabilität beim Kabel geblieben.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Wann sollte man Geräte koppeln?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Sobald der Bildschirm „Alles bereit!“ erscheint. Im nächsten Teil der Serie geht es um das Koppeln von Matter- und Zigbee-Geräten.</p></div>
</details>
</div>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Die Einrichtung geht schnell und unkompliziert: Der Homey Pro mini ist einsatzbereit, und das Ethernet-Kabel liegt kostenlos bei.</p></div></article></div>
</section>

