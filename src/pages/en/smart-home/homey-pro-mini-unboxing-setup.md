---
layout: ../../../layouts/EnPost.astro
title: "Homey Pro mini: unboxing and setup (part 1)"
description: "Homey Pro mini first impressions: box contents, ports, Ethernet wiring and step-by-step app setup. Ready in about 15 minutes."
updated: "17 November 2026"
faqSchema:
  - question: "Does the USB Ethernet dongle work on the mini?"
    answer: "No — the mini has RJ45 and a flat cable in the box."
  - question: "Ethernet or Wi‑Fi?"
    answer: "Both; we kept the cable for stability."
  - question: "When to pair devices?"
    answer: "After the “All set” screen — the series continues with Matter/Zigbee pairing."
---

*Also available in [French](/domotique/test-homey-pro-mini-deballage-installation/).*

*Review started 23 October 2026.*

The Homey Pro mini arrived this morning—Athom’s compact “brain” for Zigbee, Matter, Thread, Z-Wave, 433 MHz and IR without extra USB radios. Before pairing plugs and sensors, here is part one: what is in the box and how setup runs from unboxing to “All set!”.

<div class="article-toc" role="navigation" aria-label="On this page">
<p class="article-toc-title">On this page</p>
<ul>
<li><a href="#summary">Summary</a></li>
<li><a href="#unboxing">Unboxing</a></li>
<li><a href="#ports">Ports</a></li>
<li><a href="#setup">App setup</a></li>
</ul>
</div>
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>The Homey Pro mini ships with a flat Ethernet cable and USB‑C power — about 15 minutes to “All set” in the app.</p>
</div><div class="ans-i"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey" width="900" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">What to check before you buy</h2>
<p class="gt-section-intro">Before you order or wire the kit from this unboxing, these three checks avoid surprises.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">RJ45</h3><p class="gt-point__text">The mini already has Ethernet — skip the large Pro USB‑C adapter.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Placement</h3><p class="gt-point__text">Allow space near your router or switch.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Protocols</h3><p class="gt-point__text">Check target kit is Zigbee/Matter/Thread friendly.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">The product tested at a glance</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Athom</b></div>
<div><h3 class="pname">Homey Pro mini</h3></div>
<div class="cmp-body">
<a href="/go/az-us-31104b5937/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey Pro mini" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Compact</li><li>Câble Ethernet inclus</li><li>Mêmes radios que la gamme Pro</li></ul><p><strong>−</strong></p><ul><li>Moins de marge CPU</li><li>Pas pour les très grosses maisons</li></ul><p><strong>Principal défaut :</strong> Less headroom than the large Pro in very big installs.</p></div>
</div>
<div class="cmp-foot"><span class="when">Checked on 7 November 2026</span><a class="cta v" href="/go/az-us-31104b5937/" rel="sponsored nofollow noopener" target="_blank">See on Amazon</a> </div>
</article></div></div>
</section>

## Summary so far {#summary}

**What we liked**

- **Very guided setup:** about 15 minutes from cable to finished screen.
- Firmware update on first boot (roughly 4 minutes in our run).
- Built-in **Ethernet RJ45** and a flat network cable in the box.
- House layout (floors, rooms) during onboarding—less tidying later.
- Many radios offered when adding devices: 433 MHz, IR, Matter, Z-Wave, Zigbee.

**Limits so far**

- The optional Ethernet adapter bundled with our order is **useless on the mini**—it already has RJ45 (that adapter is for the full-size Homey Pro).
- No devices paired yet: range, speed and automations still to test—no score until part 2.

Context: [Home Assistant, Jeedom, Homey or voice hubs](/en/smart-home/home-assistant-jeedom-homey-which-hub/).

## Unboxing {#unboxing}

![Homey Pro mini retail box opened](/images/domotique/homey/homey-pro-mini-carton-v2.webp)

Black understated retail box. Inside:

1. Homey Pro mini unit  
2. Flat Ethernet cable  
3. USB-C cable  
4. Mains USB adapter  
5. Legal & safety leaflet with QR to [setup.homey.app](https://setup.homey.app)

![Homey Pro mini box contents](/images/domotique/homey/homey-pro-mini-contenu.webp)

The unit is a small matte black square with a front LED—easy to hide by the router.

![Top view of Homey Pro mini](/images/domotique/homey/homey-pro-mini-boitier-dessus.webp)

## Ports {#ports}

Rear: **Ethernet RJ45** and **USB-C** power only.

![Ethernet and USB-C ports on Homey Pro mini](/images/domotique/homey/homey-pro-mini-connectique.webp)

We wired Ethernet to a Netgear GS108 switch, then power. The LED went purple: ready to configure. Wi-Fi works, but cable is simpler for a fixed hub. Cross-check devices in our [compatibility matrix](/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/).

## App setup (our run) {#setup}

1. Install Homey app (QR on leaflet).  
2. Create Homey account.  
3. Automatic **software update** (~4 min)—do not unplug.  
4. “Welcome home”—configure house.  
5. Number of levels (we chose 2).  
6. Pick levels and rooms (ground floor, first floor, etc.).  
7. Summary tree of rooms.  
8. **Thread network** permission.  
9. “All set!” (~12:25 in our session).  
10. Add device screen lists 433 MHz, IR, Matter, Z-Wave, Zigbee.

Total **~15 minutes**, plain language throughout.

Official product page: [Homey Pro mini](https://homey.app/homey-pro-mini/) (pricing on the maker’s site).

## FAQ {#faq}

### Need the Ethernet adapter on the mini?

No—RJ45 and cable are included. The adapter is for the large Homey Pro: [unboxing and setup](/en/smart-home/homey-pro-unboxing-setup/).

### How long is setup?

About 15 minutes in our run, including a firmware update.

### Which protocol first?

Depends on your devices: [Zigbee, Wi-Fi, Thread, Matter](/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/). UK search: <a href="https://www.amazon.com/dp/B0G1ZKHX1W?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">Homey Pro mini on Amazon.com</a>.

## Next in the series

The mini is installed but controls nothing yet. Part 2 will pair Matter-on-Thread and Zigbee devices and build first flows (door-open light, alerts). Full verdict later on this page.

Meanwhile: [getting started](/en/smart-home/getting-started/) and [all smart-home guides](/en/smart-home/).

[All smart-home guides](/en/smart-home/)
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Quick, straightforward setup: the mini is ready, with free Ethernet in the box.</p></div></article></div>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Does the USB Ethernet dongle work on the mini?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>No — the mini has RJ45 and a flat cable in the box.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">Ethernet or Wi‑Fi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Both; we kept the cable for stability.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">When to pair devices?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>After the “All set” screen — the series continues with Matter/Zigbee pairing.</p></div>
</details>
</div>
</section>
