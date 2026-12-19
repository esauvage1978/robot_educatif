---
layout: ../../layouts/EnPost.astro
title: "Arduino C lesson 2: types, variables and constants (tutorial)"
description: "Arduino C types and variables: int, float, bool, const and scope — lesson 2 to structure mBot or sensor sketches cleanly."
updated: "4 November 2026"
heroImage: "/images/illustrations/c-arduino-types-variables.webp"
faqSchema:
  - question: "Variable out of scope?"
    answer: "Use global scope or pass parameters."
  - question: "float looks wrong?"
    answer: "Rounding for display is normal."
  - question: "const vs #define?"
    answer: "Prefer <code>const</code> in modern C++."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Declare <strong>int</strong>, <strong>float</strong> and <strong>bool</strong> before <code>setup()</code>; use <code>const</code> for pin numbers and clear names.</p>
</div><div class="ans-i"><img src="/images/illustrations/c-arduino-types-variables.webp" alt="Arduino C variables" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Key points to remember</h2>
<ul>
<li>Globals for shared sensor values</li>
<li><code>const int</code> for pin constants</li>
<li>Avoid single-letter names outside tiny loops</li>
</ul>
</section>

> **Quick answer (November 2026)** — Use **`int`** for counters and motor speeds (whole numbers), **`unsigned long`** for anything from **`millis()`** (milliseconds since the board booted), **`float`** only when you need decimals, and **`bool`** for on/off states. If a robot drives backward, you often fix it with a **negative speed**—that is a sign issue, not a new type.

This lesson is part of our [Arduino C course hub](/en/arduino/) (lesson 2 of 14). **Prerequisite:** [Lesson 1 — sketch structure and Serial](/en/arduino-c-sketch-structure-serial/). Parents and teachers: pair it with [programmable robots for kids](/en/best-programmable-robot-for-kids/) once block coding is comfortable.

![Arduino Starter Kit product photo](/images/products/arduino-starter-kit.webp)

<p><em>Arduino Starter Kit — editorial hardware illustration.</em></p>

![Arduino UNO R3 board](/images/models/arduino-uno-r3.webp)

<p><em>Arduino UNO R3 — typical board used in these exercises.</em></p>

## 1. The most useful types

- **`int`**: whole number (counter, speed, threshold). On an UNO it is 16-bit, from −32,768 to 32,767 ([Arduino reference](https://docs.arduino.cc/language-reference/en/variables/data-types/int/)).
- **`unsigned long`**: time from `millis()`, which returns this type.
- **`float`**: decimal number (measurement, average, calculation).
- **`bool`**: true/false (state, flag).
- **`char`**: one character (`'A'`).
- **`const char*`**: constant text, handy for messages.

> Rule of thumb: if you are counting events, it's a whole number, so `int`, not `float`.

## 2. Global vs local variables (scope)

- **Global**: declared outside any function, visible everywhere.
- **Local**: declared inside a function, visible only in that block.

```text
int global;        ← visible in setup() and loop()

void loop() {
  int local;       ← visible only in loop()
}
```

## 3. Constants: no magic numbers

```cpp
const int LED_PIN = 13;
const int BAUD = 9600;
const int DELAY_MS = 100;
```

Give names that say **why** the number exists.

## 4. Common conversions

- `int n = 3; float f = n;` works (3 becomes 3.0).
- `float f = 3.7; int n = (int)f;` truncates (3.7 becomes 3).

For text output, keep numbers as `int` and print them with `Serial.print` rather than building global `String` objects.

## Exercises (12)

Solutions are hidden: click **Show solution**.

### Easy

**Exercise 1**: Declare `int counter = 0;` and increment it in `loop()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int counter = 0;
void setup() {}
void loop() { counter++; }</code></pre>
</div>
</details>

**Exercise 2**: Declare `bool alarm = false;` and set it to `true` in `setup()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool alarm = false;
void setup() { alarm = true; }
void loop() {}</code></pre>
</div>
</details>

**Exercise 3**: Declare `unsigned long t0 = 0;` and store `millis()` in it in `setup()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">unsigned long t0 = 0;
void setup() { t0 = millis(); }
void loop() {}</code></pre>
</div>
</details>

**Exercise 4**: Print an `int` and a `float` on one line with `Serial.print`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int n = 7;
float f = 3.5;
void setup() {
  Serial.begin(9600);
  Serial.print("n=");
  Serial.print(n);
  Serial.print(" f=");
  Serial.println(f);
}
void loop() {}</code></pre>
</div>
</details>

### Intermediate

**Exercise 5**: Scope: declare a local `int x` in `loop()` and explain in a comment why `setup()` cannot use it. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  // x does not exist here if it is declared in loop()
  // Scope: a local variable is only visible inside its block.
}
void loop() {
  int x = 0;
  x++;
}</code></pre>
</div>
</details>

**Exercise 6**: Declare a text `const char* msg = "OK";` and print it at start-up. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const char* msg = "OK";
void setup() {
  Serial.begin(9600);
  Serial.println(msg);
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 7**: Conversion: with `float d = 12.9;` compute `int n = (int)d;` and print `n` (it should print 12). <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  float d = 12.9;
  int n = (int)d;
  Serial.println(n); // 12
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 8**: Write `int clampInt(int v, int minV, int maxV)` that keeps `v` between min and max. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int clampInt(int v, int minV, int maxV) {
  if (v &lt; minV) return minV;
  if (v &gt; maxV) return maxV;
  return v;
}</code></pre>
</div>
</details>

### Advanced

**Exercise 9**: Explain in a comment why `millis()` must be stored in an `unsigned long`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  // millis() returns a large positive number (ms since start-up)
  // unsigned long matches its return type and keeps the full range.
  unsigned long t = millis();
  Serial.begin(9600);
  Serial.println(t);
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 10**: Write `bool isNear(int distanceCm, int threshold)` that returns true if `distanceCm <= threshold`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">bool isNear(int distanceCm, int threshold) {
  return distanceCm &lt;= threshold;
}</code></pre>
</div>
</details>

**Exercise 11**: `static`: write a function that counts how many times it has been called. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">int countCalls() {
  static int c = 0;
  c++;
  return c;
}</code></pre>
</div>
</details>

**Exercise 12**: Mini-project: with `int distance_cm = 42;` print `Distance: 42 cm`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  int distance_cm = 42;
  Serial.print("Distance: ");
  Serial.print(distance_cm);
  Serial.println(" cm");
}
void loop() {}</code></pre>
</div>
</details>

---

← Previous: [Lesson 1: sketch structure and Serial](/en/arduino-c-sketch-structure-serial/) · Next: [Lesson 3: conditions, sensors and actuators](/en/arduino-c-conditions-sensors/) → · [Back to the course](/en/arduino/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Re-read declarations before upload — most compile errors are a type or name typo.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Variable out of scope?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Use global scope or pass parameters.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">float looks wrong?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Rounding for display is normal.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">const vs #define?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Prefer <code>const</code> in modern C++.</p></div></details></div></section>

