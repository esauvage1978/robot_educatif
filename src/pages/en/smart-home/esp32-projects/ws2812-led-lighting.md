---
layout: ../../../../layouts/EnPost.astro
title: "WS2812 LED lighting on ESP32 with ESPHome"
description: "WS2812B addressable LED strip on ESP32-C6 with ESPHome: size the 5 V supply, data resistor, neopixelbus YAML and Home Assistant light effects."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/domotique/esp32/esp32-c6-devkitc.webp"
faqSchema:
  - question: "Which voltage for WS2812B strips with ESP32?"
    answer: "Use 5 V WS2812B strips, share GND with the ESP32 and PSU, and size current at roughly 60 mA per LED at full white."
  - question: "Which GPIO and resistor on the data line?"
    answer: "A free pin such as GPIO18 with neopixelbus in ESPHome, plus about 330 Ω in series on DIN near the first pixel."
  - question: "Why do only the first LEDs light white?"
    answer: "Usually an undersized 5 V supply — add headroom or inject power at both ends on long runs."
---

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/smart-home/">Smart home guides</a> · <a href="/en/smart-home/esp32-smart-home-project-ideas/">ESP32 projects</a></nav>

**Goal:** drive a **WS2812B** addressable LED strip from **Home Assistant** using an **ESP32** board and **ESPHome**. This tutorial covers supply sizing, common ground, a **330 Ω** data resistor, and a reliable YAML configuration.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>5 V WS2812B</strong> strip, sized PSU (~60 mA/LED), common GND, <strong>330 Ω</strong> on DIN, <code>neopixelbus</code> on GPIO18 in ESPHome, then adopt the light in Home Assistant.</p>
</div><div class="ans-i"><img src="/images/domotique/esp32/esp32-c6-devkitc.webp" alt="ESP32 driving WS2812 strip" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="gt-points-title">Wiring habits</h2><ul><li><strong>Current:</strong> ~60 mA × LED count at full white; add 20 % PSU headroom.</li><li><strong>Ground:</strong> tie ESP32 GND, strip GND and PSU − together.</li><li><strong>Data:</strong> GPIO18 + 330 Ω on DIN; level shifter on long cables.</li><li><strong>YAML:</strong> set <code>num_leds</code> to your real count before effects in Home Assistant.</li></ul></section>

Also in French: [WS2812 lighting (FR)](/domotique/projets-esp32-domotique/) (overview hub).

## Before you wire anything

- Use a **5 V** WS2812B strip (not 12 V or 24 V) and count your LEDs.
- Size the PSU: about **60 mA per LED** at full white → a 30-LED metre needs roughly **2 A**; leave **20 % margin**.
- Share **GND** between the ESP32, the strip and the 5 V supply.
- Put a **330 Ω** resistor in series on the **DIN** line near the first pixel.

Prep guides: [ESPHome temperature sensor](/en/smart-home/esp32-esphome-temperature-sensor/) · [ESP32 project ideas](/en/smart-home/esp32-smart-home-project-ideas/) · [Which ESP32 board?](/en/smart-home/which-esp32-board-for-smart-home/) · [Smart home hub](/en/smart-home/).

## Minimal ESPHome YAML (excerpt)

```yaml
light:
  - platform: neopixelbus
    type: GRB
    variant: WS2812
    pin: GPIO18
    num_leds: 30
    name: "Cabinet strip"
    effects:
      - random:
      - strobe:
      - flicker:
```

Adopt the device in Home Assistant, then add the light entity to dashboards and automations (sunrise wake-up, movie scene, alert colour).

## Troubleshooting

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Symptom</th>
<th scope="col">Likely cause</th>
<th scope="col">Fix</th>
</tr></thead><tbody>
<tr>
<td data-label="Symptom"><span class="td-val">First LEDs white, rest off</span></td>
<td data-label="Likely cause"><span class="td-val">Undersized 5 V supply</span></td>
<td data-label="Fix"><span class="td-val">Heavier PSU, inject power at both ends on long runs</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val">Random colours</span></td>
<td data-label="Likely cause"><span class="td-val">Missing/common GND</span></td>
<td data-label="Fix"><span class="td-val">Tie ESP32 GND to strip GND and PSU −</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val">No data</span></td>
<td data-label="Likely cause"><span class="td-val">Wrong GPIO or no resistor</span></td>
<td data-label="Fix"><span class="td-val">GPIO18 + 330 Ω on DIN; try level shifter on long cables</span></td>
</tr>
<tr>
<td data-label="Symptom"><span class="td-val">Flicker on effects</span></td>
<td data-label="Likely cause"><span class="td-val">Wi-Fi or power sag</span></td>
<td data-label="Fix"><span class="td-val">Separate PSU from USB hub; shorten data wire</span></td>
</tr>
</tbody>
</table>
</div>

## Related tutorials

- [ESP32 smart-home project ideas](/en/smart-home/esp32-smart-home-project-ideas/)
- [ESPHome temperature sensor](/en/smart-home/esp32-esphome-temperature-sensor/) (same ESP32 series)
- [Which ESP32 board?](/en/smart-home/which-esp32-board-for-smart-home/)
- [Smart plugs as Zigbee routers](/en/smart-home/smart-plugs-uk-us/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Size the <strong>5 V supply before</strong> counting effects in Home Assistant — brownouts look like bad pixels, not bad YAML.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Strip voltage?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>5 V WS2812B, not 12 V or 24 V.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Data pin?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>GPIO18 + 330 Ω on DIN in the examples.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Half strip white?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Heavier PSU or power injection.</p></div></details></div></section>

[← All smart-home guides](/en/smart-home/)
