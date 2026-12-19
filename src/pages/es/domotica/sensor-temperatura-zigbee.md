---
layout: ../../../layouts/EsPost.astro
title: "Sensor temperatura Zigbee Home Assistant: comparativa 2026"
description: "SNZB-02D, Aqara T1 y más: precisión, pilas y emparejado ZHA. Tabla comparativa y automatizaciones de calefacción."
updated: "2 de noviembre de 2026"
shareTitle: "Sensor temperatura Zigbee — comparativa compra"
shareDescription: "Elige SNZB-02D con pantalla o Aqara T1; tabla, ubicación y FAQ para Home Assistant."
heroImage: "/images/products/sonoff-snzb-02d.webp"
faqSchema:
  - question: "¿Cuántos sensores Zigbee para 100 m²?"
    answer: "Cuatro o cinco en las habitaciones calefactadas principales; no hace falta en WC ni trasteros."
  - question: "¿Zigbee o sensor ESP32 casero?"
    answer: "Zigbee usa pilas y se empareja en minutos con ZHA; ESP32 es más barato pero va con cable USB y YAML ESPHome."
  - question: "¿±0,5 °C basta para la calefacción?"
    answer: "Sí para un umbral de confort (p. ej. 19 °C). Para habitación de bebé o comparar estancias, mejor ±0,2 °C (SNZB-02D)."
---

<nav class="breadcrumb" aria-label="Miga de pan"><a href="/es/domotica/">Domótica</a> · Sensor temperatura Zigbee</nav>

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>Sensor Zigbee temperatura/humedad: nuestro favorito es el SONOFF SNZB-02D (LCD, ~2 años de pila); Aqara T1 si quieres presión o e-ink; Tuya TS0201 si buscas el precio mínimo sin pantalla.</p>
</div><div class="ans-i"><img src="/images/products/sonoff-snzb-02d.webp" alt="SONOFF SNZB-02D con pantalla LCD" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Puntos a comprobar antes de comprar</h2>
<p class="gt-section-intro">Antes de pedir sensores o montar automatizaciones de calefacción, estos tres checks evitan sorpresas.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">Coordinador Zigbee</h3><p class="gt-point__text">Dongle USB con <strong>ZHA</strong> o <strong>Zigbee2MQTT</strong> ya activo en Home Assistant.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Ubicación</h3><p class="gt-point__text">Altura de pecho, lejos de radiador, sol directo y cocina activa.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Pila</h3><p class="gt-point__text">CR2450 o CR2032 — conviene tener repuesto (cambio anual o bianual).</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Nuestra elección en un vistazo</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">SNZB-02D</h3></div>
<div class="cmp-body">
<a href="/go/az-es-41a9d730f0/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-snzb-02d.webp" alt="SONOFF SNZB-02D" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Pantalla LCD temperatura y humedad</li><li>Precisión anunciada ±0,2 °C</li><li>Compatible ZHA y Zigbee2MQTT</li></ul><p><strong>−</strong></p><ul><li>Requiere coordinador Zigbee</li><li>No mide CO₂</li></ul><p><strong>Principal inconveniente:</strong> Sin coordinador Zigbee integrado: hay que comprar el dongle por separado si aún no lo tienes.</p></div>
</div>
<div class="cmp-foot"><span class="price sm"><b>~25–35 €</b></span><span class="when">Consultado el 19 de diciembre de 2026</span><a class="cta v" href="/go/az-es-41a9d730f0/" rel="sponsored nofollow noopener" target="_blank">Ver en Amazon</a></div>
</article></div></div>
</section>

> **Respuesta rápida (noviembre 2026)** — Para la mayoría de hogares con **Home Assistant**, el **SONOFF SNZB-02D** equilibra **pantalla LCD**, precisión **±0,2 °C** y **~2 años** de pila CR2450. Si priorizas diseño o **HomeKit**, mira **Aqara T1**. Necesitas un **coordinador Zigbee** (dongle USB) con **ZHA** o **Zigbee2MQTT**.

Un **sensor de temperatura Zigbee** (red mesh 2,4 GHz de bajo consumo) vigila cada habitación, automatiza calefacción y avisa si el aire está seco. Esta guía forma parte del hub [domótica para empezar](/es/domotica/como-empezar/) y complementa [Zigbee2MQTT o ZHA](/es/domotica/zigbee2mqtt-o-zha-home-assistant/).

![Sensor SONOFF SNZB-02D con pantalla](/images/products/sonoff-snzb-02d.webp)

*Foto producto : el SNZB-02D muestra temperatura y humedad sin abrir la app.*

## Nuestra elección: SONOFF SNZB-02D

- **Pantalla LCD** integrada  
- Precisión **±0,2 °C**, humedad ±2 % HR  
- Autonomía **~2 años** (CR2450)  
- Historial min/max 24 h en pantalla  
- Compatible **ZHA** (integración nativa) y **Zigbee2MQTT**

**Verificar precio:** [SONOFF SNZB-02D en Amazon.es](https://www.amazon.es/dp/B0BYZP8NK2?tag=roboteducat07-21) · [Pack de 2](https://www.amazon.es/dp/B0BZCV658S?tag=roboteducat07-21)

## Tabla comparativa

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Modelo</th>
<th scope="col">Medidas</th>
<th scope="col">Pantalla</th>
<th scope="col">Precisión</th>
<th scope="col">Autonomía</th>
<th scope="col">Pila</th>
<th scope="col">¿Para quién?</th>
</tr></thead><tbody>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>SONOFF SNZB-02D</strong></span></td>
<td data-label="Medidas"><span class="td-val">T, HR</span></td>
<td data-label="Pantalla"><span class="td-val">LCD</span></td>
<td data-label="Precisión"><span class="td-val">±0,2 °C</span></td>
<td data-label="Autonomía"><span class="td-val">2 años</span></td>
<td data-label="Pila"><span class="td-val">CR2450</span></td>
<td data-label="¿Para quién?"><span class="td-val"><strong>Mejor equilibrio</strong></span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>Aqara T1</strong></span></td>
<td data-label="Medidas"><span class="td-val">T, HR, presión</span></td>
<td data-label="Pantalla"><span class="td-val">e-ink</span></td>
<td data-label="Precisión"><span class="td-val">±0,3 °C</span></td>
<td data-label="Autonomía"><span class="td-val">1–2 años</span></td>
<td data-label="Pila"><span class="td-val">CR2032</span></td>
<td data-label="¿Para quién?"><span class="td-val">diseño, HomeKit</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>SONOFF SNZB-02P</strong></span></td>
<td data-label="Medidas"><span class="td-val">T, HR</span></td>
<td data-label="Pantalla"><span class="td-val">—</span></td>
<td data-label="Precisión"><span class="td-val">±0,4 °C</span></td>
<td data-label="Autonomía"><span class="td-val">1,5 años</span></td>
<td data-label="Pila"><span class="td-val">CR2477</span></td>
<td data-label="¿Para quién?"><span class="td-val">sin pantalla, ahorro</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>Tuya TS0201</strong></span></td>
<td data-label="Medidas"><span class="td-val">T, HR</span></td>
<td data-label="Pantalla"><span class="td-val">—</span></td>
<td data-label="Precisión"><span class="td-val">±0,5 °C</span></td>
<td data-label="Autonomía"><span class="td-val">1 año</span></td>
<td data-label="Pila"><span class="td-val">2×AAA</span></td>
<td data-label="¿Para quién?"><span class="td-val">mínimo precio</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>Aqara FP2</strong></span></td>
<td data-label="Medidas"><span class="td-val">T, HR, presencia mmWave</span></td>
<td data-label="Pantalla"><span class="td-val">—</span></td>
<td data-label="Precisión"><span class="td-val">±0,5 °C</span></td>
<td data-label="Autonomía"><span class="td-val">USB</span></td>
<td data-label="Pila"><span class="td-val">sectores</span></td>
<td data-label="¿Para quién?"><span class="td-val">presencia principal</span></td>
</tr>
</tbody>
</table>
</div>

*Precios: comprobar en tienda.*

## Cómo elegir

**¿Pantalla?** SNZB-02D o Aqara T1 si quieres leer sin móvil.  
**¿Precisión calefacción/bebé?** SNZB-02D (±0,2 °C). Para automatizar «si &lt;19 °C», ±0,5 °C también vale.  
**¿Cuántos sensores?** Estudio 30 m²: 1; 50 m²: 2; 80 m²: 3; 100 m²: 4–5 (no hace falta en WC o pasillo).

## Ubicación

✅ Centro de habitación, 1,2–1,8 m, a la sombra  
❌ Junto a ventana, radiador, cocina activa, baño muy húmedo

**Alcance Zigbee**: 10–15 m interior; más lejos, añade [enchufes repetidores](/es/domotica/enchufes-inteligentes/) o [dongle](/es/domotica/mejor-dongle-zigbee-home-assistant/).

<aside class="article-callout" role="note">
<p><strong>Temperatura falsa</strong></p>
<p>Si el sensor toca radiador, ventana al sol o extractor de cocina, la lectura puede ir <strong>3–5 °C por encima</strong> y encender calefacción de más — reubica antes de afinar automatizaciones.</p>
</aside>

## Emparejar con ZHA (paso a paso)

1. **Ajustes → Dispositivos y servicios → Zigbee (ZHA) → Añadir dispositivo**  
2. Quita lengüeta de la pila, pulsa botón **5 s** hasta parpadeo  
3. Renombra entidades (`sensor.temperatura_salon`) y asigna habitación  
4. Comprueba **batería** y **temperatura** en Registro durante 24 h  

Calibración opcional con **sensor plantilla** si hay &gt;1 °C de desviación respecto a un termómetro de referencia.

## Automatizaciones (ejemplos)

**Calefacción &lt;19 °C** (6:00–22:00): automatización `numeric_state` + `switch.turn_on` en enchufe del radiador.

**Alerta habitación bebé** &lt;17 °C o &gt;24 °C: `notify.mobile_app`.

**Humedad &gt;70 %** 1 h: aviso riesgo moho (trastero, sótano).

**Gráfico 7 días** en Lovelace: tarjeta `history-graph` con varias entidades.

## Problemas habituales

- No empareja: pila nueva, &lt;3 m del dongle, reset 10 s.  
- Lectura errónea: sol directo o junto a radiador.  
- Batería corta: Duracell/Energizer, OTA firmware vía ZHA.  
- Humedad 99 %: condensación; secar sensor, evitar &gt;80 % HR permanente.

## Temperaturas orientativas (España, confort)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Habitación</th>
<th scope="col">Día</th>
<th scope="col">Noche</th>
</tr></thead><tbody>
<tr>
<td data-label="Habitación"><span class="td-val">Salón</span></td>
<td data-label="Día"><span class="td-val">19–21 °C</span></td>
<td data-label="Noche"><span class="td-val">18–19 °C</span></td>
</tr>
<tr>
<td data-label="Habitación"><span class="td-val">Dormitorio</span></td>
<td data-label="Día"><span class="td-val">18–20 °C</span></td>
<td data-label="Noche"><span class="td-val">16–18 °C</span></td>
</tr>
<tr>
<td data-label="Habitación"><span class="td-val">Bebé</span></td>
<td data-label="Día"><span class="td-val">18–20 °C</span></td>
<td data-label="Noche"><span class="td-val">18–19 °C</span></td>
</tr>
<tr>
<td data-label="Habitación"><span class="td-val">Baño (uso)</span></td>
<td data-label="Día"><span class="td-val">22–24 °C</span></td>
<td data-label="Noche"><span class="td-val">—</span></td>
</tr>
</tbody>
</table>
</div>

Humedad confort **40–60 % RH** (OMS).

## FAQ

**¿Basta ±0,5 °C para calefacción?** Sí para confort general ; usa ±0,2 °C si comparas habitaciones o vigilas un bebé.

**¿CO2 con esto?** No; hace falta sensor CO2 ([SCD41 Pi](/es/domotica/raspberry-pi-co2-scd41-home-assistant/) o [proyectos ESP32](/es/domotica/proyectos-esp32-domotica/)).

**¿Exterior?** IP20 ; usa carcasa estanca o ESP32 DIY.

**¿Zigbee vs ESP32 DIY?** Zigbee: pilas, plug-and-play. ESP32: USB, más barato ([tuto ESPHome](/es/domotica/esp32-esphome-sensor-temperatura/)).

## Más lectura

- [Zigbee2MQTT o ZHA](/es/domotica/zigbee2mqtt-o-zha-home-assistant/)  
- [Enchufes inteligentes](/es/domotica/enchufes-inteligentes/)  
- [Instalar Home Assistant](/es/domotica/instalar-home-assistant-raspberry-pi-5/)  
- [PIR Raspberry Pi](/es/domotica/raspberry-pi-sensor-movimiento-luces/)  
- [Protocolos domótica](/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/)

*Enlaces Amazon.es tag roboteducat07-21. Selección documental, noviembre 2026.*

[Todas las guías](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>Para la mayoría de hogares: <strong>SONOFF SNZB-02D</strong> (pantalla y precisión). <strong>Aqara T1</strong> si quieres presión atmosférica o e-ink.</p></div></article></div>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Cuántos sensores para 100 m²?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Cuatro o cinco habitaciones calefactadas; no hace falta en pasillos ni aseos.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Zigbee o ESP32 casero?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Zigbee = pilas y emparejado rápido; ESP32 = USB y más trabajo de configuración.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Basta ±0,5 °C para la calefacción?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí para un termostato de confort; para un bebé o comparar estancias, mejor ±0,2 °C.</p></div></details>
</div>
</section>
