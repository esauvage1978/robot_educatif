---
layout: ../../../layouts/EsPost.astro
title: "Puerta de garaje con ESP32, ESPHome y Home Assistant"
description: "Tutorial seguro: relé en contacto seco en paralelo al pulsador, sensor reed y entidad cover. YAML ESPHome completo y precauciones de cableado incluidas."
updated: "24 de octubre de 2026"
faqSchema:
  - question: "¿Para quién es este tutorial?"
    answer: "Para quienes siguen Puerta de garaje con ESP32, ESPHome y Home Assistant paso a paso en Robot Éducatif."
  - question: "¿Instalar todo de golpe?"
    answer: "No: valide cada paso antes de continuar."
  - question: "¿Dónde pedir ayuda?"
    answer: "Revise los tutoriales enlazados o use el formulario al final."
heroImage: "/images/blog-thumbnails/domotique-hub.png"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>Puerta de garaje con ESP32, ESPHome y Home Assistant</strong> — Tutorial seguro: relé en contacto seco en paralelo al pulsador, sensor reed y entidad cover. YAML ESPHome completo y precauciones de cableado incluidas.</p>
</div><div class="ans-i"><img src="/images/blog-thumbnails/domotique-hub.png" alt="Puerta de garaje con ESP32, ESPHome y Home Assistant" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Puntos a comprobar antes de seguir</h2>
<ul>
<li>Lea los requisitos del tutorial</li>
<li>Pruebe una versión mínima antes del proyecto completo</li>
<li>Guarde una copia de sus archivos</li>
</ul>
</section>


Abrir el garaje desde el móvil y **saber si quedó abierto** es uno de los proyectos más útiles. Un **relé** en **paralelo al pulsador mural** imita un pulso corto. Un **sensor reed** indica cerrado/abierto y Home Assistant muestra una puerta de garaje en la app.

## Seguridad: leer antes

- Confirma en la **notice de la motorización** entrada «pulsador» / «contacto seco» / «paso a paso» (bornes baja tensión). Si no aparece, no continúes.
- **No toques 230 V** sin cualificación: corta alimentación antes de abrir la tapa. Solo bornes de baja tensión.
- Mantén **detección de obstáculos y fotocélulas**.
- Acceso remoto: Home Assistant Cloud o VPN; 2FA. No expongas HA a Internet sin protección.
- **Confirmación** en la app antes de accionar.
- Solo a distancia si **nadie puede quedar bajo la puerta**.

## Objetivo, tiempo y nivel

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Duración</th>
<th scope="col">Nivel</th>
<th scope="col">Presupuesto</th>
</tr></thead><tbody>
<tr>
<td data-label="Duración"><span class="td-val">2–3 h</span></td>
<td data-label="Nivel"><span class="td-val">intermedio</span></td>
<td data-label="Presupuesto"><span class="td-val">ESP32, relé y reed habituales en Amazon.es (tag roboteducat07-21)</span></td>
</tr>
</tbody>
</table>
</div>

## Material

- **ESP32 DevKit** ([buscar en Amazon.es](https://www.amazon.es/dp/B0B3Z7Z24M?tag=roboteducat07-21))
- **Relé 1 canal 3,3 V** en la entrada IN (Amazon.es)
- **Contacto reed** (Amazon.es)
- Fuente USB 5 V

## Cableado

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Elemento</th>
<th scope="col">Pin</th>
<th scope="col">Hacia</th>
</tr></thead><tbody>
<tr>
<td data-label="Elemento"><span class="td-val">Relé VCC</span></td>
<td data-label="Pin"><span class="td-val"></span></td>
<td data-label="Hacia"><span class="td-val">3V3 (o 5 V según módulo)</span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Relé GND</span></td>
<td data-label="Pin"><span class="td-val"></span></td>
<td data-label="Hacia"><span class="td-val">GND</span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Relé IN</span></td>
<td data-label="Pin"><span class="td-val"></span></td>
<td data-label="Hacia"><span class="td-val"><strong>GPIO26</strong></span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Relé COM/NO</span></td>
<td data-label="Pin"><span class="td-val">contacto seco</span></td>
<td data-label="Hacia"><span class="td-val">bornes pulsador motor</span></td>
</tr>
<tr>
<td data-label="Elemento"><span class="td-val">Reed</span></td>
<td data-label="Pin"><span class="td-val"></span></td>
<td data-label="Hacia"><span class="td-val"><strong>GPIO27</strong> y GND</span></td>
</tr>
</tbody>
</table>
</div>

Relé **en paralelo** al pulsador. Reed cerrado con puerta **completamente** cerrada.

## Código ESPHome

Descarga: [porte-garage.yaml](/code/esphome/porte-garage.yaml)

substitutions:
  nom: porte-garage
  gpio_relais: GPIO26
  gpio_reed: GPIO27
  duree_impulsion: 700ms

esphome:
  name: ${nom}
  friendly_name: Puerta garaje

esp32:
  board: esp32dev
  framework:
    type: esp-idf

api:
  encryption:
    key: !secret api_key

ota:
  - platform: esphome
    password: !secret ota_password

wifi:
  ssid: !secret wifi_ssid
  password: !secret wifi_password

binary_sensor:
  - platform: gpio
    id: reed_fermee
    name: "Puerta cerrada (sensor)"
    pin:
      number: ${gpio_reed}
      mode:
        input: true
        pullup: true
      inverted: true
    filters:
      - delayed_on_off: 200ms

switch:
  - platform: gpio
    id: relais
    pin: ${gpio_relais}
    restore_mode: ALWAYS_OFF
    internal: true
    on_turn_on:
      - delay: ${duree_impulsion}
      - switch.turn_off: relais

script:
  - id: impulsion
    mode: single
    then:
      - switch.turn_on: relais
      - delay: 2s

cover:
  - platform: template
    id: garage
    name: "Puerta garaje"
    device_class: garage
    lambda: |-
      return id(reed_fermee).state ? COVER_CLOSED : COVER_OPEN;
    open_action:
      - if:
          condition:
            binary_sensor.is_on: reed_fermee
          then:
            - script.execute: impulsion
    close_action:
      - if:
          condition:
            binary_sensor.is_off: reed_fermee
          then:
            - script.execute: impulsion
    stop_action:
      - script.execute: impulsion

Primer flash por USB; luego OTA. Ajusta `700ms` según manual (0,5–1 s).

## Home Assistant

Tarjeta con confirmación y alerta si lleva 15 min abierta (adapta `entity_id`).

Tras corte de luz el ESP32 reinicia solo; relé en reposo (`ALWAYS_OFF`).

## Truco del tutorial

`open_action` solo impulsa si el reed dice «cerrado» y `close_action` si «abierto», evitando cerrar por error con un solo botón.

Más: [sensor ESP32 ESPHome](/es/domotica/esp32-esphome-sensor-temperatura/), [proyectos ESP32](/es/domotica/proyectos-esp32-domotica/), [sensor de puerta en Raspberry Pi](/es/domotica/raspberry-pi-sensor-puerta-notificacion/).

## FAQ

### ¿Es seguro conectar un relé al motor?

Solo en paralelo al pulsador, en contacto seco, nunca a la alimentación del motor. Si dudas de los bornes, para y consulta a un profesional.

### ¿Para qué sirve el sensor reed?

Indica si la puerta está abierta o cerrada. Así la entidad `cover` no lanza un cierre si ya está cerrada, y puedes avisar si lleva mucho rato abierta.

### ¿El primer flasheo es por USB?

Sí. Luego las actualizaciones pueden ir por OTA. Ajusta el pulso (a menudo 0,5–1 s) según el manual del motor.

### ¿Qué ocurre tras un corte de luz?

El ESP32 reinicia solo y el relé debe quedar en reposo (`ALWAYS_OFF`), para no dar un impulso al volver la corriente.

### ¿Puedo abrirlo desde el móvil?

Sí, una vez la entidad está en Home Assistant: una tarjeta con confirmación evita pulsaciones accidentales. El mismo principio sirve en la app oficial.

[Todas las guías](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Siga los pasos en orden, pruebe cada cambio y use los enlaces de abajo para continuar.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Para quién es este tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Para quienes siguen Puerta de garaje con ESP32, ESPHome y Home Assistant paso a paso en Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Instalar todo de golpe?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No: valide cada paso antes de continuar.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Dónde pedir ayuda?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Revise los tutoriales enlazados o use el formulario al final.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Preguntas frecuentes</h2>
<div class="ac-grid">
<a href="/es/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domótica</h3></a>
<a href="/es/domotica/glosario-domotica/"><img src="/images/products/sonoff-zbdongle-e.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Glosario</h3></a>
<a href="/es/domotica/"><img src="/images/products/tapo-p110.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Empezar</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Siga el tema</h3><p>Tutoriales de robótica educativa, Python y domótica en Robot Éducatif.</p></aside>

