---
layout: ../../../layouts/EnPost.astro
title: "Smart home guides for UK and US homes: where to start"
description: "Independent smart home guides for UK and US homes: getting started, Home Assistant hubs, Zigbee dongles and smart plugs, with local plug and voltage rules."
updated: "19 December 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Where should a UK or US beginner start?"
    answer: "Read getting started, then choose Home Assistant Green or Raspberry Pi 5."
  - question: "Do I need Home Assistant or a brand app?"
    answer: "A brand app is enough for a few devices; HA helps when you mix brands locally."
  - question: "Which Zigbee dongle first?"
    answer: "A well-supported CC2652 or Connect ZBT-2 stick—see our dongle comparison."
  - question: "Will a US guide work in the UK?"
    answer: "Concepts yes; plugs, voltage and listings differ—follow the hub for your market."
  - question: "Can I start with ESP32 without a hub?"
    answer: "Yes for bench tests; Home Assistant adds dashboards and automations."
---

Some links are affiliate links (`/go/`). We may earn a commission at no extra cost to you.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p><strong>Start with one hub</strong> (Home Assistant Green or Pi 5), <strong>one protocol</strong> (often Zigbee or Matter) and <strong>one room</strong> before buying sensors everywhere. This hub lists every guide in the section with UK/US plug and voltage notes.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Home Assistant on Raspberry Pi 5" width="960" height="540" /></figure>
</section>

Our smart home guides, rewritten for **UK and US homes**: we flag where plugs (Type G or Type A/B), mains voltage (230 V or 120 V) and safety markings (UKCA, FCC, UL/ETL) change what you should buy.

## Troubleshooting & reference (new)

- [Error codes & troubleshooting](/en/smart-home/error-codes-troubleshooting-zigbee-home-assistant-shelly/) — Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey (filterable, with difficulty/time/cost banners)
- [Compatibility matrix](/en/smart-home/compatibility-matrix-home-assistant-homey-zigbee-matter/) — protocol × hub × device
- [Spare parts & sensors: official vs budget](/en/smart-home/spare-parts-sensors-compatible-budget/) — Pi 5 PSU, Zigbee dongles, DS18B20, mBot cables

Guides below are grouped by topic (hub install, Zigbee, ESP32, vacuums, Heatzy, comparisons). Specs cite manufacturer pages; confirm **Amazon.com** SKUs and prices via `/go/` links the day you order.

## Getting your bearings

- [Smart home for beginners (UK & US)](/en/smart-home/getting-started/) — Wi-Fi, Zigbee, Thread and Matter, plus a step-by-step plan
- [Zigbee, Wi-Fi, Z-Wave, Thread or Matter](/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/) — which protocol fits your home and budget
- [Smart home for renters](/en/smart-home/smart-home-renters-no-drilling/) — what you can install without drilling or upsetting the landlord
- [Home Assistant, Jeedom, Homey or voice hubs](/en/smart-home/home-assistant-jeedom-homey-which-hub/) — picking the “brain” for your setup

## Home Assistant: hub, install and Zigbee

- [Home Assistant Green vs Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/) — official specs side by side
- [Install Home Assistant on Raspberry Pi 5](/en/smart-home/install-home-assistant-raspberry-pi-5/) — condensed 2026 walkthrough
- [Best Zigbee dongle for Home Assistant](/en/smart-home/best-zigbee-dongle-home-assistant/) — SONOFF, Connect ZBT-2 and ConBee compared
- [Zigbee2MQTT or ZHA](/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/) — which integration to run on your hub
- [Smart plugs for the UK and US](/en/smart-home/smart-plugs-uk-us/) — ratings, certification, Zigbee vs Wi-Fi vs Matter
- [Backup power for Home Assistant](/en/smart-home/home-assistant-backup-power-ups/) — UPS vs power station, sizing and clean shutdown
- [Homey Pro mini: unboxing and setup](/en/smart-home/homey-pro-mini-unboxing-setup/) — part 1 of our hands-on test
- [Homey Pro: unboxing and setup](/en/smart-home/homey-pro-unboxing-setup/) — full-size model, Ethernet adapter sold separately

## ESP32 and ESPHome

- [Which ESP32 board for smart home](/en/smart-home/which-esp32-board-for-smart-home/) — classic, S3, C3, C6 or H2
- [ESP32 + ESPHome temperature sensor](/en/smart-home/esp32-esphome-temperature-sensor/) — condensed build for Home Assistant
- [10 ESP32 smart-home projects](/en/smart-home/esp32-smart-home-project-ideas/) — ideas with ESPHome and Home Assistant
- [Garage door from your phone](/en/smart-home/garage-door-smartphone-esp32-esphome/) — ESP32, ESPHome and Home Assistant

## Sensors on Raspberry Pi

- [Zigbee temperature sensors](/en/smart-home/zigbee-temperature-sensor/) — SNZB-02D, Aqara and others for Home Assistant
- [CO₂ sensor (SCD41) on Raspberry Pi](/en/smart-home/raspberry-pi-co2-scd41-home-assistant/) — MQTT integration with Home Assistant
- [Door reed sensor with phone notifications](/en/smart-home/raspberry-pi-door-sensor-notification/) — Raspberry Pi project
- [PIR motion sensor for lighting](/en/smart-home/raspberry-pi-pir-motion-lighting/) — automations in Home Assistant
- [Weather station with BME280](/en/smart-home/raspberry-pi-weather-station-bme280/) — SQLite history on the Pi

## Robot vacuums

- [Robot vacuums that work with Home Assistant](/en/smart-home/robot-vacuum-home-assistant/) — brands and how they integrate
- [Best robot vacuums under £200 / $200](/en/smart-home/robot-vacuum-under-200/) — 2026 picks
- [Robot vacuum navigation](/en/smart-home/robot-vacuum-navigation-lidar-camera-gyro/) — LiDAR, camera or gyro: what actually changes
- [Robot vacuum mops and self-cleaning docks](/en/smart-home/robot-vacuum-mop-self-cleaning-dock/) — pad types and stations explained

## Security and outdoor monitoring

- [Solar outdoor security cameras](/en/smart-home/solar-outdoor-security-camera-iegeek/) — ieGeek S7, ZY-C2, ZS-GX4S, ZY-G4 compared

**Where to start:** new to the smart home? Read [Smart home for beginners](/en/smart-home/getting-started/), then choose your hub in [Home Assistant Green vs Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/).

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Topic</th><th scope="col">First guide</th><th scope="col">Why</th></tr></thead>
<tbody>
<tr><td>Beginner</td><td><a href="/en/smart-home/getting-started/">Getting started</a></td><td>Protocols and a weekend plan</td></tr>
<tr><td>Hub</td><td><a href="/en/smart-home/home-assistant-green-vs-raspberry-pi-5/">Green vs Pi 5</a></td><td>Hardware choice</td></tr>
<tr><td>Radio</td><td><a href="/en/smart-home/best-zigbee-dongle-home-assistant/">Zigbee dongle</a></td><td>One stick for many sensors</td></tr>
</tbody>
</table>
</div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Read <a href="/en/smart-home/getting-started/">getting started</a>, install <strong>Home Assistant</strong> on Green or Pi 5, add a <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">Zigbee dongle</a>, then automate one real scenario (light, door or temperature) before expanding.</p>
</section>

## FAQ

### Where should a UK or US beginner start?

Read the [getting-started guide](/en/smart-home/getting-started/), then pick a hub with [Home Assistant Green vs Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/).

### Do I need Home Assistant, or is a brand app enough?

A brand app is enough for a few bulbs or plugs. Home Assistant becomes useful when you mix brands, want local automations, or want to avoid several subscriptions.

### Which Zigbee dongle should I buy first?

A well-supported stick such as a Home Assistant Connect ZBT-2 or a comparable CC2652/EFR32 dongle is enough to start. See our [Zigbee dongle comparison](/en/smart-home/best-zigbee-dongle-home-assistant/).

### Will a US guide work in the UK (or the reverse)?

The concepts do, the plugs, voltages and some listings do not. This hub signs posts to the market that matches your sockets and stores.

### Can I start with ESP32 projects without a full hub?

Yes, a first ESPHome sensor can run on the bench. You will get more value once Home Assistant can adopt the device and show it in the dashboard.

