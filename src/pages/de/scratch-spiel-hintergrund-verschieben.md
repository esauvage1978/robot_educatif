---
layout: ../../layouts/DePost.astro
title: "Scratch: einen Hintergrund mit den Pfeiltasten verschieben"
description: "Teil 1: einen Boden zeichnen, der breiter ist als die Bühne, und ihn mit den Pfeiltasten um 5 Pixel verschieben."
updated: "12. November 2026"
faqSchema:
  - question: "Für wen ist dieses Tutorial?"
    answer: "Für Einsteiger und Fortgeschrittene, die Scratch: einen Hintergrund mit den Pfeiltasten verschieben Schritt für Schritt nacharbeiten."
  - question: "Alles auf einmal installieren?"
    answer: "Nein — testen Sie jeden Schritt einzeln, bevor Sie weitermachen."
  - question: "Wo Hilfe finden?"
    answer: "Verlinkte Lektionen lesen oder unten auf der Seite eine Frage stellen."
heroImage: "/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>Scratch: einen Hintergrund mit den Pfeiltasten verschieben</strong> — Teil 1: einen Boden zeichnen, der breiter ist als die Bühne, und ihn mit den Pfeiltasten um 5 Pixel verschieben.</p>
</div><div class="ans-i"><img src="/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp" alt="Illustration eines Kindes vor einem Jump-and-Run-Spiel" width="960" height="540" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Was Sie vorher prüfen sollten</h2>
<ul>
<li>Voraussetzungen des Tutorials lesen</li>
<li>Zuerst eine Mini-Version testen</li>
<li>Sicherungskopie der Dateien behalten</li>
</ul>
</section>


Das ist der erste Teil einer Reihe. Er baut den Boden eines Spiels und lässt ihn mit den Pfeiltasten laufen. Figur, Plattformen und Sprung stehen nicht auf dieser Seite.

## 1. Vorher

[mBlock 5 unter Windows installieren](/de/mblock-5-installieren-windows/) oder [Scratch](https://scratch.mit.edu/) öffnen. Bühne, Figur und Blockkategorien sollten bekannt sein: [Oberfläche von mBlock 5](/de/erste-schritte-mblock-5/). Das [Quadrat](/de/scratch-aktivitaet-quadrat/) ist ein erstes Skript an einer Figur.

Mehrere Skripte können auf derselben Figur liegen und gleichzeitig laufen. Der Skriptbereich zeigt das ausgewählte Objekt.

![mBlock-Oberfläche: Bühne mit Panda, Figurenliste, Blockkategorien und Skriptbereich](/images/blog/tutoriels-mblock/jeu-video-interface-mblock-de.webp)

*Die mBlock-Oberfläche mit Bühne, Figuren und Blockkategorien.*

## 2. Einen Boden zeichnen, der breiter ist als die Bühne

Der Boden ist eine **Figur**, kein Bühnenbild. Das Bühnenbild hat keine Kategorie **Bewegung**, also kein x.

1. Unter **Figuren** auf **hinzufügen**, dann **Malen**.
2. Eine Platte zeichnen, deren Oberseite auf der ganzen Strecke eine Farbe hat.
3. Mehrere Teile mit **in Bitmap umwandeln** und danach dem Befehl, der die Auswahl zu einer Form macht, zusammenfassen. Die englische Oberfläche nennt den zweiten Schritt oft im Bitmap-Werkzeug.
4. Die Platte duplizieren (Strg+C, Strg+V), fünf Kopien ausrichten, alles markieren (Strg+A) und wieder zusammenfassen.
5. Diesen Block an den rechten Rand der Zeichenfläche schieben und eine Platte ansetzen. In der ursprünglichen Übung stand die Breite dann auf 841 Pixel. Lesen Sie die Zahl auf Ihrem Bildschirm.
6. Wiederholen, bis das Kostüm mindestens 7 000 Pixel breit ist. Die Scratch-Bühne ist 480 Pixel breit.

![Kostümeditor von mBlock mit einem Teil des Bodens, der auf beiden Seiten über den Bühnenbereich hinausragt](/images/blog/tutoriels-mblock/jeu-video-sol-editeur-costumes-de.webp)

*Der Beispielboden im Kostümeditor: Nur ein Teil ist sichtbar, weil er 7 000 Pixel breit ist.*

## 3. Das Programm

Die Bühne geht von x = −240 bis x = 240. Das x der Figur ist die Mitte des Kostüms. Pfeil rechts: der Boden wandert 5 Pixel nach links. Pfeil links: umgekehrt.

Legen Sie drei Variablen **nur für diese Figur** an: `decor_largeur` (gelesene Breite), `decor_debut` (Start-x), `decor_fin` (End-x).

Wenn die grüne Flagge angeklickt wird:

1. setze `decor_largeur` auf diese Breite (im Beispiel 7 000);
2. setze `decor_debut` auf `(decor_largeur / 2) − 240`;
3. setze `decor_fin` auf `240 − (decor_largeur / 2)`;
4. gehe zu x: `decor_debut`, y: 0.

Bei 7 000 ist der Start 3 260 und das Ende −3 260. Der linke Rand des Kostüms liegt dann am linken Bühnenrand. Diese Rechnung wurde für diese Aktualisierung nicht in Scratch nachgespielt. Wenn der Boden nicht links startet, passen Vorzeichen oder gelesene Breite nicht zum Kostüm.

![mBlock-Skript zur grünen Flagge: decor_largeur auf 7000, Berechnung von decor_debut und decor_fin, dann gehe zu x decor_debut y 0](/images/blog/tutoriels-mblock/jeu-video-variables-initialisation-de.webp)

*Das Startskript der Figur Decor.*

In **wiederhole fortlaufend**:

- wenn **Pfeil rechts gedrückt** und **x-Position > decor_fin**, **ändere x um −5**;
- wenn **Pfeil links gedrückt** und **x-Position < decor_debut**, **ändere x um 5**.

Kontrolle: grüne Flagge, der Boden steht links. Pfeil rechts verschiebt ihn und stoppt bei `decor_fin`. Pfeil links bringt ihn zurück und stoppt bei `decor_debut`.

![Die beiden Skripte für Pfeil rechts und links in mBlock, neben der Bühne mit dem Boden bei x 3260](/images/blog/tutoriels-mblock/jeu-video-fleches-bornes-de.webp)

*Nach der grünen Flagge steht der Boden in der Startposition. Jeder Pfeil hat ein eigenes Skript.*

Dieses mBlock-Programm herunterladen: [decor-defilement.mblock](/capture/jeu-video-partie1/decor-defilement.mblock)

## 4. Weiter

Beispiele auf [Scratch](https://scratch.mit.edu/). Auf dieser Website: [das Quadrat](/de/scratch-aktivitaet-quadrat/), [mBlock 5 installieren](/de/mblock-5-installieren-windows/), [erstes mBot-Programm](/de/erstes-mbot-programm/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Wenn sich der <strong>Hintergrund</strong> mit den Pfeiltasten verschiebt und die Figur auf der Bühne bleibt, ist Teil&nbsp;1 geschafft — als Nächstes Kollisionen oder Punktestand in Scratch, oder der Sprung zu <a href="/de/mblock-vs-scratch/">mBlock</a> mit Hardware.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Für wen ist dieses Tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Für Einsteiger und Fortgeschrittene, die Scratch: einen Hintergrund mit den Pfeiltasten verschieben Schritt für Schritt nacharbeiten.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Alles auf einmal installieren?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Nein — testen Sie jeden Schritt einzeln, bevor Sie weitermachen.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wo Hilfe finden?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Verlinkte Lektionen lesen oder unten auf der Seite eine Frage stellen.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Häufige Fragen</h2>
<div class="ac-grid">
<a href="/de/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/de/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart Home</h3></a>
<a href="/de/lernroboter-8-jahre/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Lernroboter 8 Jahre</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Bleiben Sie dran</h3><p>Lernroboter-, Python- und Smart-Home-Tutorials auf Robot Éducatif.</p></aside>

