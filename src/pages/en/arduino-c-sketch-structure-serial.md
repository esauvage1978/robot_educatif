---
layout: ../../layouts/EnPost.astro
title: "Arduino lesson 1: setup(), loop() and Serial Monitor"
description: "How an Arduino sketch works: setup() runs once, loop() repeats, and Serial helps you debug. Lesson 1 of the Arduino C course, with 12 exercises and answers."
updated: "19 December 2026"
shareTitle: "Arduino C lesson 1 — sketch structure"
shareDescription: "setup(), loop(), compile and Serial.println — first steps on any UNO-class board."
faqSchema:
  - question: "Easy"
    answer: "Exercise 1: Write an empty sketch that compiles: empty `setup()` and `loop()`. <span class=\"exo-badge exo-badge--simple\">Easy</span>"
  - question: "Intermediate"
    answer: "Exercise 5: Declare a constant `const int BAUD = 9600;` and use it. <span class=\"exo-badge exo-badge--intermediate\">Intermediate</span>"
  - question: "Advanced"
    answer: "Exercise 9: Print `millis()` (milliseconds since start-up) every second. <span class=\"exo-badge exo-badge--advanced\">Advanced</span>"
heroImage: "/images/illustrations/c-arduino-environnement-structure-sketch.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Every sketch has <strong><code>setup()</code></strong> (runs once at boot) and <strong><code>loop()</code></strong> (repeats forever). Use <strong>Serial</strong> like <code>print()</code> in Python to see values on the PC — lesson 1 of the <a href="/en/arduino-c/">Arduino C course</a>, with 12 graded exercises.</p>
</div><div class="ans-i"><img src="/images/illustrations/c-arduino-environnement-structure-sketch.webp" alt="Arduino lesson 1: setup(), loop() and Serial Monitor" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Lesson 1 checklist</h2>
<ul>
<li>Arduino IDE with board + <strong>COM port</strong> selected; <strong>Verify</strong> before <strong>Upload</strong></li>
<li><code>Serial.begin(9600)</code> in <code>setup()</code> and the same baud in the Serial Monitor</li>
<li>Save the sketch folder — the IDE creates a directory per <code>.ino</code> file</li>
<li>Next: <a href="/en/arduino-c-types-variables/">lesson 2 — types and variables</a> after the blink example runs</li>
</ul>
</section>

<article class="cmp-c">
<div class="price">Check today’s price · updated November 2026</div>
<h3>Makeblock mBot</h3>
<p><a href="/go/az-us-d15f4ee758/" rel="sponsored nofollow noopener">mBot on Amazon.com</a> — programmable robot to practice between tutorial sessions.</p>
</article>


<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/arduino-c/">Arduino C</a> · Lesson 1</nav>

This is lesson 1 of the [Arduino C hub](/en/arduino-c/); it works on any UNO-compatible board, including kits in our [Arduino robot kit guide](/en/arduino-robot-kit-for-kids/) and [best programmable robot](/en/best-programmable-robot-for-kids/).

![Arduino IDE and Serial Monitor — structure of a sketch](/images/illustrations/c-arduino-environnement-structure-sketch.webp)

**Arduino C** is C/C++ adapted to microcontrollers. In robotics the idea is simple: your program runs **in a loop** on the board, reads **sensors** and drives **actuators** (LEDs, motors, buzzer).

In this lesson you will learn:

- the structure of a **sketch** (`setup()` / `loop()`);
- how to check that it compiles;
- how to use **Serial** to debug;
- a few good habits from day one.

> On a Makeblock mBot (mCore board) programmed in Arduino C through mBlock, the logic is the same, with Makeblock's libraries on top.

## 1. Sketch structure: `setup()` and `loop()`

Almost every Arduino sketch contains:

- `setup()`: runs **once** at start-up;
- `loop()`: runs **again and again**.

```text
board starts
  └── setup() (once)
        └── loop() (repeated forever)
```

```cpp
void setup() {
  // runs once
}

void loop() {
  // runs forever
}
```

## 2. Verify and upload

- **Verify / Compile** finds errors without touching the robot.
- **Upload** sends the program to the board.

Make **small changes**, compile often and test step by step. The [Arduino IDE](https://www.arduino.cc/en/software) is free for Windows, macOS and Linux.

## 3. Debugging with `Serial`

`Serial` prints messages to the computer (the Serial Monitor). It is the Arduino equivalent of Python's `print()`.

```cpp
void setup() {
  Serial.begin(9600);
  Serial.println("Hello!");
}

void loop() {
  Serial.println("Running");
  delay(1000);
}
```

- Always call `Serial.begin(...)` in `setup()`, and pick the same speed in the Serial Monitor.
- Don't flood the port: add a `delay(...)` or, later, use `millis()`.

## 4. Good habits from the start

- **Clear names**: `counter`, `distance_cm`, `state`.
- Use `const` for constants: `const int LED_PIN = 13;`
- Avoid "magic numbers" (`9600`, `13`, `1000`) scattered in the code: give them a named constant.

## Exercises (12)

Solutions are hidden: click **Show solution**.

### Easy

**Exercise 1**: Write an empty sketch that compiles: empty `setup()` and `loop()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {}
void loop() {}</code></pre>
</div>
</details>

**Exercise 2**: Start `Serial` at 9600 baud in `setup()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 3**: Print `Hello` once at start-up. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">void setup() {
  Serial.begin(9600);
  Serial.println("Hello");
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 4**: Print `Running` every 2 seconds in `loop()`. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

### Intermediate

**Exercise 5**: Declare a constant `const int BAUD = 9600;` and use it. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-cpp">const int BAUD = 9600;

void setup() {
  Serial.begin(BAUD);
}
void loop() {}</code></pre>
</div>
</details>

**Exercise 6**: Create a global `int counter = 0;`, print it every second, then increment it. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 7**: Print `counter=` followed by the value on the same line. <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 8**: Count from 0 to 9 only, then print `END` and stop (deliberate infinite loop). <span class="exo-badge exo-badge--intermediate">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

### Advanced

**Exercise 9**: Print `millis()` (milliseconds since start-up) every second. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 10**: Without `delay`, print `READY` once after 3 seconds using `millis()` (hint: store the start time). <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 11**: Write a function `void logValue(const char* name, int v)` that prints `name=v`. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

**Exercise 12**: Explain `Serial.print` vs `Serial.println` in a comment, then use both. <span class="exo-badge exo-badge--advanced">Advanced</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show solution</summary>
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

Next: [Lesson 2: types, variables and constants](/en/arduino-c-types-variables/) → · [Back to the course hub](/en/arduino/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Do not leave lesson 1 until Serial output matches your sketch.</strong> Baud rate mismatches look like “broken sensors” in lesson 3. Next: <a href="/en/arduino-c-types-variables/">lesson 2 types and variables</a>.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Easy</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercise 1: Write an empty sketch that compiles: empty `setup()` and `loop()`. <span class="exo-badge exo-badge--simple">Easy</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Intermediate</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercise 5: Declare a constant `const int BAUD = 9600;` and use it. <span class="exo-badge exo-badge--intermediate">Intermediate</span></p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Advanced</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Exercise 9: Print `millis()` (milliseconds since start-up) every second. <span class="exo-badge exo-badge--advanced">Advanced</span></p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a><a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/en/smart-home/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home hub</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>
