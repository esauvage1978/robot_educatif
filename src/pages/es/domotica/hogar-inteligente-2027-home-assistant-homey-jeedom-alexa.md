---
layout: ../../../layouts/EsPost.astro
heroImage: /images/illustrations/home-assistant-green-vs-raspberry-pi-5.webp
title: 'Hogar inteligente 2027: comparativa Home Assistant, Homey, Jeedom y Alexa'
description: >-
  Comparativa 2027: Home Assistant, Homey Pro, Jeedom y Alexa/Google. Coste, datos en local, protocolos y facilidad para
  elegir el hub adecuado antes de ampliar la instalación o montar un hogar 100 % local.
updated: 28 de octubre de 2026
answer30: >-
  <strong>Home Assistant</strong> para control local abierto; <strong>Homey</strong> para el día a día multi-protocolo;
  <strong>Jeedom</strong> si vives en plugins; <strong>Alexa/Google</strong> cuando la voz importa más que la
  privacidad.
points:
  - icon: home
    title: Datos en casa
    text: Compare qué funciona sin nube obligatoria y qué exige cuenta en EE. UU.
  - icon: cart
    title: Coste total
    text: 'Cuentan la caja, dongles, suscripciones y el tiempo de instalación.'
  - icon: wifi
    title: Protocolos
    text: 'Zigbee, Thread, Matter y Z-Wave según los dispositivos que ya tiene.'
  - icon: tools
    title: Nivel DIY
    text: ESP32 y YAML no suponen el mismo esfuerzo que una app tipo Homey.
conclusion: >-
  Si le gustan YAML, MQTT y sus datos en local, <strong>Home Assistant</strong> (Green o Pi) sigue siendo el hub a largo
  plazo. <strong>Homey Pro</strong> cuando toda la familia necesita una app pulida. <strong>Jeedom</strong> si ya piensa
  en plugins. <strong>Alexa o Google</strong> solo si los atajos de voz pesan más que el control local.
faq:
  - question: ¿Migrar desde Alexa?
    answer: >-
      Planifique <strong>una habitación o protocolo cada vez</strong>. Alexa puede quedarse como voz frontal mientras
      Home Assistant o Homey gobiernan. Vea la <a href="/es/domotica/home-assistant-jeedom-homey-cual-hub/">comparativa
      de hubs</a>.
  - question: ¿Suscripción Homey?
    answer: >-
      <strong>Homey Pro</strong> automatiza en local sin cuota cloud obligatoria. Algunas apps de terceros son de pago —
      compruebe antes de calefacción o seguridad.
  - question: ¿Matter en 2027?
    answer: 'Matter facilita accesorios nuevos, pero no sustituye coordinadores Zigbee o Z-Wave ya desplegados.'
---
*También en [Francés](/domotique/maison-connectee-2027-comparatif-home-assistant-homey-jeedom-alexa/).*

En **2027** siguen dominando cuatro familias: **Home Assistant**, **Homey Pro**, **Jeedom** y **Alexa/Google**. Compare coste total, datos en local y protocolos antes de ampliar [100 proyectos](/domotique/configurateur-projet-domotique/) o montar un hogar [sin nube](/domotique/debuter-en-domotique-guide-complet/).

Para medición de energía o cámaras locales usamos también [Shelly](https://www.awin1.com/cread.php?awinmid=114660&awinaffid=3126073&ued=https%3A%2F%2Fwww.shelly.com%2Fes%2Fproducts%2Fshelly-pro-3em-v2) e [IMOU](https://www.awin1.com/cread.php?awinmid=122426&awinaffid=3126073&ued=https%3A%2F%2Fstore.imou.com%2F) — otros socios: [Conrad](https://www.awin1.com/cread.php?awinmid=11447&awinaffid=3126073&ued=https%3A%2F%2Fwww.conrad.de%2F) · [ELV CH](https://www.awin1.com/cread.php?awinmid=12513&awinaffid=3126073&ued=https%3A%2F%2Fwww.elv.ch%2F) · [MediaMarkt CH](https://www.awin1.com/cread.php?awinmid=14040&awinaffid=3126073&ued=https%3A%2F%2Fwww.mediamarkt.ch%2F) · [Geekbuying](https://www.awin1.com/cread.php?awinmid=10951&awinaffid=3126073&ued=https%3A%2F%2Fwww.geekbuying.com%2F).

## Comparativa 2027 en ocho criterios

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Criterio</th>
<th scope="col">Home Assistant</th>
<th scope="col">Homey Pro</th>
<th scope="col">Jeedom</th>
<th scope="col">Alexa / Google</th>
</tr></thead><tbody>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>100 % local sin cortes de Internet</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Excelente</span></td>
<td data-label="Homey Pro"><span class="td-val">Muy bueno</span></td>
<td data-label="Jeedom"><span class="td-val">Muy bueno</span></td>
<td data-label="Alexa / Google"><span class="td-val">Parcial (nube)</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Sin abono obligatorio</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Sí (Nabu Casa opcional)</span></td>
<td data-label="Homey Pro"><span class="td-val">Sí</span></td>
<td data-label="Jeedom"><span class="td-val">Plugins a veces de pago</span></td>
<td data-label="Alexa / Google"><span class="td-val">Sí, pero datos en nube</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Matter / Thread / Zigbee / Z-Wave</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Completo con dongles</span></td>
<td data-label="Homey Pro"><span class="td-val">Integrado</span></td>
<td data-label="Jeedom"><span class="td-val">Vía plugins</span></td>
<td data-label="Alexa / Google"><span class="td-val">Matter parcial</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Curva de aprendizaje</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">Media</span></td>
<td data-label="Homey Pro"><span class="td-val">Baja</span></td>
<td data-label="Jeedom"><span class="td-val">Media</span></td>
<td data-label="Alexa / Google"><span class="td-val">Muy baja</span></td>
</tr>
<tr>
<td data-label="Criterio"><span class="td-val"><strong>Coste inicial de hardware</strong></span></td>
<td data-label="Home Assistant"><span class="td-val">≈ 110–250 €</span></td>
<td data-label="Homey Pro"><span class="td-val">≈ 400–500 €</span></td>
<td data-label="Jeedom"><span class="td-val">≈ 150–350 €</span></td>
<td data-label="Alexa / Google"><span class="td-val">≈ 0–80 €</span></td>
</tr>
</tbody>
</table>
</div>

## Home Assistant en 2027

Sigue siendo el más **flexible**: Matter 1.6, Reolink, Tuya local, ESPHome. Las actualizaciones mensuales piden tiempo. Vea [Green frente a Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/).

## Homey y Jeedom

Homey reina en el **enchufar y usar** multirradios; Jeedom convence si ya piensa en plugins y documentación francófona. A largo plazo puede costar más que un Pi 5 con coordinador Zigbee.

## Alexa y el hogar conectado

Muy buena para la voz, limitada en **energía** y escenarios sin conexión. Acoplar con Home Assistant vía Matter si quiere lo mejor de ambos mundos.

## Cajas y hubs para 2027

<div class="tableau empile">
<table>
<thead><tr><th>Producto</th><th>Uso</th><th>Precio orientativo</th><th></th></tr></thead>
<tbody>
<tr>
<td data-label="Producto"><span class="td-val">Home Assistant Green</span></td>
<td data-label="Uso">HA local listo</td>
<td data-label="Precio orientativo"><span class="td-val" data-amazon-price="1">Ver precio del día</span></td>
<td data-label=""><a href="https://www.amazon.es/dp/B0CXVKSG19?tag=robotedues-21" rel="sponsored nofollow noopener" target="_blank">Ver oferta →</a></td>
</tr>
<tr>
<td data-label="Producto"><span class="td-val">Homey Pro (2023)</span></td>
<td data-label="Uso">Flows visuales, radios integradas</td>
<td data-label="Precio orientativo"><span class="td-val">≈ 399–449 €</span></td>
<td data-label=""><a href="https://www.amazon.es/dp/B0CDY2962D?tag=robotedues-21" rel="sponsored nofollow noopener" target="_blank">Ver oferta →</a></td>
</tr>
</tbody>
</table>
</div>

- [Empezar en domótica](/es/domotica/que-box-domotica-elegir-principiante/)
- [Protocolos 2027](/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/)

**Veredicto:** HA para el control; Homey para la facilidad; Jeedom para plugins; asistentes de voz solo como complemento.

[Protocolos](/es/domotica/matter-thread-zigbee-wifi-que-protocolo-2027/) · [Guías](/es/domotica/)
