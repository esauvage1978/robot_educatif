---
layout: ../../layouts/DePost.astro
title: "Arduino C Lektion 1: Sketch, setup(), loop() und Serial"
description: "So ist ein Arduino-Sketch aufgebaut: setup() läuft einmal, loop() wiederholt sich, Serial zeigt Debug. Lektion 1, 12 Übungen mit Lösungen, Schritt für Schritt."
updated: "23. Oktober 2026"
faqSchema:
  - question: "Leicht"
    answer: "Übung 1: Schreibe einen leeren Sketch, der kompiliert: leere `setup()` und `loop()`. <span class=\"exo-badge exo-badge--simple\">Leicht</span>"
  - question: "Mittel"
    answer: "Übung 5: Deklariere eine Konstante `const int BAUD = 9600;` und verwende sie. <span class=\"exo-badge exo-badge--intermediate\">Mittel</span>"
  - question: "Fortgeschritten"
    answer: "Übung 9: Gib jede Sekunde `millis()` aus (Millisekunden seit dem Start). <span class=\"exo-badge exo-badge--advanced\">Fortgeschritten</span>"
heroImage: "/images/illustrations/c-arduino-environnement-structure-sketch.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">Die Antwort in 30 Sekunden</h2>
<p><strong>Arduino C Lektion 1: Sketch, setup(), loop() und Serial</strong> — So ist ein Arduino-Sketch aufgebaut: setup() läuft einmal, loop() wiederholt sich, Serial zeigt Debug. Lektion 1, 12 Übungen mit Lösungen, Schritt für Schritt.</p>
</div><div class="ans-i"><img src="/images/illustrations/c-arduino-environnement-structure-sketch.webp" alt="Arduino C Lektion 1: Sketch, setup(), loop() und Serial" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Drei Punkte vor dem Start</h2>
<ul>
<li>Voraussetzungen noch einmal lesen</li>
<li>Zuerst eine Mini-Version testen</li>
<li>Sicherungskopie der Dateien behalten</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Tagespreis · Stand November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-de-a693911536/" rel="sponsored nofollow noopener">mBot auf Amazon.de</a> — Programmierroboter zum Üben zwischen den Lektionen.</p>
</article>


**Arduino C** ist C/C++ für Mikrocontroller. In der Robotik ist die Idee einfach: Dein Programm läuft auf der Platine **in einer Schleife**, liest **Sensoren** und steuert **Aktoren** (LEDs, Motoren, Summer). Dies ist Lektion 1 unseres [Arduino-Kurses](/de/arduino/); der Code läuft auf jeder UNO-kompatiblen Platine, auch auf der eines [Arduino-Roboterbausatzes](/de/arduino-roboter-bausatz-fuer-kinder/).

In dieser Lektion lernst du:

- den Aufbau eines **Sketches** (`setup()` / `loop()`);
- wie du prüfst, ob er kompiliert;
- wie du **Serial** zur Fehlersuche nutzt;
- ein paar gute Gewohnheiten von Anfang an.

> Auf einem Makeblock mBot (mCore-Platine), der über mBlock in Arduino C programmiert wird, gilt dieselbe Logik, ergänzt um die Makeblock-Bibliotheken.

## 1. Aufbau: `setup()` und `loop()`

Fast jeder Arduino-Sketch enthält:

- `setup()`: läuft beim Start **einmal**;
- `loop()`: läuft **immer wieder**.

```text
Platine startet
  └── setup() (einmal)
        └── loop() (endlos wiederholt)
```

```cpp
void setup() {
  // läuft einmal
}

void loop() {
  // läuft endlos
}
```

## 2. Überprüfen und hochladen

- **Überprüfen / Kompilieren** findet Fehler, ohne den Roboter anzufassen.
- **Hochladen** überträgt das Programm auf die Platine.

Ändere **wenig auf einmal**, kompiliere oft und teste Schritt für Schritt. Die [Arduino IDE](https://www.arduino.cc/en/software) ist für Windows, macOS und Linux kostenlos.

## 3. Fehlersuche mit `Serial`

`Serial` schreibt Meldungen an den Computer (serieller Monitor). Das ist das Arduino-Gegenstück zu `print()` in Python.

```cpp
void setup() {
  Serial.begin(9600);
  Serial.println("Hallo!");
}

void loop() {
  Serial.println("Running");
  delay(1000);
}
```

- Rufe `Serial.begin(...)` immer in `setup()` auf und stelle im seriellen Monitor dieselbe Geschwindigkeit ein.
- Überflute die Schnittstelle nicht: füge ein `delay(...)` ein oder nutze später `millis()`.

## 4. Gute Gewohnheiten von Anfang an

- **Klare Namen**: `counter`, `distance_cm`, `state`.
- `const` für Konstanten: `const int LED_PIN = 13;`
- Keine „magischen Zahlen“ (`9600`, `13`, `1000`) im Code verteilen: lieber benannte Konstanten.

## Übungen (12)

Die Lösungen sind verborgen: Klicke auf **Lösung anzeigen**.

### Leicht

**Übung 1**: Schreibe einen leeren Sketch, der kompiliert: leere `setup()` und `loop()`. <span class="exo-badge exo-badge--simple">Leicht</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {}
void loop() {}</code></pre>
</div>
</details>

**Übung 2**: Starte `Serial` mit 9600 Baud in `setup()`. <span class="exo-badge exo-badge--simple">Leicht</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {}</code></pre>
</div>
</details>

**Übung 3**: Gib beim Start einmal `Hallo` aus. <span class="exo-badge exo-badge--simple">Leicht</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  Serial.println("Hello");
}
void loop() {}</code></pre>
</div>
</details>

**Übung 4**: Gib in `loop()` alle 2 Sekunden `Running` aus. <span class="exo-badge exo-badge--simple">Leicht</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {
  Serial.println("Running");
  delay(2000);
}</code></pre>
</div>
</details>

### Mittel

**Übung 5**: Deklariere eine Konstante `const int BAUD = 9600;` und verwende sie. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int BAUD = 9600;

void setup() {
  Serial.begin(BAUD);
}
void loop() {}</code></pre>
</div>
</details>

**Übung 6**: Lege eine globale Variable `int counter = 0;` an, gib sie jede Sekunde aus und erhöhe sie dann. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int counter = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(counter);
  counter++;
  delay(1000);
}</code></pre>
</div>
</details>

**Übung 7**: Gib `counter=` und den Wert in derselben Zeile aus. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int counter = 0;

void setup() { Serial.begin(9600); }

void loop() {
  Serial.print("counter=");
  Serial.println(counter);
  counter++;
  delay(1000);
}</code></pre>
</div>
</details>

**Übung 8**: Zähle nur von 0 bis 9, gib dann `ENDE` aus und halte an (gewollte Endlosschleife). <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int counter = 0;

void setup() { Serial.begin(9600); }

void loop() {
  if (counter &lt;= 9) {
    Serial.println(counter);
    counter++;
    delay(500);
  } else {
    Serial.println("END");
    while (true) {
      // stop
    }
  }
}</code></pre>
</div>
</details>

### Fortgeschritten

**Übung 9**: Gib jede Sekunde `millis()` aus (Millisekunden seit dem Start). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {
  Serial.println(millis());
  delay(1000);
}</code></pre>
</div>
</details>

**Übung 10**: Gib ohne `delay` nach 3 Sekunden einmal `READY` aus, mit `millis()` (Tipp: Startzeit speichern). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long t0 = 0;
bool shown = false;

void setup() {
  Serial.begin(9600);
  t0 = millis();
}

void loop() {
  if (!shown &amp;&amp; (millis() - t0 &gt;= 3000)) {
    Serial.println("READY");
    shown = true;
  }
}</code></pre>
</div>
</details>

**Übung 11**: Schreibe eine Funktion `void logValue(const char* name, int v)`, die `name=v` ausgibt. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logValue(const char* name, int v) {
  Serial.print(name);
  Serial.print('=');
  Serial.println(v);
}

void setup() {
  Serial.begin(9600);
  logValue("score", 42);
}
void loop() {}</code></pre>
</div>
</details>

**Übung 12**: Erkläre `Serial.print` und `Serial.println` in einem Kommentar und verwende beide. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  // print: no line break
  // println: adds a line break at the end
  Serial.print("A");
  Serial.print("B");
  Serial.println("C"); // end of line here
}
void loop() {}</code></pre>
</div>
</details>

---

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Unser Fazit</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Wenn <code>Serial.println</code> im Monitor erscheint und die LED zuverlässig blinkt, ist Lektion 1 bestanden — dann <a href="/de/arduino-c-datentypen-variablen/">Lektion 2</a>. Bei leerem Monitor: Baudrate und Datenkabel zuerst prüfen, nicht den Sketch umschreiben.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Häufige Fragen</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Leicht</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Übung 1: Schreibe einen leeren Sketch, der kompiliert: leere `setup()` und `loop()`. <span class="exo-badge exo-badge--simple">Leicht</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Mittel</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Übung 5: Deklariere eine Konstante `const int BAUD = 9600;` und verwende sie. <span class="exo-badge exo-badge--intermediate">Mittel</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Fortgeschritten</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Übung 9: Gib jede Sekunde `millis()` aus (Millisekunden seit dem Start). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Was ist ein Sketch?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Ein Sketch ist das Arduino-Programm: `setup()` läuft einmal beim Start, `loop()` wiederholt sich danach unendlich. Dazwischen steht Ihre Logik.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Wozu dient `Serial`?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>`Serial.begin(9600)` öffnet die Verbindung zum Rechner. `print` und `println` zeigen Werte zum Debuggen, ohne schon ein Display am Board zu brauchen.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Häufige Fragen</h2>
<div class="ac-grid">
<a href="/de/bester-programmierbarer-roboter-fuer-kinder/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python-Kurs</h3></a><a href="/de/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/de/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart Home</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Im Thema bleiben</h3><p>Robotik-, Python- und Smart-Home-Tutorials auf Robot Éducatif.</p></aside>
