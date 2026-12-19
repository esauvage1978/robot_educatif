---
layout: ../../layouts/DePost.astro
title: "mBlock 5 unter Windows 10 und 11 installieren (Schritt für Schritt) (Tutorial)"
description: "mBlock 5 kostenlos unter Windows 10/11 installieren: offizieller Makeblock-Download, UAC, SmartScreen und CH340-Treiber."
updated: "22. Oktober 2026"
heroImage: "/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp"
faqSchema:
  - question: "SmartScreen blockiert?"
    answer: "Mehr Info → Trotzdem ausführen, wenn die Quelle mblock.cc ist."
  - question: "Kein COM-Port?"
    answer: "CH340-Treiber und USB-Datenkabel prüfen."
  - question: "Keine Admin-Rechte?"
    answer: "<a href=\"/de/mblock-online-ohne-installation/\">mBlock online</a> in Chrome."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p>Von <strong>mblock.cc</strong> laden, UAC bestätigen, CH340-Treiber installieren, dann mBlock öffnen und Roboter hinzufügen.</p>
</div><div class="ans-i"><img src="/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp" alt="mBlock 5 unter Windows" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Die wichtigsten Punkte</h2>
<ul>
<li>Nur offizieller Download von <strong>mblock.cc</strong></li>
<li>Administratorrechte für ~380 MB Installer</li>
<li><strong>CH340</strong>-Treiber nach erstem USB-Anschluss</li>
</ul>
</section>

**mBlock 5 ist kostenlos** auf der offiziellen Website [mblock.cc](https://www.mblock.cc/en-us/download/) erhältlich. Es ist die auf Scratch basierende App von [Makeblock](/de/marke-makeblock/) zum Programmieren von Robotern wie **mBot** und **mBot2** und kann auch auf Python umschalten. Diese Anleitung führt Sie durch die Installation unter Windows 10 oder 11.

## Bevor Sie beginnen

- Ein PC mit Windows 10 oder 11 und einem **Administratorkonto** (oder ein Erwachsener, der eines hat).
- Etwa **1 GB** freier Speicherplatz für Download und installierte App (das Installationsprogramm selbst hat rund 380 MB).
- Eine stabile Internetverbindung.

Kein PC? mBlock läuft auch im Browser unter [ide.mblock.cc](https://ide.mblock.cc/), mit dem Hilfsprogramm **mLink** zum Verbinden der Hardware.

## Schritt 1: Installationsprogramm herunterladen

1. **[mblock.cc, Download](https://www.mblock.cc/en-us/download/)** öffnen.
2. **Windows** wählen und **mBlock 5** herunterladen.
3. Die `.exe`-Datei landet im Ordner **Downloads**.

## Schritt 2: Installationsprogramm ausführen

1. Doppelklick auf die `.exe`-Datei.
2. Windows fragt **„Möchten Sie zulassen, dass durch diese App Änderungen an Ihrem Gerät vorgenommen werden?“** (Benutzerkontensteuerung): auf **Ja** klicken.
3. Die Installation läuft von selbst, mit Fortschrittsbalken.
4. Wenn **Fertig stellen** erscheint, ist mBlock installiert und eine Verknüpfung liegt auf dem Desktop.

## Schritt 3: Erster Start

mBlock 5 öffnen und im Bereich **Geräte** Ihr Gerät wählen (zum Beispiel **mBot** oder **mBot2**). Die Sprache der Oberfläche, auch Deutsch, lässt sich in den Einstellungen der App ändern.

## Schnelle Lösungen

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Problem</th>
<th scope="col">Was Sie versuchen können</th>
</tr></thead><tbody>
<tr>
<td data-label="Problem"><span class="td-val">Die <code>.exe</code> startet nicht</span></td>
<td data-label="Was Sie versuchen können"><span class="td-val">Rechtsklick → <strong>Eigenschaften</strong> → <strong>Zulassen</strong> anhaken, falls angezeigt; als Administrator ausführen; erneut herunterladen.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">„Der Computer wurde durch Windows geschützt“ (SmartScreen)</span></td>
<td data-label="Was Sie versuchen können"><span class="td-val"><strong>Weitere Informationen</strong> → <strong>Trotzdem ausführen</strong>, nur wenn die Datei von mblock.cc stammt.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">Installation bricht mit Fehler ab</span></td>
<td data-label="Was Sie versuchen können"><span class="td-val">Ihr Virenschutz blockiert eventuell: Installationsprogramm zulassen und erneut versuchen.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">Keine Administratorrechte (Schul-PC)</span></td>
<td data-label="Was Sie versuchen können"><span class="td-val">Die IT-Abteilung fragen oder die Browserversion nutzen.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">Roboter wird nicht erkannt</span></td>
<td data-label="Was Sie versuchen können"><span class="td-val">Zuerst per USB anschließen; für Bluetooth beim mBot die Hilfeseiten von Makeblock lesen.</span></td>
</tr>
</tbody>
</table>
</div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Nach der Installation in mBlock das Gerät <strong>mBot (mCore)</strong> hinzufügen — ohne diesen Schritt fehlen die orangen Robotik-Blöcke. Installer ~380 MB; CH340-Treiber direkt nach dem ersten USB-Test.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SmartScreen blockiert?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Mehr Info → Trotzdem ausführen, wenn die Quelle mblock.cc ist.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Kein COM-Port?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>CH340-Treiber und USB-Datenkabel prüfen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Keine Admin-Rechte?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/de/mblock-online-ohne-installation/">mBlock online</a> in Chrome.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">mBlock kostenlos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ja — Desktop und Browser; Konto nur für Cloud-Projekte optional.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Welcher Roboter?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/de/bester-programmierbarer-roboter-fuer-kinder/">Vergleich nach Alter</a> — danach <a href="/de/erstes-mbot-programm/">erstes Programm</a>.</p></div></details></div></section>

