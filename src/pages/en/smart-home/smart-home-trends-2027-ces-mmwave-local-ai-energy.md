---
layout: ../../../layouts/EnPost.astro
title: "Smart home trends 2027: CES, mmWave, local AI and energy without subscriptions"
description: "Smart home trends after CES 2027: mmWave sensors like Aqara FP300, on-device AI, energy monitoring without SaaS fees. Matter 1.6, Thread and Home Assistant…"
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
faqSchema:
  - question: "mmWave or PIR?"
    answer: "mmWave for fine presence; PIR cheaper as a first sensor."
  - question: "Subscription-free in 2027?"
    answer: "Yes with local HA, Zigbee/Matter and SD/NAS recording."
  - question: "Where to compare hubs?"
    answer: "Matrix at /en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>2027 trends: <strong>mmWave</strong> presence (e.g. <strong>Aqara FP300</strong>), <strong>local AI</strong> on cameras, better <strong>kWh</strong> entities in Home Assistant — without mandatory cloud subscriptions on Zigbee/Matter setups.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/domotique-hub.png" alt="Smart home trends 2027" width="1200" height="800" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Things to check</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Presence</h3><p><strong>mmWave</strong> detects someone sitting still; <strong>PIR</strong> is cheaper for hallway motion.</p></div>
<div class="gt-point"><h3>Video</h3><p>Prefer <strong>local RTSP</strong> or Frigate on a NAS — skip cameras that lock playback behind SaaS.</p></div>
<div class="gt-point"><h3>Hubs</h3><p><a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">Compatibility matrix</a> before you scale.</p></div>
</div>
</section>

*Also available in [French](/domotique/tendances-domotique-2027-ces-mmwave-ia-locale-energie-sans-abonnement/).*

**CES 2027** reinforced three practical threads for owners who already run **local Home Assistant** or **Homey**: finer **presence**, **on-device AI** for alerts, and **energy monitoring** you can graph without a monthly camera cloud fee.

## mmWave presence beats “lights off while you read”

Classic **PIR** sensors miss someone scrolling on the sofa. **mmWave** radars (often ceiling-mounted, e.g. **Aqara FP300** class) track micro-motion and feed automations in HA or Homey. Pair with **lux** and temperature so heating and lamps react to real occupancy, not guessed schedules. Budget tip: keep one **PIR** per hallway for cheap motion and one **mmWave** in the living room where false “away” modes hurt most.

## Local AI on cameras and doorbells

Vendors advertise **on-device person/package detection** to cut cloud inference bills. In practice, verify **local streams** (RTSP or ONVIF), **Home Assistant** or **Frigate** support, and whether face recognition stays on your LAN. Our [Home Assistant 2026.10](/en/smart-home/home-assistant-2026-10-matter-reolink-tuya-batteries/) notes cover Matter cameras and battery quirks — still read the integration page for your exact SKU.

## Energy without subscriptions

**Shelly** and **Tapo** plugs that expose **W** and **kWh** in Home Assistant make “washing machine finished” and “kill TV standby at midnight” automations trivial. Zigbee **smart plugs** with monitoring strengthen the mesh while reporting load. Avoid platforms that hide historical energy charts behind SaaS unless you accept that lock-in.

## Matter 1.6 and Thread border routers

**Matter 1.6** OTA roadmaps matter for long-lived hubs: check whether your **border router** (Home Assistant, Homey, or speaker) will keep receiving vendor firmware before you buy 2024-only hardware. **Thread** remains the low-power transport many Matter sensors use — you still need a coordinator or border router on your LAN.

**Starter radio (2027):** a **Zigbee USB coordinator** remains the fastest path for battery sensors. Example: **SONOFF ZBDongle-E** — <a href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener" target="_blank">Amazon.com</a> (Checked on 19/12/2026).

[HA 2026.10](/en/smart-home/home-assistant-2026-10-matter-reolink-tuya-batteries/) · [Platform compare](/en/smart-home/smart-home-2027-home-assistant-homey-jeedom-alexa/) · [100 automation ideas](/domotique/configurateur-projet-domotique/)

<section class="gsc-intent-conclusion"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><p>Invest in **mmWave** where occupancy mistakes cost comfort, keep **video** on local storage, and route **energy** through HA entities you own. Re-check hub firmware policy before a Matter-only shopping spree.</p></section>

<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2>
<details class="gt-fold gt-fold--faq"><summary>mmWave vs PIR?</summary><p>mmWave detects fine presence; PIR cheaper first sensor.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Subscriptions?</summary><p>Local HA + SD/NAS recording avoids camera cloud fees.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Hub choice?</summary><p><a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">Compatibility matrix</a>.</p></details>
</section>

[All smart-home guides](/en/smart-home/)