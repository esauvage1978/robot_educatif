---
layout: ../../../layouts/EsPost.astro
title: "Mejor dongle Zigbee para Home Assistant (2026): comparativa"
description: "¿SONOFF ZBDongle-E, Home Assistant Connect ZBT-2, SONOFF Dongle Lite MG21 o ConBee II? Chips, soporte de Thread y compatibilidad con ZHA y Zigbee2MQTT comparados."
heroImage: "/images/products/sonoff-zbdongle-e.webp"
updated: "24 de octubre de 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "¿Mejor dongle Zigbee para Home Assistant?"
    answer: "Para la mayoría, SONOFF ZBDongle-E. Si quieres Thread y soporte oficial, Home Assistant Connect ZBT-2."
  - question: "¿ZHA o Zigbee2MQTT?"
    answer: "ZHA va integrado en Home Assistant. Zigbee2MQTT da más detalle pero requiere broker MQTT."
  - question: "¿Por qué un alargador USB?"
    answer: "Aleja el dongle del PC y de puertos USB 3 que interfieren en 2,4 GHz."
---

Para controlar aparatos Zigbee desde **Home Assistant** necesitas un **coordinador Zigbee**: un dongle USB con un chip de radio. Zigbee emite **a 2,4 GHz en todo el mundo**, así que los mismos dongles funcionan en España; solo cambian las tiendas y el stock. La tabla recoge chips y funciones según las páginas de los fabricantes; no hemos medido el alcance, por eso no damos cifras de cobertura.

<p><strong>Enlaces de afiliación (Amazon.es):</strong> <a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E</a> · <a href="/go/az-es-1d08f94de0/" rel="sponsored nofollow noopener">Home Assistant Connect ZBT-2</a> · <a href="/go/az-es-4ba086bf6e/" rel="sponsored nofollow noopener">SONOFF Dongle Lite MG21</a>.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="respuesta-en-30-segundos">La respuesta en 30 segundos</h2>
<p>Para la mayoría: <strong>SONOFF ZBDongle-E</strong>. <strong>ZBT-2</strong> si quieres Thread y soporte oficial.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="comprobar-antes">Qué comprobar antes de comprar</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>ZHA o MQTT</h3><p><strong>ZHA</strong> integrado; <strong>Zigbee2MQTT</strong> con broker MQTT y lista de dispositivos muy amplia.</p></div>
<div class="gt-point"><h3>Alargador USB</h3><p>~1 m del PC y de puertos USB 3 para menos interferencias en 2,4 GHz.</p></div>
<div class="gt-point"><h3>Malla Zigbee</h3><p>Enchufes Zigbee en la red eléctrica como repetidores.</p></div>
</div>
</section>

<div class="article-toc" role="navigation" aria-label="TOC">
<p class="article-toc-title">Contenido</p><ul><li><a href="#tabla">Tabla</a></li><li><a href="#faq">FAQ</a></li></ul>
</div>

## 1. Tabla comparativa

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Modelo</th>
<th scope="col">Chip</th>
<th scope="col">Antena</th>
<th scope="col">Thread / Matter</th>
<th scope="col">ZHA</th>
<th scope="col">Zigbee2MQTT</th>
<th scope="col">Ideal para</th>
</tr></thead><tbody>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>SONOFF ZBDongle-E</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antena"><span class="td-val">externa</span></td>
<td data-label="Thread / Matter"><span class="td-val">no de serie (firmware Zigbee)</span></td>
<td data-label="ZHA"><span class="td-val">sí</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sí</span></td>
<td data-label="Ideal para"><span class="td-val">la mayoría: muy bien documentado</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>Home Assistant Connect ZBT-2</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs MG24</span></td>
<td data-label="Antena"><span class="td-val">interna, en carcasa optimizada</span></td>
<td data-label="Thread / Matter"><span class="td-val">sí (firmware Thread seleccionable)</span></td>
<td data-label="ZHA"><span class="td-val">sí</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sí</span></td>
<td data-label="Ideal para"><span class="td-val">soporte oficial de Nabu Casa, preparado para Thread</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>SONOFF Dongle Lite MG21</strong></span></td>
<td data-label="Chip"><span class="td-val">Silicon Labs EFR32MG21</span></td>
<td data-label="Antena"><span class="td-val">interna</span></td>
<td data-label="Thread / Matter"><span class="td-val">no de serie</span></td>
<td data-label="ZHA"><span class="td-val">sí</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sí</span></td>
<td data-label="Ideal para"><span class="td-val">presupuesto mínimo, pisos pequeños</span></td>
</tr>
<tr>
<td data-label="Modelo"><span class="td-val"><strong>ConBee II</strong> (dresden elektronik)</span></td>
<td data-label="Chip"><span class="td-val">firmware deCONZ</span></td>
<td data-label="Antena"><span class="td-val">interna</span></td>
<td data-label="Thread / Matter"><span class="td-val">no</span></td>
<td data-label="ZHA"><span class="td-val">sí</span></td>
<td data-label="Zigbee2MQTT"><span class="td-val">sí</span></td>
<td data-label="Ideal para"><span class="td-val">quien ya usa deCONZ / Phoscon</span></td>
</tr>
</tbody>
</table>
</div>

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-a772e10f6e/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver oferta</span></a></div>
<p class="when rx-affl">Enlace de afiliado</p>
</article>
<article class="cmp-c">
<div class="brand"><b>SONOFF</b> · Lite</div>
<div><h3 class="pname">Dongle Lite MG21</h3></div>
<div class="cmp-body">
<img src="/images/products/sonoff-dongle-lite-mg21.webp" alt="SONOFF Dongle Lite" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-4ba086bf6e/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver oferta</span></a></div>
<p class="when rx-affl">Enlace de afiliado</p>
</article>
</div></div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>SONOFF</b> · ZBDongle-E</div>
<div><span class="pname">ZBDongle-E para la mayoría</span></div>
<div class="cmp-body">
<a href="/go/az-es-a772e10f6e/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-a772e10f6e/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver ZBDongle-E en Amazon.es</span></a></div>
<p class="when rx-affl">Enlace de afiliado</p>
</article>
</div></div>
</section>

Páginas oficiales: [SONOFF ZBDongle-E](https://sonoff.tech/products/sonoff-zigbee-3-0-usb-dongle-plus-zbdongle-e), [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/), [ConBee II](https://phoscon.de/en/conbee2). Los precios cambian a menudo: consulta el precio en la tienda.

## 2. ¿ZHA o Zigbee2MQTT?

- **ZHA** viene integrado en Home Assistant: el camino más sencillo para empezar.
- **Zigbee2MQTT** admite una lista de aparatos muy amplia y ofrece más detalle, pero necesita el complemento de un broker MQTT.

Los cuatro dongles de arriba funcionan con ambos.

## 3. Consejos de instalación

1. Usa un **alargador USB** (alrededor de 1 m) para alejar el dongle del ordenador y de los puertos USB 3, que interfieren con los 2,4 GHz.
2. Separa los canales Zigbee y Wi-Fi (por ejemplo, canal Zigbee 15, 20 o 25).
3. Añade pronto **aparatos Zigbee conectados a la red eléctrica** (enchufes): hacen de repetidores y refuerzan la malla.

## 4. ¿Dónde comprar?

El hardware de SONOFF y de Home Assistant se vende en distribuidores oficiales y en los grandes marketplaces también en España. Antes de pedir, comprueba la disponibilidad en las páginas oficiales de arriba.

¿Buscas una central? Mira [Home Assistant Green vs Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/).

<aside class="article-callout" role="note">
<p><strong>Interferencias USB 3</strong></p>
<p>Enchufar el stick en un puerto USB 3 junto al SSD suele degradar Zigbee (2,4 GHz). Usa un <strong>alargador USB ~1 m</strong> y, si puedes, un puerto USB 2.</p>
</aside>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Mejor dongle Zigbee para HA?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Para la mayoría, <strong>SONOFF ZBDongle-E</strong>. Si quieres Thread y soporte Nabu Casa, <strong>Home Assistant Connect ZBT-2</strong>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿ZHA o Zigbee2MQTT?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>ZHA</strong> integrado para empezar; <strong>Zigbee2MQTT</strong> si necesitas catálogo amplio y detalle MQTT.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Por qué un alargador USB?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Aleja la antena del chasis del PC y de puertos USB 3 que generan ruido en 2,4 GHz.</p></div></details>
</div>
</section>

[Todas las guías de domótica](/es/domotica/)
