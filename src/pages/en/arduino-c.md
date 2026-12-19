---
layout: ../../layouts/EnPost.astro
title: "Learn Arduino C — beginner robotics course hub"
description: "Learn Arduino C step by step: setup and loop, types, conditions, loops and functions. Free course with exercises for educational robotics."
updated: "19 December 2026"
faqSchema:
  - question: "What is Arduino C?"
    answer: "Arduino C means the simplified C/C++ used to program an Arduino board. Every program (sketch) has setup() once, then loop() forever."
  - question: "How do I learn Arduino as a complete beginner?"
    answer: "Follow this course in order: sketch structure, types and variables, conditions with sensors, loops and timing, then functions. Each lesson includes code and exercises."
  - question: "Do I need to know C before I start?"
    answer: "No. This track starts from zero and explains setup, loop, basic types and sensor reads before moving to functions."
heroImage: "/images/lot2/arduino-uno-perspective.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Arduino C is everyday <strong>C/C++</strong> on a microcontroller: every sketch has <strong><code>setup()</code></strong> once, then <strong><code>loop()</code></strong> forever. This free hub links <strong>five lessons</strong> — structure, types, sensors, timing, functions — each with code and exercises before you mount a chassis.</p>
</div><div class="ans-i"><img src="/images/lot2/arduino-uno-perspective.webp" alt="Learn Arduino C — beginner robotics course hub" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Before lesson 1</h2>
<ul>
<li><strong>USB data cable</strong> — not charge-only — plus an UNO-class board or kit from the <a href="/en/arduino-robot-kit-for-kids/">robot kit guide</a></li>
<li><strong>Arduino IDE 2.x</strong> with the correct board and COM port selected</li>
<li><strong>Serial Monitor</strong> baud rate must match <code>Serial.begin(...)</code> in every lesson</li>
<li>Finish lessons <strong>in order</strong>; lesson 3 assumes you already read buttons in lesson 2</li>
</ul>
</section>


Some links on this page are affiliate links. If you buy through them, we may earn a commission at no extra cost to you. Check today’s price on the product page.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Learn Arduino C — beginner robotics course",
  "description": "Free course to learn Arduino C: setup/loop structure, types, conditions, loops and functions, with robotics exercises.",
  "url": "https://robot-educatif.info/en/arduino-c/",
  "inLanguage": "en",
  "isAccessibleForFree": true,
  "provider": { "@type": "Organization", "name": "Robot Éducatif", "sameAs": "https://robot-educatif.info/" },
  "hasCourseInstance": { "@type": "CourseInstance", "courseMode": "online", "inLanguage": "en" }
}
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Arduino C course lessons",
  "numberOfItems": 5,
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Sketch structure, setup/loop, Serial", "url": "https://robot-educatif.info/en/arduino-c-sketch-structure-serial/" },
    { "@type": "ListItem", "position": 2, "name": "Types and variables", "url": "https://robot-educatif.info/en/arduino-c-types-variables/" },
    { "@type": "ListItem", "position": 3, "name": "Conditions, sensors and actuators", "url": "https://robot-educatif.info/en/arduino-c-conditions-sensors/" },
    { "@type": "ListItem", "position": 4, "name": "Loops and timing", "url": "https://robot-educatif.info/en/arduino-c-loops-and-timing/" },
    { "@type": "ListItem", "position": 5, "name": "Functions, modularity, good practices", "url": "https://robot-educatif.info/en/arduino-c-functions-best-practices/" }
  ]
}
</script>

![Arduino Uno board seen from an angle — the common blue board you program with Arduino C](/images/lot2/arduino-uno-perspective.webp)

*The Arduino Uno board, the most common model for beginners. It runs your `setup()` / `loop()` program. Photo: Creative Tools — [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arduino-uno-perspective.jpg) (resized / WebP).*

> **In one sentence.** The so-called “Arduino language” is **C/C++** simplified for microcontroller boards: every program (a **sketch**, `.ino` file) contains **`setup()`** (runs once for preparation) and **`loop()`** (repeats forever). The official editor compiles with **avr-gcc** (the compiler bundled in the Arduino IDE) and uploads the program over USB. First lesson: [sketch structure](/en/arduino-c-sketch-structure-serial/).

You want to learn Arduino so you can blink an LED, read a sensor or drive a small robot, but many tutorials jump ahead too fast. This free course walks you lesson by lesson: sketch structure, variable types, conditions, loops, then functions. Each page has code to type, exercises and the mistakes beginners hit most often.

## Standard C vs Arduino language — what is the difference?

On a PC, “course” C often starts with a single **`main()`**. On Arduino you do not write **`main()`** yourself: the IDE generates one that calls your **`setup()`**, then keeps calling **`loop()`**. You drive pins with **`pinMode`**, **`digitalWrite`**, **`digitalRead`** and **`analogRead`**.

![Diagram of the Arduino cycle: setup once, then loop reading sensors and driving outputs](/images/lot2/arduino-setup-loop-cycle.svg)

*At power-on: `setup()` once. Then `loop()` reads inputs (sensors), drives outputs (LEDs, motors), and starts again.*

## Compile and upload (steps)

1. Open or create a sketch (`.ino`) in the Arduino IDE.
2. Select the **board** (for example Uno) and the **serial port** (`COM` on Windows, `/dev/ttyUSB*` on Linux).
3. Click **Verify** to compile. Fix syntax errors (semicolons, types).
4. Click **Upload** and wait for “Done uploading”.

## Frequent compile and upload errors

| Message / symptom | What to try |
|---|---|
| `stk500_getsync()` | Wrong port, charge-only USB cable, board not selected, or another program locking the port |
| Serial port missing | Install the USB driver (often CH340/CH341 or FTDI on clone boards) |
| `expected ';' before …` | Missing semicolon at the end of a C statement |
| Types / conversion | Mixing `int` and `float` — see [types and variables](/en/arduino-c-types-variables/) |

## Minimal commented example

```cpp
const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);  // pin 13 as output
}

void loop() {
  digitalWrite(LED, HIGH);  // on
  delay(500);               // wait 500 ms
  digitalWrite(LED, LOW);   // off
  delay(500);
}
```

Expected result: the onboard LED blinks about twice per second. If nothing happens, check the upload and the board selection first.

## Course lessons

Follow the track in order: each lesson builds on the previous one.

| # | Lesson | What you learn |
|---|---|---|
| 1 | [Sketch structure, setup/loop, Serial](/en/arduino-c-sketch-structure-serial/) | How a sketch runs, Serial Monitor, first habits |
| 2 | [Types and variables](/en/arduino-c-types-variables/) | `int`, `float`, `bool`, `const`, scope |
| 3 | [Conditions, sensors and actuators](/en/arduino-c-conditions-sensors/) | `if`/`else`, thresholds, `digitalRead` / `analogRead` |
| 4 | [Loops and timing](/en/arduino-c-loops-and-timing/) | `for`/`while`, `delay` vs `millis()` |
| 5 | [Functions, modularity, good practices](/en/arduino-c-functions-best-practices/) | DRY (Don’t Repeat Yourself), parameters, reusable helpers |

Related hardware guide: [Arduino robot kit for kids](/en/arduino-robot-kit-for-kids/). After motors work, optional smart-home path: [ESP32 + ESPHome on Homey Pro](/en/esp32-esphome-homey-pro-getting-started/). All tracks on this site: [Learn to code hub](/en/learn-to-code/).

## Why learn Arduino C for robotics?

Robotics programs grow quickly: sensors, thresholds, motors, timing. Starting with a clear **sketch structure**, then **types**, **conditions**, **loops** and **functions**, you avoid spaghetti code and debug faster with the Serial Monitor.

Typical progression after the blink example:

1. Read a digital button or line sensor.
2. Drive a motor or LED when a threshold is crossed.
3. Replace blocking `delay()` with `millis()` so the robot can still react.
4. Split behaviours into named functions.

## Checklist before your first upload

- USB **data** cable (not charge-only).
- Correct **board** selected in the IDE (UNO, Mega, Nano…).
- Correct **port** visible after plugging in.
- Sketch compiles with **Verify** before you click Upload.
- Serial Monitor baud rate matches `Serial.begin(...)` in the sketch.

## FAQ

<details>
<summary>What is Arduino C?</summary>

It is the everyday name for C/C++ adapted to Arduino boards. You write a sketch with `setup()` and `loop()`; the IDE compiles and uploads it to the board.
</details>

<details>
<summary>How do I learn Arduino from scratch?</summary>

Follow this course in order with an Uno (or compatible) board and a data USB cable. Only move on when the current lesson’s example compiles and runs.
</details>

<details>
<summary>Do I already need to know the C language?</summary>

No. Useful basics (types, conditions, loops, functions) are introduced along the way with concrete robotics examples.
</details>

*Author: Emmanuel Sauvage.*

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Blink the onboard LED, then run lessons 1–5 in order.</strong> Do not skip Serial — it is how you debug every sensor exercise. mBlock graduates should compare generated C to lesson 3 before bolting on a full chassis.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Arduino C or Python first?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Python on a laptop if the goal is games and data. Arduino C when a microcontroller kit is already on the desk.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">One lesson per week?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Reasonable for homework. Finish every exercise in a lesson before opening the next — especially Serial habits in lesson 1.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Where to get hardware?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><a href="/en/arduino-robot-kit-for-kids/">Arduino robot kit guide</a> — pick once, then reuse the board across all five lessons.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Frequently asked questions</h2>
<div class="ac-grid">
<a href="/en/python-course/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Python course</h3></a>
<a href="/en/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/en/smart-home/getting-started/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Smart home start</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Stay on topic</h3><p>Educational robotics, Python and smart-home guides on Robot Éducatif.</p></aside>

