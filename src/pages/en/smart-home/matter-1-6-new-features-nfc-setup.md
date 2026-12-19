---
layout: ../../../layouts/EnPost.astro
title: "Matter 1.6 (17 June 2026): NFC pairing, multi-admin and your smart home"
description: "Matter 1.6 released 17 June 2026: NFC commissioning, multi-admin, new device types. What changes for Home Assistant, compatible gear and a practical buying checklist for UK and US homes."
updated: "19 December 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Do I need Matter 1.6 to use Home Assistant?"
    answer: "No — existing Zigbee and Wi-Fi devices keep working. Matter 1.6 mainly simplifies commissioning and multi-admin sharing for new Matter hardware."
  - question: "Is NFC pairing required?"
    answer: "It is optional. QR codes still work; NFC speeds up pairing when the product exposes a tag."
  - question: "Which Home Assistant version supports Matter 1.6 fixes?"
    answer: "Home Assistant 2026.10 (7 October 2026) and later — keep the core updated before buying new Matter SKUs."
  - question: "Can I mix Thread and Zigbee on the same Pi hub?"
    answer: "Yes: run Matter/Thread via a border router or Connect ZBT-2 and keep Zigbee sensors on a USB coordinator stick."
  - question: "Should I replace all plugs with Matter?"
    answer: "Only when a device fails or you need multi-admin. Your existing Zigbee mesh often has better sensor choice today."
---

Some links are affiliate links (`/go/`). We may earn a commission at no extra cost to you. Prices below were checked on 19 December 2026 — verify today's listing and certification before you order.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">The answer in 30 seconds</h2>
<p>On <strong>17 June 2026</strong> the CSA shipped <strong>Matter 1.6</strong>: faster <strong>NFC commissioning</strong>, stronger <strong>multi-admin</strong> between Home Assistant, Apple Home and Google Home, and richer energy clusters. Update to <strong>Home Assistant 2026.10+</strong>, keep a <strong>Zigbee USB stick</strong> for sensors, and buy Matter gear only when the SKU lists 1.6 and local control.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Home Assistant hub for Matter and Zigbee" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

*Also available in [French](/domotique/matter-1-6-nouveautes-nfc-maison-connectee/).*

On **17 June 2026** the Connectivity Standards Alliance released **Matter 1.6**. If you aim for a [local smart home](/en/smart-home/getting-started/) without mandatory cloud accounts, these changes matter when you commission new devices and when several ecosystems must share the same plug or sensor.

## What Matter 1.6 changes

### NFC commissioning (Tap-to-Pair)

Matter 1.6 lets you pair by tapping an **NFC tag** on the product instead of scanning a tiny QR code behind a breaker or ceiling bulb. You can sometimes pre-configure a device **off-power**, then finish commissioning once mains is back.

### Enhanced multi-admin (multi-fabric)

**Enhanced multi-fabric** sharing keeps **Apple Home**, **Google Home**, **Alexa** and **Home Assistant** on the same Matter device without wiping automations each time you add an ecosystem — when the manufacturer implemented 1.6 properly.

### HVAC, energy and new device classes

Thermostats and energy devices expose **time-of-use** and **load-shed** signals in a more standard way. Camera and lock clusters matured in 1.6 previews — always read the exact SKU sheet before checkout.

## Thread border routers and coordinators

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Gear</th><th scope="col">Role</th><th scope="col">Notes</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee on HA</td><td>Our default when HA is the brain</td></tr>
<tr><td>Apple TV 4K (3rd gen)</td><td>Thread border router</td><td>Strong in Apple households</td></tr>
<tr><td>HomePod mini</td><td>Thread border router</td><td>Same network as Thread end-devices</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Zigbee coordinator USB</td><td>Keeps legacy sensors on ZHA or Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Home Assistant impact

Install **Home Assistant 2026.10** (7 October 2026) or newer for Matter fixes tied to 1.6: stabler commissions, better battery entities, and improved Reolink/Tuya paths (see our [2026.10 release notes](/en/smart-home/home-assistant-2026-10-matter-reolink-tuya-batteries/)). Matter does **not** replace your whole Zigbee sensor fleet — keep the [Zigbee dongle guide](/en/smart-home/best-zigbee-dongle-home-assistant/) handy.

## Before you buy: checklist

1. Does the listing show **Matter over Thread** or Wi-Fi, and **Matter 1.6** support?
2. Do you already have a **Thread border router** on the same LAN?
3. Does Home Assistant control the device **locally**, not only through a cloud bridge?

## Gear we link in our guides

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Three picks to start Matter locally</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-us-8ba6d0fd8d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green hub" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Ready-made local hub</li><li>Matter controller built in</li><li>Matches our install guides</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>See listing</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-8ba6d0fd8d/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA and Zigbee2MQTT</li><li>Keeps Zigbee sensors</li><li>USB to Pi or Green</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $35</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">P110M Matter plug</h3></div>
<div class="cmp-body">
<a href="/go/az-us-65799323b9/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Tapo P110M smart plug" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter + energy metering</li><li>Good first commission test</li><li>Works beside Zigbee mesh</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $25</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-65799323b9/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article></div></div>
</section>

## Protocol context for 2027

Read [Matter, Thread and Zigbee in 2027](/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/) before you rip out working gear. NFC and multi-admin reduce friction; they do not cancel the value of a stable Zigbee sensor network you already own.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Update <strong>Home Assistant</strong>, add a <strong>Thread border router</strong> if you buy Matter over Thread, and keep a <a href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener">Zigbee stick</a> for sensors. Commission one Matter plug locally before expanding — see our <a href="/en/smart-home/">smart-home hub</a> for the full path.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Common questions</h2>
<details class="gt-fold gt-fold--faq"><summary>Do I need Matter 1.6 to use Home Assistant?</summary><p>No — existing Zigbee and Wi-Fi devices keep working. Matter 1.6 mainly simplifies commissioning and multi-admin sharing for new Matter hardware.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Is NFC pairing required?</summary><p>It is optional. QR codes still work; NFC speeds up pairing when the product exposes a tag.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Which Home Assistant version supports Matter 1.6 fixes?</summary><p>Home Assistant 2026.10 (7 October 2026) and later — keep the core updated before buying new Matter SKUs.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Can I mix Thread and Zigbee on the same Pi hub?</summary><p>Yes: run Matter/Thread via a border router or Connect ZBT-2 and keep Zigbee sensors on a USB coordinator stick.</p></details>
</section>