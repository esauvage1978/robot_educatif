---
layout: ../../layouts/DePost.astro
title: "Arduino C Lektion 5: Funktionen, Modularität und gute Praktiken"
description: "Funktionen Arduino: Scope, DRY, lesbarer Code, Globale vermeiden. 20 Übungen — /go/ Links Stand 19/12/2026."
updated: "19. Dezember 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/products/mbot.webp"
faqSchema:
  - question: "Wozu dienen Funktionen in Arduino C?"
    answer: "Aktionen benennen (`sensorLesen()`, `drive()`) ohne Code in loop() zu kopieren."
  - question: "Viele globale Variablen?"
    answer: "So wenig wie möglich — Daten als Parameter übergeben."
  - question: "mBot oder UNO?"
    answer: "mBot oder UNO — beide für diese Lektion; Stand 19/12/2026."
---

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/de/arduino-c/">Arduino C</a> · Lektion 5 — Funktionen</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">Die Antwort in 30 Sekunden</h2>
<p>Für lesbare Robotik-Sketches **loop()** in **Funktionen** mit **Parametern** teilen, **DRY** auf Schwellen anwenden, **Globale** minimieren — Basis nach **millis()** in der [Timing-Lektion](/c-arduino-boucles-timing/).</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="mBot für Arduino-Übungen" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Punkte vor dem Programmieren</h2>
<ul>
<li><strong>DRY:</strong> Schwellen und Meldungen einmal definieren.</li>
<li><strong>Scope:</strong> Lokale Variablen und Parameter bevorzugen.</li>
<li><strong>Voraussetzung:</strong> Schleifen, Bedingungen, <code>millis()</code> gesehen.</li>
<li><strong>Hardware:</strong> <a href="/go/az-de-cba2aade06/">Amazon.de</a> — Stand 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Empfohlenes Übungsmaterial</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-de-cba2aade06/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Arduino-kompatible Platine</li><li>Sensoren für Funktionsübungen</li></ul><p><strong>−</strong></p><ul><li>Batterien einplanen</li></ul><p><strong>Hauptnachteil:</strong> Serial-Übungen gehen auch nur mit UNO.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>89,99 €</b></span><span class="when">Stand 19/12/2026</span><a class="cta v" href="/go/az-de-cba2aade06/" rel="sponsored nofollow noopener" target="_blank">Amazon</a></div>
</article></div></div>
</section>

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Ansatz</th><th scope="col">Lesbarkeit</th><th scope="col">Wartung</th></tr></thead>
<tbody>
<tr><td><strong>Funktionen + Parameter</strong></td><td>Hoch</td><td>Ein Ort zum Korrigieren</td></tr>
<tr><td><strong>Alles in loop()</strong></td><td>Am Anfang OK</td><td>Schwer ab ~80 Zeilen</td></tr>
<tr><td><strong>Globale überall</strong></td><td>Niedrig</td><td>Seiteneffekte schwer zu finden</td></tr>
</tbody>
</table>
</div>

![Arduino Uno / mBot für Funktionsübungen](/images/lot2/arduino-uno-perspective.webp)

Wenn dein Robotik-Programm wächst, wird es schwer lesbar: viele `if`, viele Wiederholungen und Konstanten überall. **Funktionen** helfen dir dabei:

- eine Aktion zu bündeln: `idleState()`, `raiseAlarm()`
- Code nicht zu kopieren (Prinzip **DRY** (*Don't Repeat Yourself*))
- leichter zu testen

Das ist Lektion **5** des [Arduino-C-Kurses](/de/arduino-c/). Vorherige Lektionen: [Sketch-Aufbau](/de/arduino-c-sketch-aufbau-serial/), [Datentypen](/de/arduino-c-datentypen-variablen/), [Bedingungen](/de/arduino-c-bedingungen-sensoren/), [Schleifen und Timing](/c-arduino-boucles-timing/). Kurz: `delay()` blockiert; für parallele Aufgaben eher `millis()` nutzen.

Einige Links sind Affiliate-Links — Provision möglich, ohne Mehrkosten. Übungen auf Hardware: **mBot** oder UNO-Starterkit — Tagespreis über **Amazon.de** (`/go/` unten).

## 1) DRY (Don't Repeat Yourself — Wiederholungen vermeiden)

DRY bedeutet: **dieselbe Information nicht an mehreren Stellen wiederholen**.

Beispiel: schreibst du `"Meine Nachricht"` zweimal, änderst du vielleicht eine Kopie und vergisst die andere. In der Robotik entstehen so schwer verständliche Bugs.

Gute Praxis: eine einzige Quelle:

```cpp
const char* message = "Meine Nachricht";
```

## 2) Sichtbarkeit (Scope)

- **globale** Variable: überall sichtbar
- **lokale** Variable: nur im Block sichtbar, in dem sie deklariert ist
- **Parameter**: ein Wert, der einer Funktion „gegeben“ wird

In der Robotik machen zu viele Globale das Programm schwer nachvollziehbar. Globale behält man für nötige **Zustände**, den Rest übergibt man als Parameter.

## 3) Robotik-Beispiel (Struktur)

```text
loop():
  Sensor lesen
  wenn Intrusion -> raiseAlarm()
  sonst -> idleState()
```

---

## Übungen (20)

### Einfaches Niveau

**Übung 1** — Schreibe eine Funktion `void idleState()`, die `IDLE` auf Serial ausgibt. <span class="exo-badge exo-badge--simple">Einfach</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() {
  Serial.println("IDLE");
}</code></pre>
</div>
</details>

**Übung 2** — Schreibe `void raiseAlarm()`, die `ALERT` ausgibt und einen simulierten „Beep“ (`Serial.println("beep")`). <span class="exo-badge exo-badge--simple">Einfach</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void raiseAlarm() {
  Serial.println("ALERT");
  Serial.println("beep");
}</code></pre>
</div>
</details>

**Übung 3** — Rufe `idleState()` in `setup()` auf (nach `Serial.begin`). <span class="exo-badge exo-badge--simple">Einfach</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() { Serial.println("IDLE"); }
void setup() {
  Serial.begin(9600);
  idleState();
}
void loop() {}</code></pre>
</div>
</details>

**Übung 4** — DRY: deklariere `const int DIST_STOP = 15;` und nutze sie in `bool isStop(int d)`. <span class="exo-badge exo-badge--simple">Einfach</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DIST_STOP = 15;
bool isStop(int d) { return d &lt;= DIST_STOP; }</code></pre>
</div>
</details>

**Übung 5** — Schreibe `int absInt(int v)` (Absolutwert) und nutze sie für eine Intrusionsschwelle. <span class="exo-badge exo-badge--simple">Einfach</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }</code></pre>
</div>
</details>

### Mittleres Niveau

**Übung 6** — Schreibe `bool intrusion(int ref, int measure, int threshold)`, die true liefert, wenn `abs(measure-ref) > threshold`. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure, int threshold) {
  return absInt(measure - ref) &gt; threshold;
}</code></pre>
</div>
</details>

**Übung 7** — Vermeide eine Globale: erstelle `void showCounter(int n)` statt direkt auf `intrusions` zuzugreifen. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void showCounter(int n) {
  Serial.print("intrusions=");
  Serial.println(n);
}</code></pre>
</div>
</details>

**Übung 8** — Schreibe `void idleState(int intrusionCount)`, die je nach Zähler einen anderen Text zeigt (0: OK, sonst: WARNING). <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState(int intrusionCount) {
  if (intrusionCount == 0) Serial.println("OK");
  else Serial.println("WARNING");
}</code></pre>
</div>
</details>

**Übung 9** — Erkläre im Kommentar: warum ein Parameter `intrusionCount` didaktisch hilft, auch wenn die Variable global ist. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Didaktik: man sieht, welche Infos die Funktion nutzt (wie f(x));
// gute Praxis: weniger globale Variablen machen Code testbarer und lesbarer.</code></pre>
</div>
</details>

**Übung 10** — Schreibe `unsigned long periodFromDistance(int d)`, die 1000 ms liefert wenn 35..69, 250 ms wenn &lt;35, sonst 100 ms. <span class="exo-badge exo-badge--intermediate">Mittel</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}</code></pre>
</div>
</details>

### Fortgeschrittenes Niveau

**Übung 11** — Schreibe `bool every(unsigned long period, unsigned long* last)` (generischer Timer). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}</code></pre>
</div>
</details>

**Übung 12** — Erstelle `int readDistanceFake()`, die eine Distanz von 70 nach 0 und wieder hoch liefert (Simulation). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int readDistanceFake() {
  static int d = 70;
  static int step = -1;
  d += step;
  if (d &lt;= 0) { d = 0; step = 1; }
  if (d &gt;= 70) { d = 70; step = -1; }
  return d;
}</code></pre>
</div>
</details>

**Übung 13** — Schreibe `void radarTick(int distance_cm)`, die `beep` ausgibt wenn Distanz &lt; 70 (sonst nichts). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void radarTick(int distance_cm) {
  if (distance_cm &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

**Übung 14** — Mini-Architektur: in `loop` Distanz lesen, `period` berechnen, dann bei `every(period)` `radarTick` aufrufen. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long last = 0;

bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}

unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}

int readDistanceFake() { static int d = 70; d--; if (d &lt; 0) d = 70; return d; }

void setup() { Serial.begin(9600); }
void loop() {
  int d = readDistanceFake();
  unsigned long p = periodFromDistance(d);
  if (every(p, &amp;last) &amp;&amp; d &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

**Übung 15** — Schreibe `void logKV(const char* k, int v)` und nutze sie zum Loggen von `distance`. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logKV(const char* k, int v) {
  Serial.print(k);
  Serial.print('=');
  Serial.println(v);
}</code></pre>
</div>
</details>

**Übung 16** — DRY: erstelle `const int THRESHOLD = 3;` und nutze sie an zwei Stellen (Intrusion + Alarm) ohne die `3` zu kopieren. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int THRESHOLD = 3;
int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure) { return absInt(measure - ref) &gt; THRESHOLD; }</code></pre>
</div>
</details>

**Übung 17** — Erkläre im Kommentar, was „Modularität“ bedeutet. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Modularität: ein Programm in unabhängige, wiederverwendbare Blöcke/Funktionen teilen,
// jeweils mit klarer Verantwortung.</code></pre>
</div>
</details>

**Übung 18** — Erstelle `int speedFromDistance(int d)`, die 0 liefert wenn d&lt;=15, 80 wenn d&gt;=50, sonst 30. <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}</code></pre>
</div>
</details>

**Übung 19** — Ergänze `void drive(int v)`, die die Motorgeschwindigkeit simuliert (`Serial.println(v)`). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void drive(int v) {
  Serial.print("drive=");
  Serial.println(v);
}</code></pre>
</div>
</details>

**Übung 20** — Mini-Projekt: in `loop` simulierte Distanz lesen, Geschwindigkeit mit `speedFromDistance` berechnen, dann `drive(v)` alle 200 ms (nicht blockierend). <span class="exo-badge exo-badge--advanced">Fortgeschritten</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Lösung anzeigen</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long last = 0;
bool every(unsigned long p, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= p) { *last = now; return true; }
  return false;
}
int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}
int readDistanceFake() { static int d = 70; d--; if (d &lt; 0) d = 70; return d; }
void drive(int v) { Serial.print("drive="); Serial.println(v); }

void setup() { Serial.begin(9600); }
void loop() {
  if (every(200, &amp;last)) {
    int d = readDistanceFake();
    int v = speedFromDistance(d);
    drive(v);
  }
}</code></pre>
</div>
</details>



<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Unser Fazit</h2>
<p>Wer die zwanzig Serial-Übungen durch hat, überträgt dieselben Muster auf einen <strong>mBot</strong>: ab etwa 80 Zeilen in <code>loop()</code> eine Extraktion in benannte Funktionen — Fortsetzung im <a href="/de/arduino-c/">Arduino-C-Kurs</a>.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Häufige Fragen</h2>
<details class="gt-fold gt-fold--faq"><summary>Wozu dienen Funktionen in Arduino C?</summary><p>Aktionen benennen (<code>sensorLesen()</code>, <code>drive()</code>) statt denselben Code in <code>loop()</code> zu kopieren.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Viele globale Variablen?</summary><p>So wenig wie möglich — Daten als Parameter übergeben.</p></details>
<details class="gt-fold gt-fold--faq"><summary>mBot oder UNO?</summary><p>Beides für Serial-Übungen; mBot zeigt Timing auf Motoren. <a href="/go/az-de-cba2aade06/">mBot auf Amazon.de</a>.</p></details>
</section>

*Emmanuel Sauvage*
