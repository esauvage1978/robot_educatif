---
layout: ../../layouts/GuideMdxPage.astro
title: "mBlock 5, app or Python: which software for mBot?"
description: "PC, tablet or browser: which Makeblock software for mBot and mBot2? A clear comparison by computer, admin rights and robot model, for class or home."
pubDate: "2026-03-30"
updatedDate: "2026-12-04"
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

This is **not** a choice for life: many people use the **app** at home and the **Web** on locked computers.

For compatible hardware, see the product cards above, [best robot for an 8-year-old](/en/best-robot-for-an-8-year-old/), [10-year-old guide](/en/best-robot-for-a-10-year-old/) and [mBot vs mBot2](/en/mbot-vs-mbot2/).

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

## Summary

Install the **desktop app** on your main robot machine; keep the **web IDE** on locked PCs; open **Python** only when **block logic** is solid. Still unsure about Scratch? Read [mBlock or Scratch?](/en/mblock-vs-scratch/).

## FAQ: which mBlock software should I choose?

### Can I use mBlock without installing anything?

Yes. The web IDE at [ide.mblock.cc](https://ide.mblock.cc/) runs in Chrome or Edge with no installation. It is the simplest option on a locked school computer or for a short workshop.

### Is the mBlock app or the web version better for connecting the robot?

For a real robot connected by USB or Bluetooth, the desktop app is usually more reliable. The browser version can need **mLink** to talk to the robot, and Bluetooth can be less stable depending on the browser and the machine.

### Is mBlock free?

The mBlock editor (desktop app and web IDE) is free to use. Some extra services, add-ons or store items may be paid: check the official Makeblock site before you sign up for anything.

### Do I need an mBlock account?

You can try the editor without creating an account. An account is mainly useful to save projects in the cloud and open them again on another computer.

### Does mBlock work with mBot and mBot2?

Yes, both robots are supported, but the blocks and extensions differ between models. Add the right device in mBlock first, then see [install mBot blocks](/en/install-mbot-blocks/) if the motor or sensor blocks do not appear.

### Should beginners start with Python in mBlock?

No. Start with blocks until sequences, loops and conditions are clear, then switch to Python. Python is a good next step for secondary school learners who already understand block logic.
