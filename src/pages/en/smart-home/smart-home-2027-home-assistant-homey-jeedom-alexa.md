---
layout: ../../../layouts/EnPost.astro
heroImage: /images/illustrations/home-assistant-green-vs-raspberry-pi-5.webp
title: 'Smart home 2027: Home Assistant vs Homey vs Jeedom vs Alexa'
description: >-
  2027 platform comparison: Home Assistant, Homey Pro, Jeedom and Alexa/Google. Cost, data locality, protocols and ease
  of use to pick the right hub before…
updated: 28 October 2026
answer30: >-
  <strong>Home Assistant</strong> for open local control; <strong>Homey</strong> for easier multi-radio daily use;
  <strong>Jeedom</strong> for plugin-centric setups; <strong>Alexa/Google</strong> when voice beats privacy.
points:
  - icon: home
    title: Local data
    text: See what runs without mandatory cloud and what needs a US account.
  - icon: cart
    title: Total cost
    text: 'Hub, dongles, optional subscriptions, and install time all count.'
  - icon: wifi
    title: Protocols
    text: 'Match Zigbee, Thread, Matter, and Z-Wave to devices you already own.'
  - icon: tools
    title: DIY level
    text: ESP32 and YAML are not the same effort as a polished consumer app.
conclusion: >-
  If you like YAML, MQTT and owning your data, <strong>Home Assistant</strong> (often on a Green or Pi) is still the
  long-term hub. Choose <strong>Homey Pro</strong> when everyone at home needs a polished app and multi-radio pairing
  without reading forums. <strong>Jeedom</strong> fits if you already think in plugins and French community docs. Stay
  on <strong>Alexa or Google</strong> only when voice shortcuts matter more than local control — then add one local hub
  later for Zigbee devices that refuse the cloud.
faq:
  - question: Migrate off Alexa?
    answer: >-
      Plan <strong>one room or protocol at a time</strong> (plugs first, then lights). Keep Alexa as a voice front-end
      while Home Assistant or Homey becomes the source of truth. Our <a
      href="/en/smart-home/home-assistant-jeedom-homey-which-hub/">hub comparison</a> lists realistic order and
      downtime.
  - question: Homey subscription?
    answer: >-
      <strong>Homey Pro</strong> runs automations locally without a mandatory Homey Cloud fee. Some third-party apps are
      paid once or yearly — check the app page before you rely on it for heating or security.
  - question: Matter in 2027?
    answer: >-
      Matter makes <strong>new</strong> accessories easier to pair across ecosystems, but it does not replace
      coordinators for existing Zigbee or Z-Wave mesh. Treat Matter as a plus when you buy hardware, not as a reason to
      rip out a working Zigbee stick.
---

<section class="re-dom-gear-2027">
<h2>⚡ Recommended gear & in-stock deals (2026–2027 edition)</h2>
<p class="re-dom-gear-lead">Matter 1.6, Home Assistant and Zigbee picks — partner Amazon links (2026–2027 edition).</p>
<div class="tableau empile">
<table>
<thead><tr>
<th>Product</th><th>Role</th><th>Indicative price</th><th></th>
</tr></thead><tbody>
<tr>
<td data-label="Product"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Role">Local HA hub</td>
<td data-label="Indicative price"><span class="td-val" data-amazon-price="1">See today's price</span></td>
<td data-label=""><a href="https://www.amazon.com/dp/B0CXVKSG19?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">Check deal →</a></td>
</tr>
<tr>
<td data-label="Product"><span class="td-val">SONOFF ZBDongle-E</span></td>
<td data-label="Role">ZHA / Zigbee2MQTT</td>
<td data-label="Indicative price"><span class="td-val" data-amazon-price="1">See today's price</span></td>
<td data-label=""><a href="https://www.amazon.com/dp/B0B6P22YJC?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">Check deal →</a></td>
</tr>
<tr>
<td data-label="Product"><span class="td-val">Aqara FP2 / mmWave</span></td>
<td data-label="Role">mmWave presence</td>
<td data-label="Indicative price"><span class="td-val">Presence sensor ≈ 45–90 $</span></td>
<td data-label=""><a href="https://www.amazon.com/dp/B0BSXCLR8R?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">Check deal →</a></td>
</tr>
<tr>
<td data-label="Product"><span class="td-val">Tapo P110M Matter</span></td>
<td data-label="Role">Matter plug + metering</td>
<td data-label="Indicative price"><span class="td-val">Matter plug ≈ 18–35 $</span></td>
<td data-label=""><a href="https://www.amazon.com/dp/B0CDCLMC6W?tag=roboteducatif-20" rel="sponsored nofollow noopener" target="_blank">Check deal →</a></td>
</tr>
</tbody></table></div>
<p class="re-dom-gear-note">Verify price and stock · affiliate links.</p>
</section>

*Also available in [French](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

In **2027** four stacks still matter: **Home Assistant**, **Homey Pro**, **Jeedom**, and **Alexa/Google**. Compare subscription cost, data locality and protocols before scaling [100 projects](/domotique/configurateur-projet-domotique/) or a [100 % local home](/domotique/debuter-en-domotique-guide-complet/).

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Platform</th>
<th scope="col">Subscription</th>
<th scope="col">Native radios</th>
<th scope="col">Learning curve</th>
</tr></thead><tbody>
<tr>
<td data-label="Platform"><span class="td-val">Home Assistant</span></td>
<td data-label="Subscription"><span class="td-val">optional cloud</span></td>
<td data-label="Native radios"><span class="td-val">Wi-Fi, Matter + dongles</span></td>
<td data-label="Learning curve"><span class="td-val">medium</span></td>
</tr>
<tr>
<td data-label="Platform"><span class="td-val">Homey Pro</span></td>
<td data-label="Subscription"><span class="td-val">hardware only</span></td>
<td data-label="Native radios"><span class="td-val">Zigbee, Z-Wave, Thread, Matter</span></td>
<td data-label="Learning curve"><span class="td-val">low</span></td>
</tr>
<tr>
<td data-label="Platform"><span class="td-val">Jeedom</span></td>
<td data-label="Subscription"><span class="td-val">paid plugins possible</span></td>
<td data-label="Native radios"><span class="td-val">via plugins</span></td>
<td data-label="Learning curve"><span class="td-val">medium</span></td>
</tr>
<tr>
<td data-label="Platform"><span class="td-val">Alexa/Google</span></td>
<td data-label="Subscription"><span class="td-val">free tier, cloud</span></td>
<td data-label="Native radios"><span class="td-val">Wi-Fi, partial Matter</span></td>
<td data-label="Learning curve"><span class="td-val">very low</span></td>
</tr>
</tbody>
</table>
</div>

**Verdict:** HA for control; Homey for ease; Jeedom for FR plugins; voice assistants as add-ons only.

[Protocols 2027](/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/) · [All guides](/en/smart-home/)
