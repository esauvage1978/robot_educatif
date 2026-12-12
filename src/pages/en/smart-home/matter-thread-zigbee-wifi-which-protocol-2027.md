---
layout: ../../../layouts/EnPost.astro
title: 'Matter, Thread, Zigbee or Wi-Fi in 2027: differences and which to choose'
description: >-
  Matter, Thread, Zigbee and Wi-Fi for 2027: architecture diagram, use cases, border router and coordinator. Which
  protocol fits Home Assistant, your home…
updated: 28 October 2026
answer30: >-
  In 2027, keep <strong>Wi-Fi</strong> for bandwidth (cameras, plugs), <strong>Zigbee</strong> for battery sensors, and
  add <strong>Matter over Thread</strong> when Apple and Google must share gear—often driven by a local
  <strong>Raspberry Pi 5</strong> or dedicated HA host.
points:
  - icon: wifi
    title: Separate jobs
    text: Matter is an app layer; Thread and Zigbee are mesh radios; Wi-Fi still wins on throughput.
  - icon: bolt
    title: HA beginner path
    text: Zigbee sensors plus local Wi-Fi plugs; add Matter when you replace bulbs or speakers.
  - icon: cart
    title: Check listings
    text: 'Sticks, border routers, and Pi boards move in price—confirm today’s offer before checkout.'
  - icon: child
    title: Renter vs owner
    text: 'No drilling: Wi-Fi or Matter plugs; Zigbee mesh once you accept a USB coordinator.'
conclusion: >-
  There is no single winner protocol—start from what you already own. A <strong>Raspberry Pi 5</strong> with a Zigbee
  USB stick and a few local plugs covers most homes in 2027; add a Thread border router only when you buy certified
  Matter hardware. Name one use case (sensor, camera, bulb) before stacking three ecosystems.
faq:
  - question: Does Matter replace Zigbee?
    answer: >-
      Not for existing mesh: Matter often rides Thread, but Zigbee sensors stay valid with a coordinator. See <a
      href="/en/smart-home/best-zigbee-dongle-home-assistant/">best Zigbee dongle</a>.
  - question: Do I need a Thread border router?
    answer: >-
      Yes for <strong>Matter over Thread</strong> without another mesh—a speaker, display, or dedicated hub can fill the
      role. Wi-Fi alone does not replace that layer.
  - question: Which hub first?
    answer: >-
      <strong>Home Assistant</strong> on Pi 5 or Green plus a Zigbee stick; delay cloud Wi-Fi gadgets until local
      automations are stable. <a href="/domotique/debuter-en-domotique-guide-complet/">Getting started guide (FR)</a>
      applies to the stack.
heroImage: /images/domotique/homey/homey-app-reseau-thread.webp
---

*Also available in [French](/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/).*

**Matter** is an application layer; **Thread** and **Zigbee** are mesh radios; **Wi-Fi** still wins on bandwidth for cameras and plugs.

![Homey app — Thread network setup](/images/domotique/homey/homey-app-reseau-thread.webp)

## Pick per scenario

1. **HA beginner:** Zigbee sensors + local Wi-Fi plugs; add Matter when replacing bulbs.
2. **Apple + Google:** Matter over Thread + border router.
3. **Renters:** Wi-Fi or Matter plugs — no drilling.

Deep dives: [100 projects](/domotique/configurateur-projet-domotique/), [local-only home](/domotique/debuter-en-domotique-guide-complet/), [Matter 1.6](/en/smart-home/matter-1-6-new-features-nfc-setup/).

[All smart-home guides](/en/smart-home/)
