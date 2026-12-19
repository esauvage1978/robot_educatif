---
layout: ../../../layouts/EsPost.astro
title: "Sensor de temperatura ESP32 + ESPHome para Home Assistant: tutorial completo"
description: "Sensor de temperatura DHT22 o BME280 con ESP32, ESPHome y Home Assistant: cableado 3,3 V, YAML y automatizaciones."
updated: "24 de octubre de 2026"
heroImage: "/images/domotique/esp32/esp32-c6-devkitc.webp"
faqSchema:
  - question: "¿Lecturas inestables?"
    answer: "Cable corto y alimentación USB estable."
  - question: "¿Sensor no detectado?"
    answer: "Dirección I²C y pines en YAML."
  - question: "¿Dónde colocarlo?"
    answer: "Lejos del sol y fuentes de calor."
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>Cablee a <strong>3,3 V</strong>, flashee ESPHome, integre en Home Assistant y pruebe un umbral.</p>
</div><div class="ans-i"><img src="/images/domotique/esp32/esp32-c6-devkitc.webp" alt="ESP32 DevKitC" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Puntos clave</h2>
<ul>
<li>Sin <strong>5 V</strong> directo en GPIO</li>
<li>BME280 por I²C suele ser más estable</li>
<li>Probar una entidad cada vez en logs</li>
</ul>
</section>

Montar tu **sensor de temperatura ESP32 + ESPHome** cuesta poco y se integra solo en Home Assistant. Del cableado a la primera automatización, con explicaciones para personalizar.

## Material

**ESP32-C6 DevKitC** (recomendado): Wi-Fi 6, Thread/Zigbee nativos, USB-C (<a href="/go/az-es-1bf9950098/" rel="sponsored nofollow noopener">Amazon.es</a>).

**Sensor**:
- **DHT22**: ±0,5 °C, sencillo, 1 cable datos  
- **BME280**: I2C, presión atmosférica, mejor precisión con oversampling ([Amazon.es DHT22](https://www.amazon.es/dp/B08SFH6C6W?tag=roboteducat07-21), BME280)

Breadboard, cables Dupont, resistencia 4,7 kΩ opcional (DHT22), USB 5 V.

## Paso 1: ESPHome en Home Assistant

*Ajustes → Complementos → ESPHome* → Instalar → Iniciar → barra lateral.

## Paso 2: Cableado

**DHT22** → ESP32-C6: VCC 3,3 V, DATA **GPIO4**, GND.

**BME280** I2C: VCC 3,3 V, GND, SDA **GPIO6**, SCL **GPIO7** (comprueba pinout de tu placa).

## Paso 3: Nuevo dispositivo ESPHome

Nombre `sensor-salon`, tipo **ESP32-C6**, Wi-Fi **2,4 GHz** (no 5 GHz), clave API generada.

## Paso 4: Primer flash USB

*Instalar → Enchufar en este ordenador* → elegir puerto → compilar y flashear. Si falla: pulsar **BOOT** al conectar; prueba otro cable USB (datos, no solo carga).

## Paso 5: YAML DHT22 (extracto)

esphome:
  name: sensor-salon
  friendly_name: Sensor salón

esp32:
  board: esp32-c6-devkitc-1
  variant: ESP32C6
  framework:
    type: esp-idf

wifi:
  ssid: "TuSSID"
  password: "TuClave"
  ap:
    ssid: "Sensor-Salon-Respaldo"
    password: "12345678"

api:
  encryption:
    key: "clave-generada"

ota:
  - platform: esphome

logger:

sensor:
  - platform: dht
    pin: GPIO4
    model: DHT22
    temperature:
      name: "Temperatura salón"
      accuracy_decimals: 1
      filters:
        - offset: -0.5
    humidity:
      name: "Humedad salón"
    update_interval: 60s
  - platform: wifi_signal
    name: "Señal WiFi sensor salón"
    update_interval: 120s

button:
  - platform: restart
    name: "Reiniciar sensor salón"

Guardar → *Instalar → Inalámbricamente* (OTA).

## Paso 6: BME280

Sustituye bloque `sensor` por `i2c` + `bme280_i2c` (SDA/SCL, `address: 0x76` o `0x77`, `oversampling: 16x`, entidad presión).

## Paso 7: Home Assistant

Entidades automáticas: temperatura, humedad, señal WiFi. Añade tarjeta *Entidades* o `history-graph` 24 h.

## Automatizaciones

- Encender enchufe radiador si `sensor.temperatura_salon` &lt;19 (6:00–22:00).  
- Apagar si &gt;21.  
- Aviso humedad &gt;70 % 1 h.

## Problemas frecuentes

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Problema</th>
<th scope="col">Solución</th>
</tr></thead><tbody>
<tr>
<td data-label="Problema"><span class="td-val">No conecta Wi-Fi</span></td>
<td data-label="Solución"><span class="td-val">Solo 2,4 GHz; desactiva aislamiento AP invitados</span></td>
</tr>
<tr>
<td data-label="Problema"><span class="td-val">DHT22 NaN</span></td>
<td data-label="Solución"><span class="td-val">Cableado, GPIO distinto, <code>update_interval</code> ≥60 s</span></td>
</tr>
<tr>
<td data-label="Problema"><span class="td-val">BME280 no detectado</span></td>
<td data-label="Solución"><span class="td-val"><code>scan: true</code>, probar 0x77, revisar SDA/SCL</span></td>
</tr>
<tr>
<td data-label="Problema"><span class="td-val">+5 °C de más</span></td>
<td data-label="Solución"><span class="td-val">Aleja DHT del ESP32; <code>offset</code> en filters</span></td>
</tr>
<tr>
<td data-label="Problema"><span class="td-val">OTA falla</span></td>
<td data-label="Solución"><span class="td-val">Usar IP fija en lugar de <code>.local</code></span></td>
</tr>
</tbody>
</table>
</div>

## Opciones avanzadas

Carcasa impresa PETG, batería 18650 + deep sleep (meses de autonomía), uso exterior con Stevenson screen (DHT22 no es IP65).


## Más lectura

- [10 proyectos ESP32](/es/domotica/proyectos-esp32-domotica/)  
- [Sensor Zigbee](/es/domotica/sensor-temperatura-zigbee/)  
- [Instalar Home Assistant](/es/domotica/instalar-home-assistant-raspberry-pi-5/)  
- [Puerta garaje ESP32](/es/domotica/puerta-garaje-smartphone-esp32-esphome/)

*Amazon.es tag roboteducat07-21, octubre 2026.*

[Todas las guías](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Confirme entidades en Home Assistant antes de automatizar calefacción.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Lecturas inestables?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Cable corto y alimentación USB estable.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Sensor no detectado?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Dirección I²C y pines en YAML.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Dónde colocarlo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Lejos del sol y fuentes de calor.</p></div></details></div></section>

