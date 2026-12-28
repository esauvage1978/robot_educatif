---
layout: ../../../layouts/EnPost.astro
title: "Raspberry Pi 5 + NVMe SSD: Docker smart-home server with Home Assistant and Zigbee2MQTT"
description: "Field-tested Pi 5 with NVMe boot, PCIe Gen 3, and a Docker stack: Mosquitto, Zigbee2MQTT and Home Assistant. Downloadable scripts and docker-compose included."
heroImage: "/images/domotique/raspberry-pi-5-nvme-serveur/07-rpi5-allume-hat-nvme.jpg"
updated: "27 December 2026"
shareTitle: "Pi 5 + NVMe + Docker: Home Assistant + Zigbee2MQTT"
shareDescription: "Boot from NVMe, Mosquitto, Zigbee2MQTT and Home Assistant on one Pi 5 — scripts to download."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p><strong>Raspberry Pi 5</strong> booting from <strong>NVMe</strong> beats microSD for a 24/7 hub. Run <strong>Mosquitto</strong>, <strong>Zigbee2MQTT</strong> and <strong>Home Assistant</strong> in <strong>Docker</strong> on Raspberry Pi OS Lite; connect HA to MQTT at <code>127.0.0.1:1883</code>. Scripts and Compose file are in the French tutorial’s download pack.</p>
</div><div class="ans-i"><img src="/images/domotique/raspberry-pi-5-nvme-serveur/07-rpi5-allume-hat-nvme.jpg" alt="Raspberry Pi 5 powered on with NVMe HAT and Lexar SSD" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

*Full step-by-step guide (French): [Raspberry Pi 5 + SSD NVMe, serveur domotique Docker](/domotique/raspberry-pi-5-nvme-serveur-domotique-home-assistant-zigbee2mqtt/).*

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/smart-home/">Smart home</a> · Pi 5 NVMe Docker stack</nav>

Running Home Assistant on **microSD** wears cards quickly. This project boots **Raspberry Pi OS Lite 64-bit** from **NVMe** (PCIe Gen 3 on a Pi 5 HAT), then stacks **Mosquitto**, **Zigbee2MQTT 2.14.4** and **Home Assistant** with Docker Compose—measured boot ~12 s, sequential read ~889 MB/s vs ~88 MB/s on SD in our tests.

## What you get

| Piece | Role |
| --- | --- |
| **Mosquitto** | MQTT broker (authenticated) |
| **Zigbee2MQTT** | USB Zigbee coordinator (SONOFF ZBDongle-E, `ember` adapter) |
| **Home Assistant** | UI, automations, history (`network_mode: host`) |

## Download

**[rpi5_nvme_domotique_src.zip](/downloads/domotique/rpi5_nvme_domotique_src.zip)** — `docker-compose.yml`, Mosquitto config, five Bash scripts (`01_setup_nvme_pcie3.sh` … `backup.sh`, `update.sh`), `.env.example`.

## Hardware (as tested)

- Raspberry Pi 5 **8 GB**, Suptronics **X1001** NVMe HAT, **Lexar NM610 PRO 500 GB**
- **SONOFF ZBDongle-E** on USB 2.0 with a short extension
- **Official 27 W USB-C PSU** ([/go/ link on the French page](/go/az-fr-04f520170b/))
- Official active cooler, Ethernet

Catalog picks on the French page: [Pi 5 8 GB](/go/az-fr-7dc730fd5d/), [ZBDongle-E](/go/az-fr-06647672a3/), [M.2 HAT](/go/az-fr-4a24e445d0/).

## Related guides

- [Install Home Assistant OS on Pi 5](/en/smart-home/install-home-assistant-raspberry-pi-5/)
- [Zigbee2MQTT vs ZHA](/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/)
- [Best Zigbee dongle](/en/smart-home/best-zigbee-dongle-home-assistant/)

*Partner links may earn a commission at no extra cost to you.*