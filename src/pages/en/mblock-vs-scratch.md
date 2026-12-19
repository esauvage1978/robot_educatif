---
layout: ../../layouts/EnPost.astro
title: "mBlock or Scratch: which to choose for beginners?"
description: "Scratch alone or mBlock with a Makeblock robot? Differences, recommended age, and when to move from one to the other."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/logos/scratch-logo.svg"
faqSchema:
  - question: "Scratch or mBlock for a first robot?"
    answer: "Scratch alone when there is no hardware. mBlock when you own or will buy a Makeblock robot such as mBot."
  - question: "Is mBlock free like Scratch?"
    answer: "Yes for personal and educational use — Makeblock sells robots, not the IDE."
  - question: "Can mBlock export real code?"
    answer: "Yes — Arduino C and Python, which Scratch cannot export."
---

Some links are affiliate links. We may earn a commission at no extra cost to you.

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/">Home</a> · mBlock vs Scratch</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">The answer in 30 seconds</h2>
<p><strong>No robot yet?</strong> <strong>Scratch</strong>. <strong>mBot or Arduino on the desk?</strong> <strong>mBlock</strong> — same blocks, firmware upload, later Python or Arduino C export.</p>
</div>
<figure class="gt-answer__media"><img src="/images/logos/scratch-logo.svg" alt="Scratch logo" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Decision checklist</h2>
<ul>
<li><strong>Hardware:</strong> Scratch stays on screen; mBlock needs a compatible board or robot.</li>
<li><strong>Age band:</strong> Scratch from ~6; mBlock from ~8 with adult setup.</li>
<li><strong>Next language:</strong> mBlock exports Arduino C and Python — Scratch does not.</li>
<li><strong>Community:</strong> Scratch has the largest public gallery; mBlock ties to Makeblock tutorials.</li>
<li><strong>US robot link:</strong> <a href="/go/az-us-d15f4ee758/">Makeblock mBot</a> — Checked on 19/12/2026.</li>
</ul>
</section>

This page compares Scratch and mBlock as languages and environments. It is not the page for downloading or opening the IDE. For that, use [mBlock online (ide.mblock.cc)](/en/mblock-online-no-install/), [download mBlock 5](/en/download-mblock-5-free/), or the [Makeblock software comparison](/en/mblock-software-which-to-choose/). Scratch online is enough when there is no robot. mBlock adds the Makeblock blocks, including the mBot.

Both are block-based environments for children and beginners. Scratch is for games, animations and stories on a computer. mBlock sends the same kind of blocks to a robot or a board. The useful difference is the setting: school, home, or robotics.

## Quick summary: mBlock vs Scratch

| Criterion | Scratch | mBlock |
|---------|---------|--------|
| **Main use** | Video games, animations, stories | Robotics, IoT, electronics projects |
| **Hardware** | 100% software (computer only) | Compatible with robots (mBot, Arduino, micro:bit…) |
| **Target age** | 6–14 years | 8–16 years |
| **Community** | Very large (public projects on scratch.mit.edu) | Medium, tied to Makeblock robots |
| **Free** | Yes, entirely | Yes, account optional |
| **Online** | Yes, scratch.mit.edu | Yes, ide.mblock.cc |
| **App** | Yes: Windows, Mac, Linux, tablets | Yes: Windows, Mac, Linux, iOS, Android |
| **Code export** | No, blocks only | Yes: Arduino C and Python |
| **Next language** | Python, JavaScript | Arduino C, Python |

In one sentence: Scratch creates games and animations on a computer, and mBlock programs robots and connected objects.

## What is Scratch?

![Scratch logo](/images/logos/scratch-logo.svg)

Scratch is a visual programming language created by the MIT (Massachusetts Institute of Technology) in 2007. Children stack coloured code blocks to build a game, an animation or an interactive story.

It starts in the browser, with no complicated install. The community is very large, public projects on scratch.mit.edu can be opened and remixed. Tutorials, online courses and books are widely available, in many languages. A computer is enough, which suits a school. Typical projects are platform games, quizzes and animated stories.

The limits match that scope. A project stays on screen: Scratch does not, as standard, connect to a robot or a physical sensor. There is no built-in path from blocks to text code, and a project cannot be turned into a real exported app. Complex games also run into performance limits quite quickly.

Scratch fits children aged 6 to 12 who are discovering programming, and it remains usable up to about 14. It is the primary-school tool when the project is a story, a game or an animation, and a computer or tablet is enough. Start with [Scratch at school and at home](/en/scratch-school-home-getting-started/).

## What is mBlock?

![mBlock logo](/images/logos/mblock-logo.svg)

mBlock is the environment from Makeblock, a Chinese educational robotics company. It is based on Scratch, with extra blocks for physical robots such as mBot, Arduino, micro:bit and other boards.

It talks to Makeblock robots (mBot, mBot2), Arduino, micro:bit and CyberPi. Blocks can be exported to Arduino C or Python, so the move toward text is visible. Projects can use Wi-Fi, Bluetooth and connected sensors. The software is free on Windows, Mac, Linux, iOS and Android. Two modes sit side by side: “live”, which tests while the robot stays linked to the computer, and “upload”, which copies the program into the robot so it runs on its own.

The community is smaller than Scratch, and fewer projects are shared. Documentation is sometimes in English, with fewer resources in other languages. Using the whole of mBlock means having hardware. The install can be picky: drivers, Bluetooth, USB.

mBlock is for ages 8 to 16 when the point is to program something that moves. In secondary technology lessons and robotics clubs it covers robots, sensors, LEDs and motors, and it prepares embedded programming on Arduino. To install and start: [Install mBlock 5 on Windows](/en/install-mblock-5-windows/), [First steps with mBlock 5](/en/first-steps-mblock-5/), [mBot: my first educational robot](/en/mbot-my-first-educational-robot/) and [Programmable robot with Scratch: which to choose?](/robot-programmable-scratch-lequel-choisir/).

## Detailed comparison

### 1. Interface and getting started

Scratch is clean and colourful. The block palette sits on the left, the stage in the centre, the code on the right. A first script takes about five minutes.

mBlock copies that layout on purpose. The palette stays, and hardware extensions add the robot next to the sprites. Allow ten to fifteen minutes, because the robot still has to be connected.

Scratch is the simpler start. mBlock needs a setup stage.

### 2. Possible projects

Scratch covers games (platformer, maze, quiz), animations and cartoons, simulations such as a solar system or an ecosystem, and generative art (fractals, spirographs).

mBlock leaves the screen: a line-following robot, obstacle avoidance, an intrusion detector, an LED matrix, or a small connected project (temperature, weather, home automation).

They are different worlds. Choose by the goal, virtual or physical.

### 3. Learning to program

Scratch teaches the core ideas: loops, conditions, variables, events. The logic is visible without hardware in the way, and children invent their own rules. The tool itself does not prepare a later move to Python or JavaScript. You stay in blocks.

mBlock keeps those ideas and adds sensors and actuators. Export shows how a block becomes C or Python. The code drives a real object, and the natural next step is Arduino C or Python.

mBlock prepares better for more technical programming.

### 4. Required hardware

Scratch needs a computer or a tablet with a web browser, an internet connection or the offline app, and nothing else.

mBlock needs a Windows, Mac or Linux computer, a USB cable (Bluetooth on some kits) and batteries or a power supply. The usual hardware is a Makeblock robot such as the mBot, an Arduino board, or a BBC micro:bit. No UK or US price is given on this page: the French mBot ASIN is not reused as an Amazon.com or Amazon.com listing. Scratch has no hardware cost. mBlock means buying a robot or a board.

### 5. Resources and community

Scratch publishes projects on scratch.mit.edu: they can be opened and remixed. Forums are active, support comes from MIT, and books, courses and MOOCs exist in many languages.

mBlock stays tied to Makeblock products. Official tutorials exist, and their quality varies. Forums are quieter than Arduino or Scratch. Local help is mostly this site and some YouTube channels.

On community size, Scratch is far ahead.

### 6. Progression and lifespan

Scratch is usable from about 6 to 14. After that, the usual next step is Python with pygame, or JavaScript with p5.js. Projects stay available online.

mBlock fits roughly 8 to 16, then Arduino C or Python. Projects are saved locally as .mblock files, or in the cloud.

Code export is what makes mBlock last longer.

## Use cases: when to choose what?

Scratch is the right first contact at 6 to 8, especially with no budget for hardware. It suits a primary school that has computers but no robots, when the priority is a game, a story or visual art, and robotics is not the next step. A Year 4 or Year 5 class meeting algorithms for the first time is that case.

mBlock is the one to use when a robot is already there, or about to be bought, usually from age 8, once a physical project is realistic. It belongs in secondary school and in a robotics club, in a path toward Arduino, and in work with connected sensors or home automation. A Year 7 technology class with mBot kits is the typical example.

The two tools sequence well. Start with Scratch around 6 to 8, and spend one or two years on the logic. Around 8 to 10, mBlock reuses those basics on a robot for another one or two years. From 12, Arduino C or Python moves the work into text code.

## Technical differences

### Available blocks

Scratch has motion for sprites, looks (costumes, speech bubbles, effects), sound (notes and recordings), events (clicks and keys), control (loops and conditions), sensing for the mouse, the microphone and the clock, operators for maths, logic and strings, then variables and lists.

mBlock keeps every one of those blocks. It adds motors (forward, reverse, speed), sensors (ultrasonic, line, light, temperature), actuators (RGB LEDs, buzzer, servos), communication (Bluetooth, Wi-Fi, serial) and extensions for Arduino, micro:bit, CyberPi and AI.

### Execution modes

Scratch runs online, in real time in the browser. The offline app is the exception.

mBlock has three modes. “Live” tests at once, with the robot linked to the computer. “Upload” copies the program into the robot, which then runs without a PC. “Scratch” behaves like Scratch, with no robot.

### Code export

Scratch cannot export. A project can be read only inside Scratch.

mBlock exports Arduino C: you can see the generated code and edit it in the Arduino IDE. Python export is for compatible robots, notably CyberPi and micro:bit. The point is to understand what the block actually does.

Example:

```cpp
// mBlock block: "Move forward at speed 100"
// becomes in Arduino C:
mBot.motor.leftWheel.setSpeed(100);
mBot.motor.rightWheel.setSpeed(100);
```

## Installation and getting started

For Scratch, open [scratch.mit.edu](https://scratch.mit.edu) and click Create. The project starts in the browser. An offline app also exists for Windows, Mac and Linux.

For mBlock, the online editor is at [ide.mblock.cc](https://ide.mblock.cc). For the installed version, download mBlock 5 from [mblock.cc](https://mblock.cc/), follow the wizard, connect the robot by USB or Bluetooth, add its extension (for example “mBot”) and test the connection. The Windows steps are in [Install mBlock 5 on Windows](/en/install-mblock-5-windows/).

## Example projects

### Scratch project: Pong game

```
When green flag clicked
Forever
  If key “space” pressed
    Move paddle by 10 pixels
  If ball touches edge
    Bounce
```

A complete game fits in 20 to 30 blocks and plays in the browser.

### mBlock project: Line-following robot

```
When program starts
Forever
  If left line sensor = black AND right line sensor = white
    Turn left
  Else if right line sensor = black AND left line sensor = white
    Turn right
  Else
    Drive straight
```

The robot then follows a black line on a white background on its own.

## Hardware compatibility

Scratch has no robot that works natively. Unofficial extensions exist, ScratchX and Snap!, but they are rarely reliable.

mBlock recognises the mBot (Makeblock’s wheeled robot), the mBot2 (the advanced version with CyberPi), Codey Rocky, Arduino UNO, Nano and Mega, the BBC micro:bit, the Raspberry Pi Pico, CyberPi used on its own, and Grove sensors from the Seeed Studio ecosystem.

The Makeblock mBot is the usual first robot for mBlock, for about ages 8 to 12. It is programmed in Scratch-style blocks and in Arduino. The blocks are straightforward, and several sensors are already in the box. The [programmable robot guide](/en/best-programmable-robot-for-kids/) shows the UK price from the feed, with the date under the table.

## FAQ — mBlock vs Scratch

### Is mBlock harder than Scratch?

Not really. The interface is almost the same. The extra difficulty is connecting the robot (USB, Bluetooth, drivers) and reading the hardware: sensors and motors. Once the link is up, programming is the same kind of work.

### Can you move from Scratch to mBlock easily?

Yes. Someone who knows Scratch finds their way in about 30 minutes. The blocks are the same. Only the hardware part changes.

### Do you need a robot to use mBlock?

No. “Scratch” mode works without a robot, just like Scratch. The main reason to use mBlock is still to program hardware.

### Does mBlock work with LEGO robots?

No. Mindstorms and SPIKE have their own software. For LEGO, use LEGO Education, or an alternative such as EV3 Classroom.

### Is Scratch really free? And mBlock?

Yes. Both are entirely free. Scratch is an MIT project, educational and without ads. mBlock is free for personal and educational use: Makeblock earns money by selling robots, not the software.

### Can you use mBlock offline?

Yes. Once the app is installed, it works without a connection. You can program and upload to the robot even without Wi-Fi.

### Does mBlock replace the Arduino IDE?

No. It complements it. mBlock produces Arduino C that you can export and then edit in the Arduino IDE. It is a bridge, not a replacement.

## Final summary table

| Criterion | Scratch | mBlock |
|---------|---------|--------|
| **Ease** | Unbeatable | Easy with a little help |
| **Creativity** | Games and animations | Robotics projects |
| **Community** | Very large, public projects on scratch.mit.edu | Medium |
| **Hardware** | Nothing to buy | mBot, Arduino or micro:bit: see today’s price on the retailer’s page |
| **Scalability** | Blocks only | Arduino C and Python export |
| **Age** | 6–14 years | 8–16 years |
| **Context** | School, home, creativity | Robotics, secondary technology, IoT |

From 6 to 10, for a first contact, start with Scratch. From 8 to 14, with a robot or a robotics project, use mBlock, including from 10 to 14 if the next step is Arduino. A class without hardware stays on Scratch. A robotics club moves to mBlock.

Scratch and mBlock complement each other. Scratch teaches you to think a program through. mBlock applies that thinking to real objects. Depending on whether the goal is creative or technical, one will go further than the other. Start with Scratch, then move to mBlock when robotics becomes the subject. Once mBlock is installed, the [best robot for a 12-year-old](/en/best-robot-for-a-12-year-old/) compares mBot2, ELEGOO and Raspberry Pi 5 without picking hardware at random.

<article class="product-box">
<div class="product-badge">Makeblock</div>
<h3 class="product-title">mBot — mBlock hardware default</h3>
<p class="product-desc">The kit most schools pair with mBlock blocks before Arduino export.</p>
<div class="product-stage"><a href="/go/az-us-d15f4ee758/"><img src="/images/products/mbot.webp" alt="mBot" width="600" height="600" loading="lazy" decoding="async" /></a></div>
<div class="product-price">
<span class="product-price-value">$69.99</span>
<span class="product-price-kicker">Amazon.com</span>
<span class="product-price-date">Checked on 19/12/2026</span>
</div>
<div class="product-cta-group"><a class="cta amazon" href="/go/az-us-d15f4ee758/" data-go="amazon" target="_blank" rel="nofollow sponsored noopener">Amazon.com</a></div>
</article>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Stay on <strong>Scratch</strong> for creativity and classrooms without kits. Switch to <strong>mBlock</strong> the week a robot arrives — you keep block habits and unlock motors, sensors and exported C/Python.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>Scratch or mBlock for a first robot?</summary><p>Scratch if there is no hardware; mBlock once you have an mBot or compatible board.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Is mBlock free like Scratch?</summary><p>Yes for education and home use.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Can mBlock export real code?</summary><p>Yes — Arduino C and Python paths, unlike Scratch-only projects.</p></details>
</section>
