---
layout: ../../layouts/EnPost.astro
title: "How to install mBlock 5 on Windows 10 and 11 (step by step) (tutorial)"
description: "Install free mBlock 5 on Windows 10/11: official Makeblock download, UAC, SmartScreen and CH340 driver for mBot USB."
updated: "19 December 2026"
heroImage: "/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp"
faqSchema:
  - question: "SmartScreen blocks the installer?"
    answer: "Click More info then Run anyway when the file is from mblock.cc."
  - question: "No COM port after plugging in?"
    answer: "Install the CH340 driver and use a data USB cable."
  - question: "No admin rights?"
    answer: "Use <a href=\"/en/mblock-online-no-install/\">mBlock online</a> in Chrome."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Download from <strong>mblock.cc</strong>, accept UAC, install the CH340 driver, then open mBlock and add your robot device.</p>
</div><div class="ans-i"><img src="/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp" alt="mBlock 5 on Windows" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Key points to remember</h2>
<ul>
<li>Official <strong>mblock.cc</strong> download only — not third-party mirrors</li>
<li>Administrator account for the ~380 MB installer; school PCs may need IT</li>
<li><strong>CH340</strong> driver for classic <strong>mBot (mCore)</strong> — mBot2 often skips this step</li>
<li>After install: <strong>Devices → Add → mBot</strong> before you hunt motor blocks</li>
</ul>
</section>

**mBlock 5 is free** to download from the official site, [mblock.cc](https://www.mblock.cc/en-us/download/). It is [Makeblock](/en/makeblock-brand/)'s Scratch-based app for coding robots such as the **mBot** and **mBot2**, and it can also switch to Python. This guide takes you through installing it on Windows 10 or 11.

## In short

| Step | What happens | Time |
|---|---|---|
| 1. Download | `.exe` from mblock.cc (about 380 MB) | 1–3 min |
| 2. Install | accept the UAC prompt, the install starts straight away | 1–2 min |
| 3. USB driver | accept the CH340 driver window for an mBot | under 1 min |
| 4. First launch | choose your robot, connect it, switch language | 2 min |

## Before you start

- A Windows 10 or 11 PC with an **administrator** account (or an adult who has one).
- Around **1 GB** of free disk space for the download and the installed app (the installer itself is roughly 380 MB).
- A stable internet connection.

No PC? mBlock also runs in a browser at [ide.mblock.cc](https://ide.mblock.cc/), with the **mLink** helper to connect hardware.

## Step 1: Download the installer

1. Open **[mblock.cc, Download](https://www.mblock.cc/en-us/download/)**.
2. Choose **Windows** and download **mBlock 5**.
3. The `.exe` file lands in your **Downloads** folder.

## Step 2: Run the installer

1. Double-click the `.exe` file.
2. Windows asks **"Do you want to allow this app to make changes?"** (User Account Control): click **Yes**.
3. The installer runs on its own, with a progress bar.
4. When you see **Finish**, mBlock is installed and a shortcut appears on the desktop.

## Step 3: Install the mBot USB driver (CH340)

At the end of the installation, a small **Driver Setup (CH340 / CH341SER)** window opens on top of the installer. Click **Install** and wait for *Driver install success*. Do not close it: without this driver, Windows does not show the original mBot as a **COM** port when you plug it in by USB.

The mBot2 and CyberPi connect through their own USB link and are usually recognised by Windows 10 and 11 without this step.

## Step 4: First launch and connection

1. Open mBlock 5 from the desktop shortcut.
2. In the **Devices** panel, click **Add** and pick your robot (for example **mBot** or **mBot2**).
3. Plug the robot in with a USB **data** cable and switch it on.
4. Click **Connect**, choose the **USB** tab, select the COM port and confirm.
5. Change the interface language from the language (globe) menu in the top bar if needed.

No account is required to code offline; signing in only adds cloud saving.

## Quick fixes

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Problem</th>
<th scope="col">What to try</th>
</tr></thead><tbody>
<tr>
<td data-label="Problem"><span class="td-val">The <code>.exe</code> won't start</span></td>
<td data-label="What to try"><span class="td-val">Right-click → <strong>Properties</strong> → <strong>Unblock</strong> if shown; run as administrator; download again.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">"Windows protected your PC" (SmartScreen)</span></td>
<td data-label="What to try"><span class="td-val"><strong>More info</strong> → <strong>Run anyway</strong>, only if the file came from mblock.cc.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">Installation stops with an error</span></td>
<td data-label="What to try"><span class="td-val">Your antivirus may be blocking it: allow the installer, then retry.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">No admin rights (school PC)</span></td>
<td data-label="What to try"><span class="td-val">Ask the IT department, or use the browser version.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">Robot not detected</span></td>
<td data-label="What to try"><span class="td-val">Plug it in by USB first; for Bluetooth on mBot, see Makeblock's help pages.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">No COM port in the Connect window</span></td>
<td data-label="What to try"><span class="td-val">Install the CH340 driver (mBot), try another USB port and a cable that carries data, not a charge-only cable.</span></td>
</tr>
<tr>
<td data-label="Problem"><span class="td-val">mBlock opens but stays blank</span></td>
<td data-label="What to try"><span class="td-val">Restart the PC, update the graphics driver, then reinstall the latest version from mblock.cc.</span></td>
</tr>
</tbody>
</table>
</div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Install from mblock.cc, accept CH340, add your robot device.</strong> Then walk through [install mBot blocks](/en/install-mbot-blocks/), [first steps in mBlock](/en/first-steps-mblock-5/) and [first mBot program](/en/first-mbot-program/) in that order — skipping the device step is the usual reason uploads fail on day one.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SmartScreen blocks the installer?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Click More info then Run anyway when the file is from mblock.cc.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">No COM port after plugging in?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Install the CH340 driver and use a data USB cable.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">No admin rights?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Use <a href="/en/mblock-online-no-install/">mBlock online</a> in Chrome.</p></div></details></div></section>

