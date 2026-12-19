---
layout: ../../../layouts/DomotiqueHub.astro
title: "ESP32 projects with ESPHome and Home Assistant"
description: "ESP32 and ESPHome projects: which board to choose (ESP32, S3, C3, C6, H2), a temperature sensor, a smartphone-controlled garage door and 10 project ideas."
pubDate: 2026-10-23
updatedDate: 2026-11-17
category: esp32
lang: "en"
frSlug: "rub:esp32"
heroImage: "/images/domotique/esp32/esp32-c6-devkitc.webp"
faqSchema:
  - question: "Do I need to solder for a first ESP32 sensor?"
    answer: "No for a breadboard temperature or door sensor. Permanent installs use screw terminals — see each project guide."
  - question: "ESPHome or Tasmota?"
    answer: "ESPHome integrates natively with Home Assistant and matches our tutorials. Tasmota fits if you already use MQTT elsewhere."
  - question: "Which project should I start with?"
    answer: "A temperature sensor or door contact is enough to learn ESPHome, YAML and adoption before a garage-door build."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Pick a <strong>DevKit ESP32</strong>, flash one <strong>ESPHome</strong> sensor, adopt it in <strong>Home Assistant</strong>, then browse the <strong>eleven step-by-step builds</strong> below.</p>
</div><div class="ans-i"><img src="/images/domotique/esp32/esp32-c6-devkitc.webp" alt="ESP32 DevKit for smart home projects" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="points">Key points</h2>
<ul>
<li><strong>ESPHome YAML</strong> — no full-time C++ for most sensors.</li>
<li><strong>USB first flash</strong>, then OTA over Wi-Fi.</li>
<li><strong>Classic ESP32 DevKit</strong> is the best-documented start.</li>
<li><strong>Compare chips</strong> before buying C6/S3 for Thread or camera.</li>
<li><strong>Hub</strong>: Home Assistant Green or Pi 5 lists every node.</li>
</ul>
</section>

<figure>
<a href="/en/smart-home/electrohobby-esp32-kit-unboxing/"><img src="/images/domotique/electrohobby-unboxing/14-colis-ouvert-cartes-electrohobby.webp" alt="Opened ElectroHobby.es parcel with ESP32 boards and memo cards" width="1600" height="2133" /></a>
<figcaption><a href="/en/smart-home/electrohobby-esp32-kit-unboxing/">Unboxing of the ESP32 kit gifted by ElectroHobby.es</a> — 2 ESP32 DevKit boards, an ESP32-C3 Super Mini and sensors.</figcaption>
</figure>

The ESP32 is a small, inexpensive electronic board with built-in Wi-Fi. With [ESPHome](https://esphome.io/), you prepare firmware from a simple YAML file—no full-time C++ coding—and the board plugs straight into [Home Assistant](/en/smart-home/home-assistant/). On **robot-educatif.info** we group our ESP32 smart-home walkthroughs here so you can pick a board, flash a first sensor, then scale to garage doors or energy monitoring.

Some links below are partner links (`/go/`): they may earn a commission at no extra cost. Check the seller page before ordering.

![ESP32 DevKit board running an ESPHome temperature sensor in Home Assistant](/images/illustrations/esp32-esphome-capteur-temperature.webp)

<div class="article-toc" role="navigation" aria-label="On this page">
<p class="article-toc-title">On this page</p>
<ul>
<li><a href="#essentials">Essentials table</a></li>
<li><a href="#boards">Which board first?</a></li>
<li><a href="#buy">Where to buy</a></li>
</ul>
</div>

## The essentials in one table {#essentials}

| Guide | Level | What you get |
|---|---|---|
| [ElectroHobby.es kit unboxing](/en/smart-home/electrohobby-esp32-kit-unboxing/) | Overview | contents of the gifted parcel: 2 ESP32 DevKit boards and sensors |
| [Which ESP32 board to choose](/en/smart-home/which-esp32-board-for-smart-home/) | Beginner | the 5 chips compared from Espressif’s datasheets |
| [ESP32 and ESPHome temperature sensor](/en/smart-home/esp32-esphome-temperature-sensor/) | Beginner | your first sensor in Home Assistant |
| [Garage door controlled by smartphone](/en/smart-home/garage-door-smartphone-esp32-esphome/) | Intermediate | an ESP32 relay wired to the door opener |
| [10 ESP32 projects for the smart home](/en/smart-home/esp32-smart-home-project-ideas/) | All levels | ranked ideas, with the parts list |

## Our top pick {#boards}

**A classic ESP32 DevKitC board** is still the best documented choice in ESPHome. Move to the **ESP32-S3** when you need a camera, or to the **ESP32-C6** when you want Thread: see [which ESP32 board to choose](/en/smart-home/which-esp32-board-for-smart-home/).

Your ESP32 will need a server. Most readers start with [Home Assistant Green or a Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/). For Zigbee devices that sit next to ESPHome nodes, add a [Zigbee USB coordinator](/en/smart-home/best-zigbee-dongle-home-assistant/).

## Where to buy {#buy}

- <a href="/go/az-us-8ba6d0fd8d/" rel="sponsored nofollow noopener">Home Assistant Green — Amazon.com search</a> · <a href="https://www.amazon.com/dp/B0B6P22YJC?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">SONOFF ZBDongle-E — Amazon.com</a> if you mix Zigbee with ESPHome.
- ESP32 boards: search <a href="/go/az-us-a70604b50e/" rel="sponsored nofollow noopener">ESP32 on Amazon.com</a> or open our [chip comparison](/en/smart-home/which-esp32-board-for-smart-home/) for exact DevKitC / C6 references.

## FAQ {#faq}

### Do I need to solder?

No for a first temperature or door sensor on a breadboard. Permanent installs use screw terminals or GPIO headers—see each project guide.

### ESPHome or Tasmota?

ESPHome integrates natively with Home Assistant and fits our tutorials. Tasmota is fine if you already use MQTT elsewhere.

### Will ESP32 work in a rental flat?

Yes: battery sensors and USB-powered nodes do not require chasing walls. Stick to plug-in relays if you cannot touch fixed wiring.

### Does the first flash need a USB cable?

Yes. After the device is adopted in Home Assistant, later updates can go over the air (OTA), without a cable.

### Which project should I start with?

A temperature sensor or a simple door contact is enough to learn ESPHome, YAML and adoption. The garage-door project can wait until you are comfortable with a first successful flash.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Flash one temperature node successfully — that single win unlocks every other ESP32 walkthrough on this hub.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Soldering required?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Not for a first breadboard sensor.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ESPHome vs Tasmota?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>ESPHome for Home Assistant — our tutorials assume it.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">First project?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Temperature or door contact before garage door.</p></div></details></div></section>
<aside class="rx-follow" data-pagefind-ignore="all"><p></p></aside>

