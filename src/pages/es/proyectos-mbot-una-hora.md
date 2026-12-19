---
layout: ../../layouts/EsPost.astro
title: "Programar mBot en 1 hora: ideas de retos y método"
description: "Programación mBot para una sesión de una hora: plan minuto a minuto, 7 retos (LED, ultrasonidos, recorrido) y enlaces a los tutoriales paso a paso, en clase."
updated: "31 de octubre de 2026"
faqSchema:
  - question: "¿Cuánto dura un taller mBot?"
    answer: "45–60 min: 5 min objetivo, 30 código, 10 robustez, 5 demo."
  - question: "¿Qué programar en una hora?"
    answer: "Semáforo LED, radar ultrasónico, contador de intrusos o recorrido a tiempos fijos."
  - question: "¿Requisitos?"
    answer: "mBlock instalado, robot cargado y USB probado antes de la sesión."
heroImage: "/images/lot1/mbot-premier-hero.webp"
---

¿Buscas un **programa mBot** (el robot educativo de Makeblock programable por bloques) que quepa en **una hora** de clase, de club o en casa? Esta página da primero el **método** (reparto minuto a minuto) y luego una **lista de retos** listos para lanzar, con enlaces a los tutoriales paso a paso del sitio.

Requisitos: **mBlock** instalado, robot **cargado** (o pilas en buen estado) y [primeros pasos con mBlock](/es/primeros-pasos-mblock-5/) ya hechos.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>45–60 minutos</strong> por reto: reparto de minutos y 7 ideas con enlaces a tutoriales paso a paso.</p>
</div><div class="ans-i"><img src="/images/lot1/mbot-premier-hero.webp" alt="Proyectos mBot en una hora" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Lista de comprobación</h2>
<ul>
<li>Un criterio de éxito claro</li>
<li>Demo de 2 minutos al final</li>
<li>Probar USB/Bluetooth antes</li>
</ul>
</section>

## 1. Dividir la hora (un método que funciona)

| Minutos | Actividad |
|---------|----------|
| 0–5 | Recordar el objetivo + **criterio de éxito** («paramos cuando…»). |
| 5–35 | Código y **pruebas cortas** (nada de programa monstruo de 80 bloques). |
| 35–50 | **Robustez**: ¿qué pasa si mueves el robot o el obstáculo? |
| 50–60 | **Demo** de 2 minutos + una frase «lo que haríamos la próxima vez». |

Este guion evita pasar toda la sesión buscando un bug sin mostrar nunca un resultado.

## 2. Ideas de retos (programación mBot)

### Semáforo express (~30 min de código) <span class="exo-badge">dificultad baja</span>

Alternar **rojo / verde** (luego naranja si lo hay) en los LED con temporizaciones — base: [hacer parpadear los LED](/es/actividad-mbot-hacer-parpadear-leds/).

### Radar «stop» (~30 min) <span class="exo-badge">dificultad baja</span>

**Alerta** (LED o matriz) cuando la distancia medida baja de un umbral — prolonga [medir distancias](/es/actividad-mbot-medir-distancias/).

### Contador de intrusiones (~35 min) <span class="exo-badge">dificultad media</span>

Combinar **ultrasonidos + contador + pantalla** — ver [detector de intrusión](/es/actividad-mbot-detector-intrusion/).

### Reto «un minuto de silencio» (~25 min) <span class="exo-badge">dificultad media</span>

El robot permanece inmóvil mientras no se detecte un **sonido** por encima de un umbral — **solo si** tu modelo tiene un micrófono utilizable en mBlock (el mBot v1 clásico no lo incluye de serie; mBot2 / CyberPi sí). Si no, cambia el disparador por el botón de la placa o por un sensor de línea.

### Mini escenario narrativo (~30 min) <span class="exo-badge">dificultad baja</span>

El robot «entrega» un mensaje en la matriz o los LED entre dos desplazamientos — excelente para una **exposición oral** en clase. Desfile en la matriz: [hacer desfilar un texto](/es/actividad-mbot-desfilar-texto/).

### Recorrido impuesto sin pista negra (~35 min) <span class="exo-badge">dificultad media</span>

Programar **avanzar / girar / retroceder** con duraciones fijas para salir de un laberinto dibujado en el suelo con tiza — al principio no hace falta el seguidor de línea. Punto de partida: [primer programa mBot](/es/primer-programa-mbot/).

### Semáforo + ultrasonidos combinados (~45–55 min) <span class="exo-badge">dificultad media</span>

Encadena la secuencia LED y el umbral de distancia si el grupo avanza rápido: el semáforo sigue en verde mientras el camino está libre y pasa a rojo en cuanto un obstáculo se acerca por debajo del umbral. Mantén la demo corta.

## Material útil (después de los retos)

Cuando el método y las ideas están claros, este es el material más habitual para estos talleres. Los precios de Amazon cambian: consulta la ficha el día de la compra.

**Makeblock mBot** — unos 8–12 años · Scratch y Arduino · montaje rápido para un taller · LED y sensor de ultrasonidos adecuados para retos de 1 h · [Amazon.es](https://www.amazon.es/dp/B07XR98YYQ?tag=roboteducat07-21)

**ELEGOO Penguin Bot** (alternativa económica, no es un mBot) — unos 8–14 años · Arduino C · robot bípedo original para talleres de otro tipo · [Amazon.es](https://www.amazon.es/dp/B07GVD6GQH?tag=roboteducat07-21)

## 3. Prolongaciones

- Presentación del robot: [mBot, mi primer robot educativo](/es/mbot-mi-primer-robot-educativo/).
- Accesorios para después: [accesorios mBot — por dónde empezar](/es/accesorios-mbot-por-donde-empezar/).
- Secuencia más larga: [10 proyectos mBot gratis para el aula](/es/10-proyectos-mbot-gratis-clase/).

## 4. Errores a evitar en 1 h

- Objetivo **demasiado amplio** («hagamos todo») — prefiere **una** funcionalidad bien terminada.
- Olvidar la **demo final**: es la que ancla el aprendizaje.
- Perder 40 minutos con un cable USB o el Bluetooth: prueba la conexión **antes** de la sesión ([solucionar problemas de Bluetooth en mBlock](/es/mblock-bluetooth-solucion/) si hace falta).

## Enlaces Amazon (afiliación)

- [Makeblock mBot](https://www.amazon.es/dp/B07XR98YYQ?tag=roboteducat07-21)

*Socio de Amazon — comisión posible en compras elegibles, sin coste extra para ti.*

**Consejo.** Termina siempre con una **demo de 2 minutos** delante de alguien: fija el objetivo y evita complicar demasiado el programa.

**También leer**: [mejor robot educativo 2026](/es/mejor-robot-educativo-2026/).

*Autor: Emmanuel Sauvage · actualizado el 31 de octubre de 2026.*


**Trampa frecuente:** comprar por precio rebajado sin comprobar la referencia exacta en la ficha Amazon.es del `/go/` del día — modelo, pilas incluidas y compatibilidad con el software que ya usáis.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Una sola función terminada por hora vale más que un objetivo demasiado amplio.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Cuánto dura un taller mBot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>45–60 min: 5 min objetivo, 30 código, 10 robustez, 5 demo.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Qué programar en una hora?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Semáforo LED, radar ultrasónico, contador de intrusos o recorrido a tiempos fijos.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Requisitos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>mBlock instalado, robot cargado y USB probado antes de la sesión.</p></div></details></div></section>
