---
layout: ../../../layouts/EnPost.astro
title: "Home Assistant Green vs Raspberry Pi 5: which to choose (2026)"
description: "Home Assistant Green or a Raspberry Pi 5 for your smart home hub? Official specs side by side, what's in the box, what you must add, and who each one suits."
heroImage: "/images/products/home-assistant-green.webp"
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
faqSchema:
  - question: "Home Assistant Green or Raspberry Pi 5 for a first hub?"
    answer: "Green if you want plug-and-play Home Assistant with case, storage and PSU included; Pi 5 4GB if you accept flashing a card and buying cooling and power for more headroom and NVMe options."
  - question: "Is 4GB enough on Home Assistant Green?"
    answer: "Yes for most homes with dozens of Zigbee devices and few cameras. Heavy camera stacks or many add-ons may need Pi 5 8GB instead."
  - question: "Do I need a Zigbee USB stick on both?"
    answer: "Yes — neither has a built-in coordinator; budget a dongle on a short USB extension for either path."
---

<p><em>Last updated 19 December 2026.</em></p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p><strong>Green</strong> (<a href="/go/az-us-7004ee669b/" rel="sponsored nofollow">Amazon.com</a>): HA OS, eMMC, PSU in the box. <strong>Pi 5 4GB</strong> (<a href="/go/az-us-19d260b107/" rel="sponsored nofollow">Amazon.com</a>) if you want NVMe, GPIO or a shared lab board — add cooling, official PSU and a flash step. Both paths still need a <strong>Zigbee dongle</strong> (<a href="/go/az-us-bc91ba396f/" rel="sponsored nofollow">SONOFF ZBDongle-E</a>).</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green hub" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points-to-check">What to check before you buy</h2>
<div class="gt-points__grid">
<div class="gt-point">
<h3>Camera load</h3>
<p>Heavy <strong>camera</strong> or ML add-ons favour Pi 5 <strong>8 GB</strong> — Green stays fine for dozens of Zigbee devices.</p>
</div>
<div class="gt-point">
<h3>Zigbee dongle</h3>
<p>Budget a coordinator on a USB extension — see <a href="/en/smart-home/best-zigbee-dongle-home-assistant/">best Zigbee dongle</a>.</p>
</div>
<div class="gt-point">
<h3>Plug type</h3>
<p>Green ships a universal PSU; Pi 5 needs the <strong>official 27 W supply</strong> with your local plug.</p>
</div>
</div>
</section>

Both run **Home Assistant OS** and both make an excellent local smart home hub. The difference is **set-up time versus flexibility**. Specs below come from the official pages: [Home Assistant Green](https://www.home-assistant.io/green/) and [Raspberry Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/) (checked 21 October 2026). We have not benchmarked them ourselves.

## 1. Specs side by side

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Home Assistant Green</th>
<th scope="col"><a href="/en/raspberry-pi-brand/">Raspberry Pi</a> 5 (4GB or 8GB)</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">In the box</span></td>
<td data-label="Home Assistant Green"><span class="td-val">finished device: case, storage, power supply</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">bare board only</span></td>
</tr>
<tr>
<td><span class="td-val">Processor</span></td>
<td data-label="Home Assistant Green"><span class="td-val">quad-core Cortex-A55, 1.8 GHz</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">quad-core Cortex-A76, 2.4 GHz</span></td>
</tr>
<tr>
<td><span class="td-val">RAM</span></td>
<td data-label="Home Assistant Green"><span class="td-val">4 GB LPDDR4X</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">4 or 8 GB LPDDR4X (also 1, 2 and 16 GB)</span></td>
</tr>
<tr>
<td><span class="td-val">Storage</span></td>
<td data-label="Home Assistant Green"><span class="td-val">32 GB eMMC, built in</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">microSD, or NVMe SSD via a PCIe add-on</span></td>
</tr>
<tr>
<td><span class="td-val">USB</span></td>
<td data-label="Home Assistant Green"><span class="td-val">2 × USB 2.0</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
</tr>
<tr>
<td><span class="td-val">Ethernet</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Gigabit</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">Gigabit</span></td>
</tr>
<tr>
<td><span class="td-val">Wi-Fi</span></td>
<td data-label="Home Assistant Green"><span class="td-val">none (Ethernet only)</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">built in (Ethernet still recommended for a hub)</span></td>
</tr>
<tr>
<td><span class="td-val">Power supply</span></td>
<td data-label="Home Assistant Green"><span class="td-val">universal supply included</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">buy the official 27W USB-C supply (UK, US and EU plugs available)</span></td>
</tr>
<tr>
<td><span class="td-val">Cooling</span></td>
<td data-label="Home Assistant Green"><span class="td-val">fanless</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">Active Cooler recommended</span></td>
</tr>
<tr>
<td><span class="td-val">Set-up</span></td>
<td data-label="Home Assistant Green"><span class="td-val">plug in Ethernet and power, open homeassistant.local:8123</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val">flash Home Assistant OS with Raspberry Pi Imager, then boot</span></td>
</tr>
<tr>
<td><span class="td-val">Price</span></td>
<td data-label="Home Assistant Green"><span class="td-val"><a href="https://www.home-assistant.io/green/">Home Assistant Green, official page</a>. This English page does not copy a US or UK price.</span></td>
<td data-label="[Raspberry Pi](/en/raspberry-pi-brand/) 5 (4GB or 8GB)"><span class="td-val"><a href="https://www.raspberrypi.com/products/raspberry-pi-5/">Raspberry Pi 5, official page</a>. The board still needs a power supply, a case and storage.</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Who should pick the Green?

- You want a **silent box that just works**, with official support from Nabu Casa.
- You don't plan heavy add-ons such as video analysis for several cameras.
- You'd rather not buy and assemble a power supply, case, cooler and storage.

## 3. Who should pick a Raspberry Pi 5?

- You already own a Pi 5, or like to tinker.
- You want **more CPU and RAM** (8GB) for add-ons, or an **NVMe SSD** for long-term reliability.
- You want the 40-pin GPIO header for your own sensors.

Not sure which Pi 5 memory size? Read [Raspberry Pi 5: which RAM to buy](/en/raspberry-pi-5-which-ram/).

## 4. UK and US notes

- **Power**: the Green's supply is universal (100–240 V); for the Pi 5 buy the **official supply with your local plug** rather than a phone charger.
- **Availability**: both are sold through official resellers in the UK and the US. Stock varies, so check current availability on the official pages linked above.

## 5. Either way, add a Zigbee coordinator

Neither device has Zigbee built in. Plug in a USB coordinator on a short extension cable to reduce interference: see [the best Zigbee dongle for Home Assistant](/en/smart-home/best-zigbee-dongle-home-assistant/).

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Home Assistant Green</div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat">
<div><h5><span>For who?</span></h5><p>First hub with official support and fanless silence.</p></div>
<div><h5><span>Strengths</span></h5><ul class="checks"><li>Complete in the box</li><li>32 GB eMMC</li><li>Plug and open UI</li></ul></div>
<div><h5><span>Downside</span></h5><p>No Wi-Fi on board; fixed 4 GB RAM.</p></div>
<div><h5><span>Main flaw</span></h5><p>Less headroom than Pi 5 8 GB for heavy add-ons.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="/go/az-us-7004ee669b/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>See Green on Amazon.com</span></a>
</div>
<p class="when rx-affl">Affiliate link</p>
</article>
<article class="cmp-c">
<div class="brand"><b>Raspberry Pi</b> · Pi 5</div>
<div><h3 class="pname">Raspberry Pi 5 (8 GB)</h3></div>
<div class="cmp-body">
<img src="/images/products/raspberry-pi-5-8gb.webp" alt="Raspberry Pi 5 8GB board" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
<div class="feat">
<div><h5><span>For who?</span></h5><p>Tinkerers who want NVMe, GPIO and upgradeable RAM.</p></div>
<div><h5><span>Strengths</span></h5><ul class="checks"><li>Faster CPU</li><li>USB 3 ports</li><li>Reuse for other projects</li></ul></div>
<div><h5><span>Downside</span></h5><p>Board-only — PSU, case, cooler, storage extra.</p></div>
<div><h5><span>Main flaw</span></h5><p>More ways to misconfigure storage or thermals without a checklist.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="/go/az-us-38fbd0ce47/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>See Pi 5 8 GB on Amazon.com</span></a>
</div>
<p class="when rx-affl">Affiliate link</p>
</article>
</div></div>

## Where to buy

- <a href="/go/az-us-7004ee669b/" rel="sponsored nofollow noopener" target="_blank">Home Assistant Green — Amazon.com</a>
- <a href="/go/az-us-38fbd0ce47/" rel="sponsored nofollow noopener" target="_blank">Raspberry Pi 5 8 GB — Amazon.com</a> · see [which Pi 5 RAM to buy](/en/raspberry-pi-5-which-ram/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Home Assistant Green</div>
<div><span class="pname">Green for most first hubs</span></div>
<div class="cmp-body">
<a href="/go/az-us-7004ee669b/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
<div class="feat">
<div><h5><span>Why we pick it</span></h5><p><strong>Green</strong> wins when you want Home Assistant running tonight. Pick <strong>Pi 5 8 GB</strong> when cameras, NVMe or GPIO are already part of the plan.</p></div>
</div>
</div>
<div class="cmp-foot">
<a class="cta v" href="/go/az-us-7004ee669b/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>See Green on Amazon.com</span></a>
</div>
<p class="when rx-affl">Affiliate link</p>
</article>
</div></div>
</section>

<h2 id="faq">FAQ</h2>

### Green or Pi 5 if I am new to Home Assistant?

**Green** — one cable and you are in the UI. **Pi 5** later if you want NVMe, GPIO or more RAM.

### Can I move my setup when I rent?

Both unplug from the router; see [smart home for renters](/en/smart-home/smart-home-renters-no-drilling/).

*Amazon Associates — commission possible on eligible purchases.*

[All smart-home guides](/en/smart-home/)
