---
layout: ../../layouts/EsPost.astro
title: "Raspberry Pi 3 vs 4 vs 5: cuál comprar en 2026"
description: "Raspberry Pi 3 Model B, Pi 4 Model B y Pi 5 comparados: CPU, RAM, USB, Ethernet, PCIe y alimentación. Tabla y recomendación por uso."
updated: "19 de diciembre de 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp"
faqSchema:
  - question: "¿Comprar Raspberry Pi 3 en 2026?"
    answer: "Solo reutilizando hardware o scripts GPIO muy ligeros. Compra nueva: Pi 4 o Pi 5 por USB 3 y RAM."
  - question: "¿Pi 4 o Pi 5 para Home Assistant?"
    answer: "Pi 5 4 GB con dongle Zigbee; Home Assistant Green como alternativa lista."
  - question: "¿Dónde comprar Pi 5 en Amazon.es?"
    answer: "Enlace /go/ — confirma revisión y accesorios."
---

Algunos enlaces son de afiliado. Podemos percibir comisión sin coste extra.

<nav class="breadcrumb" aria-label="Miga de pan"><a href="/es/">Inicio</a> · Raspberry Pi 3 vs 4 vs 5</nav>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p><strong>Solo reutilizar:</strong> Pi 3. <strong>Mejor relación servidor:</strong> Pi 4 (4 GB+). <strong>CPU, PCIe, 16 GB:</strong> Pi 5 con refrigeración y fuente 27 W.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/raspberry-pi-3-vs-4-vs-5-comparatif-2026.webp" alt="Placas Raspberry Pi comparadas" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Qué cambia entre generaciones</h2>
<ul>
<li><strong>USB y Ethernet:</strong> Pi 4/5 aportan USB 3 y Gigabit real.</li>
<li><strong>RAM:</strong> Pi 3 se queda en 1 GB; Pi 5 hasta 16 GB.</li>
<li><strong>PCIe:</strong> solo Pi 5.</li>
<li><strong>Calor:</strong> Pi 5 necesita refrigeración activa.</li>
<li><strong>Amazon.es:</strong> <a href="/go/az-es-f050c6af88/">Pi 5 8 GB</a> — relevé 19/12/2026.</li>
</ul>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">Placa recomendada en compra nueva</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Raspberry Pi</b></div>
<div><h3 class="pname">Raspberry Pi 5 (8 GB)</h3></div>
<div class="cmp-body">
<a href="/go/az-es-f050c6af88/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/raspberry-pi-5-8gb.webp" alt="Raspberry Pi 5 8 GB" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Cortex-A76, PCIe</li><li>Home Assistant, escritorio, proyectos teen</li></ul><p><strong>−</strong></p><ul><li>Solo placa — fuente, caja y microSD aparte</li></ul><p><strong>Principal inconveniente: </strong> Presupuesto total mayor que Pi 4.</p></div>
</div>
<div class="cmp-foot"><span class="price"><b>Precio del día</b></span><span class="when">Relevé 19/12/2026</span><a class="cta v" href="/go/az-es-f050c6af88/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article></div></div>
</section>

Entre la **Raspberry Pi 3 Model B**, la **Pi 4 Model B** y la **Pi 5** no solo cambia el precio: **USB 3**, **Gigabit Ethernet real**, **dos salidas de vídeo** y luego **PCIe** y hasta **16 GB de RAM** en la Pi 5 cambian lo que puede hacer un proyecto. Los datos proceden de las páginas oficiales de producto de Raspberry Pi ([Pi 3 B](https://www.raspberrypi.com/products/raspberry-pi-3-model-b/), [Pi 4 B](https://www.raspberrypi.com/products/raspberry-pi-4-model-b/), [Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/)). Nuestra opinión sobre la marca: [Raspberry Pi](/es/marca-raspberry-pi/).

## 1. Tabla de datos

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col"><strong>Pi 3 Model B</strong></th>
<th scope="col"><strong>Pi 4 Model B</strong></th>
<th scope="col"><strong>Raspberry Pi 5</strong></th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">SoC</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">Broadcom BCM2837</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">Broadcom BCM2711</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Broadcom BCM2712</span></td>
</tr>
<tr>
<td><span class="td-val">CPU</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">4 × Cortex-A53, 1,2 GHz</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">4 × Cortex-A72, 1,8 GHz</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">4 × Cortex-A76, 2,4 GHz</span></td>
</tr>
<tr>
<td><span class="td-val">GPU / vídeo</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">VideoCore IV, 1 × HDMI estándar</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">VideoCore VI, 2 × micro-HDMI (4K)</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">VideoCore VII, 2 × micro-HDMI (4Kp60)</span></td>
</tr>
<tr>
<td><span class="td-val">RAM</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">1 GB LPDDR2</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">1 / 2 / 4 / 8 GB LPDDR4-3200</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">1 / 2 / 4 / 8 / 16 GB LPDDR4X-4267</span></td>
</tr>
<tr>
<td><span class="td-val">Ethernet</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">100 Mbit/s</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">Gigabit</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">Gigabit</span></td>
</tr>
<tr>
<td><span class="td-val">Wi-Fi / Bluetooth</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">802.11n, BT 4.1</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">802.11ac, BT 5.0</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">802.11ac, BT 5.0</span></td>
</tr>
<tr>
<td><span class="td-val">USB</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">4 × USB 2.0</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
</tr>
<tr>
<td><span class="td-val">PCIe</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">no</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">no</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">PCIe 2.0 ×1</span></td>
</tr>
<tr>
<td><span class="td-val">Alimentación</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">micro-USB 5 V, 2,5 A</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">USB-C 5 V, 3 A</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">USB-C 5 V, 5 A recomendados</span></td>
</tr>
<tr>
<td><span class="td-val">GPIO</span></td>
<td data-label="**Pi 3 Model B**"><span class="td-val">40 pines</span></td>
<td data-label="**Pi 4 Model B**"><span class="td-val">40 pines</span></td>
<td data-label="**Raspberry Pi 5**"><span class="td-val">40 pines</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Qué cambia en el día a día

- **Pi 3**: fácil de encontrar de segunda mano y muy documentada, pero **1 GB de RAM** y **sin USB 3** frenan la navegación, la compilación y la transferencia de datos.
- **Pi 4**: **USB 3 + Gigabit real** la convierten, a partir de 4 GB, en un NAS pequeño, servidor o escritorio Linux decente.
- **Pi 5**: CPU más reciente, hasta **16 GB**, **PCIe** para almacenamiento rápido, pero más exigente en **refrigeración** y **alimentación**.

## 3. Precios

Los precios de las Raspberry Pi cambian a menudo (stock, márgenes de las tiendas, IVA). **Consulta el precio** en un [distribuidor autorizado](https://www.raspberrypi.com/resellers/). Los ASIN del relevé francés del 10 de noviembre de 2026 no se reutilizan aquí como fichas de Amazon.es. Comprueba siempre la revisión de la placa y el contenido de la caja (fuente de alimentación, disipador).

## 4. ¿Qué Raspberry Pi para cada uso?

**Quédate con la Pi 3** si reutilizas hardware que ya tienes o para un proyecto muy ligero (GPIO, un sensor, un pequeño script).

**Elige la Pi 4** para un NAS casero modesto, un servidor que necesite caudal, discos USB 3 o un escritorio Linux económico para el día a día.

**Opta por la Pi 5** si necesitas margen de CPU, 8 GB o más o el bus PCIe. Prevé refrigeración activa y la fuente oficial de 27 W.

**Para Home Assistant**, una Pi 5 de 4 GB con un dongle Zigbee funciona bien; la alternativa lista para usar es Home Assistant Green.

**Para adolescentes a medio camino entre la placa sola y el robot**, un kit basado en Pi como el [SunFounder PiCar-X](https://www.sunfounder.com/products/picar-x?ref=tpytgtyp) (enlace de afiliación, Pi no incluida) une ambas cosas. Más robots en la guía [mejor robot programable para niños](/es/mejor-robot-programable-para-ninos/).

## 5. ¿Dónde comprar en España?

Raspberry Pi publica sus distribuidores autorizados país por país en la [página oficial de distribuidores](https://www.raspberrypi.com/resellers/). Para la fuente oficial, elige la versión con **enchufe europeo**.

**En resumen:** Pi 3 = la referencia histórica, hoy justa; Pi 4 = el mejor compromiso para red y USB; Pi 5 = máximo rendimiento y más RAM, a costa de calor y precio.


**Trampa frecuente:** comprar por precio rebajado sin comprobar la referencia exacta en la ficha Amazon.es del `/go/` del día — modelo, pilas incluidas y compatibilidad con el software que ya usáis.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<p><strong>Pi 5</strong> si necesitas margen para Home Assistant o contenedores. <strong>Pi 4</strong> para E/S y red con presupuesto ajustado. <strong>Pi 3</strong> solo para GPIO que ya tienes.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Preguntas frecuentes</h2>
<details class="gt-fold gt-fold--faq"><summary>¿Pi 3 en 2026?</summary><p>Solo reutilización o scripts ligeros. Compra nueva: Pi 4 o Pi 5.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Pi 4 o Pi 5 para Home Assistant?</summary><p>Pi 5 4 GB + dongle; <a href="/es/domotica/home-assistant-green-vs-raspberry-pi-5/">Green</a> menos ajustes.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Pi 5 en Amazon.es?</summary><p><a href="/go/az-es-f050c6af88/">Ficha</a> o <a href="https://www.raspberrypi.com/resellers/">distribuidores</a>.</p></details>
</section>
