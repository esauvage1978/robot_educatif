---
layout: ../../../layouts/EsPost.astro
title: "Enchufes inteligentes para Home Assistant en España: guía 2026"
description: "Cómo elegir un enchufe inteligente para hogares en España (Schuko tipo F, 230 V): Zigbee, Wi-Fi o Matter, medición de consumo, marcado y configuración en Home Assistant."
heroImage: "/images/products/nous-a1z.webp"
updated: "24 de octubre de 2026"
---

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>En España (Schuko): <strong>Zigbee</strong> si ya tiene dongle y quiere repetidor en malla; <strong>Wi‑Fi/Matter</strong> para empezar sin central — compruebe medición en vatios y si la integración HA es local.</p>
</div><div class="ans-i"><img src="/images/products/nous-a1z.webp" alt="Enchufe inteligente Zigbee Schuko" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>


El enchufe inteligente es el primer aparato domótico más fácil de adoptar, pero también aquel en el que **el país importa más**. Un modelo para enchufes británicos (tipo G) o estadounidenses (tipo A/B) es el producto equivocado para una casa en España. Esta guía explica en qué fijarse.

## 1. Lo básico de la electricidad

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">España</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Enchufes</span></td>
<td data-label="España"><span class="td-val">Schuko tipo F; las clavijas planas europeas (tipo C) también encajan</span></td>
</tr>
<tr>
<td><span class="td-val">Tensión</span></td>
<td data-label="España"><span class="td-val">230 V, 50 Hz</span></td>
</tr>
<tr>
<td><span class="td-val">Carga</span></td>
<td data-label="España"><span class="td-val">la carga nominal del enchufe inteligente figura en el propio aparato: compruébala</span></td>
</tr>
<tr>
<td><span class="td-val">Marcado</span></td>
<td data-label="España"><span class="td-val">CE</span></td>
</tr>
</tbody>
</table>
</div>

**Comprueba siempre la carga nominal** del enchufe antes de conectar un calefactor o un hervidor, y evita encadenar varios enchufes uno detrás de otro.

## 2. ¿Zigbee, Wi-Fi o Matter?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Tipo</th>
<th scope="col">Ventajas</th>
<th scope="col">Inconvenientes</th>
<th scope="col">Elígelo si</th>
</tr></thead><tbody>
<tr>
<td data-label="Tipo"><span class="td-val"><strong>Zigbee</strong></span></td>
<td data-label="Ventajas"><span class="td-val">local, bajo consumo, hace de repetidor en la malla</span></td>
<td data-label="Inconvenientes"><span class="td-val">necesita un coordinador Zigbee</span></td>
<td data-label="Elígelo si"><span class="td-val">usas Home Assistant con un <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">dongle Zigbee</a></span></td>
</tr>
<tr>
<td data-label="Tipo"><span class="td-val"><strong>Wi-Fi</strong></span></td>
<td data-label="Ventajas"><span class="td-val">sin central, configuración rápida con la app</span></td>
<td data-label="Inconvenientes"><span class="td-val">carga la red Wi-Fi, a menudo depende de la nube</span></td>
<td data-label="Elígelo si"><span class="td-val">estás empezando</span></td>
</tr>
<tr>
<td data-label="Tipo"><span class="td-val"><strong>Matter (sobre Wi-Fi o Thread)</strong></span></td>
<td data-label="Ventajas"><span class="td-val">funciona con Apple Casa, Google Home, Alexa, SmartThings y Home Assistant</span></td>
<td data-label="Inconvenientes"><span class="td-val">revisa el logo Matter y la versión en la caja</span></td>
<td data-label="Elígelo si"><span class="td-val">no quieres atarte a un fabricante</span></td>
</tr>
</tbody>
</table>
</div>

## 3. Qué mirar en la ficha técnica

- **Medición de consumo** (W, kWh): útil para detectar consumos en espera y para avisarte cuando termina la lavadora.
- **Carga nominal**: en los modelos Schuko suele ser de 16 A, pero comprueba siempre el dato del fabricante.
- **Control local**: ¿funciona sin la nube del fabricante? Shelly, la mayoría de los enchufes Zigbee y los enchufes Matter lo permiten.
- **Botón y LED en el aparato**: prácticos para las visitas; comprueba si el LED se puede apagar en el dormitorio.

## 4. Ejemplo: los enchufes Shelly

Shelly vende sus enchufes en **versiones por país** (europea Schuko, UK, EE. UU.), con Wi-Fi, control local e integración con Home Assistant. Elige tu versión en la [Shelly Plug S Gen3](https://www.shelly.com/es/products/shelly-plug-s-gen3). Para la iluminación cableada en la instalación, el relé [Shelly 1 Gen4](https://www.shelly.com/es/products/shelly-1-gen4) admite **110–240 V AC** y conmuta hasta **16 A a 240 V** ([Shelly Knowledge Base](https://kb.shelly.cloud/knowledge-base/shelly-1-gen4)). Se instala detrás de un interruptor, y es un trabajo para un instalador autorizado: comparativa completa en [Shelly Gen4: qué módulo elegir](/es/shelly-gen4-que-modulo-elegir/).

## 5. Añadir un enchufe a Home Assistant

1. **Enchufe Zigbee**: en Home Assistant abre la integración ZHA o Zigbee2MQTT, elige *Añadir dispositivo* y mantén pulsado el botón del enchufe hasta que el LED parpadee.
2. **Enchufe Wi-Fi**: conéctalo a la red con la app del fabricante y añade después la integración correspondiente (Shelly se detecta automáticamente en la red local).
3. **Enchufe Matter**: escanea el código QR Matter con la app Home Assistant Companion.

## 6. Dos automatizaciones útiles

- **Lavadora terminada**: cuando la potencia se queda por debajo de unos pocos vatios durante dos minutos, envía una notificación al móvil.
- **Apagar el modo espera por la noche**: apaga el rincón de la tele a medianoche y vuelve a encenderlo a las 7.

¿Estás empezando de cero? Lee [Domótica para principiantes](/es/domotica/como-empezar/).

[Todas las guías de domótica](/es/domotica/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Confirme <strong>tipo F Schuko</strong>, <strong>16 A</strong> reales en ficha y entidad de potencia en HA antes de automatizar calefactor o lavadora.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Zigbee o Wi‑Fi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Zigbee: malla y local con coordinador. Wi‑Fi: más rápido de emparejar, a menudo más nube.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Medición de consumo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Busque entidades de potencia (W) y energía (kWh); sin ellas no detectará «lavadora terminada».</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Dejar el enchufe siempre encendido?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí en Zigbee: hace de repetidor. No corte corriente al NAS ni al router con un enchufe «inteligente».</p></div></details></div></section>
