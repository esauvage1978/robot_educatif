---
layout: ../../../layouts/EsPost.astro
title: "Home Assistant Green vs Raspberry Pi 5: ¿cuál elegir (2026)?"
description: "¿Home Assistant Green o Raspberry Pi 5 como central domótica? Datos oficiales cara a cara, qué trae la caja, qué hay que añadir y para quién es cada uno."
heroImage: "/images/products/home-assistant-green.webp"
updated: "17 de noviembre de 2026"
schemaUpdated: "2026-11-17"
faqSchema:
  - question: "¿Home Assistant Green o Raspberry Pi 5 para una primera central?"
    answer: "Green si quieres caja, almacenamiento y alimentación incluidos; Pi 5 4 GB si aceptas flashear la tarjeta y comprar refrigeración y fuente para más margen y NVMe."
  - question: "¿Bastan 4 GB en el Green?"
    answer: "Sí en la mayoría de hogares con decenas de dispositivos Zigbee y pocas cámaras. Muchas cámaras o add-ons pesados pueden requerir Pi 5 8 GB."
  - question: "¿Hace falta dongle Zigbee en ambos?"
    answer: "Sí: ninguno trae coordinador integrado; presupuesta un stick USB con cable de extensión corto."
---

<p><em>Última actualización: 17 de noviembre de 2026.</em></p>

<p><strong>Dónde comprar (enlaces de afiliación):</strong> <a href="/go/az-es-1d841ba8de/" rel="sponsored nofollow noopener">Home Assistant Green en Amazon</a> · <a href="/go/az-es-18bd34bb34/" rel="sponsored nofollow noopener">Raspberry Pi 5 4 GB en Amazon</a>.</p>

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="respuesta-en-30-segundos">La respuesta en 30 segundos</h2>
<p>Elige <strong>Home Assistant Green</strong> para enchufar y abrir la interfaz (caja, eMMC, fuente). Elige <strong>Raspberry Pi 5</strong> si quieres más CPU/RAM, <strong>NVMe</strong> o GPIO, aceptando flashear el SO y comprar extras. En ambos añade un <strong>coordinador Zigbee USB</strong>.</p>
</div>
<figure class="gt-answer__media"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="1200" height="800" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="comprobar-antes">Qué comprobar antes de comprar</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Cámaras</h3><p>Add-ons de vídeo pesados favorecen Pi 5 <strong>8 GB</strong>; Green basta para muchos dispositivos Zigbee.</p></div>
<div class="gt-point"><h3>Dongle Zigbee</h3><p>Presupuesta un coordinador — <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">mejor dongle Zigbee</a>.</p></div>
<div class="gt-point"><h3>Alimentación</h3><p>Green con fuente universal; Pi 5 con <strong>fuente oficial 27 W</strong>.</p></div>
</div>
</section>

Ambos corren **Home Assistant OS** y sirven como central local. Elige **Green** por «enchufar y olvidar»; **Pi 5** si quieres NVMe, más RAM o GPIO. Datos: [Green](https://www.home-assistant.io/green/) y [Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/) (21 oct 2026); sin benchmarks propios.

<aside class="article-callout" role="note">
<p><strong>Ojo con los USB</strong></p>
<p>El Green solo trae <strong>USB 2.0</strong>: el dongle Zigbee va bien, pero cámaras USB o SSD externos saturan antes que en un Pi 5 con USB 3. Presupuesta un <strong>alargador USB</strong> para alejar el coordinador del chasis.</p>
</aside>

## 1. Los datos cara a cara

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col"> </th>
<th scope="col">Home Assistant Green</th>
<th scope="col"><a href="/es/marca-raspberry-pi/">Raspberry Pi</a> 5 (4 GB u 8 GB)</th>
</tr></thead><tbody>
<tr>
<td><span class="td-val">En la caja</span></td>
<td data-label="Home Assistant Green"><span class="td-val">aparato listo: carcasa, almacenamiento, fuente de alimentación</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">solo la placa</span></td>
</tr>
<tr>
<td><span class="td-val">Procesador</span></td>
<td data-label="Home Assistant Green"><span class="td-val">quad-core Cortex-A55, 1,8 GHz</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">quad-core Cortex-A76, 2,4 GHz</span></td>
</tr>
<tr>
<td><span class="td-val">RAM</span></td>
<td data-label="Home Assistant Green"><span class="td-val">4 GB LPDDR4X</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">4 u 8 GB LPDDR4X (también 1, 2 y 16 GB)</span></td>
</tr>
<tr>
<td><span class="td-val">Almacenamiento</span></td>
<td data-label="Home Assistant Green"><span class="td-val">32 GB eMMC integrados</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">microSD o SSD NVMe mediante expansión PCIe</span></td>
</tr>
<tr>
<td><span class="td-val">USB</span></td>
<td data-label="Home Assistant Green"><span class="td-val">2 × USB 2.0</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">2 × USB 3.0 + 2 × USB 2.0</span></td>
</tr>
<tr>
<td><span class="td-val">Ethernet</span></td>
<td data-label="Home Assistant Green"><span class="td-val">Gigabit</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">Gigabit</span></td>
</tr>
<tr>
<td><span class="td-val">Wi-Fi</span></td>
<td data-label="Home Assistant Green"><span class="td-val">no (solo Ethernet)</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">integrado (para una central se recomienda igualmente Ethernet)</span></td>
</tr>
<tr>
<td><span class="td-val">Alimentación</span></td>
<td data-label="Home Assistant Green"><span class="td-val">fuente universal incluida</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">comprar aparte la fuente oficial USB-C de 27 W (existe con enchufe europeo)</span></td>
</tr>
<tr>
<td><span class="td-val">Refrigeración</span></td>
<td data-label="Home Assistant Green"><span class="td-val">sin ventilador</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">se recomienda el Active Cooler</span></td>
</tr>
<tr>
<td><span class="td-val">Puesta en marcha</span></td>
<td data-label="Home Assistant Green"><span class="td-val">conectar Ethernet y corriente, abrir homeassistant.local:8123</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">grabar Home Assistant OS con Raspberry Pi Imager y arrancar</span></td>
</tr>
<tr>
<td><span class="td-val">Precio</span></td>
<td data-label="Home Assistant Green"><span class="td-val">consulta el precio</span></td>
<td data-label="[Raspberry Pi](/es/marca-raspberry-pi/) 5 (4 GB u 8 GB)"><span class="td-val">consulta el precio (solo placa: añadir fuente, carcasa y almacenamiento)</span></td>
</tr>
</tbody>
</table>
</div>

El precio de la Raspberry Pi 5 está en la [página oficial](https://www.raspberrypi.com/products/raspberry-pi-5/). La placa se completa con fuente, carcasa y almacenamiento.

<div class="rx rxm-prods"><div class="cmp rx-picks rxm-n2">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Green</div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-1d841ba8de/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver oferta</span></a></div>
<p class="when rx-affl">enlace de afiliado</p>
</article>
<article class="cmp-c">
<div class="brand"><b>Raspberry Pi</b> · Pi 5</div>
<div><h3 class="pname">Raspberry Pi 5 4 GB</h3></div>
<div class="cmp-body">
<img src="/images/products/raspberry-pi-5-4gb.webp" alt="Raspberry Pi 5" width="300" height="300" loading="lazy" decoding="async" data-nozoom>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-18bd34bb34/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver oferta</span></a></div>
<p class="when rx-affl">enlace de afiliado</p>
</article>
</div></div>

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<div class="rx"><div class="cmp rx-one">
<article class="cmp-c v">
<div class="brand"><b>Nabu Casa</b> · Green</div>
<div><span class="pname">Green si quieres enchufar y listo</span></div>
<div class="cmp-body">
<a href="/go/az-es-1d841ba8de/" target="_blank" rel="sponsored nofollow noopener"><img src="/images/products/home-assistant-green.webp" alt="Green" width="300" height="300" loading="lazy" decoding="async" data-nozoom></a>
</div>
<div class="cmp-foot"><a class="cta v" href="/go/az-es-1d841ba8de/" data-go="amazon" target="_blank" rel="sponsored nofollow noopener"><span>Ver Green en Amazon.es</span></a></div>
<p class="when rx-affl">enlace de afiliado</p>
</article>
</div></div>
</section>

## 2. ¿Para quién es el Green?

- Quieres una **caja silenciosa que simplemente funcione**, con el soporte oficial de Nabu Casa.
- No piensas en ampliaciones exigentes, como el análisis de vídeo de varias cámaras.
- No te apetece comprar y montar por separado fuente, carcasa, disipador y almacenamiento.

## 3. ¿Para quién es una Raspberry Pi 5?

- Ya tienes una Pi 5 o te gusta trastear.
- Quieres **más CPU y RAM** (8 GB) para ampliaciones, o un **SSD NVMe** para una fiabilidad a largo plazo.
- Te interesa el conector GPIO de 40 pines para tus propios sensores.

¿Quieres comparar generaciones? Lee [Raspberry Pi 3 vs 4 vs 5](/es/raspberry-pi-3-vs-4-vs-5/).

## 4. Notas para España

- **Alimentación**: la fuente del Green es universal (100–240 V); para la Pi 5, compra la **fuente oficial con enchufe europeo** en lugar de un cargador de móvil.
- **Disponibilidad**: los dos se venden a través de distribuidores oficiales también en España. El stock varía, así que comprueba la disponibilidad en las páginas oficiales enlazadas arriba.

## 5. En cualquier caso: añade un coordinador Zigbee

Ninguno de los dos trae Zigbee integrado. Conecta un coordinador USB con un alargador corto para reducir interferencias: mira [el mejor dongle Zigbee para Home Assistant](/es/domotica/mejor-dongle-zigbee-home-assistant/).

**En resumen:** Green para no complicarte; Pi 5 para potencia y flexibilidad.

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Green o Pi 5 si empiezo en HA?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>Green</strong>: Ethernet + corriente → interfaz web. <strong>Pi 5</strong> si quieres NVMe, 8 GB de RAM o ampliaciones pesadas.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Dongle Zigbee en ambos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí — ninguno integra coordinador. Comparativa: <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">mejor dongle Zigbee</a>.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Bastan 4 GB en el Green?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>En la mayoría de hogares con decenas de Zigbee y pocas cámaras. Muchas cámaras o add-ons de vídeo empujan hacia Pi 5 <strong>8 GB</strong>.</p></div></details>
</div>
</section>

[Todas las guías de domótica](/es/domotica/)
