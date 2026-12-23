---
layout: ../../../layouts/ItPost.astro
title: "Sensore CO2 SCD41 su Raspberry Pi + Home Assistant: tutorial con codice"
description: "Misurare CO2, temperatura e umidità con SCD40/SCD41 su Raspberry Pi 4 o 5, pubblicazione MQTT verso Home Assistant, Python e systemd."
heroImage: "/images/blog/raspberry-pi-comparatif-2026/gamme-pi-opt.jpg"
updated: "19 dicembre 2026"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La risposta in 30 secondi</h2>
<p>Collegare l’<strong>SCD41</strong> al bus I²C del Raspberry Pi, pubblicare ppm, temperatura e umidità via <strong>MQTT</strong> verso Home Assistant e automatizzare alert CO₂ per aerare.</p>
</div><div class="ans-i"><img src="/images/blog/raspberry-pi-comparatif-2026/gamme-pi-opt.jpg" alt="illustration" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>


CO2 alto = aria poco rinnovata (camera, ufficio). Con **SCD40/SCD41** (fotoacustico, non stima) e Raspberry Pi inviate ppm, temperatura e umidità a **Home Assistant** e automate « aerate ».

## Obiettivo

Lettura ogni 30 s, MQTT con discovery HA, servizio all’avvio.

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Durata</th>
<th scope="col">Livello</th>
</tr></thead><tbody>
<tr>
<td data-label="Durata"><span class="td-val">~1 h 30</span></td>
<td data-label="Livello"><span class="td-val">intermedio</span></td>
</tr>
</tbody>
</table>
</div>

## Materiale

- Raspberry Pi 4/5, **Raspberry Pi OS Bookworm**  
- Modulo **SCD40 o SCD41** (I2C 0x62) — [ricerca SCD41 Amazon.it](https://www.amazon.it/dp/B09P2P58BS?tag=roboteducat0f-21)  
- Broker MQTT (Mosquitto in HA)

## Cablaggio (3,3 V sul Pi)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">SCD4x</th>
<th scope="col">Pi (pin fisico)</th>
</tr></thead><tbody>
<tr>
<td data-label="SCD4x"><span class="td-val">VIN</span></td>
<td data-label="Pi (pin fisico)"><span class="td-val">3V3 (pin 1)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">GND</span></td>
<td data-label="Pi (pin fisico)"><span class="td-val">GND (pin 6)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">SDA</span></td>
<td data-label="Pi (pin fisico)"><span class="td-val">GPIO2 (pin 3)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">SCL</span></td>
<td data-label="Pi (pin fisico)"><span class="td-val">GPIO3 (pin 5)</span></td>
</tr>
</tbody>
</table>
</div>

```bash
sudo apt update
sudo apt install -y python3-venv python3-gpiozero python3-lgpio i2c-tools
sudo raspi-config nonint do_i2c 0
# reboot
i2cdetect -y 1   # deve comparire 62
mkdir -p ~/capteurs && cd ~/capteurs
python3 -m venv --system-site-packages venv
source venv/bin/activate
pip install adafruit-circuitpython-scd4x paho-mqtt
```

Script completo: scaricare [`/code/raspberry-pi/co2_scd41_mqtt.py`](/code/raspberry-pi/co2_scd41_mqtt.py).

Variabili: `MQTT_HOST`, `MQTT_USER`, `MQTT_PASS`, `DEVICE_ID=pi_scd41_salone`.

## Home Assistant

Add-on **Mosquitto**, integrazione **MQTT**. Entità create via discovery su `homeassistant/sensor/.../config`.

Automazione esempio CO2 > 1000 ppm per 5 min → notifica (adattare `entity_id`).

## systemd

Unit `capteur-co2.service` con `ExecStart=.../venv/bin/python .../co2_scd41_mqtt.py`, `enable --now`.

## Trucco: derivata CO2

Sensore **Derivative** su ppm/h per alert su **salita rapida** prima del soglio fisso.

## Errori

- No `62` su i2cdetect: SDA/SCL, I2C off  
- 5 V senza level shifter su moduli non compatibili: usare 3,3 V  
- Pi spento di notte: auto-calibrazione SCD4x richiede funzionamento continuo  

Vedi [installare HA](/it/domotica/installare-home-assistant-raspberry-pi-5/), [stazione BME280](/it/domotica/raspberry-pi-stazione-meteo-bme280/).

[Tutte le guide](/it/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">La nostra conclusione</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>SCD41 su Pi con MQTT in Home Assistant è un percorso solido per alert CO₂ e automazioni di ventilazione.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Domande frequenti</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SCD40 o SCD41?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>SCD41 per soggiorno e camere — misura CO₂ reale, non stimata.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pi 4 o Pi 5?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Entrambi su I²C; il carico è minimo.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Calibrazione?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Seguite le indicazioni Sensirion; l’auto-calibrazione richiede funzionamento continuo.</p></div></details></div></section>
