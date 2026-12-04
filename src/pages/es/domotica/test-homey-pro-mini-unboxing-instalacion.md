---
layout: ../../../layouts/EsPost.astro
title: "Test Homey Pro mini: unboxing e instalación (parte 1)"
description: "Homey Pro mini en casa: contenido de la caja, conectividad, Ethernet e instalación paso a paso en la app Homey. Listo en unos quince minutos, sin dongle extra."
updated: "17 de noviembre de 2026"
---

<div class="article-toc" role="navigation" aria-label="Índice">
<p class="article-toc-title">Índice</p>
<ul>
<li><a href="#resumen">En resumen</a></li>
<li><a href="#unboxing">Unboxing</a></li>
<li><a href="#conectividad">Conectividad</a></li>
<li><a href="#instalacion">Instalación en la app</a></li>
</ul>
</div>

*Prueba iniciada el 23 de octubre de 2026.*

El **Homey Pro mini** de Athom es la versión compacta del Homey Pro: «cerebro» domótico con Zigbee, Matter, Thread, Z-Wave, 433 MHz e infrarrojo sin dongles extra. Antes de conectar enchufes y sensores, primera parte: qué trae la caja y cómo llegar a la pantalla «¡Todo listo!».

## En resumen {#resumen}

**Lo que nos gustó**
- Instalación **muy guiada**: ~15 minutos del cable a «Todo listo».
- Actualización de firmware automática al arrancar (~4 min).
- **Ethernet RJ45** integrado y cable plano incluido.
- Configuración de plantas y habitaciones desde el inicio.
- Al añadir dispositivo: 433 MHz, IR, Matter, Z-Wave, Zigbee.

**Límites por ahora**
- El adaptador Ethernet extra no sirve en el mini (ya trae RJ45).
- Aún no hemos emparejado dispositivos: radio y automatizaciones pendientes de valorar.

Comparativa: [Home Assistant, Jeedom, Homey](/es/domotica/home-assistant-jeedom-homey-que-sistema/).

## Unboxing {#unboxing}

![Cartón abierto con Homey Pro mini y adaptador Ethernet](/images/domotique/homey/homey-pro-mini-carton-v2.webp)

Caja negra con el equipo y el accesorio Ethernet (útil solo para el Homey Pro grande).

Contenido:

1. Homey Pro mini  
2. Cable Ethernet plano  
3. Cable USB-C  
4. Cargador  
5. Aviso legal con QR a [setup.homey.app](https://setup.homey.app)

![Contenido de la caja](/images/domotique/homey/homey-pro-mini-contenu.webp)

Cuadrado negro mate, logo Homey y LED frontal. Cabe junto al router.

![Parte superior del mini](/images/domotique/homey/homey-pro-mini-boitier-dessus.webp)

## Conectividad {#conectividad}

Trasera: **Ethernet RJ45** y **USB-C** de alimentación.

![Puertos Ethernet y USB-C](/images/domotique/homey/homey-pro-mini-connectique.webp)

El «Homey Pro Ethernet Adapter» es para el modelo grande sin RJ45; **en el mini sobra**. La prueba del modelo grande: [unboxing e instalación](/es/domotica/test-homey-pro-unboxing-instalacion/).

## Instalación en la app {#instalacion}

1. App Homey (QR de la nota).  
2. Crear cuenta.  
3. Actualización automática (~4 min; no desenchufar).  
4. Número de plantas y habitaciones.  
5. Configuración de red **Thread**.  
6. «¡Todo listo!» y pantalla de nuevo dispositivo (433 MHz, IR, Matter, Z-Wave, Zigbee).

Capturas del asistente (mismas imágenes que la versión francesa): bienvenida, niveles, habitaciones, resumen, Thread, listo, nuevo dispositivo en `/images/domotique/homey/`.

**Total ~15 minutos**, sin jerga.

Ficha oficial: [Homey Pro mini](https://homey.app/es-es/homey-pro-mini/).

## FAQ {#faq}

### ¿Adaptador Ethernet para el mini?

No; trae RJ45 y cable.

### ¿Cuánto tarda la instalación?

Unos 15 minutos en nuestra prueba (4 min de actualización de firmware).

### ¿Qué protocolo para empezar?

Depende de tus dispositivos: [Zigbee, Wi-Fi, Thread o Matter](/es/domotica/protocolos-domotica-zigbee-wifi-thread-matter/). La [matriz de compatibilidad](/es/domotica/matriz-compatibilidad-home-assistant-homey-zigbee-matter/) ayuda a cruzar dispositivos antes de comprar.

### ¿Hace falta una suscripción para el Homey Pro mini?

La instalación y las automatizaciones locales funcionan sin plan de pago. La app y algunas funciones en la nube pueden pedir una cuenta; el aparato sigue siendo usable en la red de casa.

### ¿Homey Pro o Homey Pro mini para empezar?

El mini ya trae Ethernet y un cable plano. El modelo grande es más potente, pero el adaptador de red se compra aparte. Para una primera prueba, el mini suele bastar.

Búsqueda orientativa: <a href="/go/az-es-27c47b19db/" rel="sponsored nofollow noopener">Homey Pro mini en Amazon.es</a> (precio del día en la ficha vendedor).

**Siguiente parte del test**: emparejar Matter/Thread y Zigbee, primeras automatizaciones y valoración completa.

Mientras tanto: [Domótica para principiantes](/es/domotica/como-empezar/).

[Todas las guías](/es/domotica/)
