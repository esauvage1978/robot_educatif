---
layout: ../../../layouts/DomotiqueHub.astro
title: "Home Assistant: installation, Zigbee and Raspberry Pi projects"
description: "Home Assistant step by step: Raspberry Pi 5 or Green, Zigbee2MQTT vs ZHA, backup power and sensor projects (CO2, door, motion, weather) with full code."
pubDate: 2026-10-23
category: home-assistant
lang: "en"
frSlug: "rub:home-assistant"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "Green box or Raspberry Pi 5 to start?"
    answer: "Green is ready out of the box. Pi 5 suits makers who already run GPIO sensor projects on the same board."
  - question: "Zigbee2MQTT or ZHA?"
    answer: "Both work. Our comparison explains dongle choice and sensor brands."
  - question: "Do I need a cloud subscription?"
    answer: "Not for local automations. Remote access can be DIY or optional Home Assistant Cloud."
  - question: "Are ESP32 projects listed here?"
    answer: "Pi GPIO/I2C builds are here; ESP32 walkthroughs live in the ESP32 section."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>This section lists <strong>everything to run Home Assistant</strong>: hardware (Green or Pi 5), Zigbee integration choice, backup power and Raspberry Pi sensor builds with copy-paste code. Pick one table row per weekend instead of reading every guide at once.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Home Assistant on Raspberry Pi 5 setup" width="960" height="540" /></figure>
</section>

Everything you need to install Home Assistant, connect devices and pair it with Raspberry Pi sensor projects. Tutorials include wiring when hardware is involved.

## The essentials in a picture

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Guide</th>
<th scope="col">Type</th>
<th scope="col">What you get</th>
</tr></thead><tbody>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/install-home-assistant-raspberry-pi-5/">Install Home Assistant on Raspberry Pi 5</a></span></td>
<td data-label="Type"><span class="td-val">Tutorial</span></td>
<td data-label="What you get"><span class="td-val">a functional HA server, step by step</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/home-assistant-green-vs-raspberry-pi-5/">Home Assistant Green vs Raspberry Pi 5</a></span></td>
<td data-label="Type"><span class="td-val">Comparison</span></td>
<td data-label="What you get"><span class="td-val">which hardware to choose, official features</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/">Zigbee2MQTT or ZHA</a></span></td>
<td data-label="Type"><span class="td-val">Comparison</span></td>
<td data-label="What you get"><span class="td-val">which Zigbee integration to use</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/home-assistant-backup-power-ups/">Electric rescue: inverter or station</a></span></td>
<td data-label="Type"><span class="td-val">Guide</span></td>
<td data-label="What you get"><span class="td-val">autonomy calculation and clean shutdown</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/raspberry-pi-co2-scd41-home-assistant/">SCD41 CO2 sensor on Raspberry Pi</a></span></td>
<td data-label="Type"><span class="td-val">Project</span></td>
<td data-label="What you get"><span class="td-val">CO2 measurement in HA</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/raspberry-pi-door-sensor-notification/">Door opening sensor</a></span></td>
<td data-label="Type"><span class="td-val">Project</span></td>
<td data-label="What you get"><span class="td-val">phone notification on open</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/raspberry-pi-pir-motion-sensor-lighting/">PIR presence detector</a></span></td>
<td data-label="Type"><span class="td-val">Project</span></td>
<td data-label="What you get"><span class="td-val">lights on when you walk past</span></td>
</tr>
<tr>
<td data-label="Guide"><span class="td-val"><a href="/en/smart-home/raspberry-pi-weather-station-bme280/">Weather station BME280</a></span></td>
<td data-label="Type"><span class="td-val">Project</span></td>
<td data-label="What you get"><span class="td-val">temperature, humidity, pressure and history</span></td>
</tr>
</tbody>
</table>
</div>

## Our best choice

**To start: Home Assistant Green**, ready to use. **To tinker: Raspberry Pi 5**, which also powers the sensor projects above. Details in [Green vs Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/).

## Suggested path without overload

Week 1: install on Green or Pi and configure backups. Week 2: Zigbee dongle plus door and temperature sensors. Week 3: one automation fully inside HA, not only in a vendor app. CO2 or weather projects can wait if security sensors matter more—local integrations still work offline.

Before stocking Zigbee devices, read [Zigbee2MQTT vs ZHA](/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/) and [best Zigbee dongle](/en/smart-home/best-zigbee-dongle-home-assistant/).

## Pi wiring and power notes

Sensor guides assume Home Assistant OS or equivalent on the Pi. I2C for BME280 and SCD41, GPIO for PIR—each article lists pins to avoid clashes with official displays. The backup-power guide estimates UPS runtime and graceful shutdown before you hang SSD storage off the Pi.

See also [ESP32 projects](/en/smart-home/esp32-projects/) and [buying guides](/en/smart-home/buying-guides/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Install first, pick Zigbee second, add one sensor project at a time.</strong> This hub is the backbone of our smart-home tutorials—local control without mandatory subscriptions.</p>
</section>

## Frequently asked questions

### Green or Pi 5 to start?

Green for plug-and-play. Pi 5 if you already live in the Raspberry ecosystem.

### Zigbee2MQTT or ZHA?

ZHA is simpler initially; Zigbee2MQTT sometimes tracks exotic devices faster—see the comparison.

### Do I need Nabu Casa?

No for home-only use. Optional for easy remote access.

### Where are ESP32 tutorials?

Under ESP32 projects; this page focuses on Pi-attached sensors.