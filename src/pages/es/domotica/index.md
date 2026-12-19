---
layout: ../../../layouts/EsPost.astro
title: "Guías de domótica para el hogar en España"
description: "Guías independientes de domótica para hogares en España: cómo empezar, centrales Home Assistant, dongles Zigbee, enchufes inteligentes y módulos Shelly, con las reglas de enchufe, tensión y marcado."
heroImage: "/images/illustrations/home-assistant-raspberry-pi-5-installation.webp"
faqSchema:
  - question: "¿Por dónde empiezo en España?"
    answer: "Guía para principiantes, luego Home Assistant Green o Raspberry Pi 5."
  - question: "¿Basta la app de marca?"
    answer: "Para pocos dispositivos sí; Home Assistant mezcla marcas en local."
  - question: "¿Qué dongle Zigbee primero?"
    answer: "Un stick CC2652 o Connect ZBT-2 — ver comparativa."
  - question: "¿Sirven guías de EE. UU.?"
    answer: "Conceptos sí; enchufes y tiendas difieren."
  - question: "¿ESP32 sin central?"
    answer: "Sí en pruebas; Home Assistant aporta cuadro de mandos."
updated: "19 de diciembre de 2026"
---

Algunos enlaces son de afiliación (`/go/`). Comprueba el precio el día de la compra.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="cat-answer">La respuesta en 30 segundos</h2>
<p><strong>Una central</strong> (Home Assistant Green o Pi 5), <strong>un protocolo</strong> (Zigbee o Matter) y <strong>una habitación</strong> bastan al principio. Este hub reúne las guías con reglas de enchufe Schuko y 230 V en España.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/home-assistant-raspberry-pi-5-installation.webp" alt="Home Assistant en Raspberry Pi 5" width="960" height="540" /></figure>
</section>
Guías para **hogares en España**: enchufe **Schuko (tipo F)**, red **230 V** y marcado **CE** condicionan qué bombillas, enchufes y módulos encajan sin adaptadores.

<aside class="article-callout" role="note">
<p><strong>Error de principiante</strong></p>
<p>Comprar hardware pensado en enchufes británicos o norteamericanos «porque sale en YouTube» — en España prioriza Schuko, carga en vatios en ficha y compatibilidad con tu central (ZHA, Zigbee2MQTT, Matter local).</p>
</aside>

## Solución de problemas & referencia (nuevo)

- [Códigos de error & solución](/es/domotica/codigos-error-solucion-zigbee-home-assistant-shelly/) — Zigbee2MQTT, ZHA, Shelly, Sonoff, Homey
- [Matriz de compatibilidad](/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/)
- [Repuestos y sensores: oficial vs económico](/es/domotica/repuestos-sensores-compatibles-baratos/)

Las guías de abajo están agrupadas por tema; fechas y fichas técnicas apuntan a fuentes oficiales. Los precios en `/go/` se releen en la ficha — comprueba el día de la compra.

## Por dónde empezar

- [Domótica para principiantes](/es/domotica/como-empezar/) — Wi-Fi, Zigbee, Thread y Matter, con un plan paso a paso
- [Zigbee, Wi-Fi, Z-Wave, Thread o Matter](/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/) — qué protocolo elegir
- [Domótica en alquiler](/es/domotica/domotica-alquiler-sin-obras/) — qué se puede instalar sin obras
- [Home Assistant, Jeedom, Homey o caja comercial](/es/domotica/home-assistant-jeedom-homey-que-sistema/) — qué «cerebro» para la domótica

## Home Assistant: central, instalación y Zigbee

- [Home Assistant Green vs Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/) — datos oficiales cara a cara
- [Instalar Home Assistant en Raspberry Pi 5](/es/domotica/instalar-home-assistant-raspberry-pi-5/) — guía completa 2026
- [Mejor dongle Zigbee para Home Assistant](/es/domotica/mejor-dongle-zigbee-home-assistant/) — SONOFF, Connect ZBT-2 y ConBee comparados
- [Zigbee2MQTT o ZHA](/es/domotica/zigbee2mqtt-o-zha-home-assistant/) — cuál elegir para Home Assistant
- [Enchufes inteligentes para España](/es/domotica/enchufes-inteligentes/) — carga máxima, marcado, Zigbee, Wi-Fi o Matter
- [Respaldo eléctrico para Home Assistant](/es/domotica/respaldo-electrico-home-assistant/) — SAI o estación, autonomía y apagado limpio
- [Test Homey Pro mini](/es/domotica/test-homey-pro-mini-unboxing-instalacion/) — unboxing e instalación (parte 1)
- [Prueba del Homey Pro](/es/domotica/test-homey-pro-unboxing-instalacion/) — modelo grande, adaptador Ethernet aparte

## ESP32 y ESPHome

- [Qué placa ESP32 elegir](/es/domotica/que-placa-esp32-domotica/) — ESP32, S3, C3, C6 o H2
- [Sensor de temperatura ESP32 + ESPHome](/es/domotica/esp32-esphome-sensor-temperatura/) — tutorial para Home Assistant
- [10 proyectos ESP32 para domótica](/es/domotica/proyectos-esp32-domotica/) — con ESPHome y Home Assistant
- [Puerta del garaje desde el móvil](/es/domotica/puerta-garaje-smartphone-esp32-esphome/) — ESP32, ESPHome y Home Assistant

## Sensores en Raspberry Pi

- [Sensor de temperatura Zigbee](/es/domotica/sensor-temperatura-zigbee/) — comparativa SNZB-02D, Aqara
- [Sensor CO2 SCD41 en Raspberry Pi](/es/domotica/raspberry-pi-co2-scd41-home-assistant/) — tutorial con código
- [Sensor de apertura de puerta](/es/domotica/raspberry-pi-sensor-puerta-notificacion/) — reed y notificación al móvil
- [Detector PIR para encender luces](/es/domotica/raspberry-pi-sensor-movimiento-luces/) — con Home Assistant
- [Estación meteorológica con BME280](/es/domotica/raspberry-pi-estacion-meteo-bme280/) — historial SQLite en el Pi

## Robots aspiradores

- [Robot aspirador compatible con Home Assistant](/es/domotica/robot-aspirador-home-assistant/) — marcas e integración
- [Robot aspirador por menos de 200 €](/es/domotica/robot-aspirador-menos-200-euros/) — selección 2026
- [Navegación LiDAR, cámara o giroscopio](/es/domotica/robot-aspirador-navegacion-lidar/) — qué cambia de verdad
- [Robot fregasuelos y estaciones](/es/domotica/robot-fregasuelos-estacion-autolimpieza/) — tipos de mopa y cómo elegir

## Seguridad y exterior

- [Cámara de vigilancia exterior solar](/es/domotica/camara-vigilancia-exterior-solar-iegeek/) — ieGeek S7, ZY-C2, ZS-GX4S, ZY-G4

**Nuestra recomendación:** ¿empiezas de cero? Lee primero [Domótica para principiantes](/es/domotica/como-empezar/) y elige después tu central con [Home Assistant Green vs Raspberry Pi 5](/es/domotica/home-assistant-green-vs-raspberry-pi-5/).


<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Conclusión</h2>
<p>Lee <a href="/es/domotica/como-empezar/">cómo empezar</a>, instala <strong>Home Assistant</strong> en Green o Pi 5, añade un <a href="/es/domotica/mejor-dongle-zigbee-home-assistant/">dongle Zigbee</a> y automatiza un caso real antes de ampliar.</p>
</section>
