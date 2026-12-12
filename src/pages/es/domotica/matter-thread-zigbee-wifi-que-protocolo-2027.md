---
layout: ../../../layouts/EnPost.astro
title: 'Matter, Thread, Zigbee o Wi-Fi en 2027: diferencias y qué protocolo elegir'
description: >-
  Matter, Thread, Zigbee y Wi-Fi en 2027: diagrama, casos de uso, border router y coordinador. Qué protocolo elegir con
  Home Assistant según vivienda y…
updated: 28 de octubre de 2026
answer30: >-
  En 2027, mantén el <strong>Wi-Fi</strong> para cámaras y enchufes, <strong>Zigbee</strong> para sensores a pilas y
  añade <strong>Matter sobre Thread</strong> si mezclas Apple y Google — con un <strong>Raspberry Pi 5</strong> o hub HA
  local como base.
points:
  - icon: wifi
    title: Funciones distintas
    text: Matter es capa de aplicación; Thread y Zigbee son mallas; el Wi-Fi sigue mandando en débito.
  - icon: bolt
    title: Primeros pasos en HA
    text: Sensores Zigbee y enchufes Wi-Fi locales; Matter al sustituir bombillas o altavoces.
  - icon: cart
    title: Precio del día
    text: 'Dongle, border router y Pi: comprueba el precio del día en la ficha antes de comprar.'
  - icon: child
    title: Alquiler u hogar propio
    text: 'Sin obras: enchufes Wi-Fi o Matter; malla Zigbee si aceptas coordinador USB.'
conclusion: >-
  No busques un único protocolo: parte de lo que ya tienes. Un <strong>Raspberry Pi 5</strong> con Zigbee USB y enchufes
  locales cubre la mayoría de hogares en 2027; el border router Thread solo cuando compres hardware Matter certificado.
faq:
  - question: ¿Matter sustituye a Zigbee?
    answer: >-
      No del todo: tus sensores Zigbee actuales siguen valiendo con coordinador. Ver <a
      href="/es/domotica/mejor-dongle-zigbee-home-assistant/">mejor dongle Zigbee</a>.
  - question: ¿Hace falta border router Thread?
    answer: >-
      Sí para <strong>Matter over Thread</strong> sin otra malla: altavoz, pantalla o hub dedicado. El Wi-Fi solo no lo
      reemplaza.
  - question: ¿Qué hub elegir primero?
    answer: >-
      <strong>Home Assistant</strong> en Pi 5 o Green más dongle Zigbee; pospone gadgets solo en la nube hasta tener
      automatizaciones locales estables.
heroImage: /images/domotique/homey/homey-app-reseau-thread.webp
---

*También en [Francés](/domotique/matter-thread-zigbee-wifi-differences-quel-protocole-choisir-2027/).*

**Matter**, **Thread**, **Zigbee** y **Wi-Fi** en 2027.

![App Homey — red Thread](/images/domotique/homey/homey-app-reseau-thread.webp)

[100 proyectos](/domotique/configurateur-projet-domotique/) · [hogar local](/domotique/debuter-en-domotique-guide-complet/) · [Matter 1.6](/es/domotica/matter-1-6-novedades-nfc-casa-inteligente/)

[Guías](/es/domotica/)
