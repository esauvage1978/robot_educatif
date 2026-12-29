---
layout: ../../layouts/EnPost.astro
title: "mBot ultrasonic sensor (1/4): measure a distance"
description: "mBot ultrasonic sensor, part 1: how the echo measures distance, a Live-mode reading in centimeters, and a reliable variable for the later activity projects."
updated: "19 December 2026"
faqSchema:
  - question: "Why USB rather than Bluetooth at the start?"
    answer: "USB (a cable) avoids radio problems while you learn to read the sensor. Use the mBlock Bluetooth troubleshooting guide after that."
  - question: "Which unit does mBlock use?"
    answer: "Usually centimeters (cm) on the mBot ultrasonic block."
  - question: "The reading jumps: what should I do?"
    answer: "Test a flat obstacle, keep hands away from the sensor, and increase the wait in the loop."
  - question: "Does this also work on the mBot2?"
    answer: "The idea is the same (echo, centimetres, a variable), but you add the mBot2 / CyberPi device in mBlock, with its own ultrasonic blocks."
  - question: "Can I measure in the dark?"
    answer: "Yes. The ultrasonic sensor uses sound, not light, so a dark room does not change the reading. Soft or angled surfaces still give unstable values."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Connect the mBot in mBlock, create a <code>distance_cm</code> variable and read the <strong>ultrasonic sensor in Live mode</strong> — the value should move when you slide a flat book closer. That is the base for episodes 2–4.</p>
</div><div class="ans-i"><img src="/images/products/mbot.webp" alt="mBot with front ultrasonic sensor" width="1200" height="675" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Hardware for this series</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b></div>
<div><h3 class="pname">mBot</h3></div>
<div class="cmp-body">
<a href="/go/az-us-0951de68b3/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/mbot.webp" alt="Makeblock mBot" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="when">Checked on 6 November 2026 on Amazon.com · around $95</span><a class="cta v" href="/go/az-us-0951de68b3/" rel="sponsored nofollow noopener" target="_blank">See on Amazon</a></div>
</article></div></div>
</section>

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/categorie/mbot/">mBot activities</a> · Ultrasonic sensor series (1/4)</nav>

<aside class="article-callout" role="note">
<p><strong>Learning goal</strong></p>
<p>Understand what an ultrasonic sensor really measures, then <strong>get a reliable distance</strong> into a variable. That is the base for the next three activities (radar, beep rate by distance, braking).</p>
</aside>

![mBot robot with a front ultrasonic sensor](/images/products/mbot.webp)

Classic **mBot**: ultrasonic on the front **RJ25** port (cable in the kit). In mBlock, pick device **mBot**, use **Live mode** + USB for this lesson — Bluetooth can wait until [episode 2](/en/mbot-ultrasonic-2-distance-bands/). Part of [My first mBot](/en/mbot-my-first-educational-robot/) and ages [8+ coding](/en/when-to-start-coding-with-kids/).

## What you will do

- Connect and set up the **mBot** in mBlock.
- Read the **ultrasonic sensor** distance (in **cm**) into a **variable**.
- Show the value continuously so you can check that the reading “moves” when you bring an obstacle closer.

## Prerequisites

- An [mBot](/en/mbot-my-first-educational-robot/) (ultrasonic sensor on the front).
- mBlock installed and working: [installation](/en/install-mblock-5-windows/) then [first steps](/en/first-steps-mblock-5/).
- The mBot blocks are visible (orange blocks): [install the mBot blocks](/en/install-mbot-blocks/).

---

## 1) How an ultrasonic sensor works (simple explanation)

An ultrasonic sensor “sees” a distance in 3 steps:

1. It **sends** a very high sound (ultrasound), which we cannot hear.
2. The wave leaves, hits an obstacle, then **comes back** as an **echo**.
3. The board measures the **time** between sending and return, then calculates the distance.

### Diagram 1 — the “ping → echo” idea

```text
mBot (sensor)                                   Obstacle (wall, box…)
   [sends]  ─────────────── ultrasound ──────────────►
   [receives] ◄──────────── echo ─────────────────────
```

### Diagram 2 — time of flight (out and back)

If the wave takes `t` seconds for the round trip, then:

`distance ≈ (speed of sound × t) / 2`

- **Why /2?** Because `t` is the **trip out plus the trip back** (the wave travels the distance you want to measure **twice**).
- **Speed of sound**: about **343 m/s** at **20 °C**. (It changes a little with temperature, but you can ignore that for these activities.)

### Hands-on tips (to avoid “weird” readings)

- **Too close**: under about **3 cm**, the sensor can answer badly (the echo comes back “too soon”).
- **Too far**: beyond a few meters, the echo becomes too weak.
- **Soft obstacle** (curtain, sweater, plant): the echo is absorbed → unstable distance.
- **Tilted obstacle**: the echo bounces off to the side → a larger distance, or a value that jumps.
- **Useful range**: aim for about **5 cm to 200 cm** at first, with a **flat** obstacle (a book, cardboard).

> Classroom tip: move a sheet of A4 paper in front of the sensor. If the distance changes cleanly, the “sensor → variable” chain is OK.

---

## 2) Activity: measure a distance (cm) in mBlock

### 2.1 Create a distance variable

Create a variable named, for example:

- `distance_cm`

And show it on the stage (the variable’s checkbox).

### 2.2 Read the sensor in a loop

The idea: continuously, you set `distance_cm` to the value returned by the sensor.

Pseudo-logic:

```text
when green flag clicked (or in Live mode)
  forever
    set distance_cm to (ultrasonic sensor distance in cm)
    wait 0.1 s
```

![mBlock script: when the green flag is clicked, a loop stores the ultrasonic distance in distance_cm and waits 0.1 s](/images/blog/tutoriels-mblock/ultrason1-distance-boucle-en.webp)

*The script to run in Live mode, with the mBot connected.*

Download this mBlock program: [ultrason1_distance_cm_boucle.mblock](/capture/capteur/ultrason1_distance_cm_boucle.mblock)

### 2.3 Live vs upload: which one here?

- **Live mode**: ideal for this first test, because you see the value immediately.
- **Upload**: you will use it mainly when you want the robot to “live on its own.”

---

## 3) Mini diagnosis if it does not work

- **The value stays at 0 / does not move**: check that the right **mBot device** is selected (orange blocks), and that the robot is **connected** (USB is the better choice while you troubleshoot).
- **Values that jump**: increase `wait` (for example 0.2 s), and test with a **flat** obstacle.
- **Always very large**: the obstacle may be too far or too tilted.

---

## 4) Block list (simple solution)

Exact names vary a little with your mBlock version, but the minimum solution uses:

- **Events**: `when green flag clicked` *(or an equivalent Live trigger)*
- **Control**: `forever`
- **Variables**: `set [distance_cm] to (...)`
- **mBot sensor**: a block like `ultrasonic sensor distance in cm`
- **Control**: `wait (0.1) seconds`

---

## Next step

In the next activity, you turn `distance_cm` into a **parking radar**: the closer you are, the faster the robot “beeps.”

[Next episode →](/en/mbot-ultrasonic-2-distance-bands/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Once <code>distance_cm</code> reacts at 10–50 cm, open episode 2 (distance bands) — the whole series depends on this steady reading.</p></div></article></div>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Why USB rather than Bluetooth at the start?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>USB avoids radio issues while learning the sensor. See <a href="/en/mblock-bluetooth-troubleshooting/">Bluetooth troubleshooting</a> later.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Which unit does mBlock use?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Usually centimeters (cm) on the mBot ultrasonic block.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">The reading jumps: what should I do?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Use a flat obstacle, keep hands away, increase the wait in the loop.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Does this also work on the mBot2?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Same idea, but pick the mBot2 device and mBuild ultrasonic blocks in mBlock.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Can I measure in the dark?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Yes — ultrasound uses sound. Soft or angled surfaces still fluctuate.</p></div>
</details>
</div>
</section>
