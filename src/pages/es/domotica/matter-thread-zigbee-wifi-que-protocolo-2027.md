---
layout: ../../../layouts/EsPost.astro
title: 'Matter, Thread, Zigbee o Wi-Fi en 2027: diferencias y qué protocolo elegir'
description: >-
  Matter, Thread, Zigbee y Wi-Fi en 2027: diagrama, casos de uso, border router y coordinador. Qué protocolo elegir con
  Home Assistant según vivienda y dispositivos.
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
      automatizaciones locales estables. Guía: <a href="/es/domotica/empezar-domotica-guia-completa/">empezar en
      domótica</a>.
heroImage: /images/seo/architecture-matter-thread-zigbee-wifi-2027.webp
---

**Matter**, **Thread**, **Zigbee** y **Wi-Fi** no cumplen el mismo papel en 2027. Matter es una capa de aplicación; Thread y Zigbee son radios en malla; el Wi-Fi sigue siendo el rey del débito (cámaras, enchufes). Esquema de referencia :

![Arquitectura Matter, Thread, Zigbee y Wi-Fi en 2027](/images/seo/architecture-matter-thread-zigbee-wifi-2027.webp)

## En una frase

- **Wi-Fi** : sencillo, más consumo, ideal para enchufes y cámaras enchufadas.
- **Zigbee** : sensores a pila, malla económica — ver [mejor dongle Zigbee](/es/domotica/mejor-dongle-zigbee-home-assistant/).
- **Thread** : Zigbee «moderno» IPv6, base de Matter over Thread.
- **Matter** : el mismo dispositivo visible en HA, Apple y Google — si está certificado.

## ¿Qué protocolo elegir en 2027?

1. **Principiante en HA** : sensores Zigbee + enchufes Wi-Fi locales; añade Matter cuando cambies bombillas.
2. **Apple + Google** : Matter over Thread + border router.
3. **Alquiler** : enchufes Wi-Fi o Matter sin obras — [domótica sin reformas](/es/domotica/domotica-alquiler-sin-obras/).

Para profundizar : [configurador de proyectos](/domotique/configurateur-projet-domotique/) y [casa 100 % local](/es/domotica/empezar-domotica-guia-completa/).

Artículo relacionado : [Matter 1.6 (2026)](/es/domotica/matter-1-6-novedades-nfc-casa-inteligente/).