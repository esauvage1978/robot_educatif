---
layout: ../../layouts/GuideMdxPage.astro
title: "mBlock 5, app or Python: which software for mBot?"
description: "PC, tablet, or browser: which Makeblock software fits mBot and mBot2? Compare desktop app, web IDE, and Python by setup, admin rights, and classroom vs home use."
pubDate: "2026-03-30"
updatedDate: "2026-12-19"
guide: logiciel-mblock-makeblock-mbot-quel-choisir
market: us
lang: en
homeHref: "/en/"
minutesRead: 9
---

Some links on this page are affiliate links. If you buy through them, we may earn a commission at no extra cost to you. Check today’s price on the product card before you buy.

![The mBlock online interface: stage, sprites, blocks and script area.](/images/blog/guides-2026/mblock-online-wikimedia.png)

*Real screenshot of the mBlock online IDE ([ide.mblock.cc](https://ide.mblock.cc/)) — Matteo Ruffoni, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MblockOnline.png), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en).*

**Quick access**

- **Online:** [ide.mblock.cc](https://ide.mblock.cc/) in Chrome or Edge.
- **On a PC:** [official download](https://www.mblock.cc/en-us/download/) + [Windows guide](/en/install-mblock-5-windows/).
- **First try in 2 minutes:** Panda sprite, “when green flag clicked” then “say Hello!”, green flag.

## Overview: three “doors” into the same universe

| | **Application (desktop)** | **mBlock Web (browser)** | **Python in mBlock** |
| --- | --- | --- | --- |
| **Ideal if…** | you **connect** a robot (USB / Bluetooth), update **firmware**, you want **maximum reliability**. | the school **forbids** installations, a **one-off** workshop, a quick demo. | learners already **master** blocks and move on to **syntax** (secondary school). |
| **Limits** | needs a **download** and sometimes **admin** rights (Windows). | **Bluetooth** is sometimes **unstable** depending on browser and machine. | depends on **model** (mBot2, CyberPi, etc.) and **version**; use when block **logic** is understood. |

**mBot** and **mBot2** need the **desktop app** for reliable **USB upload** and **firmware** (CyberPi on mBot2). **ide.mblock.cc** in Chrome works for block demos when IT blocks installs; pair hardware from the browser only with **mLink** (Makeblock’s bridge). **Python mode** on mBot2 needs a tested **mBlock 5** build on your OS — verify on one robot before a class set. Hardware picks: [8-year-old](/en/best-robot-for-an-8-year-old/) · [10-year-old](/en/best-robot-for-a-10-year-old/) · [mBot vs mBot2](/en/mbot-vs-mbot2/).

## 1. The mBlock application (Windows / macOS / Chromebook / mobile)

**Prefer it** for **real hardware**:

- **connecting** the robot by **USB** or **Bluetooth**;
- **uploading** the program to the robot board;
- **firmware updates** (often discouraged without USB — see Makeblock support for your model);
- **drivers** and **stability**: fewer surprises than a changing browser.

Follow [install mBlock 5 on Windows](/en/install-mblock-5-windows/), then [first steps with mBlock 5](/en/first-steps-mblock-5/) for **Devices**, **blocks**, script area and **connection**.

## 2. Browser version with no installation

The **web** IDE ([mBlock online](https://ide.mblock.cc/)) helps when:

- classroom PCs **forbid** software installs;
- you run a **one-off** workshop without admin rights;
- you demo **blocks** on screen without unpacking the robot.

**Watch out:** **Bluetooth** can be **more temperamental** than in the app. For disconnections, see [Bluetooth troubleshooting](/en/mblock-bluetooth-troubleshooting/). Connecting a physical robot from the browser may require **mLink** (Makeblock’s bridge for USB/Bluetooth).

## 3. Python in mBlock

**Python** usually comes **after** a **blocks** phase: syntax, indentation, variables, and continuity with secondary school. Not the same pace as day-one block snapping.

Depending on **model** and software **version**, text mode and **APIs** vary. Test on **one** robot before a whole class. Hardware context: [mBot vs mBot2](/en/mbot-vs-mbot2/), [CyberPi](/en/makeblock-cyberpi-overview/).

## 4. Extensions and mBot blocks (motors, sensors)

Motor and sensor blocks appear only after you **add the device** in mBlock. Steps: [install mBot blocks](/en/install-mbot-blocks/).

## 5. Official Scratch vs mBlock

- **Scratch** ([scratch.mit.edu](https://scratch.mit.edu/)): on-screen projects, general ecosystem.
- **mBlock**: Makeblock robots, boards, sensors, hardware connection.

For a **Makeblock robot** workshop, start from **mBlock**, not Scratch alone.

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>Desktop mBlock or ide.mblock.cc for my child’s mBot?</summary><p>Use the <strong>desktop app</strong> on the machine that owns the USB cable — reliable upload and firmware. Bookmark <strong>ide.mblock.cc</strong> when school IT blocks installs or for a quick block demo.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Can mBlock online upload to mBot2 over Bluetooth?</summary><p>Bluetooth in the browser is hit-or-miss. Prove the robot on <strong>USB</strong> first, then try wireless — see <a href="/en/mblock-bluetooth-troubleshooting/">Bluetooth troubleshooting</a>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>When should we open Python mode in mBlock?</summary><p>After loops, variables and sensors work in blocks — often ages 10–12 on <strong>mBot2</strong> or <strong>CyberPi</strong>. Test one robot before a full class set.</p></details>
</section>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Makeblock</b> · mBlock software</div>
<div><span class="pname">Desktop app + web IDE</span></div>
<div class="cmp-body"><div class="feat"><p>Robot at home or club: <strong>download mBlock 5</strong> on the USB machine. Locked school PC: bookmark <strong>ide.mblock.cc</strong>. Open <strong>Python</strong> only after loops and variables work in blocks — see <a href="/en/mblock-vs-scratch/">mBlock vs Scratch</a>.</p></div></div>
<div class="cmp-foot"><a class="cta v" href="/en/install-mblock-5-windows/">Install mBlock on Windows</a></div>
</article></div></div>
</section>
