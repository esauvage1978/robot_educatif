---
layout: ../../../layouts/EnPost.astro
title: "Best robot vacuums under £200 / $200 in 2026: LiDAR compared"
description: "Price comparison of LiDAR robot vacuums under about £200 or $200: Roborock Q7 M5, Dreame D9 Max Gen 2, Xiaomi S40C — navigation, suction and Home Assistant. Check listing price before you buy."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/blog-thumbnails/domotique-hub.png"
faqSchema:
  - question: "What is the best LiDAR robot vacuum under $200 in 2026?"
    answer: "For most US buyers we shortlist the Roborock Q7 M5 for LiDAR mapping, suction class and official Home Assistant integration."
  - question: "Is LiDAR worth it under $200?"
    answer: "Yes — avoid random bounce navigation at this price; LiDAR keeps maps stable for room cleaning."
  - question: "Does the Roborock Q7 M5 work with Home Assistant?"
    answer: "Yes via the official Roborock integration after cloud setup; verify firmware region before you buy."
---

Some links are affiliate links. We may earn a commission at no extra cost to you.

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/smart-home/">Smart home</a> · Robot vacuum under $200</nav>

*Also available in [French](/domotique/robot-aspirateur-moins-de-200-euros/) and [Canada (CAD bands)](/en/smart-home/robot-vacuum-under-200/).*

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">The answer in 30 seconds</h2>
<p><strong>Top LiDAR pick under ~$200:</strong> <strong>Roborock Q7 M5</strong> (<a href="/go/az-us-4112b3ef12/">Amazon.com</a>). <strong>Alternative:</strong> Dreame D9 Max Gen 2. <strong>Budget LiDAR:</strong> Xiaomi S40C — confirm Home Assistant support.</p>
</div>
<figure class="gt-answer__media"><img src="/images/blog-thumbnails/domotique-hub.png" alt="Robot vacuum comparison" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">What to verify under $200</h2>
<ul>
<li><strong>Navigation:</strong> LiDAR only — skip infrared random bots.</li>
<li><strong>Suction:</strong> ~3000 Pa minimum; ~4000+ Pa helps on carpet and pet hair.</li>
<li><strong>Home Assistant:</strong> official integration (Roborock) vs community (some Dreame).</li>
<li><strong>Mop expectations:</strong> drag pad, not a self-washing dock at this tier.</li>
<li><strong>US price:</strong> confirm on <a href="/go/az-us-4112b3ef12/">today’s Amazon.com listing</a> — Checked on 19/12/2026.</li>
</ul>
</section>

**Price comparison with dated US links.** Street prices move — confirm before checkout.

## Quick picks

**Buying tip:** at this tier, prioritise **LiDAR + official HA integration** over extra mop gimmicks — drag pads are fine; auto-wash docks belong to higher price bands.

**Top choice — Roborock Q7 M5** (<a href="/go/az-us-4112b3ef12/" rel="sponsored nofollow noopener" target="_blank">Amazon.com</a> — Checked on 19/12/2026)
- Strong suction for the class (maker spec ~4200 Pa)
- Long runtime on paper (~180 min in manufacturer materials)
- Basic drag mop on many SKUs
- **Home Assistant:** official [Roborock](https://www.home-assistant.io/integrations/roborock/) integration, local after setup
- No auto-empty dock at this price—empty the bin yourself

**For who:** Flats around 60–100 m², pets, first robot.

**Alternative — Dreame D9 Max Gen 2**

- LiDAR, similar suction class
- Dreame app; stock varies by region
- **Home Assistant:** community integration (HACS), not official—verify your exact model before buying

**Budget LiDAR — Xiaomi S40C**

- Often the cheapest LiDAR option
- Lower suction—fine on hard floors, weak on thick carpet
- Confirm Home Assistant support for your regional firmware

## Comparison

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Model</th>
<th scope="col">LiDAR</th>
<th scope="col">Suction (maker)</th>
<th scope="col">Runtime (maker)</th>
<th scope="col">Mop</th>
<th scope="col">Home Assistant</th>
</tr></thead><tbody>
<tr>
<td data-label="Model"><span class="td-val"><strong>Roborock Q7 M5</strong></span></td>
<td data-label="LiDAR"><span class="td-val">Yes</span></td>
<td data-label="Suction (maker)"><span class="td-val">~4200 Pa</span></td>
<td data-label="Runtime (maker)"><span class="td-val">~180 min</span></td>
<td data-label="Mop"><span class="td-val">Basic drag</span></td>
<td data-label="Home Assistant"><span class="td-val">Official Roborock</span></td>
</tr>
<tr>
<td data-label="Model"><span class="td-val"><strong>Dreame D9 Max G2</strong></span></td>
<td data-label="LiDAR"><span class="td-val">Yes</span></td>
<td data-label="Suction (maker)"><span class="td-val">~4000 Pa</span></td>
<td data-label="Runtime (maker)"><span class="td-val">~150 min</span></td>
<td data-label="Mop"><span class="td-val">Yes</span></td>
<td data-label="Home Assistant"><span class="td-val">Community</span></td>
</tr>
<tr>
<td data-label="Model"><span class="td-val"><strong>Xiaomi S40C</strong></span></td>
<td data-label="LiDAR"><span class="td-val">Yes</span></td>
<td data-label="Suction (maker)"><span class="td-val">~3000 Pa</span></td>
<td data-label="Runtime (maker)"><span class="td-val">~120 min</span></td>
<td data-label="Mop"><span class="td-val">Often no</span></td>
<td data-label="Home Assistant"><span class="td-val">Check model</span></td>
</tr>
</tbody>
</table>
</div>

## What to look for under £200 / $200

**Navigation:** LiDAR beats camera, gyro and random at this price—do not buy random IR bounce bots.

**Suction:** ~3000 Pa minimum; ~4000+ Pa helps on carpet and pet hair.

**Runtime:** ~120 min covers many flats; ~180 min suits larger single-level homes.

**Mopping:** At this tier expect a **drag pad**, not rotating scrub—fine for daily wipe, not deep stain removal.

## Skip at this price

- Random navigation (infrared bump)
- Unknown brands with no UK/US support or parts
- Specs under ~2000 Pa on carpet

## Home Assistant example

automation:
  - alias: "Vacuum when away"
    trigger:
      platform: state
      entity_id: person.you
      to: "not_home"
      for: "00:15:00"
    action:
      - service: vacuum.start
        target:
          entity_id: vacuum.roborock_q7_m5

Brand table: [robot vacuums in Home Assistant](/en/smart-home/robot-vacuum-home-assistant/). Server setup: [Install Home Assistant on Raspberry Pi 5](/en/smart-home/install-home-assistant-raspberry-pi-5/).

## Prep and maintenance

Before first run: pick up cables, socks and small toys; close doors to excluded rooms; check sofa clearance (~10 cm for many bots).

Weekly: empty dust bin, clear side brush hair, wipe LiDAR dome. Monthly: rinse HEPA if washable; replace main brush per maker schedule.

At this price tier, treat the robot as a **daily maintenance assistant**, not a one-time deep-clean replacement: plan to empty the bin after pet-heavy runs, keep charging contacts clean, and store the mop pad dry between sessions so mildew does not smell up the dock area. If Home Assistant is in the picture, name entities clearly (`vacuum.roborock_q7_m5`) before you build “away mode” automations — renaming later breaks scripts. US buyers should re-open the <a href="/go/az-us-4112b3ef12/">Q7 M5 listing</a> the day they order; bundles that add extra filters or solution tanks change the SKU even when the model name stays the same.

<article class="product-box">
<div class="product-badge">Roborock</div>
<h3 class="product-title">Q7 M5 — LiDAR pick under $200</h3>
<p class="product-desc">LiDAR maps, ~4200 Pa class suction, official Home Assistant path.</p>
<div class="product-stage"><a href="/go/az-us-4112b3ef12/"><img src="/images/products/roborock-q7-m5.webp" alt="Roborock Q7 M5" width="600" height="600" loading="lazy" decoding="async" /></a></div>
<div class="product-price">
<span class="product-price-value">$199.99</span>
<span class="product-price-kicker">Amazon.com</span>
<span class="product-price-date">Checked on 19/12/2026</span>
</div>
<div class="product-cta-group"><a class="cta amazon" href="/go/az-us-4112b3ef12/" data-go="amazon" target="_blank" rel="nofollow sponsored noopener">Amazon.com</a></div>
</article>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Buy the <strong>Roborock Q7 M5</strong> when you want LiDAR, a solid app and official Home Assistant. Pick Dreame or Xiaomi only after you confirm integration and firmware for your exact SKU.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>What is the best LiDAR robot vacuum under $200 in 2026?</summary><p><strong>Roborock Q7 M5</strong> — see <a href="/go/az-us-4112b3ef12/">Amazon.com</a>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Is LiDAR worth it under $200?</summary><p>Yes. Random navigation wastes time on the same floor plan.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Does the Roborock Q7 M5 work with Home Assistant?</summary><p>Yes via the <a href="https://www.home-assistant.io/integrations/roborock/">official Roborock integration</a> after setup.</p></details>
</section>

[All smart-home guides](/en/smart-home/)
