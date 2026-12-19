---
layout: ../../layouts/EnPost.astro
title: "Arduino functions: create and call functions in C"
description: "Arduino functions: scope, DRY, readable code, avoid globals. 20 exercises with solutions."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/products/mbot.webp"
faqSchema:
  - question: "What are Arduino functions for?"
    answer: "They name reusable chunks of code (read a sensor, drive a motor) instead of copying everything inside loop()."
  - question: "Should I keep many global variables?"
    answer: "As few as possible — pass data as parameters and return results to limit side effects."
  - question: "What hardware do these exercises need?"
    answer: "Arduino UNO or compatible mBot, USB cable, Arduino IDE 2.x; lessons 1–4 of the Arduino C track first."
---

Some links are affiliate links. We may earn a commission at no extra cost to you.

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/arduino-c/">Arduino C</a> · Lesson 5 — functions and modularity</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">The answer in 30 seconds</h2>
<p>For a readable robot sketch, split <strong><code>loop()</code></strong> into <strong>functions</strong> (<code>readSensor()</code>, <code>drive()</code>) with <strong>parameters</strong> instead of globals everywhere. The <strong>DRY</strong> principle stops you copying thresholds and messages; one function = one testable job. This follows the <strong><code>millis()</code></strong> timing from <a href="/en/arduino-c-loops-and-timing/">lesson 4</a>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/mbot.webp" alt="mBot robot for Arduino function exercises" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">What to check before you code</h2>
<p class="gt-section-intro">Functions on a robot sketch: three habits that keep the program readable after the loops lesson.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Prerequisites</h3><p class="gt-point__text">Loops, conditions and <code>millis()</code> from lessons 1–4 of the <a href="/en/arduino-c/">Arduino C track</a>.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">DRY</h3><p class="gt-point__text">A threshold or message copied twice → constant or function, or one bug fixes only one copy.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Scope</h3><p class="gt-point__text">Local variables and parameters; globals only for state truly shared across functions.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Hardware to practise on</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="Makeblock mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Arduino-compatible board</li><li>Sensors to test read functions</li><li>Matches this site’s C lessons</li></ul><p><strong>−</strong></p><ul><li>Batteries often extra</li><li>Serial-only exercises work on a bare UNO too</li></ul><p><strong>Main drawback:</strong> Without a robot, a UNO alone is enough for every Serial exercise here.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>$69.99</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener" target="_blank">Amazon.com</a> </div>
</article></div></div>
</section>

![Arduino Uno board seen from an angle — the board on which these function exercises run](/images/lot2/arduino-uno-perspective.webp)

*The Arduino Uno, the usual board for this course. Photo: Creative Tools — [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arduino-uno-perspective.jpg) (resized / WebP).*

When your robotics program grows, it becomes hard to read: many `if`s, lots of repetition, and constants scattered everywhere. **Functions** help you to:

- group an action: `idleState()`, `raiseAlarm()`
- avoid copying code (the **DRY** principle: **Don't Repeat Yourself**)
- test more easily

These exercises use **Serial** output in the Arduino **IDE** (**Integrated Development Environment**): you can practise in simulation without live robot wiring.

This is lesson **5** of the [Arduino C course](/en/arduino-c/). Previous lessons: [sketch structure](/en/arduino-c-sketch-structure-serial/), [types](/en/arduino-c-types-variables/), [conditions](/en/arduino-c-conditions-sensors/), [loops and timing](/en/arduino-c-loops-and-timing/).

To run the exercises on real hardware, an **Arduino Uno starter kit** (board, USB cable, LEDs, resistors, breadboard) is enough — or an [mBot](/go/az-us-d15f4ee758/) for motors and sensors while you practise.

## 1) DRY (Don't Repeat Yourself)

**DRY** means **do not repeat the same information** in several places.

Example: if you write `"My message"` twice, you may change one copy and forget the other. In robotics, that creates bugs that are hard to understand.

Good practice: a single source:

```cpp
const char* message = "My message";
```

## 2) Scope

- **global** variable: visible everywhere
- **local** variable: visible only in the block where it is declared
- **parameter**: a value “given” to a function

In robotics, too many globals make the program hard to reason about. Keep globals for the **state** you truly need, and pass the rest as parameters.

## 3) Robotics example (structure)

```text
loop():
  read sensor
  if intrusion -> raiseAlarm()
  else -> idleState()
```

---

## Exercises (20)

### Simple level

**Exercise 1** — Write a function `void idleState()` that prints `IDLE` on Serial. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() {
  Serial.println("IDLE");
}</code></pre>
</div>
</details>

**Exercise 2** — Write `void raiseAlarm()` that prints `ALERT` and a simulated “beep” (`Serial.println("beep")`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void raiseAlarm() {
  Serial.println("ALERT");
  Serial.println("beep");
}</code></pre>
</div>
</details>

**Exercise 3** — Call `idleState()` in `setup()` (after `Serial.begin`). <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState() { Serial.println("IDLE"); }
void setup() {
  Serial.begin(9600);
  idleState();
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 4** — DRY: declare `const int DIST_STOP = 15;` and use it in a function `bool isStop(int d)`. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int DIST_STOP = 15;
bool isStop(int d) { return d &lt;= DIST_STOP; }</code></pre>
</div>
</details>

**Exercise 5** — Write `int absInt(int v)` (absolute value) and use it for an intrusion threshold. <span class="exo-badge exo-badge--simple">Simple</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }</code></pre>
</div>
</details>

### Intermediate level

**Exercise 6** — Write `bool intrusion(int ref, int measure, int threshold)` that returns true if `abs(measure-ref) > threshold`. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure, int threshold) {
  return absInt(measure - ref) &gt; threshold;
}</code></pre>
</div>
</details>

**Exercise 7** — Avoid a global: create `void showCounter(int n)` instead of reading `intrusions` directly. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void showCounter(int n) {
  Serial.print("intrusions=");
  Serial.println(n);
}</code></pre>
</div>
</details>

**Exercise 8** — Write `void idleState(int intrusionCount)` that prints a different simulated face/text depending on the counter (if 0: OK, else: WARNING). <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void idleState(int intrusionCount) {
  if (intrusionCount == 0) Serial.println("OK");
  else Serial.println("WARNING");
}</code></pre>
</div>
</details>

**Exercise 9** — Explain in a comment: why passing `intrusionCount` as a parameter can help teaching even if the variable is global. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Teaching: you see which data the function uses (like f(x));
// good practice: depending less on globals makes code more testable and readable.</code></pre>
</div>
</details>

**Exercise 10** — Write `unsigned long periodFromDistance(int d)` that returns 1000 ms if 35..69, 250 ms if &lt;35, otherwise 100 ms. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long periodFromDistance(int d) {
  if (d &gt;= 70) return 100;
  if (d &gt;= 35) return 1000;
  return 250;
}</code></pre>
</div>
</details>

### Advanced level

**Exercise 11** — Write `bool every(unsigned long period, unsigned long* last)` (generic timer). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool every(unsigned long period, unsigned long* last) {
  unsigned long now = millis();
  if (now - *last &gt;= period) { *last = now; return true; }
  return false;
}</code></pre>
</div>
</details>

**Exercise 12** — Create `int readDistanceFake()` that returns a distance going from 70 down to 0 then back up (simulation). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 13** — Write `void radarTick(int distance_cm)` that prints `beep` if distance &lt; 70 (otherwise nothing). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void radarTick(int distance_cm) {
  if (distance_cm &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

**Exercise 14** — Mini architecture: in `loop`, read distance, compute `period`, then if `every(period)` call `radarTick`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

int readDistanceFake() { static int d = 70; d = d - 1; if (d &lt; 0) d = 70; return d; }

void setup() { Serial.begin(9600); }
void loop() {
  int d = readDistanceFake();
  unsigned long p = periodFromDistance(d);
  if (every(p, &amp;last) &amp;&amp; d &lt; 70) Serial.println("beep");
}</code></pre>
</div>
</details>

**Exercise 15** — Write `void logKV(const char* k, int v)` and use it to log `distance`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void logKV(const char* k, int v) {
  Serial.print(k);
  Serial.print('=');
  Serial.println(v);
}</code></pre>
</div>
</details>

**Exercise 16** — DRY: create `const int THRESHOLD = 3;` and use it in two places (intrusion + alert) without copying the `3`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int THRESHOLD = 3;
int absInt(int v) { return v &lt; 0 ? -v : v; }
bool intrusion(int ref, int measure) { return absInt(measure - ref) &gt; THRESHOLD; }</code></pre>
</div>
</details>

**Exercise 17** — Explain in a comment what “modularity” means. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">// Modularity: split a program into independent, reusable blocks/functions,
// each with a clear responsibility.</code></pre>
</div>
</details>

**Exercise 18** — Create `int speedFromDistance(int d)` that returns 0 if d&lt;=15, 80 if d&gt;=50, otherwise 30. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int speedFromDistance(int d) {
  if (d &lt;= 15) return 0;
  if (d &gt;= 50) return 80;
  return 30;
}</code></pre>
</div>
</details>

**Exercise 19** — Add `void drive(int v)` that simulates sending motor speed (`Serial.println(v)`). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void drive(int v) {
  Serial.print("drive=");
  Serial.println(v);
}</code></pre>
</div>
</details>

**Exercise 20** — Mini project: in `loop`, read a simulated distance, compute speed via `speedFromDistance`, then call `drive(v)` every 200 ms (non-blocking). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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
int readDistanceFake() { static int d = 70; d = d - 1; if (d &lt; 0) d = 70; return d; }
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
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Graduate the course here:</strong> split <strong>loop()</strong> into named helpers with parameters, apply <strong>DRY</strong> on thresholds, and keep globals only for shared state. Next stops: mount the chassis from the <a href="/en/arduino-robot-kit-for-kids/">kit guide</a> or reuse logic in <a href="/en/10-free-mbot-classroom-projects/">mBlock classroom projects</a> while comparing generated C.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions learners ask</h2>
<details class="gt-fold gt-fold--faq"><summary>What are Arduino functions for?</summary><p>They name reusable chunks of code instead of duplicating logic inside <code>loop()</code>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Should I keep many global variables?</summary><p>As few as possible — pass values in and return results to limit hidden coupling.</p></details>
<details class="gt-fold gt-fold--faq"><summary>What hardware do these exercises need?</summary><p>Arduino UNO or mBot, USB cable, Arduino IDE 2.x; complete lessons 1–4 first.</p></details>
</section>

*Author: Emmanuel Sauvage.*
