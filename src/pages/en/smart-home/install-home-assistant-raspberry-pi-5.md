---
layout: ../../../layouts/EnPost.astro
title: "Install Home Assistant on Raspberry Pi 5 (2026 condensed guide) (tutorial)"
description: "Install Home Assistant OS on Raspberry Pi 5: official image, SD or SSD, first boot and http://homeassistant.local:8123 access."
updated: "24 October 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "homeassistant.local missing?"
    answer: "Try the Pi IP from your router."
  - question: "Long first boot?"
    answer: "10–20 minutes on first install is normal."
  - question: "Zigbee next?"
    answer: "Powered USB port for the dongle."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">The answer in 30 seconds</h2>
<p>Flash <strong>Home Assistant OS</strong> for Pi 5, boot, complete onboarding, then add Zigbee or ESPHome.</p>
</div><div class="ans-i"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Raspberry Pi 5 Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Key points to remember</h2>
<ul>
<li>USB SSD or <strong>A2</strong> card recommended</li>
<li>Phone on same LAN for pairing</li>
<li>Backup before major changes</li>
</ul>
</section>

*Also available in [French](/domotique/home-assistant-raspberry-pi-5-installation/).*

Running **Home Assistant on a Raspberry Pi 5** is straightforward in 2026: **Raspberry Pi Imager** can write **Home Assistant OS** directly to microSD or NVMe. This page is a **condensed path**; for every option (remote access, HACS, add-ons, troubleshooting), use the official guide: [Home Assistant installation](https://www.home-assistant.io/installation/) and [Home Assistant on Raspberry Pi](https://www.home-assistant.io/installation/raspberrypi/).

Hardware choice: [Home Assistant Green vs Raspberry Pi 5](/en/smart-home/home-assistant-green-vs-raspberry-pi-5/).

## What you need

- **Raspberry Pi 5** (4 GB is enough for most homes; 8 GB if you plan heavy video or many integrations)  
- **Official 27 W USB-C PSU** (under-power causes random freezes)  
- **microSD (32–64 GB, quality brand)** or **NVMe + Pi 5 M.2 HAT** for faster, longer-lived storage  
- **Ethernet cable** (preferred over Wi-Fi for the hub—especially with Zigbee on 2.4 GHz)  
- Optional: **Zigbee USB coordinator**—[best Zigbee dongle](/en/smart-home/best-zigbee-dongle-home-assistant/) (e.g. [SONOFF ZBDongle-E on Amazon.com](https://www.amazon.com/dp/B0B6P22YJC?tag=roboteducatif-20))

## 1. Flash Home Assistant OS

1. Install [Raspberry Pi Imager](https://www.raspberrypi.com/software/).  
2. **Choose device:** Raspberry Pi 5.  
3. **Choose OS:** Other → **Home Assistant** (pick the current HAOS build).  
4. **Choose storage:** microSD or NVMe (via USB adapter or HAT).  
5. **Advanced options (gear icon):** set hostname `homeassistant`, locale/time zone, and Wi-Fi **only** if you cannot use Ethernet.  
6. Write and wait (~5–10 min).

For NVMe boot details and firmware requirements, follow [Raspberry Pi NVMe boot documentation](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#nvme-ssd-boot).

## 2. First boot and login

1. Insert storage, connect **Ethernet**, then power.  
2. First boot can take **5–8 minutes** (containers download).  
3. Open **`http://homeassistant.local:8123`** on the same LAN—or find the Pi’s IP on your router and use `http://IP:8123`.  
4. Create the admin account, set home location (for sun automations), units (°C for UK/EU), finish onboarding.

## 3. Update and back up

- **Settings → System → Updates**—install Core, Supervisor and OS updates.  
- **Settings → System → Backups**—create a full backup and download the `.tar` off-box before you experiment.

Official backup docs: [Home Assistant backups](https://www.home-assistant.io/common-tasks/os/#backups).

## 4. Add Zigbee (ZHA)

1. Plug the coordinator via a **USB extension** away from the Pi and router.  
2. **Settings → Devices & services → Add integration → ZHA**.  
3. Select the serial port (`/dev/ttyUSB0` or `/dev/ttyACM0` on many dongles).  
4. **Add device**, put the sensor in pairing mode (e.g. [Zigbee temperature sensor](/en/smart-home/zigbee-temperature-sensor/)).

ZHA vs Zigbee2MQTT: [comparison guide](/en/smart-home/zigbee2mqtt-vs-zha-home-assistant/).

## 5. First automation (example)

When living-room temperature drops below 19 °C between 06:00 and 22:00, turn on a smart plug on a radiator—use the UI automation editor or YAML; see [Home Assistant automations](https://www.home-assistant.io/docs/automation/).

## 6. Go further (official docs)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Topic</th>
<th scope="col">Official link</th>
</tr></thead><tbody>
<tr>
<td data-label="Topic"><span class="td-val">Add-ons (ESPHome, File editor, Mosquitto)</span></td>
<td data-label="Official link"><span class="td-val"><a href="https://www.home-assistant.io/addons/">Add-on store</a></span></td>
</tr>
<tr>
<td data-label="Topic"><span class="td-val">HACS community store</span></td>
<td data-label="Official link"><span class="td-val"><a href="https://hacs.xyz/docs/setup/download">hacs.xyz</a></span></td>
</tr>
<tr>
<td data-label="Topic"><span class="td-val">Remote access (Nabu Casa, VPN)</span></td>
<td data-label="Official link"><span class="td-val"><a href="https://www.home-assistant.io/docs/configuration/remote/">Remote access</a></span></td>
</tr>
<tr>
<td data-label="Topic"><span class="td-val">ESPHome devices</span></td>
<td data-label="Official link"><span class="td-val"><a href="https://esphome.io/guides/getting_started_hassio.html">ESPHome</a></span></td>
</tr>
</tbody>
</table>
</div>

## Related DIY on Raspberry Pi

- [CO₂ sensor SCD41 + MQTT](/en/smart-home/raspberry-pi-co2-scd41-home-assistant/)  
- [BME280 weather station + SQLite history](/en/smart-home/raspberry-pi-weather-station-bme280/)  
- [Door reed notifications](/en/smart-home/raspberry-pi-door-sensor-notification/)  
- [PIR motion lighting](/en/smart-home/raspberry-pi-pir-motion-lighting/)  
- [Backup power for Home Assistant](/en/smart-home/home-assistant-backup-power-ups/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>A dedicated Pi 5 HA box is easy to move — good lab before a Green appliance.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Frequently asked questions</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">homeassistant.local missing?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Try the Pi IP from your router.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Long first boot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>10–20 minutes on first install is normal.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zigbee next?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Powered USB port for the dongle.</p></div></details></div></section>

