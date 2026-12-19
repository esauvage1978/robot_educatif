---
layout: ../../../layouts/EsPost.astro
title: "Sensor CO2 SCD41 en Raspberry Pi y Home Assistant"
description: "Medir CO2, temperatura y humedad con un SCD40 o SCD41 en Raspberry Pi 4 o 5, publicación MQTT y descubrimiento en Home Assistant, con Python y systemd."
heroImage: "/images/blog/raspberry-pi-comparatif-2026/gamme-pi-opt.jpg"
updated: "24 de octubre de 2026"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>SCD41 en I2C del Pi, publicación MQTT y descubrimiento en <strong>Home Assistant</strong> para alertas de CO₂.</p>
</div><div class="ans-i"><img src="/images/blog/raspberry-pi-comparatif-2026/gamme-pi-opt.jpg" alt="Sensor CO2 SCD41 con Raspberry Pi" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>


CO2 alto en una habitación indica aire poco renovado. Este tutorial convierte un **Raspberry Pi** y un **SCD40 o SCD41** en sonda que envía datos a **Home Assistant** para alertas del tipo «ventila».

## Objetivo

- Leer CO2 (ppm), temperatura y humedad cada 30 s.  
- Publicar MQTT con descubrimiento automático en HA.  
- Servicio al arranque.

## Material

- Raspberry Pi 4 o 5 con Raspberry Pi OS Bookworm ([Amazon.es](https://www.amazon.es/dp/B0CK3L9WD3?tag=roboteducat07-21)).  
- Módulo **SCD40/SCD41** I2C ([Amazon.es](https://www.amazon.es/dp/B09P2P58BS?tag=roboteducat07-21)).  
- Broker MQTT (Mosquitto en Home Assistant).

## Cableado (3,3 V)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">SCD4x</th>
<th scope="col">Pi (pin físico)</th>
</tr></thead><tbody>
<tr>
<td data-label="SCD4x"><span class="td-val">VIN</span></td>
<td data-label="Pi (pin físico)"><span class="td-val">1 (3V3)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">GND</span></td>
<td data-label="Pi (pin físico)"><span class="td-val">6 (GND)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">SDA</span></td>
<td data-label="Pi (pin físico)"><span class="td-val">3 (GPIO2)</span></td>
</tr>
<tr>
<td data-label="SCD4x"><span class="td-val">SCL</span></td>
<td data-label="Pi (pin físico)"><span class="td-val">5 (GPIO3)</span></td>
</tr>
</tbody>
</table>
</div>

Dirección I2C **0x62**. Activa I2C con `raspi-config`, `i2cdetect -y 1` debe mostrar `62`.

## Entorno

sudo apt update
sudo apt install -y python3-venv python3-gpiozero python3-lgpio i2c-tools
mkdir -p ~/capteurs && cd ~/capteurs
python3 -m venv --system-site-packages venv
source venv/bin/activate
pip install adafruit-circuitpython-scd4x paho-mqtt

Descarga: [co2_scd41_mqtt.py](/code/raspberry-pi/co2_scd41_mqtt.py) — publica en `robotedu/{DEVICE_ID}/state` y discovery en `homeassistant/sensor/.../config`.

Variables: `MQTT_HOST`, `MQTT_USER`, `MQTT_PASS`, `DEVICE_ID`, `INTERVAL=30`.

Automatización ejemplo (adapta `entity_id`):

alias: Alerta CO2 salón
triggers:
  - trigger: numeric_state
    entity_id: sensor.raspberry_pi_scd41_pi_scd41_salon_co2
    above: 1000
    for: "00:05:00"
actions:
  - action: notify.notify
    data:
      message: "CO2 por encima de 1000 ppm: ventila."

## systemd

Servicio `capteur-co2.service` con `ExecStart=.../venv/bin/python .../co2_scd41_mqtt.py`, `Restart=on-failure`.

## Truco: derivada de subida de CO2

Sensor derivado sobre CO2 (subida rápida en 10 min) avisa antes que un umbral fijo en habitaciones pequeñas.

## Errores frecuentes

Alimentación 3,3 V en Pi; esperar `data_ready`; no pegar el sensor al Pi ni a ventana; funcionamiento continuo para autocalibración.

Más: [instalar Home Assistant](/es/domotica/instalar-home-assistant-raspberry-pi-5/), [estación meteo BME280](/es/domotica/raspberry-pi-estacion-meteo-bme280/).

## FAQ

### ¿SCD40 o SCD41?

Los dos miden CO2, temperatura y humedad por I2C. El SCD41 es la referencia más reciente; el SCD40 sigue siendo válido si ya lo tienes. El cableado y el script son casi iguales.

### ¿Por qué MQTT y no un cable directo a Home Assistant?

MQTT permite que el script Python en la Pi publique los valores y que HA los descubra, aunque HA no esté en la misma tarjeta. Un servicio systemd mantiene el programa en marcha.

### ¿Dónde colocar el sensor?

No lo pegues a la Pi ni a una ventana. Una estantería en la zona de respiración da una medida más útil que un rincón al lado de la fuente de calor de la placa.

### ¿Hay que dejarlo encendido todo el rato?

Sí, sobre todo para la autocalibración. Un sensor que se apaga a menudo deriva. Espera también a `data_ready` antes de fiarte de la primera cifra.

### ¿Qué umbral tiene sentido en casa?

Muchas guías avisan hacia 1000 ppm para ventilar. En una habitación pequeña, una subida rápida en diez minutos puede avisar antes que un umbral fijo.

[Todas las guías](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>SCD41 on Pi with MQTT into Home Assistant is a solid CO₂ path for ventilation alerts.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">SCD40 or SCD41?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>SCD41 for living rooms.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Pi 4 or 5?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Both on I2C.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Calibration?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Follow Sensirion guidance.</p></div></details></div></section>
