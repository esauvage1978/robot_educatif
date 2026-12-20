---
layout: ../../../layouts/EsPost.astro
title: "Sensor de apertura de puerta (reed) en Raspberry Pi con notificación al móvil"
description: "Contacto magnético en Raspberry Pi 4 o 5: aviso push con ntfy y entidad Puerta en Home Assistant vía MQTT. Código gpiozero completo."
heroImage: "/images/schemas/ha-aspirateur.svg"
updated: "24 de octubre de 2026"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>Contacto reed en el Pi: aviso push con <strong>ntfy</strong> al abrir y, si quieres, entidad en <strong>Home Assistant</strong> vía MQTT.</p>
</div><div class="ans-i"><img src="/images/schemas/ha-aspirateur.svg" alt="Sensor reed y notificación al móvil con Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>


Saber cuándo se abre la puerta de entrada, el trastero o un armario: un **contacto reed** basta. Cero consumo propio, cableado al Pi. El script avisa con **ntfy** (gratis, Android/iOS) y opcionalmente publica en **Home Assistant**.

## Objetivo

- Detectar apertura y cierre.  
- Notificación push al abrir.  
- Opcional: `binary_sensor` Puerta en HA.

## Material y cableado

Pi 4/5 Bookworm, **reed NO** (Amazon.es), cableado:

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Reed</th>
<th scope="col">Pi</th>
</tr></thead><tbody>
<tr>
<td data-label="Reed"><span class="td-val">fil 1</span></td>
<td data-label="Pi"><span class="td-val">pin 11 (GPIO17)</span></td>
</tr>
<tr>
<td data-label="Reed"><span class="td-val">fil 2</span></td>
<td data-label="Pi"><span class="td-val">pin 9 (GND)</span></td>
</tr>
</tbody>
</table>
</div>

Puerta cerrada: contacto cerrado, GPIO a 0. Sin tensión externa en el reed.

## ntfy

App ntfy, tema **largo y secreto**, p. ej. `NTFY_URL=https://ntfy.sh/puerta-casa-8f3k2q`.

## Código

Descarga: [porte_reed_notification.py](/code/raspberry-pi/porte_reed_notification.py)

Usa `gpiozero.Button` con `pull_up=True`, `bounce_time=0.1`, MQTT discovery para `device_class: door`.

## Home Assistant

Broker Mosquitto + integración MQTT; usuario dedicado para el Pi.

Automatización útil: aviso solo si la puerta **permanece** abierta 5 min (menos ruido que avisar en cada paso).

## systemd

Servicio `porte-reed.service` con `NTFY_URL` y opcionalmente `MQTT_HOST`.

Más: [puerta garaje ESP32](/es/domotica/puerta-garaje-smartphone-esp32-esphome/), [PIR y luces](/es/domotica/raspberry-pi-sensor-movimiento-luces/).

[Todas las guías](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Our conclusion</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Reed contact on Pi with ntfy is a cheap local alert; add MQTT for Home Assistant state.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">FAQ</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Is ntfy free?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Yes with mobile apps.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Zigbee instead?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>If you cannot wire to the Pi.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Which GPIO?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>See tutorial pin choice.</p></div></details></div></section>
