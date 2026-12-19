---
layout: ../../../layouts/EnPost.astro
title: "Matter, Thread, Zigbee or Wi-Fi in 2027: differences and which to choose"
description: "Matter, Thread, Zigbee and Wi-Fi for 2027: roles, comparison table, starter kits and Home Assistant picks — device × hub compatibility matrix."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp"
faqSchema:
  - question: "Does Matter replace Zigbee in 2027?"
    answer: "No — Matter is an application layer; Zigbee and Thread remain the mesh radios for battery sensors."
  - question: "Do I need a Thread border router?"
    answer: "Yes for Matter over Thread without relying only on one vendor hub — Nest Hub, HomePod or a compatible router."
  - question: "Zigbee or Wi-Fi for a Home Assistant beginner?"
    answer: "Zigbee for economical battery sensors, local Wi-Fi for plugs and relays — check the HA/Homey/Zigbee/Matter matrix."
---

Some links are affiliate links. We may earn a commission at no extra cost to you. Prices below come from a dated Amazon check — always confirm today’s price on the listing.

*Also available in [French](/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/).*

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/smart-home/">Smart home</a> · Protocols 2027</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">The answer in 30 seconds</h2>
<p><strong>Wi-Fi</strong> for mains plugs and cameras. <strong>Zigbee</strong> for battery sensors and an economical mesh. <strong>Thread</strong> is the modern IPv6 mesh underpinning <strong>Matter over Thread</strong>. <strong>Matter</strong> unifies the device in Home Assistant, Apple and Google when certified. Home Assistant beginner: Zigbee dongle + local Wi-Fi plugs; add Matter when you replace bulbs. Check every model in our <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">Home Assistant / Homey / Zigbee / Matter compatibility matrix</a>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/blog-thumbnails/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027.webp" alt="Matter, Thread, Zigbee and Wi-Fi roles in 2027" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">What to check before you pick a protocol</h2>
<p class="gt-section-intro">Smart-home protocol 2027: three distinctions that stop you buying the wrong radio bridge.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Layer vs radio</h3><p class="gt-point__text">Matter ≠ Thread: one talks to apps, the others carry frames (see table below).</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Local control</h3><p class="gt-point__text">Prefer Wi-Fi without mandatory cloud, or Zigbee/Thread through Home Assistant.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Compatibility</h3><p class="gt-point__text">Before checkout: <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">HA / Homey / Zigbee / Matter matrix</a>.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Three typical starter purchases</h2>
<div class="rx"><div class="cmp">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA and Zigbee2MQTT</li><li>SMA antenna, Zigbee 3.0</li></ul><p><strong>−</strong></p><ul><li>USB extension recommended</li></ul><p><strong>Main drawback:</strong> One coordinator per home — do not run two stacks on the same stick.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>See listing</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-bc91ba396f/" rel="sponsored nofollow noopener" target="_blank">Amazon.com</a> </div>
</article>
<article class="cmp-c v">
<div class="brand"><b>TP-Link Tapo</b></div>
<div><h3 class="pname">P110M Matter</h3></div>
<div class="cmp-body">
<a href="/go/az-us-6cee9cdd78/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Tapo Matter smart plug" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter plug with energy metering</li><li>Home Assistant and mobile ecosystems</li></ul><p><strong>−</strong></p><ul><li>Not a battery sensor</li></ul><p><strong>Main drawback:</strong> Confirm today’s Home Assistant integration for the firmware on the page.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $18–35</b></span><span class="when">Checked on 19/12/2026</span><a class="cta v" href="/go/az-us-6cee9cdd78/" rel="sponsored nofollow noopener" target="_blank">Amazon.com</a> </div>
</article>
<article class="cmp-c v">
<div class="brand"><b>Border router</b></div>
<div><h3 class="pname">Thread (Nest Hub class)</h3></div>
<div class="cmp-body">
<img src="/images/domotique/homey/homey-app-reseau-thread.webp" alt="Thread network in a smart-home app" width="600" height="600" loading="lazy" decoding="async" />
<div class="feat"><p><strong>+</strong></p><ul><li>Extends Matter over Thread</li><li>Display and voice assistant</li></ul><p><strong>−</strong></p><ul><li>Optional if another Thread router exists</li></ul><p><strong>Main drawback:</strong> Initial setup may tie you to one vendor ecosystem.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ $90–110</b></span><span class="when">Indicative — check seller</span></div>
</article>
</div></div>
</section>

**Matter**, **Thread**, **Zigbee** and **Wi-Fi** do not play the same part in 2027. Matter is an application layer; Thread and Zigbee are mesh radios; **Wi-Fi** still wins on bandwidth for cameras and mains plugs.

![Homey app — Thread network setup](/images/domotique/homey/homey-app-reseau-thread.webp)

*Example Thread setup screen (local asset) — see our [Homey Pro Mini review](/domotique/test-homey-pro-mini-deballage-installation/) (French).*

## One-line reminder

- **Wi-Fi:** simple, higher power draw — plugs and cameras on mains.
- **Zigbee:** battery sensors, economical mesh — [best Zigbee dongle](/en/smart-home/best-zigbee-dongle-home-assistant/).
- **Thread:** IPv6 mesh foundation for Matter over Thread.
- **Matter:** same certified device in HA, Apple and Google.

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Protocol</th>
<th scope="col">Main role</th>
<th scope="col">Typical use</th>
</tr></thead><tbody>
<tr>
<td data-label="Protocol"><span class="td-val"><strong>Wi-Fi</strong></span></td>
<td data-label="Main role"><span class="td-val">Throughput, mains power</span></td>
<td data-label="Typical use"><span class="td-val">Camera, Shelly plug, vacuum</span></td>
</tr>
<tr>
<td data-label="Protocol"><span class="td-val"><strong>Zigbee</strong></span></td>
<td data-label="Main role"><span class="td-val">2.4 GHz mesh, batteries</span></td>
<td data-label="Typical use"><span class="td-val">Contact, temperature, motion</span></td>
</tr>
<tr>
<td data-label="Protocol"><span class="td-val"><strong>Thread</strong></span></td>
<td data-label="Main role"><span class="td-val">IPv6 mesh</span></td>
<td data-label="Typical use"><span class="td-val">Matter over Thread, border router</span></td>
</tr>
</tbody>
</table>
</div>

## Pick per scenario

1. **HA beginner:** Zigbee sensors + local Wi-Fi plugs; add Matter when replacing bulbs.
2. **Apple + Google:** Matter over Thread + border router.
3. **Renters:** Wi-Fi or Matter plugs — no drilling. See [smart home without construction](/en/smart-home/).

Before stacking protocols, cross-check devices in the <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">Home Assistant / Homey / Zigbee / Matter matrix</a>.

Deep dives: [100 projects](/domotique/configurateur-projet-domotique/), [local-only home](/domotique/debuter-en-domotique-guide-complet/), [Matter 1.6](/en/smart-home/matter-1-6-new-features-nfc-setup/).

## Indicative prices (checked 19 December 2026)

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Product</th><th scope="col">Role</th><th scope="col">Shop</th></tr></thead>
<tbody>
<tr>
<td data-label="Product"><span class="td-val">SONOFF ZBDongle-E</span></td>
<td data-label="Role"><span class="td-val">Zigbee 3.0 coordinator</span></td>
<td data-label="Shop"><span class="td-val"><a href="/go/az-us-bc91ba396f/" rel="nofollow sponsored noopener" target="_blank">Amazon.com →</a></span></td>
</tr>
<tr>
<td data-label="Product"><span class="td-val">Tapo P110M Matter</span></td>
<td data-label="Role"><span class="td-val">Matter plug + metering</span></td>
<td data-label="Shop"><span class="td-val"><a href="/go/az-us-6cee9cdd78/" rel="sponsored nofollow noopener" target="_blank">Amazon.com →</a></span></td>
</tr>
</tbody>
</table>
</div>

[All smart-home guides](/en/smart-home/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>In 2027 the right protocol depends on <strong>device type</strong>, not hype: batteries and sensors → Zigbee (or Thread when Matter); plugs and cameras → Wi-Fi or certified Matter. Do not mix layers blindly: start with one Zigbee coordinator and local plugs, then add Matter as you replace gear. The <a href="/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/">compatibility matrix</a> avoids Home Assistant mismatches.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>Does Matter replace Zigbee?</summary><p>No — Matter rides on Thread or Wi-Fi; the Zigbee ecosystem remains huge for battery sensors with a USB dongle.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Do I need a Thread border router?</summary><p>Yes to extend Matter over Thread: Nest Hub, HomePod mini or compatible routers depending on your setup.</p></details>
<details class="gt-fold gt-fold--faq"><summary>ZHA or Zigbee2MQTT to start?</summary><p>Built-in ZHA is enough for many homes; Zigbee2MQTT if you want deeper diagnostics — one dongle, one stack.</p></details>
</section>