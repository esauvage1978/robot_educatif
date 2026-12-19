---
layout: ../../../layouts/EnPost.astro
title: "Robot vacuum navigation: LiDAR, camera or gyro—what actually changes"
description: "Random bounce, gyro, vSLAM camera or LiDAR: mapping, room cleans, dark rooms and smart-home control. Comparison and buying tips."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
faqSchema:
  - question: "Does LiDAR need light?"
    answer: "No—the spinning laser works in darkness; camera vSLAM usually needs lighting."
  - question: "Can I start with gyro and upgrade later?"
    answer: "You will likely replace the whole unit when you want accurate maps and room cleans."
  - question: "Which navigation for pets?"
    answer: "LiDAR or camera with good obstacle detection; random bots revisit the same hair clumps."
shareTitle: "Robot vacuum navigation: LiDAR vs camera vs gyro"
shareDescription: "Which navigation type maps your home, cleans by room, and works with Home Assistant?"
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Navigation beats suction specs: LiDAR builds an accurate map and cleans room by room, even in the dark; camera vSLAM needs light; gyro draws lines without a real map. Most flats should start at LiDAR entry models.</p>
</div>
<figure class="gt-answer__media"><img src="/images/blog-thumbnails/robot-aspirateur-navigation-lidar-camera-gyroscope.webp" alt="Robot vacuum navigation — LiDAR, camera, gyro" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Navigation habits</h2>
<ul>
<li><strong>Default pick:</strong> LiDAR for maps, room cleans and dark-room runs.</li>
<li><strong>Clearance:</strong> measure sofa and bed height—LiDAR turrets add stack height.</li>
<li><strong>Smart home:</strong> room cleans need a map plus HA integration—see <a href="/en/smart-home/robot-vacuum-home-assistant/">brand table</a>.</li>
<li><strong>Obstacles:</strong> navigation ≠ cable avoidance—tidy floors on entry models.</li>
</ul>
</section>

*Also available in [French](/domotique/robot-aspirateur-navigation-lidar-camera-gyroscope/).*

<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/en/smart-home/">Smart home</a> · Vacuum navigation</nav>

This guide sits in the [smart home hub](/en/smart-home/) next to [robot vacuums in Home Assistant](/en/smart-home/robot-vacuum-home-assistant/), [budget models under £200 / $200](/en/smart-home/robot-vacuum-under-200/), and [getting started with smart home](/en/smart-home/getting-started/).

*LiDAR turrets add height—measure sofa clearance before you buy.*

Suction watts sell robots on the box. **Navigation** decides whether the whole room gets cleaned or the same strip gets three passes while the hall is skipped. Four technologies you will meet—and what they enable.

## At a glance

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Navigation</th>
<th scope="col">Principle</th>
<th scope="col">Home map</th>
<th scope="col">Room clean</th>
<th scope="col">Works in dark</th>
<th scope="col">Typical tier</th>
</tr></thead><tbody>
<tr>
<td data-label="Navigation"><span class="td-val"><strong>Random</strong></span></td>
<td data-label="Principle"><span class="td-val">Bounce off obstacles</span></td>
<td data-label="Home map"><span class="td-val">No</span></td>
<td data-label="Room clean"><span class="td-val">No</span></td>
<td data-label="Works in dark"><span class="td-val">Yes</span></td>
<td data-label="Typical tier"><span class="td-val">Budget</span></td>
</tr>
<tr>
<td data-label="Navigation"><span class="td-val"><strong>Gyro</strong></span></td>
<td data-label="Principle"><span class="td-val">Motion sensors, parallel lines</span></td>
<td data-label="Home map"><span class="td-val">Rough or none</span></td>
<td data-label="Room clean"><span class="td-val">Rarely</span></td>
<td data-label="Works in dark"><span class="td-val">Yes</span></td>
<td data-label="Typical tier"><span class="td-val">Entry</span></td>
</tr>
<tr>
<td data-label="Navigation"><span class="td-val"><strong>Camera (vSLAM)</strong></span></td>
<td data-label="Principle"><span class="td-val">Visual landmarks (ceiling, furniture)</span></td>
<td data-label="Home map"><span class="td-val">Yes</span></td>
<td data-label="Room clean"><span class="td-val">Yes</span></td>
<td data-label="Works in dark"><span class="td-val">Lighting-dependent</span></td>
<td data-label="Typical tier"><span class="td-val">Mid / high</span></td>
</tr>
<tr>
<td data-label="Navigation"><span class="td-val"><strong>LiDAR</strong></span></td>
<td data-label="Principle"><span class="td-val">Spinning laser, 360° ranges</span></td>
<td data-label="Home map"><span class="td-val">Yes, accurate</span></td>
<td data-label="Room clean"><span class="td-val">Yes</span></td>
<td data-label="Works in dark"><span class="td-val">Yes</span></td>
<td data-label="Typical tier"><span class="td-val">Recent mid-range up</span></td>
</tr>
</tbody>
</table>
</div>

**Our pick: LiDAR.** Accurate map from the first run, works in the dark, room-by-room cleans—including from Home Assistant. It now appears on affordable models: [under £200 / $200](/en/smart-home/robot-vacuum-under-200/).

## Random and gyro: avoid if you can

**Random** bots turn at each bump; a small room eventually gets covered, slowly and unevenly. **Gyro** bots run straighter lines but drift in multi-room homes and rarely keep a useful map.

## Camera (vSLAM)

The robot watches the ceiling or room and tracks landmarks. Good maps and room cleans. Downsides: performance drops in very dark rooms, and an in-home camera raises privacy questions—read the vendor’s image policy.

## LiDAR

The turret spins a laser and measures distances. Fast relocalisation if you move the bot; works in darkness. Trade-off: extra height—measure clearance under sofas before you buy.

## Obstacle avoidance is separate

Navigation is **where am I**; avoidance is **do not eat the cable**. Entry models often only have basic IR; cables and socks still need tidying. High-end units add structured light or front cameras with object recognition.

## Smart home

A reliable map is what lets Home Assistant say “clean the kitchen” instead of “clean everything”. Room cleans depend on brand integration: [robot vacuums in Home Assistant](/en/smart-home/robot-vacuum-home-assistant/). Mops and docks: [mop and station guide](/en/smart-home/robot-vacuum-mop-self-cleaning-dock/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Pick mapping tech first, then docking and Home Assistant support. Budget LiDAR models already avoid random bouncing—check door thresholds and low furniture clearance before you buy.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">FAQ</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">LiDAR and light?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No light required—the laser range-finds in the dark.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Upgrade from gyro?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Expect to replace the robot when you need persistent maps.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pets?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>LiDAR or camera with obstacle sensing; random bots miss the same tufts.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">UK or US buying?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>See the <a href="/en/buying-guides/">buying guides index</a> for robots and Zigbee gear.</p></div></details>
</div>
</section>

Also: [Matter and protocols in 2027](/en/smart-home/matter-thread-zigbee-wifi-which-protocol-2027/) · [Zigbee temperature sensor](/en/smart-home/zigbee-temperature-sensor/).

[All smart-home guides](/en/smart-home/)
