---
layout: ../../layouts/DePost.astro
title: "mBlock: mBot verbindet sich nicht per Bluetooth? So gehen Sie vor"
description: "mBot, mBot2 oder Codey Rocky verbindet sich in mBlock nicht per Bluetooth? Prüfen Sie USB, Firmware, Kopplung, Reichweite und Störungen. Zuerst das USB-Kabel."
updated: "19. Dezember 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/models/makeblock-mbot-mcore.webp"
faqSchema:
  - question: "Zuerst USB oder Bluetooth mit mBlock?"
    answer: "Den Roboter immer zuerst per USB validieren. USB beweist Firmware und Geräteprofil; Bluetooth ist erst danach verlässlich."
  - question: "Warum sieht mBlock meinen mBot2 nicht?"
    answer: "Oft ist mBot (mCore) statt mBot2 oder CyberPi gewählt. Richtige Generation wählen, Firmware per USB aktualisieren, dann neu koppeln."
  - question: "Schwache Batterien beim klassischen mBot?"
    answer: "Ja. Flache AA-Zellen führen zu Abbrüchen. Ersetzen und etwa einen Meter Abstand zum PC testen."
  - question: "Wann lohnt ein Bluetooth-Dongle?"
    answer: "Erst wenn mBlock aktuell ist, Firmware erneuert wurde und die Windows-Kopplung zurückgesetzt ist."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="die-antwort-in-30-sekunden">Die Antwort in 30 Sekunden</h2>
<p>Wenn <strong>mBlock</strong> per Bluetooth nicht verbindet: Roboter per <strong>USB</strong> beweisen, mBlock und <strong>Firmware</strong> aktualisieren, PC-Funk prüfen, sauber neu koppeln, auf etwa einem Meter testen. Falsches Gerät (mBot vs mBot2) und leere Batterien sind die häufigsten Ursachen — selten ein defekter Roboter.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/makeblock-mbot-mcore.webp" alt="Makeblock mBot mCore für Bluetooth-Fehlersuche" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Bluetooth-Checkliste</h2>
<ul>
<li><strong>Schritt 1:</strong> USB-Upload muss klappen, bevor Sie Funk debuggen.</li>
<li><strong>Gerät:</strong> mBot mCore, mBot2 oder Codey Rocky passend zur Hardware wählen.</li>
<li><strong>Firmware:</strong> nach größeren mBlock-Updates am Roboter erneuern.</li>
<li><strong>Windows:</strong> alte Kopplung entfernen, neu paaren — nur ein mBlock-Fenster offen lassen.</li>
<li><strong>Klassischer mBot:</strong> frische AA-Zellen, ersten Test in etwa einem Meter Entfernung.</li>
</ul>
</section>

Die **Bluetooth**-Verbindung zwischen **mBlock** und einem Roboter (**mBot**, **mBot2**, **Codey Rocky**) sorgt oft für den ersten Frust: Per USB klappt alles, kabellos nicht. Die Ursachen lassen sich in wenige Gruppen einteilen: **Software**, **Funk am PC**, **Kopplung** und **Umgebung**. Diese Prüfreihenfolge verhindert, dass man alles durcheinanderbringt.

## 1. Die Reihenfolge (keinen Schritt überspringen)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Schritt</th>
<th scope="col">Prüfen</th>
<th scope="col">Warum</th>
</tr></thead><tbody>
<tr>
<td data-label="Schritt"><span class="td-val">1</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>Roboter per USB testen</strong></span></td>
<td data-label="Warum"><span class="td-val">scheitert schon das Hochladen per USB, liegt es nicht an Bluetooth</span></td>
</tr>
<tr>
<td data-label="Schritt"><span class="td-val">2</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>mBlock aktualisieren</strong></span></td>
<td data-label="Warum"><span class="td-val">eine zum Betriebssystem passende Version nutzen</span></td>
</tr>
<tr>
<td data-label="Schritt"><span class="td-val">3</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>Firmware des Roboters aktualisieren</strong></span></td>
<td data-label="Warum"><span class="td-val">eine alte Firmware kann Bluetooth blockieren</span></td>
</tr>
<tr>
<td data-label="Schritt"><span class="td-val">4</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>Bluetooth am PC</strong></span></td>
<td data-label="Warum"><span class="td-val">Flugmodus, Fn-Taste, Treiber</span></td>
</tr>
<tr>
<td data-label="Schritt"><span class="td-val">5</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>Sauber neu koppeln</strong></span></td>
<td data-label="Warum"><span class="td-val">altes Gerät entfernen, dann neu koppeln</span></td>
</tr>
<tr>
<td data-label="Schritt"><span class="td-val">6</span></td>
<td data-label="Prüfen"><span class="td-val"><strong>Reichweite und Störungen</strong></span></td>
<td data-label="Warum"><span class="td-val">zuerst aus etwa 1 m testen</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Software und Firmware

- mBlock von der offiziellen Website installieren und die Versionshinweise zu Ihrem Modell lesen: siehe [mBlock 5 installieren](/de/mblock-5-installieren-windows/).
- Die Firmware nach der Dokumentation von [Makeblock](/de/marke-makeblock/) für **Ihren** Roboter aktualisieren. Nach einem größeren Update Roboter und PC neu starten.

## 3. Bluetooth am Computer

- Am Laptop können **Flugmodus** oder eine **Fn-Taste** den Funk ohne deutlichen Hinweis abschalten.
- Manche **USB-Bluetooth-Adapter** laufen stabiler als der eingebaute Chip: Bleiben die Fehler, einen aktuellen Bluetooth-5-Adapter testen.

## 4. Kopplung unter Windows

- Das alte Gerät unter **Einstellungen → Bluetooth und Geräte** entfernen und neu koppeln.
- Andere Apps schließen, die den Roboter belegen könnten (Fernsteuer-Apps, ein zweites mBlock-Fenster).

## 5. Reichweite und Störungen

- Zuerst **nah am Computer** testen (etwa 1 m), ohne Metallwand dazwischen.
- **USB-3.0**-Geräte wegrücken, die manche 2,4-GHz-Verbindungen stören können (kommt vor, aber nicht immer).

## 6. USB oder Bluetooth?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Situation</th>
<th scope="col">Empfehlung</th>
</tr></thead><tbody>
<tr>
<td data-label="Situation"><span class="td-val">Klasse mit 30 Schülern</span></td>
<td data-label="Empfehlung"><span class="td-val">USB zum <strong>Hochladen</strong>; Bluetooth für Tests, wenn der Raum es zulässt</span></td>
</tr>
<tr>
<td data-label="Situation"><span class="td-val">Wettbewerb oder Vorführung</span></td>
<td data-label="Empfehlung"><span class="td-val">USB oder eine <strong>am Vortag getestete</strong> Einrichtung: keine erste Bluetooth-Verbindung am Tag selbst</span></td>
</tr>
<tr>
<td data-label="Situation"><span class="td-val">Fehlersuche</span></td>
<td data-label="Empfehlung"><span class="td-val"><strong>immer</strong> zuerst per USB prüfen, bevor man den Roboter verdächtigt</span></td>
</tr>
</tbody>
</table>
</div>

**Unser Rat:** **Zuerst USB**, um zu beweisen, dass der Roboter antwortet; **dann Bluetooth**, mit aktuellem mBlock und sauberer Kopplung. Danach geht es weiter mit dem [ersten mBot-Programm](/de/erstes-mbot-programm/). Weitere Anleitungen unter [Anleitungen](/de/anleitungen/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p><strong>USB zuerst</strong> für Firmware und das richtige Geräteprofil, dann Bluetooth mit aktuellem mBlock und frischer Kopplung. Funktioniert Funk auf einem Meter, folgt das <a href="/de/erstes-mbot-programm/">erste mBot-Programm</a>; Dongles nur, wenn die eingebaute Funkkarte nach der vollen Checkliste scheitert.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Häufige Fragen</h2>
<details class="gt-fold gt-fold--faq"><summary>USB oder Bluetooth zuerst?</summary><p><strong>USB</strong> für Firmware und den ersten Upload — Funk erst nach diesem Basistest.</p></details>
<details class="gt-fold gt-fold--faq"><summary>mBlock zeigt den falschen Roboter?</summary><p><strong>mBot2</strong> oder <strong>CyberPi</strong> wählen, nicht mBot mCore, wenn Sie die neue Generation besitzen.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Bluetooth bricht beim klassischen mBot ab?</summary><p><strong>AA</strong> ersetzen, etwa <strong>1 m</strong> Abstand, <a href="/de/mblock-5-installieren-windows/">mBlock 5</a> aktuell halten.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Wann einen Bluetooth-Dongle?</summary><p>Nur wenn die sechs Schritte an der internen Funkkarte scheitern — Bluetooth 5 schlägt oft ältere Laptop-Chips.</p></details>
</section>
