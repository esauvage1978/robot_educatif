---
layout: ../../../layouts/EsPost.astro
title: "Zigbee2MQTT o ZHA: cuál elegir para Home Assistant"
description: "ZHA o Zigbee2MQTT en Home Assistant: diferencias, instalación paso a paso, dongles compatibles y errores habituales."
updated: "19 de diciembre de 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/home-assistant-zigbee2mqtt-ou-zha.webp"
faqSchema:
  - question: "¿ZHA o Zigbee2MQTT para principiantes?"
    answer: "La mayoría empieza con ZHA — integrado en Home Assistant, sin broker MQTT."
  - question: "¿ZHA y Zigbee2MQTT en el mismo dongle?"
    answer: "No. Un coordinador, un stack."
  - question: "¿Qué dongle SONOFF en Amazon.es?"
    answer: "ZBDongle-E — enlace /go/, ember vs zstack según modelo."
---



Algunos enlaces son de afiliado. Podemos percibir comisión sin coste extra.

<nav class="breadcrumb" aria-label="Miga de pan"><a href="/es/domotica/">Domótica</a> · Zigbee2MQTT vs ZHA</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p><strong>Por defecto:</strong> <strong>ZHA</strong> en Home Assistant. <strong>MQTT avanzado:</strong> <strong>Zigbee2MQTT</strong> con Mosquitto. <strong>Nunca</strong> los dos en el mismo coordinador USB.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-zigbee2mqtt-ou-zha.webp" alt="Dongle Zigbee y Home Assistant" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Antes de elegir stack</h2>
<ul>
<li><strong>Un dongle, un stack.</strong></li>
<li><strong>MQTT:</strong> Zigbee2MQTT implica broker.</li>
<li><strong>Dispositivos:</strong> busca tu modelo en las listas.</li>
<li><strong>USB:</strong> cable extensor lejos del Wi-Fi.</li>
<li><strong>Dongle:</strong> <a href="/go/az-es-a772e10f6e/">SONOFF ZBDongle-E</a> — relevé 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Coordinador de un vistazo</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA y Zigbee2MQTT</li><li>Antena externa</li></ul><p><strong>−</strong></p><ul><li>Emparejar firmware ember/zstack</li></ul><p><strong>Principal inconveniente: </strong> Driver incorrecto = frustración.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>Precio del día</b></span><span class="when">Relevé 19/12/2026</span><a class="cta v" href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article></div></div>
</section>

Has conectado un **dongle Zigbee** al Raspberry Pi o al Home Assistant Green y Home Assistant ofrece **ZHA** o **Zigbee2MQTT**. Ambos hablan con tus sensores, enchufes y bombillas Zigbee, pero de forma distinta. Guía basada en documentación oficial de [ZHA](https://www.home-assistant.io/integrations/zha/) y [Zigbee2MQTT](https://www.zigbee2mqtt.io/guide/getting-started/) (octubre 2026). Sin cifras de alcance inventadas.

## Respuesta corta

- **¿Empiezas y quieres rapidez?** **ZHA**. Integración incluida: sin MQTT extra, todo en la interfaz habitual.
- **¿Bricolaje, dispositivos raros o datos fuera de HA?** **Zigbee2MQTT**. Corre aparte, publica en MQTT, interfaz web detallada.
- **Solo uno a la vez por dongle.** Un coordinador, un software.

## Esquema

ZHA:          sensor → dongle → Home Assistant (ZHA)
Zigbee2MQTT:  sensor → dongle → Z2M → Mosquitto → Home Assistant

## Tabla comparativa

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col"><strong>ZHA</strong></th>
<th scope="col"><strong>Zigbee2MQTT</strong></th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Dónde corre</span></td>
<td data-label="**ZHA**"><span class="td-val">Integrado en HA</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">App/complemento aparte</span></td>
</tr>
<tr>
<td><span class="td-val">MQTT</span></td>
<td data-label="**ZHA**"><span class="td-val">No hace falta</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Obligatorio (Mosquitto)</span></td>
</tr>
<tr>
<td><span class="td-val">Instalación</span></td>
<td data-label="**ZHA**"><span class="td-val">Pocos clics</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Mosquitto + repo + app Z2M</span></td>
</tr>
<tr>
<td><span class="td-val">Interfaz</span></td>
<td data-label="**ZHA**"><span class="td-val">Ajustes de HA</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Web propia</span></td>
</tr>
<tr>
<td><span class="td-val">Claves (familia chip)</span></td>
<td data-label="**ZHA**"><span class="td-val">Silicon Labs, TI, deCONZ, ZiGate</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">TI y Silicon Labs recomendados</span></td>
</tr>
<tr>
<td><span class="td-val">Dispositivos raros</span></td>
<td data-label="**ZHA**"><span class="td-val">«Quirks»</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">«Converters»</span></td>
</tr>
<tr>
<td><span class="td-val">OTA</span></td>
<td data-label="**ZHA**"><span class="td-val">Lista limitada</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Depósito comunitario</span></td>
</tr>
<tr>
<td><span class="td-val">Fuera de HA</span></td>
<td data-label="**ZHA**"><span class="td-val">No</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Cualquier cliente MQTT</span></td>
</tr>
<tr>
<td><span class="td-val">Hardware mínimo</span></td>
<td data-label="**ZHA**"><span class="td-val">El de HA</span></td>
<td data-label="**Zigbee2MQTT**"><span class="td-val">Pi 4 recomendado (Pi 3 inestable)</span></td>
</tr>
</tbody>
</table>
</div>

## ZHA: ventajas y límites

**Ventajas**: nada más que instalar; detección automática de muchos dongles; copias de red y migración entre claves (Silicon Labs, TI, ConBee) sin reemparejar; mapa en *Ajustes → Conectividad → Zigbee*.

**Límites**: dispositivos no estándar pueden quedar a medias hasta tener quirk; sensores solo visibles en HA.

## Zigbee2MQTT: ventajas y límites

**Ventajas**: web completa; [lista de dispositivos](https://www.zigbee2mqtt.io/supported-devices/) para comprobar antes de comprar; MQTT usable desde Node-RED o scripts Python ([tutoriales Pi](/es/domotica/raspberry-pi-sensor-puerta-notificacion/)).

**Límites**: Mosquitto + Z2M que mantener; más exigente en CPU.

## Dongles

**SONOFF ZBDongle-E** (EFR32MG21) funciona en ambos. **Home Assistant Connect ZBT-2** (MG24) es oficial; Zigbee o Thread. Detalle: [mejor dongle Zigbee](/es/domotica/mejor-dongle-zigbee-home-assistant/).

El precio del ZBDongle-E se lee en la ficha del vendedor en España.

**Consejo Z2M**: extensión USB ~1 m para alejar el dongle del Pi y del USB 3.

## Instalar ZHA

1. Dongle en el Pi/Green (mejor con extensión USB).  
2. Si aparece descubierto: *Ajustes → Dispositivos y servicios → Configurar*.  
3. Si no: *Añadir integración → Zigbee Home Automation* y el puerto serie.  
4. *Conectividad → Zigbee → Añadir dispositivo* y reset del sensor según manual.

## Instalar Zigbee2MQTT (HA OS)

Si ZHA usa el dongle, **elimina ZHA** antes.

1. App **Mosquitto broker** e iniciar.  
2. Repositorio `https://github.com/zigbee2mqtt/hassio-zigbee2mqtt`.  
3. App **Zigbee2MQTT** (estable, no Edge) e iniciar.  
4. Asistente web: elige dongle, canal Wi-Fi cercano.  
5. Emparejar desde la web Z2M; entidades llegan por MQTT.

SONOFF ZBDongle-E, ejemplo config:

adapter: ember
port: /dev/serial/by-id/usb-…-if00-port0

## Cambiar de uno a otro

Migración sin reemparejar solo **entre claves dentro de ZHA**. Cambiar ZHA ↔ Z2M implica **reemparejar**. Copia de seguridad completa antes.

## Errores frecuentes

- Dongle «ocupado»: solo ZHA o Z2M (o deCONZ), no ambos.  
- Caídas de red: fija canal Wi-Fi del router; añade **repetidores** (enchufes Zigbee).  
- Cambiar canal Zigbee en ZHA: puede tardar hasta ~1 h en reajustarse.  
- En Linux contenedor: desinstalar `modemmanager` si roba el USB (doc ZHA).

## Perfil

- **Familia, 5–20 dispositivos comunes**: **ZHA**.  
- **Maker + MQTT/Python**: **Zigbee2MQTT**.  
- **Modelo concreto**: búscalo en listas de soporte de ambos antes de elegir.


**Trampa frecuente:** comprar por precio rebajado sin comprobar la referencia exacta en la ficha Amazon.es del `/go/` del día — modelo, pilas incluidas y compatibilidad con el software que ya usáis.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<p>Empieza con <strong>ZHA</strong> salvo que MQTT ya sea parte de tu hobby. Pasa a <strong>Zigbee2MQTT</strong> cuando necesites temas o dispositivos concretos — tras consultar las listas, no al azar.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Preguntas frecuentes</h2>
<details class="gt-fold gt-fold--faq"><summary>¿ZHA o Zigbee2MQTT para empezar?</summary><p><strong>ZHA</strong> integrado, sin broker.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Los dos en un dongle?</summary><p><strong>No.</strong> Un coordinador, un stack.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Dongle SONOFF Amazon.es?</summary><p><a href="/go/az-es-a772e10f6e/">ZBDongle-E</a> — <code>ember</code> vs <code>zstack</code>.</p></details>
</section>
