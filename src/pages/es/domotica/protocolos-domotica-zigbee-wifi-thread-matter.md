---
layout: ../../../layouts/EsPost.astro
title: "Zigbee, Wi-Fi, Thread o Matter: qué protocolo elegir"
description: "Protocolos domóticos explicados con calma: frecuencias, malla, pasarela, consumo y compatibilidad con Home Assistant. Tabla comparativa y claves para elegir."
updated: "24 de octubre de 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>Para <strong>sensores a pilas</strong>, empiece con <strong>Zigbee</strong> y coordinador USB en Home Assistant. <strong>Wi-Fi</strong> para enchufes. <strong>Matter</strong> unifica ecosistemas. <a href="/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/">Matriz</a>.</p>
</div><div class="ans-i"><img src="/images/products/sonoff-zbdongle-e.webp" alt="SONOFF ZBDongle-E" width="1200" height="800" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Qué comprobar</h2>
<div class="gt-points__grid">
<div class="gt-point"><h3>Pasarela</h3><p>Zigbee/Thread necesitan coordinador USB.</p></div>
<div class="gt-point"><h3>2,4 GHz</h3><p>Dongle lejos del router (alargador USB).</p></div>
<div class="gt-point"><h3>Local</h3><p>Integraciones HA sin nube obligatoria.</p></div>
</div>
</section>

<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>SONOFF</b></div><div><h3 class="pname">ZBDongle-E</h3></div>
<div class="cmp-body">
<a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/products/sonoff-zbdongle-e.webp" alt="ZBDongle-E" width="600" height="600" loading="lazy" decoding="async" /></a>
</div>
<div class="cmp-foot"><span class="price"><b>~20–45 €</b></span><span class="when">19/12/2026</span><a class="cta v" href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener" target="_blank">Amazon.es</a></div>
</article></div></div>
<section class="gt-faq"><h2 id="gt-faq-title">FAQ</h2>
<details class="gt-fold gt-fold--faq"><summary>Zigbee gateway?</summary><p>USB coordinator — compare sticks in our buying guide.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Matter vs Zigbee?</summary><p>Matter is an app layer; Zigbee catalog remains larger for sensors.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Hub matrix?</summary><p><a href="/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/">Interactive matrix</a>.</p></details>
</section>
<section class="gsc-intent-conclusion"><h2 id="gsc-intent-conclusion-title">Conclusion</h2><p>Local HA → Zigbee first; multi-voice assistants → Matter devices.</p></section>


Antes de comprar el primer sensor, conviene elegir **el idioma que hablarán tus dispositivos**. Un enchufe Wi-Fi, un sensor Zigbee y una bombilla Matter no se conectan igual, y esa decisión condiciona la pasarela que necesitas. Esta página resume los cinco protocolos que verás en tienda, a partir de documentación oficial ([Connectivity Standards Alliance](https://csa-iot.org/all-solutions/matter/), [Thread Group](https://www.threadgroup.org/What-is-Thread/Overview), [Z-Wave Alliance](https://z-wavealliance.org/), [integraciones Home Assistant](https://www.home-assistant.io/integrations/)).

## Lo esencial en una tabla

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Protocolo</th>
<th scope="col">Frecuencia (Europa / España)</th>
<th scope="col">Red</th>
<th scope="col">¿Pasarela?</th>
<th scope="col">Consumo</th>
<th scope="col">En Home Assistant</th>
</tr></thead><tbody>
<tr>
<td data-label="Protocolo"><span class="td-val"><strong>Wi-Fi</strong></span></td>
<td data-label="Frecuencia (Europa / España)"><span class="td-val">2,4 GHz (a veces 5 GHz)</span></td>
<td data-label="Red"><span class="td-val">estrella alrededor del router</span></td>
<td data-label="¿Pasarela?"><span class="td-val">no</span></td>
<td data-label="Consumo"><span class="td-val">alto: dispositivos enchufados</span></td>
<td data-label="En Home Assistant"><span class="td-val">según marca (local o nube)</span></td>
</tr>
<tr>
<td data-label="Protocolo"><span class="td-val"><strong>Zigbee</strong></span></td>
<td data-label="Frecuencia (Europa / España)"><span class="td-val">2,4 GHz (IEEE 802.15.4)</span></td>
<td data-label="Red"><span class="td-val">malla: los enchufados hacen de repetidor</span></td>
<td data-label="¿Pasarela?"><span class="td-val">sí: coordinador (dongle USB)</span></td>
<td data-label="Consumo"><span class="td-val">muy bajo: sensores a pilas meses</span></td>
<td data-label="En Home Assistant"><span class="td-val">ZHA (integrado) o Zigbee2MQTT</span></td>
</tr>
<tr>
<td data-label="Protocolo"><span class="td-val"><strong>Z-Wave</strong></span></td>
<td data-label="Frecuencia (Europa / España)"><span class="td-val">868,4 MHz</span></td>
<td data-label="Red"><span class="td-val">malla</span></td>
<td data-label="¿Pasarela?"><span class="td-val">sí: controlador Z-Wave</span></td>
<td data-label="Consumo"><span class="td-val">muy bajo</span></td>
<td data-label="En Home Assistant"><span class="td-val">Z-Wave JS</span></td>
</tr>
<tr>
<td data-label="Protocolo"><span class="td-val"><strong>Thread</strong></span></td>
<td data-label="Frecuencia (Europa / España)"><span class="td-val">2,4 GHz (IEEE 802.15.4)</span></td>
<td data-label="Red"><span class="td-val">malla, IPv6</span></td>
<td data-label="¿Pasarela?"><span class="td-val">sí: «border router»</span></td>
<td data-label="Consumo"><span class="td-val">muy bajo</span></td>
<td data-label="En Home Assistant"><span class="td-val">integraciones Thread y Matter</span></td>
</tr>
<tr>
<td data-label="Protocolo"><span class="td-val"><strong>Matter</strong></span></td>
<td data-label="Frecuencia (Europa / España)"><span class="td-val">sobre Wi-Fi, Thread o Ethernet</span></td>
<td data-label="Red"><span class="td-val">capa de aplicación común</span></td>
<td data-label="¿Pasarela?"><span class="td-val">depende del transporte</span></td>
<td data-label="Consumo"><span class="td-val">depende del transporte</span></td>
<td data-label="En Home Assistant"><span class="td-val">integración Matter</span></td>
</tr>
</tbody>
</table>
</div>

**Nuestra recomendación para empezar: Zigbee**, con un coordinador USB en Home Assistant. El catálogo es amplio, los sensores son baratos y duran mucho con pilas, y todo puede quedarse en local. Los dongles que comparamos están en la [guía de dongles Zigbee](/es/domotica/mejor-dongle-zigbee-home-assistant/).

## Wi-Fi: lo más simple, no lo más eficiente

Un dispositivo Wi-Fi se conecta directo al router: no hace falta pasarela. Ideal para un [enchufe inteligente](/es/domotica/enchufes-inteligentes/) o una cámara, enchufados a la red. En cambio el Wi-Fi consume demasiado para un sensor a pilas, y cada aparato ocupa un hueco en la red. Muchos productos Wi-Fi de entrada pasan por la nube del fabricante: comprueba que exista integración **local** antes de comprar.

## Zigbee: el estándar de los sensores

Zigbee usa la radio IEEE 802.15.4 a 2,4 GHz. Los dispositivos enchufados (enchufes, bombillas) **retransmiten** mensajes: cuantos más haya, más lejos llega la red. Hace falta un **coordinador**, en la práctica un dongle USB, y Home Assistant lo gestiona con ZHA o Zigbee2MQTT. Detalle en [Zigbee2MQTT o ZHA](/es/domotica/zigbee2mqtt-o-zha-home-assistant/). Ejemplo: el [sensor de temperatura Zigbee](/es/domotica/sensor-temperatura-zigbee/) aguanta meses con una pila botón.

Atención: Zigbee y Wi-Fi comparten la banda 2,4 GHz. Aleja el dongle del router con una extensión USB y elige canales que no se solapen.

## Z-Wave: robusto, catálogo más pequeño

Z-Wave emite en **868,4 MHz** en Europa, lejos del Wi-Fi, con menos interferencias. Red en malla y productos certificados. A cambio, menos modelos y suele costar más que el equivalente Zigbee. La frecuencia cambia por región (908,4 MHz en EE. UU.): un módulo americano no vale en España.

## Thread y Matter: la nueva generación

**Thread** es una malla de bajo consumo sobre IEEE 802.15.4, con IPv6: cada dispositivo tiene IP. Necesita un **border router**; algunos altavoces y routers recientes lo incluyen.

**Matter** no es una radio: es un lenguaje común (Connectivity Standards Alliance) sobre Wi-Fi, Thread o Ethernet. Un dispositivo Matter puede usarse desde varios ecosistemas (Home Assistant, Apple, Google, Amazon). La lista de tipos crece en cada versión, pero sigue siendo más corta que Zigbee: comprueba la categoría antes de comprar.

## Consejo según tu situación

- **Empiezas con Home Assistant**: Zigbee para sensores, Wi-Fi local para enchufes y cámaras.
- **Quieres compatibilidad con Apple, Google y Amazon a la vez**: prioriza dispositivos Matter.
- **Hormigón, distancias largas**: Z-Wave o una malla Zigbee bien reforzada con enchufes repetidores.
- **Quieres montar tus sensores**: [ESP32 con ESPHome](/es/domotica/esp32-esphome-sensor-temperatura/) usa Wi-Fi; algunas placas recientes también Thread (ver [qué placa ESP32 elegir](/es/domotica/que-placa-esp32-domotica/)).

Para el resto del camino (presupuesto, primer equipo, «cerebro» de la casa), mira [Domótica para principiantes](/es/domotica/como-empezar/) y [Home Assistant, Jeedom, Homey o caja comercial](/es/domotica/home-assistant-jeedom-homey-que-sistema/).

## FAQ

### ¿Zigbee o Wi-Fi para empezar?

Wi-Fi es sencillo si ya tienes la red, pero satura el router con muchos aparatos. Zigbee encaja mejor para sensores y bombillas, con un dongle en Home Assistant.

### ¿Hace falta Matter sí o sí?

No. Matter ayuda si quieres el mismo accesorio en Apple, Google y Amazon. Un sistema ya estable en Zigbee o Wi-Fi no obliga a cambiarlo todo.

### ¿Thread es lo mismo que Matter?

No. Thread es la red de malla de baja potencia; Matter es el lenguaje común. Muchos dispositivos Matter usan Thread, pero no todos.

### ¿Z-Wave sigue teniendo sentido?

Sí en casas grandes o con mucho hormigón, si aceptas un dongle Z-Wave y un catálogo más reducido que el de Zigbee.

### ¿Puedo mezclar varios protocolos?

Sí, Home Assistant los reúne. Para el primer mes, elige uno o dos y no cinco: la malla se construye con varios dispositivos del mismo estándar.

[Todas las guías](/es/domotica/)
