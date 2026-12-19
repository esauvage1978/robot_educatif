---
layout: ../../../layouts/EnPost.astro
title: "Smart plugs for Home Assistant in the UK and US (2026 guide)"
description: "Home Assistant smart plugs for UK (Type G, 230V, 13A) and US (Type A/B, 120V, 15A): Zigbee vs Wi-Fi vs Matter, energy monitoring and set-up with ZHA or Z2M."
heroImage: "/images/products/nous-a1z.webp"
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>For UK/US with Home Assistant: Zigbee needs a coordinator; Tapo Wi‑Fi works without dongle — check HA integration.</p>
</div><div class="ans-i"><img src="/images/products/nous-a1z.webp" alt="Smart plug" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Plug checklist</h2>
<ul>
<li><strong>Socket type:</strong> UK Type G 230 V / US Type A–B 120 V — never mix regions.</li>
<li><strong>Rated load:</strong> 13 A UK / ~15 A US — read the label before heaters or kettles.</li>
<li><strong>Stack:</strong> Zigbee + dongle for mesh repeaters; Matter when you need multi-ecosystem voice.</li>
<li><strong>Energy:</strong> confirm W/kWh entities exist in your Home Assistant integration before buying for automations.</li>
</ul>
</section>

The smart plug is the easiest first smart home device — and the one where **country socket type and voltage** matter most. This guide covers UK and US specs only.

## 1. UK vs US: the electrical basics

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">United Kingdom</th>
<th scope="col">United States</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Socket</span></td>
<td data-label="United Kingdom"><span class="td-val">Type G (BS 1363)</span></td>
<td data-label="United States"><span class="td-val">Type A/B (NEMA 1-15 / 5-15)</span></td>
</tr>
<tr>
<td><span class="td-val">Voltage</span></td>
<td data-label="United Kingdom"><span class="td-val">230 V, 50 Hz</span></td>
<td data-label="United States"><span class="td-val">120 V, 60 Hz</span></td>
</tr>
<tr>
<td><span class="td-val">Typical max load</span></td>
<td data-label="United Kingdom"><span class="td-val">13 A (fused plug), about 3,000 W</span></td>
<td data-label="United States"><span class="td-val">15 A circuit; most smart plugs are rated 15 A, about 1,800 W</span></td>
</tr>
<tr>
<td><span class="td-val">Markings to look for</span></td>
<td data-label="United Kingdom"><span class="td-val">UKCA (or CE), BS 1363 compliance</span></td>
<td data-label="United States"><span class="td-val">FCC ID for the radio; UL or ETL listing for safety</span></td>
</tr>
</tbody>
</table>
</div>

**Always check the rated load** printed on the plug before connecting a heater, kettle or space heater, and avoid daisy-chaining plugs.

## 2. Zigbee, Wi-Fi or Matter?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Type</th>
<th scope="col">Pros</th>
<th scope="col">Cons</th>
<th scope="col">Choose it if</th>
</tr></thead><tbody>
<tr>
<td data-label="Type"><span class="td-val"><strong>Zigbee</strong></span></td>
<td data-label="Pros"><span class="td-val">local, low power, acts as a mesh repeater</span></td>
<td data-label="Cons"><span class="td-val">needs a Zigbee coordinator</span></td>
<td data-label="Choose it if"><span class="td-val">you run Home Assistant with a <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">Zigbee dongle</a></span></td>
</tr>
<tr>
<td data-label="Type"><span class="td-val"><strong>Wi-Fi</strong></span></td>
<td data-label="Pros"><span class="td-val">no hub, quick app set-up</span></td>
<td data-label="Cons"><span class="td-val">busier Wi-Fi, often cloud-dependent</span></td>
<td data-label="Choose it if"><span class="td-val">you're just starting</span></td>
</tr>
<tr>
<td data-label="Type"><span class="td-val"><strong>Matter (over Wi-Fi or Thread)</strong></span></td>
<td data-label="Pros"><span class="td-val">works with Apple Home, Google Home, Alexa, SmartThings and Home Assistant</span></td>
<td data-label="Cons"><span class="td-val">check the Matter logo and version on the box</span></td>
<td data-label="Choose it if"><span class="td-val">you want to avoid lock-in</span></td>
</tr>
</tbody>
</table>
</div>

## 3. What to check on the spec sheet

- **Energy monitoring** (W, kWh): useful to spot standby power and to trigger "washing machine finished" alerts.
- **Rated load**: 13 A in the UK, usually 15 A in the US.
- **Local control**: can it work without the maker's cloud? Shelly, most Zigbee plugs and Matter plugs can.
- **Physical button and LED**: handy for guests; check that the LED can be turned off in a bedroom.

## 4. Example: Shelly plugs

Shelly sells its plugs in **local versions** (UK Type G, US Type A/B, EU), with Wi-Fi, local control and Home Assistant integration. The [Shelly Plug S Gen3](https://www.shelly.com/en/products/shelly-plug-s-gen3) is one EU model with local control; choose the UK or US version of that product if you need a different plug. For hard-wired lighting, the [Shelly 1 Gen4](https://www.shelly.com/products/shelly-1-gen4) relay accepts **110–240 V AC** and switches up to **16 A at 240 V** ([Shelly knowledge base](https://kb.shelly.cloud/knowledge-base/shelly-1-gen4)), so one model suits both countries. It must be installed behind a switch by someone qualified, in line with UK (Part P) or US (local code) rules.

## 5. Adding a plug to Home Assistant

1. **Zigbee plug**: in Home Assistant, open the ZHA or Zigbee2MQTT integration, choose *Add device*, then hold the plug's button until its LED flashes.
2. **Wi-Fi plug**: set it up on your network with the maker's app, then add the matching integration (Shelly is discovered automatically on the local network).
3. **Matter plug**: scan the Matter QR code from the Home Assistant companion app.

## 6. Two useful automations

- **Washing machine finished**: when power drops below a few watts for two minutes, send a phone notification.
- **Kill standby at night**: switch off the TV corner at midnight, back on at 7 am.

Getting started from scratch? Read [smart home for beginners](/en/smart-home/getting-started/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><p>Match <strong>socket type</strong> to your country, buy <strong>Zigbee</strong> when you already run a coordinator, and confirm <strong>energy monitoring</strong> entities in Home Assistant before you automate “appliance finished” alerts.</p></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zigbee or Wi‑Fi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Zigbee meshes; Wi‑Fi simpler but often cloud.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Energy monitoring?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Check W/kWh in integration.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Leave plug on?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Yes for Zigbee repeater role.</p></div></details></div></section>

[All smart-home guides](/en/smart-home/)
