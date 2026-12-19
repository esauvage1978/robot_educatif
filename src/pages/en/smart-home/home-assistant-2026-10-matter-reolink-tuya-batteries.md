---
layout: ../../../layouts/EnPost.astro
title: "Home Assistant 2026.10 (7 Oct 2026): Matter, Reolink, Tuya local and batteries"
description: "Home Assistant 2026.10 from 7 October 2026: Matter 1.6 fixes, Reolink and Tuya local integrations, better battery entities. Recommended hardware and local…"
updated: "28 October 2026"
faqSchema:
  - question: "Update to Home Assistant 2026.10 now?"
    answer: "Yes if you use Matter, local Reolink or Tuya Local — snapshot first."
  - question: "Backup before upgrading?"
    answer: "Supervisor snapshot or /config copy is mandatory."
  - question: "Where to compare protocols?"
    answer: "Interactive matrix at /en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Home Assistant 2026.10</strong> (7 Oct) improves <strong>Matter 1.6</strong>, local <strong>Reolink</strong> AI, <strong>Tuya Local</strong> and stabler battery %. Plan a snapshot and Zigbee add-on updates before upgrading core.</p>
</div><div class="ans-i"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green hub" width="1200" height="800" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Things to check</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Backup</h3><p>Snapshot before core and Zigbee add-ons.</p></div>
<div class="gt-point"><h3>Matter</h3><p>Thread border routers and OTA where supported.</p></div>
<div class="gt-point"><h3>Batteries</h3><p>Alert below 20 % before winter.</p></div>
</div>
</section>

<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div><div><h3 class="pname">Green</h3></div>
<div class="cmp-body">
<a href="/go/az-us-7004ee669b/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="HA Green" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>Check price</b></span><span class="when">19 December 2026</span><a class="cta v" href="/go/az-us-7004ee669b/" rel="sponsored nofollow noopener" target="_blank">Amazon</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div><div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>~$25–40</b></span><span class="when">19 December 2026</span><a class="cta v" href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener" target="_blank">Amazon</a></div>
</article></div></div>

<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2>
<details class="gt-fold gt-fold--faq"><summary>Update now?</summary><p>Yes if you use Matter, Reolink or Tuya Local.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Backup?</summary><p>Supervisor snapshot or /config copy mandatory.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Protocols?</summary><p><a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">Compatibility matrix</a>.</p></details>
</section>

<section class="gsc-intent-conclusion"><h2 id="gsc-intent-conclusion-title">Conclusion</h2><p>Upgrade when Matter or Reolink matters to you; keep heating-critical loads on local plugs.</p></section>

*Also available in [French](/domotique/home-assistant-2026-10-nouveautes-matter-reolink-tuya-batteries/).*

**Home Assistant 2026.10** landed on **7 October 2026** with Matter 1.6 alignment, sharper **Reolink** (RTSP, on-camera AI) and **Tuya Local** stability, plus cleaner **battery** entities for Zigbee/Matter sensors.

## Matter

More resilient commissioning with multiple Thread border routers; better `device_power` typing for automations.

## Reolink without subscriptions

Local snapshots, NAS recording and person detection on supported models — ideal for alarms and stair lighting in our [100 projects](/domotique/configurateur-projet-domotique/) list.

## Tuya & batteries

Prefer Matter or ESP plugs for heating-critical loads. Alert below 20 % battery before winter.

Pair with a [cloud-free architecture](/domotique/debuter-en-domotique-guide-complet/) and [Matter 1.6 overview](/en/smart-home/matter-1-6-new-features-nfc-setup/).

[All smart-home guides](/en/smart-home/)