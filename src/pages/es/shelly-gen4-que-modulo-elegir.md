---
layout: ../../layouts/EsPost.astro
title: "Shelly Gen4: qué módulo elegir para domótica (1, 1PM, 2PM, i4, 1L)"
description: "Comparativa de los módulos Shelly Gen4 empotrables: carga máxima, medición de consumo, neutro, Wi-Fi, Zigbee y Matter. Datos oficiales de Shelly y consejos para Home Assistant."
heroImage: "/images/models/shelly-plus-1pm.webp"
updated: "23 de octubre de 2026"
schemaUpdated: "2026-10-23"
faqSchema:
  - question: "¿Qué Shelly Gen4 para una luz con neutro en caja?"
    answer: "Shelly 1 Gen4 para conmutar; Shelly 1PM Gen4 si también quieres medir consumo (termo, lavadora)."
  - question: "¿Qué modelo sin cable de neutro?"
    answer: "Shelly 1L Gen4 con bypass incluido, máximo 200 W."
  - question: "¿Shelly i4 Gen4 conmuta una carga?"
    answer: "No: son cuatro entradas para pulsadores o escenas en Home Assistant, sin relé de potencia."
---

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="respuesta-en-30-segundos">La respuesta en 30 segundos</h2>
<p><strong>Shelly 1PM Gen4</strong> para luz o carga con <strong>medición</strong>; <strong>2PM</strong> para persiana o dos circuitos; <strong>1L</strong> si la caja no tiene <strong>neutro</strong>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/models/shelly-plus-1pm.webp" alt="Módulo Shelly 1PM" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="comprobar-antes">Qué comprobar</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Neutro en caja</h3><p>Sin neutro → <strong>1L Gen4</strong> con bypass LED.</p></div>
<div class="gt-point"><h3>Consumo</h3><p>Termo o lavadora → <strong>1PM</strong> o <strong>2PM</strong> con límites de amperios del fabricante.</p></div>
<div class="gt-point"><h3>Home Assistant</h3><p>Wi‑Fi, Zigbee o Matter — comprueba [Green vs Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/).</p></div>
</div>
</section>
Los módulos **Shelly Gen4** se instalan detrás de un interruptor o enchufe existente y convierten en «inteligentes» luces, persianas o aparatos sin cambiar los mecanismos. Todos los modelos de esta página admiten **Wi-Fi, Bluetooth, Zigbee 3.0 y Matter** y funcionan con la app de Shelly, Home Assistant, Google Home, Alexa y SmartThings. No los hemos probado: los datos proceden de la [base de conocimiento oficial de Shelly](https://kb.shelly.cloud/knowledge-base/) y de la [tienda Shelly España](https://www.shelly.com/es/products/shelly-1-gen4), consultadas el 23 de octubre de 2026.

<aside class="article-callout" role="note"><p><strong>Seguridad</strong></p><p>Estos módulos se conectan a la red de 230 V. La instalación en la caja de mecanismos debe hacerla un instalador electricista autorizado, conforme al REBT.</p></aside>

## 1. Tabla comparativa (datos del fabricante)

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Shelly 1 Gen4</th>
<th scope="col">Shelly 1PM Gen4</th>
<th scope="col">Shelly 2PM Gen4</th>
<th scope="col">Shelly i4 Gen4</th>
<th scope="col">Shelly 1L Gen4</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">Uso típico</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">relé de contacto libre de potencial (luces, puertas, caldera)</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">relé con medición de consumo</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">2 canales o persiana, con medición</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">4 entradas para pulsadores/escenas (sin relé)</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">luces sin neutro</span></td>
</tr>
<tr>
<td><span class="td-val">Corriente / potencia máx.</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">16 A a 240 V~</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">16 A a 240 V~</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">10 A por canal, 16 A en total</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">—</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">200 W</span></td>
</tr>
<tr>
<td><span class="td-val">Medición de consumo</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">no</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sí (tensión, corriente)</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sí</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">no</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">no</span></td>
</tr>
<tr>
<td><span class="td-val">Necesita neutro</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">sí</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sí</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sí</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">sí</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">no (Shelly Bypass incluido, necesario con LED)</span></td>
</tr>
<tr>
<td><span class="td-val">Alimentación</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">110–240 V~, 24–48 V⎓, 12 V⎓</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">110–240 V~, 24–30 V⎓</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">110–240 V~, 24 V⎓</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">110–240 V~</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">220–240 V~</span></td>
</tr>
<tr>
<td><span class="td-val">Medidas (al×an×prof)</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">37×42×16 mm</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">37×42×15 mm</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">41×42×16 mm</span></td>
</tr>
<tr>
<td><span class="td-val">Wi-Fi</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">802.11 b/g/n/ax</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">802.11 b/g/n</span></td>
</tr>
<tr>
<td><span class="td-val">Zigbee 3.0 / Matter</span></td>
<td data-label="Shelly 1 Gen4"><span class="td-val">sí / sí</span></td>
<td data-label="Shelly 1PM Gen4"><span class="td-val">sí / sí</span></td>
<td data-label="Shelly 2PM Gen4"><span class="td-val">sí / sí</span></td>
<td data-label="Shelly i4 Gen4"><span class="td-val">sí / sí</span></td>
<td data-label="Shelly 1L Gen4"><span class="td-val">sí / sí</span></td>
</tr>
</tbody>
</table>
</div>

Fuentes: fichas KB [Shelly 1 Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1-gen4), [1PM Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1pm-gen4), [2PM Gen4](https://kb.shelly.cloud/knowledge-base/shelly-2pm-gen4), [i4 Gen4](https://kb.shelly.cloud/knowledge-base/shelly-i4-gen4), [1L Gen4](https://kb.shelly.cloud/knowledge-base/shelly-1l-gen4). Protección previa exigida por el fabricante: magnetotérmico curva B o C, máx. 16 A (10 A para el 1L).

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v"><div class="brand"><b>Shelly</b> · 1PM Gen4</div><div><h3 class="pname">Relé + medición</h3></div>
<div class="cmp-body"><img src="/images/models/shelly-plus-1pm.webp" alt="Shelly 1PM" width="300" height="300" loading="lazy" decoding="async" data-nozoom></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/es/products/shelly-1pm-gen4" target="_blank" rel="noopener noreferrer"><span>Tienda Shelly</span></a></div><p class="when">enlace oficial Shelly</p></article>
<article class="cmp-c"><div class="brand"><b>Shelly</b> · 2PM Gen4</div><div><h3 class="pname">Persiana / 2 canales</h3></div>
<div class="cmp-body"><img src="/images/models/shelly-plus-2pm.webp" alt="Shelly 2PM" width="300" height="300" loading="lazy" decoding="async" data-nozoom></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/es/products/shelly-2pm-gen4" target="_blank" rel="noopener noreferrer"><span>Tienda Shelly</span></a></div><p class="when">enlace oficial Shelly</p></article>
</div></div>


**Trampa frecuente:** comprar por precio rebajado sin comprobar la referencia exacta en la ficha Amazon.es del `/go/` del día — modelo, pilas incluidas y compatibilidad con el software que ya usáis.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<div class="rx"><div class="cmp rx-one"><article class="cmp-c v"><div class="brand"><b>Shelly</b> · 1PM Gen4</div>
<div><span class="pname">El más versátil con medición</span></div>
<div class="cmp-foot"><a class="cta v" href="https://www.shelly.com/es/products/shelly-1pm-gen4" target="_blank" rel="noopener noreferrer"><span>Shelly 1PM Gen4</span></a></div>
<p class="when">compra oficial · coordinador Zigbee: <a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener">Sonoff ZBDongle‑E</a></p>
</article></div></div></section>

## 2. ¿Cuál elegir?

- **Encender una luz o mandar una puerta/caldera** (contacto libre): **Shelly 1 Gen4**.
- **Lo mismo, pero viendo el consumo** (termo, lavadora, radiador): **Shelly 1PM Gen4**.
- **Dos puntos de luz o una persiana**: **Shelly 2PM Gen4** (ojo al límite de 10 A por canal).
- **Pulsadores que lanzan escenas** en Home Assistant, sin conmutar una carga: **Shelly i4 Gen4**.
- **Caja sin cable de neutro** (habitual en instalaciones antiguas): **Shelly 1L Gen4**, con el Bypass incluido para bombillas LED, y como máximo 200 W.

## 3. Con Home Assistant

Los Gen4 se integran en local con la integración Shelly de Home Assistant por Wi-Fi, o se pueden añadir como dispositivos Zigbee o Matter. Por Wi-Fi también se aprovechan los scripts y el MQTT integrados (según la KB). Para elegir el equipo de Home Assistant, lee nuestra comparativa [Raspberry Pi 3 vs 4 vs 5](/es/raspberry-pi-3-vs-4-vs-5/) y la guía para [instalar Home Assistant en una Raspberry Pi 5](/es/domotica/instalar-home-assistant-raspberry-pi-5/). Si un módulo no responde después del cableado, el [repertorio de códigos de error Shelly, Zigbee y Home Assistant](/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/) indica la comprobación. Para una carga en un enchufe, sin abrir la pared, empieza por los [enchufes inteligentes](/es/domotica/enchufes-inteligentes/).

## 4. Dónde comprar

Todos los modelos se venden en la tienda oficial Shelly España, que el 23 de octubre de 2026 los mostraba disponibles: [Shelly 1 Gen4](https://www.shelly.com/es/products/shelly-1-gen4), [Shelly 1PM Gen4](https://www.shelly.com/es/products/shelly-1pm-gen4), [Shelly 2PM Gen4](https://www.shelly.com/es/products/shelly-2pm-gen4), [Shelly i4 Gen4](https://www.shelly.com/es/products/shelly-i4-gen4), [Shelly 1L Gen4](https://www.shelly.com/es/products/shelly-1l-gen4) (enlaces de afiliación). Los precios cambian: consulta el precio en la web en el momento de comprar.

**En resumen:** 1 Gen4 para mandar, 1PM Gen4 para mandar y medir, 2PM para dos canales o persianas, i4 para pulsadores, 1L si no hay neutro.

<h2 id="faq">Preguntas frecuentes</h2>

### ¿Puedo usar solo Zigbee sin Wi‑Fi?
Sí: los Gen4 exponen Zigbee 3.0 y Matter; en Home Assistant añádelos como Zigbee o vía integración Shelly Wi‑Fi.

### ¿2PM Gen4 para una persiana?
Sí, respetando el límite de **10 A por canal** y la protección indicada por el fabricante.

### ¿Hace falta instalador?
Para **230 V** en caja de mecanismos, sí — conforme al REBT.
