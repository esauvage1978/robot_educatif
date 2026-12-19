---
layout: ../../../layouts/EsPost.astro
title: "Home Assistant 2026.10 (7 oct. 2026): Matter, Reolink, Tuya local y baterías"
description: "Home Assistant 2026.10 del 7 de octubre de 2026: correcciones Matter 1.6, integraciones Reolink y Tuya local, entidades de batería más fiables. Hardware y…"
updated: "28 de octubre de 2026"
faqSchema:
  - question: "¿Actualizar a Home Assistant 2026.10 ya?"
    answer: "Sí si usa Matter, Reolink local o Tuya Local — haga snapshot antes."
  - question: "¿Copia de seguridad?"
    answer: "Snapshot del Supervisor o copia de /config obligatoria."
  - question: "¿Dónde comparar protocolos?"
    answer: "Matriz en /es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/."
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>Home Assistant 2026.10</strong> (7 oct.) refina <strong>Matter 1.6</strong>, mejora cámaras <strong>Reolink</strong> en local, estabiliza <strong>Tuya Local</strong> y corrige porcentajes de <strong>batería</strong> en sensores a pilas. Haga <strong>snapshot</strong> y actualice add-ons Zigbee en el mismo mantenimiento.</p>
</div><div class="ans-i"><img src="/images/products/home-assistant-green.webp" alt="Home Assistant Green" width="1200" height="800" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Antes de pulsar «Actualizar»</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Backup</h3><p>Snapshot en Supervisor o copia de <code>/config</code>; pruebe restauración al menos una vez al año.</p></div>
<div class="gt-point"><h3>Matter / Thread</h3><p>Border routers y dispositivos Matter pueden pedir reemparejado tras saltos de versión — planifique 30 min de margen.</p></div>
<div class="gt-point"><h3>Pilas</h3><p>Revise automaciones «batería baja» antes del invierno; esta release limpia lecturas atascadas en varios integradores.</p></div>
</div>
</section>

<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Home Assistant</b></div><div><h3 class="pname">Green</h3></div>
<div class="cmp-body">
<a href="/go/az-es-1d841ba8de/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/home-assistant-green.webp" alt="HA Green" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>Precio del día</b></span><span class="when">Relevado el 19 de diciembre de 2026</span><a class="cta v" href="/go/az-es-1d841ba8de/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div><div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>~20–45 €</b></span><span class="when">Relevado el 19 de diciembre de 2026</span><a class="cta v" href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article></div></div>

**Home Assistant 2026.10** llegó el **7 de octubre de 2026**. Resumen práctico para instalaciones en español:

## Matter 1.6

Alineación con funciones del estándar descritas en [Matter 1.6 en el sitio](/es/domotica/matter-1-6-novedades-nfc-casa-inteligente/). Si ya tiene dispositivos Matter o border routers Thread, conviene actualizar core y **Supervisor** en la misma ventana de mantenimiento. Tras actualizar, compruebe que los dispositivos críticos (cerraduras, válvulas) siguen respondiendo antes de alejarse de casa.

## Reolink (local)

Mejoras en la integración **Reolink** orientadas a uso en LAN: menos dependencia del acceso remoto del fabricante para entidades básicas. Si las cámaras alimentan automatizaciones (persona detectada → luz), pruebe los disparadores tras la actualización.

## Tuya Local

Cambios de estabilidad en el ecosistema **Tuya Local** / dispositivos que antes solo funcionaban bien por nube. Útil si mezcla enchufes Wi‑Fi económicos con Zigbee: revise nombres de entidad por si alguno cambió de prefijo.

## Entidades de batería

Correcciones en sensores que mostraban **0 %** o se quedaban en **100 %** tras el primer reporte. Aproveche para crear o revisar una automatización «aviso si batería &lt; 20 %» en contactos y sensores de movimiento.

## Orden de actualización sugerido

1. Snapshot.
2. Actualizar **Supervisor** y complementos (ESPHome, Zigbee2MQTT o ZHA stack).
3. Actualizar **core** 2026.10.
4. Revisar registro y dispositivos Matter/Zigbee/Tuya críticos.

Hardware de referencia para empezar o ampliar: <a href="/go/az-es-1d841ba8de/" rel="sponsored nofollow noopener">Home Assistant Green</a> + <a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener">ZBDongle-E</a> ([comparativa dongles](/es/domotica/mejor-dongle-zigbee-home-assistant/)).

[Matter 1.6 — novedades](/es/domotica/matter-1-6-novedades-nfc-casa-inteligente/) · [Todas las guías](/es/domotica/)

<section class="gt-faq"><h2 id="gt-faq-title">Preguntas frecuentes</h2>
<details class="gt-fold gt-fold--faq"><summary>¿Actualizar ya?</summary><p>Sí si usa Matter, Reolink local o Tuya Local; no sin snapshot.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Copia de seguridad?</summary><p>Snapshot del Supervisor o copia de <code>/config</code>.</p></details>
<details class="gt-fold gt-fold--faq"><summary>¿Protocolos?</summary><p><a href="/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/">Matriz de compatibilidad</a>.</p></details>
</section>

<section class="gsc-intent-conclusion"><h2 id="gsc-intent-conclusion-title">Conclusión</h2><p>Actualice si Matter o Reolink le importan en local; mantenga calefacción crítica en enchufes o válvulas que sigan funcionando si cae la nube del fabricante.</p></section>