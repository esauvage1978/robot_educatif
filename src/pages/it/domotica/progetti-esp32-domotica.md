---
layout: ../../../layouts/ItPost.astro
title: "10 progetti ESP32 per la domotica con ESPHome e Home Assistant"
description: "Idee ESP32 + ESPHome: sensori, relè, LED, stazione meteo, assistente vocale, display. Da principiante ad avanzato. Integrazione Home Assistant."
updated: "19 dicembre 2026"
faqSchema:
  - question: "Quale progetto ESP32 per iniziare?"
    answer: "Sensore temperatura DHT22 o BME280: poche parti, 1–2 ore, integrazione pulita in Home Assistant con ESPHome."
  - question: "Serve saper programmare in C per ESPHome?"
    answer: "No. Si configura con YAML; il firmware viene generato e flashato automaticamente."
  - question: "ESP32 o sensore Zigbee pronto?"
    answer: "ESP32: flessibile e spesso più economico, ma alimentazione USB. Zigbee: batteria e mesh — serve coordinatore in Home Assistant."
heroImage: "/images/illustrations/projets-esp32-domotique.webp"
---

> **Risposta rapida (dicembre 2026)** — Iniziate da **temperatura (BME280/DHT22)**, validate l’entità in Home Assistant, poi **pulsante di emergenza** o **mmWave LD2410**. Scheda: [quale ESP32](/it/domotica/quale-scheda-esp32-domotica/). Flash: [ESP32 + ESPHome](/it/domotica/flashare-esp32-esphome/).

<figure>
<a href="/it/domotica/unboxing-kit-electrohobby-esp32/"><img src="/images/domotique/electrohobby-unboxing/14-colis-ouvert-cartes-electrohobby.webp" alt="Pacco ElectroHobby.es aperto con schede ESP32 e schede memo" width="1600" height="2133" /></a>
<figcaption><a href="/it/domotica/unboxing-kit-electrohobby-esp32/">Unboxing del kit ESP32 offerto da ElectroHobby.es</a> — 2 ESP32 DevKit, ESP32-C3 Super Mini e sensori.</figcaption>
</figure>

**ESP32 + ESPHome** trasforma un microcontrollore Wi-Fi in sensore, relè o display per Home Assistant. Dieci progetti per difficoltà crescente. Prezzi materiali: verificare su Amazon.it o negozi elettronica in Italia.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p><strong>ESPHome + ESP32</strong>: partite da un sensore (temperatura), verificate l’entità in Home Assistant, poi relè o presenza mmWave.</p>
</div><div class="ans-i"><img src="/images/illustrations/projets-esp32-domotique.webp" alt="10 progetti ESP32 per la domotica con ESPHome e Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
## Hardware consigliato

**ESP32-C6 DevKitC**: Wi-Fi 6, Zigbee/Thread nativi, USB-C, compatibile ESPHome — ideale per iniziare ([quale scheda ESP32](/it/domotica/quale-scheda-esp32-domotica/)).

## Principianti (1–2 ore)

### 1. Sensore temperatura DHT22

ESP32-C6 + DHT22. [Tutorial completo](/it/domotica/esp32-esphome-sensore-temperatura/).

### 2. Pulsante emergenza

ESP32 + pulsante su GPIO4 → evento Home Assistant (allarme, scena panico).

### 3. LED di stato

WS2812: verde OK, rosso finestra aperta, blu assenti.

## Intermedi (2–4 ore)

### 4. Stazione meteo

BME280 + BH1750: temp, umidità, pressione, luce; automazione tapparelle.

### 5. Relè 4 canali

Termoconvettore, ventola, pompa, cancello.

### 6. Presenza mmWave LD2410

Migliore del PIR per persone ferme (scrivania, letto).

## Avanzati (4–8 ore)

### 7. Display e-paper meteo

Waveshare 2,9": temp e previsioni senza display sempre acceso.

### 8. Sensore CO2 MH-Z19B

Alert > 1000 ppm, boost VMC via automazione HA.

### 9. Assistente vocale locale

Atom Echo / HA Voice: comandi senza cloud Google/Alexa.

### 10. Contatore acqua/elettrico

Impulsi contatore o teleinfo Linky (UART) — verificare normativa e sicurezza impianto in Italia.

## Bonus expert

Porta con ESP32-CAM, irrigazione con umidità suolo, allarme PIR + sirena 12 V, campanello video DIY, BME680 + PMS5003 qualità aria.

## ESP32 vs Zigbee?

**Pro ESP32**: personalizzabile, Wi-Fi diretto, spesso più economico a parità funzioni.  
**Contro**: alimentazione USB (salvo batteria), cablagio.

**Pro Zigbee**: pile, mesh, [sensori pronti](/it/domotica/sensore-temperatura-zigbee/).

Risorse: [esphome.io](https://esphome.io), [community.home-assistant.io](https://community.home-assistant.io).

Altri progetti: [porta garage ESP32](/it/domotica/porta-garage-smartphone-esp32-esphome/), [tester portata Zigbee per Homey Pro](/it/domotica/tester-portata-zigbee-homey-pro-esp32-c6/), [installare Home Assistant](/it/domotica/installare-home-assistant-raspberry-pi-5/), [come iniziare](/it/domotica/come-iniziare/).

[Tutte le guide](/it/domotica/)

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Punti chiave</h2>
<p class="gt-section-intro">Tre regole prima del primo relè o del 230 V.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">USB 5 V prima</h3><p class="gt-point__text">Prototipi alimentati via USB; il 230 V solo con elettricista (es. <a href="/it/shelly-gen4-quale-modulo-scegliere/">Shelly Gen4</a> dietro l’interruttore).</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">YAML ESPHome</h3><p class="gt-point__text">Poca programmazione C: configurazione dichiarativa e flash da <a href="/it/domotica/installare-esphome-home-assistant/">Home Assistant</a>.</p></div><div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Un nodo alla volta</h3><p class="gt-point__text">Temperatura stabile su Wi-Fi, poi il secondo ESP32 — evitate dieci nodi a metà.</p></div>
</div>
</section>
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p><strong>Ordine consigliato:</strong> temperatura → pulsante o mmWave → relè. Poi <a href="/it/domotica/aggiornamenti-ota-esphome/">OTA ESPHome</a>. Per pile lunghe: <a href="/it/domotica/protocolli-domotica-zigbee-wifi-thread-matter/">Zigbee vs Wi-Fi</a> e sensore <a href="/it/domotica/sensore-temperatura-zigbee/">temperatura Zigbee</a>.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2>
<div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Cosa serve prima?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>ESPHome installato, <a href="/it/domotica/flashare-esp32-esphome/">primo flash USB</a> e Home Assistant sulla stessa rete.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Quanto tempo per un progetto?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Da un pomeriggio (sensore temperatura) a un weekend (garage o moduli 230 V con elettricista).</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">ESP32 o Zigbee?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>ESP32 per personalizzare e imparare; Zigbee per sensori a pila pronti — vedi la sezione sopra.</p></div></details></div></section>

