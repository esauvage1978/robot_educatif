---
layout: ../../../layouts/EsPost.astro
title: "Domótica en alquiler: ¿qué se puede instalar sin obras?"
description: "Inquilino o vivienda temporal: enchufes inteligentes, sensores a pilas, cabezales termostáticos, interruptores inalámbricos y cámaras sin taladrar. Qué instalar, qué pedir al propietario y cómo llevarte todo al mudarte."
updated: "17 de noviembre de 2026"
heroImage: "/images/products/tapo-p110.webp"
faqSchema:
  - question: "¿Puedo instalar domótica en alquiler sin permiso del propietario?"
    answer: "Sí para lo que se enchufa, se pega o se enrosca sin tocar la instalación fija: enchufes inteligentes, sensores a pilas, bombillas y botones inalámbricos."
  - question: "¿Qué equipo domótico elegir primero en alquiler?"
    answer: "Un enchufe conectado o Zigbee y un sensor temperatura/humedad a pilas, luego una mini caja Home Assistant Green o Raspberry Pi 5 transportable."
  - question: "¿Debo dejar los aparatos al irme?"
    answer: "Enchufes, sensores y hub se van contigo. Devuelve las bombillas y cabezales termostáticos originales si los sustituiste."
  - question: "¿La caja domótica es muy cara para un inquilino?"
    answer: "Empieza por Zigbee en una caja existente o un Raspberry Pi 4 de segunda mano; el comparativo Green vs Pi 5 ayuda a decidir el presupuesto."
---

Algunos enlaces son de afiliación (`/go/`).

<div class="article-toc" role="navigation" aria-label="Índice">
<p class="article-toc-title">Índice</p>
<ul>
<li><a href="#tabla">Tabla resumen</a></li>
<li><a href="#sin-riesgo">Instalación sin obras</a></li>
<li><a href="#acordar">Antes de acordar</a></li>
</ul>
</div>

Ser inquilino no impide tener una casa conectada. La regla es simple: **todo lo que se enchufa, se pega o se atornilla en algo existente** se puede montar y llevarte al irte. Lo que toca el cuadro eléctrico, interruptores empotrados o la caldera requiere permiso del propietario y, a menudo, un electricista autorizado.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>En alquiler: <strong>enchufes inteligentes</strong>, <strong>sensores a pilas</strong>, bombillas y <strong>botones Zigbee</strong> sin obras; hub transportable (Green o Pi 5 + dongle Zigbee). Sin módulos empotrados sin permiso escrito.</p>
</div><div class="ans-i"><img src="/images/products/tapo-p110.webp" alt="Enchufe inteligente para piso en alquiler" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

## Lo esencial en una tabla {#tabla}

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Equipo</th>
<th scope="col">Instalación</th>
<th scope="col">¿Permiso del propietario?</th>
<th scope="col">¿Te lo llevas?</th>
<th scope="col">Protocolo habitual</th>
</tr></thead><tbody>
<tr>
<td data-label="Equipo"><span class="td-val">Enchufe inteligente</span></td>
<td data-label="Instalación"><span class="td-val">se enchufa</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Wi-Fi, Zigbee, Matter</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Sensor temp. / humedad</span></td>
<td data-label="Instalación"><span class="td-val">colocado o pegado</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Zigbee, Bluetooth</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Sensor de apertura</span></td>
<td data-label="Instalación"><span class="td-val">adhesivo</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí (quitar el adhesivo)</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Zigbee</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Bombilla conectada</span></td>
<td data-label="Instalación"><span class="td-val">se enrosca</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí (vuelves la antigua)</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Zigbee, Wi-Fi, Matter</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Botón / interruptor inalámbrico</span></td>
<td data-label="Instalación"><span class="td-val">adhesivo</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Zigbee</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Cabezal termostático inteligente</span></td>
<td data-label="Instalación"><span class="td-val">sustituye la cabeza del radiador</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">consultar</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí (guarda la antigua)</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Zigbee, Thread</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Cámara interior</span></td>
<td data-label="Instalación"><span class="td-val">apoyada</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val">no (respeta la privacidad)</span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">sí</span></td>
<td data-label="Protocolo habitual"><span class="td-val">Wi-Fi</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Módulo detrás del interruptor</span></td>
<td data-label="Instalación"><span class="td-val">obra eléctrica</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val"><strong>sí</strong></span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">no recomendable</span></td>
<td data-label="Protocolo habitual"><span class="td-val">—</span></td>
</tr>
<tr>
<td data-label="Equipo"><span class="td-val">Termostato de caldera</span></td>
<td data-label="Instalación"><span class="td-val">cableado</span></td>
<td data-label="¿Permiso del propietario?"><span class="td-val"><strong>sí</strong></span></td>
<td data-label="¿Te lo llevas?"><span class="td-val">—</span></td>
<td data-label="Protocolo habitual"><span class="td-val">—</span></td>
</tr>
</tbody>
</table>
</div>

**Nuestra recomendación para empezar en alquiler: dongle Zigbee en Home Assistant más enchufes y sensores Zigbee.** Nada va fijado al muro y el día de la mudanza cabe en una caja. Dongles: [comparativa de dongles Zigbee](/es/domotica/mejor-dongle-zigbee-home-assistant/).

## Equipos sin riesgo

**Enchufes inteligentes.** Entrada ideal: programar calefactor, medir consumo, apagar a distancia. Respeta la carga máxima del fabricante (a menudo 16 A en Schuko) y evita regletas en cascada. En [enchufes inteligentes](/es/domotica/enchufes-inteligentes/) explicamos qué modelos miden consumo.

**Sensores a pilas.** Temperatura, humedad, ventana, fuga de agua: se colocan o pegan. Guía: [sensores de temperatura Zigbee](/es/domotica/sensor-temperatura-zigbee/). Usa adhesivos reposicionables para no dañar la pintura.

**Botones inalámbricos.** Un botón Zigbee junto a la puerta puede apagar todas las luces al salir, sin tocar el cableado.

## Equipos a comprobar

**Cabezales termostáticos.** En radiadores de agua con válvula termostática, la cabeza se desenrosca y se cambia por una conectada, sin vaciar. Guarda la antigua. Comprueba el roscado con el adaptador incluido.

**Cámaras.** Una cámara interior no es un problema técnico. Filmar zonas comunes del edificio o la calle no está permitido: orienta solo hacia tu vivienda, como recuerda la [AEPD sobre videovigilancia en el hogar](https://www.aepd.es/es/documento/videovigilancia-en-el-hogar).

## Lo que debe quedarse en la vivienda

Módulos empotrados, persianas motorizadas en obra, cuadro eléctrico, termostato de caldera: modifican la vivienda. Pide autorización por escrito y un electricista.

## El «cerebro»: discreto y transportable

Un [Home Assistant Green o Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/) se conecta al router por cable. Al mudarte, lo enchufas en la nueva casa: automatizaciones e historial siguen contigo. Para elegir sistema: [Home Assistant, Jeedom, Homey](/es/domotica/home-assistant-jeedom-homey-que-sistema/) y [cómo empezar](/es/domotica/como-empezar/).

Un robot educativo en la misma vivienda se elige por el suelo libre, el ruido de los motores y una sola caja el día de la mudanza: [equipo de robótica para inquilinos](/es/equipo-robotica-para-inquilinos/).

Enchufe Zigbee de ejemplo: <a href="/go/az-es-2035357ee8/" rel="sponsored nofollow noopener">SONOFF ZBDongle-E en Amazon.es</a> si montas Home Assistant. Guías relacionadas: [matriz compatibilidad](/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/), [navegación LiDAR aspirador](/es/domotica/robot-aspirador-navegacion-lidar/).

## FAQ {#faq}

### ¿Puedo dejar enchufes inteligentes al mudarme?

Sí: son tuyos si los compraste tú.

### ¿Zigbee o Wi‑Fi en alquiler?

Wi‑Fi es más rápido; Zigbee con HA ahorra batería en sensores. Ver [cómo empezar](/es/domotica/como-empezar/).

### ¿Necesito permiso para un termostato en el radiador?

En radiadores de agua suele bastar cambiar la cabeza; guarda la original.

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="brand"><b>Alquiler</b></div><div><h3 class="pname">Zigbee + enchufe medidor</h3></div><div class="feat"><p>Una <a href="/go/az-es-a772e10f6e/" rel="sponsored nofollow noopener">clave Zigbee</a>, un enchufe conectado y un sensor de temperatura a pilas bastan para empezar sin taladrar — todo cabe en una caja al mudarte.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Sin permiso del propietario?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí para enchufes, sensores a pilas, bombillas y botones inalámbricos.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Por dónde empezar?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Enchufe conectado o Zigbee y sensor temperatura/humedad a pilas.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Al mudarme?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Llévate hub, enchufes y sensores; devuelve bombillas y cabezales originales.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Zigbee o Wi‑Fi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Wi‑Fi más rápido; Zigbee con HA ahorra batería en sensores.</p></div></details></div></section>

[Todas las guías](/es/domotica/)
