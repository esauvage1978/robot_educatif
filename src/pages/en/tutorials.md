---
layout: ../../layouts/EnPost.astro
title: "Tutorials: mBlock, mBot and smart home step by step"
description: "Step-by-step tutorials for mBlock 5, your first mBot program, Bluetooth fixes, Arduino C, Python projects and smart-home basics—ordered paths with working links."
updated: "19 December 2026"
heroImage: "/images/lot1/mbot-premier-hero.webp"
faqSchema:
  - question: "Where should I start if I own an mBot?"
    answer: "Install mBlock 5 on your computer, connect the robot, then follow the first program tutorial. Add the mBot block palette before you upload."
  - question: "Do these tutorials need a paid subscription?"
    answer: "No. mBlock, Scratch-style lessons and our Python articles are free to read. You only pay for hardware you choose to buy."
  - question: "Can I follow the smart-home guides without an mBot?"
    answer: "Yes. The smart-home section is separate. Start with getting started if you only care about Home Assistant or Zigbee."
  - question: "Are Python project courses listed here?"
    answer: "Yes. Open the todo notebook, planner CLI, battleship or journal tracks from the programming section—they link back to this hub."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>This page is the <strong>index of practical tutorials</strong> on robot-educatif.info: install mBlock 5, upload your first program to an mBot, fix Bluetooth, then branch to Arduino C, Python projects or smart-home basics. Each row in the table links to a full walkthrough with screenshots and troubleshooting order—not a video playlist you cannot search.</p>
</div>
<figure class="gt-answer__media"><img src="/images/lot1/mbot-premier-hero.webp" alt="Educational mBot robot ready for a first mBlock program" width="960" height="540" /></figure>
</section>

Pick one column below according to what you already own: **robot kit**, **Arduino board** or **smart-home hub**. Every guide assumes you can copy files to the robot or server yourself; we do not host your code.

## How to use this tutorial index

The table groups articles by theme so you do not open three overlapping “getting started” pages. **mBlock** articles cover download, drivers and the desktop app. **mBot** articles assume blocks are installed. **Smart home** articles explain protocols and a central controller, not robot wiring. If a lesson fails, read the Bluetooth troubleshooting article before buying new hardware—it fixes most classroom and home setups when the USB dongle or pairing order was wrong.

When you finish the mBot line, the [Arduino hub](/en/arduino/) lists three C lessons that mirror what the block code generated. Python learners should jump to [the beginner Python path](/en/python-course/) instead of forcing mBlock into text mode on day one.

## mBlock and mBot path (recommended order)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Article</th>
<th scope="col">Topic</th>
</tr></thead><tbody>
<tr>
<td data-label="Article"><span class="td-val"><a href="/en/install-mblock-5-windows/">Install mBlock 5 on Windows</a></span></td>
<td data-label="Topic"><span class="td-val">download, drivers, first launch</span></td>
</tr>
<tr>
<td data-label="Article"><span class="td-val"><a href="/en/first-mbot-program/">Your first mBot program</a></span></td>
<td data-label="Topic"><span class="td-val">blocks, save, connect, upload</span></td>
</tr>
<tr>
<td data-label="Article"><span class="td-val"><a href="/en/mblock-bluetooth-troubleshooting/">mBlock Bluetooth troubleshooting</a></span></td>
<td data-label="Topic"><span class="td-val">fixing the connection in the right order</span></td>
</tr>
<tr>
<td data-label="Article"><span class="td-val"><a href="/en/smart-home/getting-started/">Smart home for beginners</a></span></td>
<td data-label="Topic"><span class="td-val">where to start, protocols, hub</span></td>
</tr>
<tr>
<td data-label="Article"><span class="td-val"><a href="/en/arduino/">Arduino C course</a></span></td>
<td data-label="Topic"><span class="td-val">from sketch structure to sensors</span></td>
</tr>
</tbody>
</table>
</div>

**First session:** [install mBlock 5](/en/install-mblock-5-windows/), then build [your first mBot program](/en/first-mbot-program/). Allow forty minutes if Windows still needs the USB serial driver.

## Arduino, Python and smart home around the robot

Older children often outgrow blocks after a few weeks. The [Arduino course hub](/en/arduino/) keeps the same robot chassis but switches to `setup()`, `loop()` and reading sensors in C. Python tracks—[todo notebook](/en/python-todo-course/), [planner CLI](/en/python-planner-course/), [battleship](/en/python-battleship-course/)—do not require an mBot at all; they practise files, tests and terminals on any laptop.

Smart-home tutorials are independent: you can run [Home Assistant on a Raspberry Pi](/en/smart-home/install-home-assistant-raspberry-pi-5/) while the mBot stays in a drawer. If you only want voice-controlled lamps, start at [smart home getting started](/en/smart-home/getting-started/) and ignore robot articles until later.

## Classroom and home troubleshooting habits

Teachers report most failures before lesson two are **connection issues**, not broken robots. Our Bluetooth guide walks through adapter choice, pairing and whether the program actually uploaded. At home, keep firmware updated through mBlock once per term. Document which USB port worked—hubs that share power with disks sometimes drop the serial device on Windows.

For Python homework, create a folder per child and version it with git when they reach chapter four of a project course; it prevents “it worked yesterday” mysteries when two siblings share one account.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Start with mBlock installation and one working mBot upload.</strong> That proves the cable, battery and software chain before you spend on extra sensors. Then follow curiosity: Arduino C on the same kit, a Python project course without hardware, or smart-home guides if automation matters more than wheels.</p>
</section>

## Frequently asked questions

### Where should I start if I own an mBot?

Install mBlock 5, add the mBot blocks, connect via USB or Bluetooth, then open [your first mBot program](/en/first-mbot-program/). Do not skip the install article even if mBlock already runs Scratch projects.

### Do I need the paid mBlock tier?

The tutorials here use the free desktop or web workflows described in [which mBlock software to choose](/en/which-mblock-software/). Paid tiers are optional for our lesson sequence.

### My robot connects but does not move—what next?

Re-read the upload step in the first program guide, then [Bluetooth troubleshooting](/en/mblock-bluetooth-troubleshooting/). Verify the correct port and that the onboard LED blinks after upload.

### Can adults use the smart-home tutorials without kids?

Yes. They target homeowners, not classrooms. Robotics and domotics only share the site navigation.