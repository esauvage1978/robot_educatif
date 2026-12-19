---
layout: ../../../layouts/DePost.astro
title: "Smart Home in der Mietwohnung: was ohne Bohren geht (DE, AT, CH)"
description: "Smart Home in der Mietwohnung ohne Bohren: Schuko-Steckdosen, Zigbee-Sensoren, Funk-Taster und transportabler Home-Assistant-Hub — was mitzieht beim Umzug."
updated: "17. November 2026"
heroImage: "/images/products/tapo-p110.webp"
faqSchema:
  - question: "Darf ich Smart Home in der Mietwohnung ohne Zustimmung installieren ?"
    answer: "Ja für Einstecken, Kleben oder Aufschrauben ohne feste Elektroarbeit: smarte Steckdosen, batteriebetriebene Sensoren, smarte Lampen."
  - question: "Womit soll ein Mieter in DE/AT/CH anfangen ?"
    answer: "Zigbee-Stick an Home Assistant plus Steckdosen und Temperatursensoren — nichts an der Wand fixiert."
  - question: "Was darf der Vermieter smarte Steckdosen verbieten ?"
    answer: "In der Regel nicht, solange die feste Installation unberührt bleibt — bei Unsicherheit schriftlich fragen."
  - question: "Zigbee oder WLAN in der Mietwohnung ?"
    answer: "WLAN-Steckdosen am schnellsten; Zigbee mit Home Assistant spart Strom bei Sensoren und bleibt lokal."

Einige Links sind Partnerlinks (`/go/`).

<div class="affiliate-disclosure">
<p><strong>Amazon-Partner</strong> — Als Amazon-Partner verdiene ich an qualifizierten Verkäufen. Ohne Mehrkosten für Sie kann Robot Éducatif eine Provision erhalten.</p>
</div>

<div class="article-toc" role="navigation" aria-label="Inhalt">
<p class="article-toc-title">Inhalt</p>
<ul>
<li><a href="#uebersicht">Übersicht</a></li>
<li><a href="#unkritisch">Unkritische Geräte</a></li>
<li><a href="#klaeren">Vorher klären</a></li>
</ul>
</div>

Als Mieter können Sie trotzdem ein vernetztes Zuhause haben. Die Regel: **Alles, was eingesteckt, geklebt oder auf eine bestehende Aufnahme geschraubt wird**, lässt sich wieder mitnehmen. Alles an der festen Elektroinstallation, an Unterputz-Schaltern oder an der Heizungsanlage braucht die Zustimmung des Vermieters — und oft eine Elektrofachkraft.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>In der Mietwohnung: <strong>smarte Steckdosen</strong>, <strong>Batterie-Sensoren</strong>, smarte Lampen und <strong>Zigbee-Taster</strong> ohne Bohren; Hub (Green oder Pi 5 + Stick) steckt um. Keine Unterputz-Module ohne Erlaubnis.</p>
</div><div class="ans-i"><img src="/images/products/tapo-p110.webp" alt="Smarte Steckdose Mietwohnung" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

## Übersicht {#uebersicht}

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Gerät</th>
<th scope="col">Montage</th>
<th scope="col">Vermieter</th>
<th scope="col">Mitnahme beim Umzug</th>
<th scope="col">Protokoll</th>
</tr></thead><tbody>
<tr>
<td data-label="Gerät"><span class="td-val">Smarte Steckdose (Schuko)</span></td>
<td data-label="Montage"><span class="td-val">einstecken</span></td>
<td data-label="Vermieter"><span class="td-val">nein</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja</span></td>
<td data-label="Protokoll"><span class="td-val">WLAN, Zigbee, Matter</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Temperatur / Luftfeuchte</span></td>
<td data-label="Montage"><span class="td-val">abstellen oder kleben</span></td>
<td data-label="Vermieter"><span class="td-val">nein</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja</span></td>
<td data-label="Protokoll"><span class="td-val">Zigbee, Bluetooth</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Tür-/Fensterkontakt</span></td>
<td data-label="Montage"><span class="td-val">Klebeband</span></td>
<td data-label="Vermieter"><span class="td-val">nein</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja (Kleber entfernen)</span></td>
<td data-label="Protokoll"><span class="td-val">Zigbee</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Smarte Lampe</span></td>
<td data-label="Montage"><span class="td-val">einschrauben</span></td>
<td data-label="Vermieter"><span class="td-val">nein</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja (alte Lampe zurück)</span></td>
<td data-label="Protokoll"><span class="td-val">Zigbee, WLAN, Matter</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Funk-Taster</span></td>
<td data-label="Montage"><span class="td-val">kleben</span></td>
<td data-label="Vermieter"><span class="td-val">nein</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja</span></td>
<td data-label="Protokoll"><span class="td-val">Zigbee</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Heizkörperthermostat</span></td>
<td data-label="Montage"><span class="td-val">ersetzt den Kopf am Heizkörper</span></td>
<td data-label="Vermieter"><span class="td-val">prüfen</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja (alten Kopf aufbewahren)</span></td>
<td data-label="Protokoll"><span class="td-val">Zigbee, Thread</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Innenkamera</span></td>
<td data-label="Montage"><span class="td-val">aufstellen</span></td>
<td data-label="Vermieter"><span class="td-val">nein (Privatsphäre beachten)</span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">ja</span></td>
<td data-label="Protokoll"><span class="td-val">WLAN</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Unterputz-Schalter, Modul hinter Schalter</span></td>
<td data-label="Montage"><span class="td-val">Elektroarbeit</span></td>
<td data-label="Vermieter"><span class="td-val"><strong>ja</strong></span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">nicht empfohlen</span></td>
<td data-label="Protokoll"><span class="td-val">—</span></td>
</tr>
<tr>
<td data-label="Gerät"><span class="td-val">Heizungsregler</span></td>
<td data-label="Montage"><span class="td-val">Verdrahtung</span></td>
<td data-label="Vermieter"><span class="td-val"><strong>ja</strong></span></td>
<td data-label="Mitnahme beim Umzug"><span class="td-val">—</span></td>
<td data-label="Protokoll"><span class="td-val">—</span></td>
</tr>
</tbody>
</table>
</div>

**Guter Start in der Mietwohnung:** Zigbee-Stick an Home Assistant plus Steckdosen und Sensoren — nichts an der Wand fixiert, beim Umzug passt alles in einen Karton. Stick: [bester Zigbee-Stick](/de/smart-home/bester-zigbee-stick-home-assistant/) · <a href="/go/az-de-268943419b/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E bei Amazon.de</a>.

## Unkritische Geräte {#unkritisch}

**Smarte Steckdosen (Typ F Schuko in DE/AT, Typ J in der CH).** Programmierbare Zusatzheizung, Verbrauch messen, aus der Ferne abschalten. Nennstrom des Herstellers beachten (häufig 16 A bei Schuko) und keine Steckdosenleisten kaskadieren. Übersicht: [smarte Steckdosen](/de/smart-home/smarte-steckdosen/).

**Batterie-Sensoren.** Temperatur, Luftfeuchte, Fenster, Wasserleck — kleben oder abstellen. Auswahl: [Zigbee-Temperatursensor](/de/smart-home/zigbee-temperatursensor/). Abziehbare Kleber schonen die Wandfarbe.

**Funk-Taster.** Ein Zigbee-Taster an der Tür kann beim Verlassen alle Lampen ausschalten — ohne Kabel an der Installation.

## Vorher klären {#klaeren}

**Heizkörperthermostate.** Am Wasserheizkörper mit Thermostatventil lässt sich der Kopf gegen ein smartes Modell tauschen, ohne zu entleeren. Alten Kopf aufheben und beim Auszug wieder montieren. Gewinde und Adapter prüfen.

**Kameras.** Technisch unproblematisch innen. Filmen von Gemeinschaftsflächen oder der Straße ist in Deutschland problematisch (Datenschutz): Kamera nur auf Ihr Eigentum richten. Orientierung: [BfDI – Videoüberwachung im Privathaushalt](https://www.bfdi.bund.de/DE/Themen/Technik/Telekommunikation/Videoüberwachung/videoueberwachung-node.html).

## Dem Vermieter überlassen

Module hinter Schaltern, Rollläden, Sicherungskasten, Heizungsregler — schriftliche Erlaubnis und Elektrofachkraft.

## Die Zentrale: diskret und transportabel

[Home Assistant Green oder Raspberry Pi 5](/de/smart-home/home-assistant-green-vs-raspberry-pi-5/) per Ethernet an den Router. Beim Umzug neu einstecken — Automatisierungen und Historie bleiben. Systemwahl: [Home Assistant, Jeedom, Homey](/de/smart-home/home-assistant-jeedom-homey-welche-zentrale/). Gesamtplan: [Einstieg Smart Home](/de/smart-home/einstieg/).

Ein Lernroboter in derselben Wohnung hängt an der Bodenfläche, am Motorengeräusch und an einer Kiste am Umzugstag: [Robotik-Ausrüstung für Mieter](/de/robotik-ausruestung-fuer-mieter/).

## FAQ {#faq}

### Darf der Vermieter smarte Steckdosen verbieten?

In der Regel nicht, solange die feste Installation unberührt bleibt und keine Schäden entstehen. Bei Unsicherheit schriftlich fragen.

### Zigbee oder WLAN in der Mietwohnung?

WLAN-Steckdosen sind am schnellsten; Zigbee mit Home Assistant spart Strom bei Sensoren und bleibt lokal. Orientierung: [Smart Home Einstieg](/de/smart-home/einstieg/) und [Kompatibilitätsmatrix](/de/smart-home/kompatibilitaetsmatrix-home-assistant-homey-zigbee-matter/).

### Was passt in einen Umzugskarton?

Steckdosen, Zigbee-Sensoren, Funk-Taster und der USB-Stick — nicht eingebaute Schalter.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><a href="/go/az-de-268943419b/" rel="sponsored nofollow noopener">ZBDongle-E</a> plus Zigbee-Steckdose und Temperatursensor — beim Umzug passt alles in einen Karton, ohne Löcher in der Wand.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Ohne Vermieter ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Einstecken, kleben, Lampen tauschen — keine feste Elektroarbeit.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Einstieg ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Zigbee-Stick, Steckdose und Temperatursensor.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Steckdosen verboten ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Meist nein, wenn nichts an der Installation geändert wird.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zigbee oder WLAN ?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>WLAN schneller; Zigbee mit HA effizienter bei Sensoren.</p></div></details></div></section>

[Alle Smart-Home-Ratgeber](/de/smart-home/)
