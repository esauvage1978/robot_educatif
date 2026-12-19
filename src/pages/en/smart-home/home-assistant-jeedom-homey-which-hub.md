---
layout: ../../../layouts/EnPost.astro
title: "Home Assistant, Jeedom, Homey or voice hubs: which brain for your smart home?"
description: "Home Assistant, Jeedom, Homey Pro, Google Home, Alexa or Apple Home: local vs cloud, protocols, difficulty and who each suits. Comparison table and FAQ for beginners."
updated: "19 December 2026"
heroImage: "/images/models/home-assistant-green.webp"
faqSchema:
  - question: "Is Home Assistant really free?"
    answer: "The software is free. You pay for hardware and optionally Nabu Casa for easy remote access—not required locally."
  - question: "Homey or Home Assistant for non-technical users?"
    answer: "Homey Pro is quicker to set up. Home Assistant rewards tinkering and stays vendor-neutral."
  - question: "Can voice assistants be enough alone?"
    answer: "For a few Wi-Fi bulbs yes. Complex automations and offline use need a local hub."
  - question: "What if I already bought cloud bulbs?"
    answer: "Many can be re-paired on local Zigbee with the right hub; some stay cloud-only."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Choose <strong>Home Assistant</strong> on Green or Raspberry Pi 5 for local, open control. Pick <strong>Homey Pro</strong> if you want radios in one box with minimal setup. <strong>Jeedom</strong> fits French-speaking plugin fans. <strong>Google Home, Alexa or Apple Home</strong> suffice for voice and a handful of devices—not as the only brain for advanced automations.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/home-assistant-green.webp" alt="Home Assistant Green hub for local smart home control" width="960" height="540" /></figure>
</section>

*French edition: [Home Assistant, Jeedom ou Homey](/domotique/home-assistant-jeedom-homey-quel-systeme-choisir/). Hub shootout: [Home Assistant Green vs Homey Pro](/en/smart-home/home-assistant-vs-homey-pro/).*

A connected home needs a **brain**—software or a box that reads sensors and runs automations. That choice fixes protocols, offline behaviour and day-to-day effort. Options below follow official docs ([Home Assistant](https://www.home-assistant.io/installation/), [Jeedom](https://doc.jeedom.com/), [Homey Pro](https://homey.app/homey-pro/)).

## At a glance

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">System</th>
<th scope="col">Type</th>
<th scope="col">Works without internet</th>
<th scope="col">Native protocols</th>
<th scope="col">Difficulty</th>
<th scope="col">Best for</th>
</tr></thead><tbody>
<tr>
<td data-label="System"><span class="td-val"><strong>Home Assistant</strong></span></td>
<td data-label="Type"><span class="td-val">Open source (Apache 2.0) on Pi, mini-PC or official box</span></td>
<td data-label="Works without internet"><span class="td-val">Yes</span></td>
<td data-label="Native protocols"><span class="td-val">Wi-Fi, Matter; Zigbee, Z-Wave, Thread with a radio stick</span></td>
<td data-label="Difficulty"><span class="td-val">Medium</span></td>
<td data-label="Best for"><span class="td-val">Full local control</span></td>
</tr>
<tr>
<td data-label="System"><span class="td-val"><strong>Jeedom</strong></span></td>
<td data-label="Type"><span class="td-val">French stack, GPL core, official boxes</span></td>
<td data-label="Works without internet"><span class="td-val">Yes</span></td>
<td data-label="Native protocols"><span class="td-val">Via plugins (some paid)</span></td>
<td data-label="Difficulty"><span class="td-val">Medium</span></td>
<td data-label="Best for"><span class="td-val">French community, plugin ecosystem</span></td>
</tr>
<tr>
<td data-label="System"><span class="td-val"><strong>Homey Pro</strong></span></td>
<td data-label="Type"><span class="td-val">All-in-one box</span></td>
<td data-label="Works without internet"><span class="td-val">Yes for local devices</span></td>
<td data-label="Native protocols"><span class="td-val">Zigbee, Z-Wave, Thread, Matter, Wi-Fi, Bluetooth, 433 MHz, IR</span></td>
<td data-label="Difficulty"><span class="td-val">Low</span></td>
<td data-label="Best for"><span class="td-val">Ready-made box, minimal config</span></td>
</tr>
<tr>
<td data-label="System"><span class="td-val"><strong>Google Home / Alexa / Apple Home</strong></span></td>
<td data-label="Type"><span class="td-val">Voice ecosystems</span></td>
<td data-label="Works without internet"><span class="td-val">Partly</span></td>
<td data-label="Native protocols"><span class="td-val">Wi-Fi, Matter, Thread (device-dependent)</span></td>
<td data-label="Difficulty"><span class="td-val">Very low</span></td>
<td data-label="Best for"><span class="td-val">A few plugs and bulbs, voice</span></td>
</tr>
</tbody>
</table>
</div>

**Our pick: Home Assistant** on [Home Assistant Green or Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/). Free, local, huge integration list—the stack we use in our guides.

## Home Assistant: the open option

Backed by Nabu Casa, Home Assistant installs on a [Raspberry Pi 5](/en/smart-home/install-home-assistant-raspberry-pi-5/), a mini-PC or a Green box. The project lists 1,500+ integrations—from Philips Hue to [robot vacuums](/en/smart-home/robot-vacuum-home-assistant/). A USB stick adds Zigbee or Thread ([dongle guide](/en/smart-home/best-zigbee-dongle-home-assistant/)).

Trade-offs: you will touch configuration sometimes, and monthly updates deserve a quick check. Remote access is DIY or optional [Home Assistant Cloud](https://www.nabucasa.com/).

## Jeedom: francophone alternative

Developed in France with French docs and community. GPL core on Raspberry Pi or official hardware. Features arrive as **plugins**—many free, some paid on the Jeedom Market. A solid fit if you want a French-first plugin world.

## Homey Pro: radios in one box

Homey Pro bundles Zigbee, Z-Wave, Thread, Matter, Wi-Fi, Bluetooth, 433 MHz and IR for legacy kit. Flows are visual; setup is the least technical of the local options. You depend on Homey-published apps for some brands.

We started testing the compact unit: [Homey Pro mini unboxing and setup](/en/smart-home/homey-pro-mini-unboxing-setup/).

## Google Home, Alexa, Apple Home: easy but limited

Voice hubs handle a few plugs, bulbs and thermostats well and are opening to **Matter** ([protocol guide](/en/smart-home/smart-home-protocols-zigbee-wifi-thread-matter/)). Advanced automations and full offline use hit limits quickly. They still complement Home Assistant—HA can expose devices for voice control.

## How to decide

1. **Voice-only for a few lamps:** a voice assistant is enough.
2. **Local home, no subscription:** Home Assistant.
3. **Local but no tinkering:** Homey Pro.
4. **French community and plugins:** Jeedom.

Next: [getting started](/en/smart-home/getting-started/) and [smart home for renters](/en/smart-home/smart-home-renters-no-drilling/).

## Buying mistakes to avoid

Cloud-only bulbs before choosing a hub multiply vendor accounts. Zigbee sensors without a matching coordinator stick stay in the drawer. Relying on an ISP router as the only “smart” layer breaks scenes when broadband drops—local hubs keep heating and lighting logic alive.

## Migrating later

Moving from Alexa to Home Assistant rarely auto-imports cloud devices; expect re-pairing on Zigbee or Wi-Fi local APIs. Homey can coexist during migration (433 MHz on Homey, everything else on HA). Running Jeedom and HA together is possible over MQTT but doubles maintenance—uncommon in a first flat.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p><strong>Home Assistant on Green or Pi 5</strong> balances cost, openness and our tutorial coverage. Homey Pro wins on setup time. Voice ecosystems are remote controls, not the only brain for serious automation.</p>
</section>

## Frequently asked questions

### Is Home Assistant really free?

Software yes; hardware and optional Nabu Casa are the costs.

### Homey or Home Assistant?

Homey for speed; HA for flexibility and no hardware lock-in.

### Do voice hubs work offline?

Basic routines sometimes; expect gaps when vendor clouds are unreachable.

### Can I add HA later if I own Alexa devices?

Yes—expose HA entities to voice once the local hub runs.

[All smart-home guides](/en/smart-home/)