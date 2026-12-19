---
layout: ../../../layouts/EnPost.astro
title: "Best Zigbee dongle for Home Assistant (2026): compared"
description: "SONOFF ZBDongle-E, Home Assistant Connect ZBT-2, SONOFF Dongle Lite MG21 or ConBee II? Chips, Thread support, ZHA and Zigbee2MQTT compatibility compared."
heroImage: "/images/products/sonoff-zbdongle-e.webp"
updated: "4 December 2026"
schemaUpdated: "2026-12-04"
faqSchema:
  - question: "Does any dongle work in the UK and the US?"
    answer: "Yes. Zigbee 3.0 uses 2.4 GHz globally. What changes is the shop, plug type for mains-powered repeaters, and Amazon marketplace."
  - question: "ZHA or Zigbee2MQTT for a first home?"
    answer: "Start with ZHA if you only use Home Assistant. Pick Zigbee2MQTT when you need exotic devices or MQTT logging."
  - question: "Do I need Thread on the coordinator?"
    answer: "Not in 2026 for Zigbee-only homes. ZBT-2 is future-proof if you plan Thread border routing on the same stick later."
  - question: "Should I use a USB extension with the dongle?"
    answer: "Yes. A short USB extension away from the computer and Wi-Fi router cuts 2.4 GHz interference."
---

On **robot-educatif.info**, we compare Zigbee USB coordinators for readers running **Home Assistant** in the UK or the US. To control Zigbee devices, you need a **coordinator**: a USB stick with a 2.4 GHz radio. The table uses manufacturer specs; real range depends on walls and mesh repeaters.

Partner links (`/go/`) may earn a commission at no extra cost. Check stock before checkout.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>For most homes, buy the <strong>SONOFF ZBDongle-E</strong> (external antenna, MG21, works in <strong>ZHA</strong> and <strong>Zigbee2MQTT</strong>). Pick <strong>Home Assistant Connect ZBT-2</strong> if you want official Nabu Casa hardware and optional <strong>Thread</strong> firmware. Use a <strong>USB extension</strong> away from USB 3 noise.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E Zigbee USB coordinator" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points-to-check">What to check before you buy</h2>
<div class="gt-points__grid">
<div class="gt-point">
<h3>Integration</h3>
<p>Choose <strong>ZHA</strong> for simplicity or <strong>Zigbee2MQTT</strong> for device breadth — both work with the sticks in our table.</p>
</div>
<div class="gt-point">
<h3>Mesh repeaters</h3>
<p>Plan two <strong>mains-powered</strong> Zigbee plugs early — range beats antenna marketing.</p>
</div>
<div class="gt-point">
<h3>Thread later</h3>
<p>Only <strong>ZBT-2</strong> is Thread-ready among these picks; Zigbee-only homes do not need it in 2026.</p>
</div>
</div>
</section>

<div class="article-toc" role="navigation" aria-label="On this page">
<p class="article-toc-title">On this page</p>
<ul>
<li><a href="#compare">Comparison table</a></li>
<li><a href="#buy">Where to buy</a></li>
<li><a href="#zha">ZHA or Zigbee2MQTT</a></li>
<li><a href="#tips">Set-up tips</a></li>
</ul>
</div>

## 1. Comparison table {#compare}

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Model</th>
<th scope="col">Chip</th>
<th scope="col">Antenna</th>
<th scope="col">Thread / Matter</th>
<th scope="col">ZHA</th>
<th scope="col">Zigbee2MQTT</th>
<th scope="col">Best for</th>
</tr></thead><tbody>
<tr>
<td data-label="Model"><span class="td-val"><strong><a href="/en/sonoff-brand/">SONOFF</a> ZBDongle-E</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenna"><span class="td-val">external</span></td>
<td data-label="Thread / Matter"><span class="td-val">not by default (Zigbee firmware)</span></td>
<td data-label="ZHA"><span class="td-val">yes</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">yes</span></td>
<td data-label="Best for"><span class="td-val">most people: well documented</span></td>
</tr>
<tr>
<td data-label="Model"><span class="td-val"><strong>Home Assistant Connect ZBT-2</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs MG24</span></td>
<td data-label="Antenna"><span class="td-val">internal, in an optimised case</span></td>
<td data-label="Thread / Matter"><span class="td-val">yes (Thread firmware option)</span></td>
<td data-label="ZHA"><span class="td-val">yes</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">yes</span></td>
<td data-label="Best for"><span class="td-val">official Nabu Casa support, Thread-ready</span></td>
</tr>
<tr>
<td data-label="Model"><span class="td-val"><strong>SONOFF Dongle Lite MG21</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antenna"><span class="td-val">internal</span></td>
<td data-label="Thread / Matter"><span class="td-val">not by default</span></td>
<td data-label="ZHA"><span class="td-val">yes</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">yes</span></td>
<td data-label="Best for"><span class="td-val">smallest budget, small homes</span></td>
</tr>
<tr>
<td data-label="Model"><span class="td-val"><strong>ConBee II</strong> (dresden elektronik)</span></td>
<td data-label="Chip"><span class="td-val">deCONZ firmware</span></td>
<td data-label="Antenna"><span class="td-val">internal</span></td>
<td data-label="Thread / Matter"><span class="td-val">no</span></td>
<td data-label="ZHA"><span class="td-val">yes</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">yes</span></td>
<td data-label="Best for"><span class="td-val">users already on deCONZ / Phoscon</span></td>
</tr>
</tbody>
</table>
</div>

Official pages: [SONOFF ZBDongle-E](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e), [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [ConBee II](https://phoscon.de/en/conbee2). The price is on the shop page of the chosen country.

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat">
<div><h5><span>For who?</span></h5><p>Most Home Assistant users who want the best-documented Zigbee stick.</p></div>
<div><h5><span>Strengths</span></h5><ul class="checks"><li>External antenna</li><li>ZHA + Z2M</li><li>MG21 chip</li></ul></div>
<div><h5><span>Downside</span></h5><p>Zigbee firmware only by default.</p></div>
<div><h5><span>Main flaw</span></h5><p>Still needs a USB extension in noisy PC setups.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="/go/az-us-bc91ba396f/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>See on Amazon.com</span></a>
</div>
<p class="when rx-affl">Affiliate link</p>
</article>
<article class="cmp-c">
<div class="brand"><b>Home Assistant</b> · Connect ZBT-2</div>
<div><h3 class="pname">Connect ZBT-2</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="Home Assistant Connect ZBT-2 — use official product image on seller page" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat">
<div><h5><span>For who?</span></h5><p>Buyers who want official hardware and optional Thread firmware.</p></div>
<div><h5><span>Strengths</span></h5><ul class="checks"><li>MG24 chip</li><li>Optimised case</li><li>Nabu Casa support</li></ul></div>
<div><h5><span>Downside</span></h5><p>Internal antenna; often pricier than SONOFF.</p></div>
<div><h5><span>Main flaw</span></h5><p>No US /go/ slug in our product map — buy from official resellers.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="https://www.home-assistant.io/connect/zbt-2/" rel="noopener" target="_blank"><span>Official ZBT-2 page</span></a>
</div>
</article>
</div></div>

## 2. ZHA or Zigbee2MQTT? {#zha}

- **ZHA** is built into Home Assistant: the simplest route for beginners.
- **Zigbee2MQTT** supports a very wide device list and gives more detail, but needs an MQTT broker add-on.

All four dongles above work with both.

## 3. Set-up tips {#tips}

1. Use a **USB extension cable** (about 1 m) to move the dongle away from the computer and USB 3 ports, which interfere with 2.4 GHz.
2. Keep Zigbee and Wi-Fi channels apart (for example Zigbee channel 15, 20 or 25).
3. Add **mains-powered Zigbee devices** (plugs) early: they act as repeaters and strengthen the mesh.

## 4. Where to buy in the UK and US {#buy}

| Model | UK | US |
|---|---|---|
| SONOFF ZBDongle-E | <a href="/go/az-gb-2c98d1dd3f/" rel="sponsored nofollow noopener">Amazon.co.uk</a> | <a href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener">Amazon.com</a> |
| Home Assistant Green (hub) | <a href="/go/az-gb-57c3a0468e/" rel="sponsored nofollow noopener">Amazon.co.uk</a> | <a href="/go/az-us-7004ee669b/" rel="sponsored nofollow noopener">Amazon.com</a> |

Official pages remain the reference for firmware: [SONOFF ZBDongle-E](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e), [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/).

Cross-read: [compatibility matrix](/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/), [ESP32 projects hub](/en/smart-home/esp32-projects/), [getting started](/en/smart-home/getting-started/).

Choosing a hub? See [Home Assistant Green vs Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><span class="pname">ZBDongle-E for most Zigbee-only homes</span></div>
<div class="cmp-body">
<a href="/go/az-us-bc91ba396f/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
<div class="feat">
<div><h5><span>Why we pick it</span></h5><p>External antenna, broad docs and both integrations. Move to <strong>ZBT-2</strong> only when <strong>Thread</strong> on the same coordinator is part of your roadmap.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="/go/az-us-bc91ba396f/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>See ZBDongle-E on Amazon.com</span></a>
</div>
<p class="when rx-affl">Affiliate link</p>
</article>
</div></div>
</section>

<h2 id="faq">FAQ</h2>

### Does any dongle work in the UK and the US?

Yes. Zigbee 3.0 uses 2.4 GHz globally. What changes is the shop, plug type for mains-powered repeaters, and Amazon marketplace.

### ZHA or Zigbee2MQTT for a first home?

Start with **ZHA** if you only use Home Assistant. Pick **Zigbee2MQTT** when you need exotic devices or MQTT logging.

### Do I need Thread on the coordinator?

Not in 2026 for Zigbee-only homes. **ZBT-2** is future-proof if you plan Thread border routing on the same stick later.

### Should I use a USB extension with the dongle?

Yes. A short USB extension, away from the computer and the Wi-Fi router, cuts 2.4 GHz interference and makes the mesh more reliable.

### Can I run two Zigbee coordinators in the same house?

Not on the same stick, and two sticks mean two separate Zigbee networks. For one home, pick a single coordinator and stay on ZHA or Zigbee2MQTT.
