---
layout: ../../../layouts/EsPost.astro
title: "Test Homey Pro mini: unboxing e instalación (parte 1)"
description: "Homey Pro mini en casa: contenido de la caja, conectividad, Ethernet e instalación paso a paso en la app Homey. Listo en unos quince minutos, sin dongle extra."
updated: "17 de noviembre de 2026"
faqSchema:
  - question: "¿Sirve el adaptador Ethernet USB del Homey Pro grande en el mini?"
    answer: "No: el mini ya trae RJ45 y un cable plano en la caja."
  - question: "¿Ethernet o Wi‑Fi?"
    answer: "Ambos; nosotros dejamos el cable para mayor estabilidad."
  - question: "¿Cuándo emparejar dispositivos?"
    answer: "Después de la pantalla «Todo listo»; la serie continúa con el emparejamiento Matter/Zigbee."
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

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p>El Homey Pro mini trae cable Ethernet plano y USB‑C: unos 15 minutos hasta « Todo listo » en la app.</p>
</div><div class="ans-i"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey" width="900" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Qué comprobar antes de comprar</h2>
<p class="gt-section-intro">Antes de comprar o instalar, conviene pasar estos tres controles.</p>
<div class="gt-points__grid">
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">✓</span><h3 class="gt-point__title">RJ45</h3><p class="gt-point__text">El mini ya trae Ethernet: no hace falta el adaptador USB‑C del Homey Pro grande.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">⚠</span><h3 class="gt-point__title">Ubicación</h3><p class="gt-point__text">Dejad sitio cerca del router o del switch.</p></div>
<div class="gt-point"><span class="gt-point__icon" aria-hidden="true">ℹ</span><h3 class="gt-point__title">Protocolos</h3><p class="gt-point__text">Comprobad que vuestros equipos previstos hablan Zigbee, Matter o Thread.</p></div>
</div>
</section>

<section class="gt-products" aria-labelledby="gt-products-title">
<h2 id="gt-products-title" class="gt-h2">El producto probado de un vistazo</h2>
<div class="rx"><div class="cmp"><article class="cmp-c v">
<div class="brand"><b>Athom</b></div>
<div><h3 class="pname">Homey Pro mini</h3></div>
<div class="cmp-body">
<a href="/go/az-es-27c47b19db/" rel="sponsored nofollow noopener" target="_blank"><img src="/images/domotique/homey/homey-pro-mini-boite-v2.webp" alt="Homey Pro mini" width="600" height="600" loading="lazy" decoding="async" /></a>
<div class="feat"><p><strong>+</strong></p><ul><li>Formato compacto</li><li>Cable Ethernet incluido</li><li>Mismas radios que la gama Pro</li></ul><p><strong>−</strong></p><ul><li>Menos margen de CPU</li><li>No para viviendas muy grandes</li></ul><p><strong>Principal inconveniente:</strong> menos margen que el Homey Pro grande en instalaciones muy amplias.</p></div>
</div>
<div class="cmp-foot"><span class="when">Consultado el 7 de noviembre de 2026</span><a class="cta v" href="/go/az-es-27c47b19db/" rel="sponsored nofollow noopener" target="_blank">Ver en Amazon</a> </div>
</article></div></div>
</section>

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

**Trampa frecuente:** asumir que el Mini cubre las mismas apps que el Pro sin comprobar la ficha: algunos integradores sólo existen en el modelo grande.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2>
<div class="rx"><article class="cmp-c v"><div class="feat"><p>La instalación es rápida y sencilla: el Homey Pro mini queda listo y el cable Ethernet viene incluido en la caja.</p></div></article></div>
</section>
<section class="gt-faq" aria-labelledby="gt-faq-title">
<h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2>
<div class="gt-faq__list">
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">¿Hace falta el adaptador Ethernet USB en el Homey Pro mini?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>No. El Homey Pro mini ya tiene puerto RJ45 e incluye un cable plano en la caja.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">¿Ethernet o Wi‑Fi?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Ambas opciones funcionan; nosotros mantuvimos el cable para ganar estabilidad.</p></div>
</details>
<details class="gt-fold gt-fold--faq">
<summary><span class="gt-fold__label">¿Cuándo hay que emparejar los dispositivos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary>
<div class="gt-fold__answer"><p>Después de la pantalla «¡Todo listo!». La serie continúa con el emparejamiento de dispositivos Matter y Zigbee.</p></div>
</details>
</div>
</section>
