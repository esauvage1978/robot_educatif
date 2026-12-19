---
layout: ../../../layouts/EsPost.astro
title: "Matter 1.6 (17 junio 2026): NFC, multi-admin y hogar conectado"
description: "Matter 1.6 del 17 de junio de 2026: emparejamiento NFC, multi-admin, nuevas categorías. Impacto en Home Assistant y lista de compra en España."
updated: "19 de diciembre de 2026"
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "¿Necesito Matter 1.6 para Home Assistant?"
    answer: "No — los dispositivos Zigbee y Wi‑Fi actuales siguen funcionando."
  - question: "¿Es obligatorio el NFC?"
    answer: "No — los QR siguen valiendo; NFC acelera el emparejamiento."
  - question: "¿Qué versión de Home Assistant?"
    answer: "2026.10 o posterior (7 de octubre de 2026)."
  - question: "¿Mezclar Thread y Zigbee?"
    answer: "Sí — router Thread para Matter y stick USB para sensores Zigbee."
---


Algunos enlaces son de afiliación (`/go/`). Precios comprobados el 19 de diciembre de 2026.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p>El <strong>17 de junio de 2026</strong> la CSA publicó <strong>Matter 1.6</strong>: emparejamiento <strong>NFC</strong> más rápido, <strong>multi-admin</strong> más estable entre Home Assistant, Apple Home y Google Home, y clusters de energía más ricos. Actualiza a <strong>Home Assistant 2026.10+</strong>, conserva un <strong>stick Zigbee USB</strong> para sensores y compra Matter solo si la ficha lista 1.6 y control local.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Central Home Assistant para Matter y Zigbee" width="1200" height="675" loading="eager" decoding="async" /></figure>
</section>

El <strong>17 de junio de 2026</strong> la Connectivity Standards Alliance lanzó <strong>Matter 1.6</strong>. Si buscas un [hogar inteligente local](/es/domotica/como-empezar/) sin cuentas cloud obligatorias, estos cambios importan al emparejar hardware nuevo y cuando varios ecosistemas comparten el mismo enchufe o sensor.

<aside class="article-callout" role="note">
<p><strong>No sustituye tu Zigbee</strong></p>
<p>Matter 1.6 reduce fricción al comisionar; no invalida una malla Zigbee estable que ya tengas. Mantén coordinador USB para sensores de pila hasta que compres sustitutos Matter con control local verificado.</p>
</aside>

## Qué aporta Matter 1.6

### Emparejamiento NFC (Tap-to-Pair)

Matter 1.6 permite emparejar tocando una etiqueta **NFC** del producto en lugar de escanear un QR diminuto detrás de un automático o una bombilla de techo. A veces puedes preconfigurar el dispositivo **sin tensión** y terminar el comisionado cuando vuelva la corriente.

### Multi-admin mejorado (multi-fabric)

El reparto **multi-fabric** mantiene **Apple Home**, **Google Home**, **Alexa** y **Home Assistant** sobre el mismo aparato Matter sin borrar automatizaciones cada vez que añades un ecosistema — cuando el fabricante implementó 1.6 correctamente.

### HVAC, energía y nuevas clases

Termostatos y equipos de energía exponen señales de **tarifa horaria** y **recorte de carga** de forma más estándar. Las clases de cámara y cerradura maduraron en las vistas previas 1.6: lee siempre la ficha exacta del SKU antes de pagar.

## Routers Thread y coordinadores

<div class="tableau empile">
<table>
<thead><tr><th scope="col">Equipo</th><th scope="col">Función</th><th scope="col">Notas</th></tr></thead>
<tbody>
<tr><td>Home Assistant Connect ZBT-2</td><td>Thread + Zigbee en HA</td><td>Nuestra opción por defecto si HA es el cerebro</td></tr>
<tr><td>Apple TV 4K (3.ª gen.)</td><td>Router Thread</td><td>Fuerte en hogares Apple</td></tr>
<tr><td>HomePod mini</td><td>Router Thread</td><td>Misma red LAN que los finales Thread</td></tr>
<tr><td>SONOFF ZBDongle-E</td><td>Coordinador Zigbee USB</td><td>Mantiene sensores legacy en ZHA o Zigbee2MQTT</td></tr>
</tbody>
</table>
</div>

## Impacto en Home Assistant

Instala **Home Assistant 2026.10** (7 de octubre de 2026) o posterior para correcciones Matter ligadas a 1.6: comisiones más estables, entidades de batería mejoradas y rutas Reolink/Tuya (ver nuestras [notas de la 2026.10](/es/domotica/home-assistant-2026-10-matter-reolink-tuya-baterias/)). Matter **no** sustituye toda tu flota Zigbee — conserva la [guía del dongle Zigbee](/es/domotica/mejor-dongle-zigbee-home-assistant/).

## Antes de comprar: checklist

1. ¿La ficha indica **Matter over Thread** o Wi-Fi y soporte **Matter 1.6**?
2. ¿Ya tienes un **router Thread** en la misma LAN?
3. ¿Home Assistant controla el dispositivo **en local**, no solo por un puente cloud?

## Tres productos para probar Matter en local

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title">Tres opciones para empezar</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div>
<div><h3 class="pname">Home Assistant Green</h3></div>
<div class="cmp-body">
<a href="/go/az-es-27c47b19db/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Hub local listo para usar</li><li>Controlador Matter integrado</li><li>Encaja con nuestras guías de instalación</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>Ver ficha</b></span><span class="when">Revisado 19/12/2026</span><a class="cta v" href="/go/az-es-27c47b19db/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div>
<div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-es-580f2f2514/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>ZHA y Zigbee2MQTT</li><li>Conserva sensores Zigbee</li><li>USB a Pi o Green</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 35 €</b></span><span class="when">Revisado 19/12/2026</span><a class="cta v" href="/go/az-es-580f2f2514/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>Tapo</b></div>
<div><h3 class="pname">P110M Matter</h3></div>
<div class="cmp-body">
<a href="/go/az-es-2035357ee8/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/tapo-p110.webp" alt="Enchufe Tapo P110M" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Matter + medición de energía</li><li>Buena primera prueba de comisionado</li><li>Convive con malla Zigbee</li></ul></div>
</div>
<div class="cmp-foot"><span class="price"><b>≈ 25 €</b></span><span class="when">Revisado 19/12/2026</span><a class="cta v" href="/go/az-es-2035357ee8/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article></div></div>
</section>

## Protocolos en 2027

Lee [Matter, Thread y Zigbee en 2027](/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/) antes de retirar material que ya funciona. NFC y multi-admin alivian el emparejamiento; no cancelan el valor de una red Zigbee estable.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Conclusión</h2>
<p>Actualiza <strong>Home Assistant</strong>, añade un <strong>router Thread</strong> si compras Matter over Thread y conserva un <a href="/go/az-es-580f2f2514/" rel="sponsored nofollow noopener">stick Zigbee</a> para sensores. Comisiona un enchufe Matter en local antes de ampliar — recorrido completo en el <a href="/es/domotica/">hub domótica</a>.</p>
</section>

<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Hace falta Matter 1.6 para usar Home Assistant?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — Zigbee y Wi‑Fi actuales siguen funcionando. Matter 1.6 sobre todo simplifica comisionado y multi-admin en hardware Matter nuevo.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿El NFC es obligatorio?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Opcional. Los QR siguen valiendo; NFC acelera si el producto expone etiqueta.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Qué versión de Home Assistant?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p><strong>2026.10</strong> (7 octubre 2026) o posterior — actualiza el core antes de comprar SKUs Matter nuevos.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Thread y Zigbee en el mismo Pi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí: Matter/Thread vía router o Connect ZBT-2; sensores Zigbee en coordinador USB aparte.</p></div></details>
</div>
</section>