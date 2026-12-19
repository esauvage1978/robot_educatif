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

The Connectivity Standards Alliance released **Matter 1.6** on **17 June 2026**. For a [local smart home](/en/smart-home/getting-started/) with no mandatory cloud account, it matters in two cases: when you commission new devices, and when several ecosystems must share one plug or sensor.

## What Matter 1.6 changes

### NFC commissioning (Tap-to-Pair)

Tap an **NFC tag** on the product instead of squinting at a QR code printed on a recessed bulb or a wired-in switch. Some devices can be pre-configured **unpowered** (the tag is read by your phone), with commissioning finishing once mains returns. You need an NFC-capable phone and a device that actually ships a tag; check the box or the spec sheet.

### Enhanced multi-admin (multi-fabric)

A Matter device can belong to several "fabrics" at once. In practice, **Apple Home**, **Google Home**, **Alexa** and **Home Assistant** can all control the same plug without a factory reset each time you add an ecosystem. Most devices cap this at around five fabrics, and it only works if the manufacturer implemented 1.6 properly.

### HVAC, energy and new device classes

Thermostats and energy devices expose **time-of-use** and **load-shed** signals in a more standard way, which helps if you run a heat pump on off-peak tariffs. Camera and lock support is still uneven: read the exact SKU sheet before checkout.

## Thread border routers and coordinators

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Gear</th><th scope="col">Role</th><th scope="col">Notes</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee on HA (USB-C)</td><td>Our default when HA is the brain; runs one radio mode at a time per firmware</td></tr>
<tr><td>Apple TV 4K (3rd gen)</td><td>Thread border router</td><td>Wired Ethernet option; strong in Apple households</td></tr>
<tr><td>HomePod mini</td><td>Thread border router</td><td>Cheap add-on if you already own one; keep it on the same LAN/VLAN as Home Assistant</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Zigbee coordinator USB</td><td>EFR32MG21 chip, Zigbee 3.0 only; keeps legacy sensors on ZHA or Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Home Assistant impact

Update to **Home Assistant 2026.10** (7 October 2026) or newer for the Matter 1.6 fixes: steadier commissioning, better battery entities, improved Reolink/Tuya paths (see our [2026.10 release notes](/en/smart-home/home-assistant-2026-10-matter-reolink-tuya-batteries/)). Matter does **not** replace a Zigbee sensor fleet; see the [Zigbee dongle guide](/en/smart-home/best-zigbee-dongle-home-assistant/).

## Before you buy: checklist

1. Does the listing say **Matter over Thread** or Wi-Fi, and name **Matter 1.6**? "Matter-ready" alone is not enough.
2. Do you already have a **Thread border router** on the same LAN? Thread devices need one; Wi-Fi Matter devices do not.
3. Does Home Assistant control the device **locally**, not through a cloud bridge?
4. Is it mains-powered? Thread routers (plugs, bulbs) strengthen the mesh; battery sensors do not.

## Gear we link in our guides

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Three picks to start Matter locally</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-us-8ba6d0fd8d/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green hub" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>4 GB RAM, 32 GB eMMC, Gigabit Ethernet</li><li>Matter controller built in</li><li>No SD card to wear out</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>See listing</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-8ba6d0fd8d/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Works with ZHA and Zigbee2MQTT</li><li>Zigbee 3.0, +20 dBm radio</li><li>Use a USB extension cable</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $35</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">P110M Matter plug</h3></div>
<div class="cmp-body">
<a href="/go/az-us-65799323b9/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Tapo P110M smart plug" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter over Wi-Fi (2.4 GHz)</li><li>Energy metering, 15 A US plug</li><li>Good first commissioning test</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $25</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-65799323b9/" rel="sponsored nofollow noopener" target="_blank">Amazon US</a></div>
</article></div></div>
</section>

## Protocol context for 2027

Read [Matter, Thread and Zigbee in 2027](/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/) before replacing working gear. NFC and multi-admin remove friction; they do not make a stable Zigbee sensor network obsolete.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Update <strong>Home Assistant</strong>, add a <strong>Thread border router</strong> if you buy Matter over Thread, and keep a <a href="/go/az-us-1d41f4ef62/" rel="sponsored nofollow noopener">Zigbee stick</a> for sensors. Commission one Matter plug locally before you expand; the <a href="/en/smart-home/">smart-home hub</a> has the full path.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Common questions</h2>
<details class="gt-fold gt-fold--faq"><summary>Do I need Matter 1.6 to use Home Assistant?</summary><p>No — existing Zigbee and Wi-Fi devices keep working. Matter 1.6 mainly simplifies commissioning and multi-admin sharing for new Matter hardware.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Is NFC pairing required?</summary><p>It is optional. QR codes still work; NFC speeds up pairing when the product exposes a tag.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Which Home Assistant version supports Matter 1.6 fixes?</summary><p>Home Assistant 2026.10 (7 October 2026) and later — keep the core updated before buying new Matter SKUs.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Can I mix Thread and Zigbee on the same Pi hub?</summary><p>Yes: run Matter/Thread via a border router or Connect ZBT-2 and keep Zigbee sensors on a USB coordinator stick.</p></details>
</section>