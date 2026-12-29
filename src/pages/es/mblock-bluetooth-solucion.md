---
layout: ../../layouts/EsPost.astro
title: "mBlock Bluetooth: el mBot no se conecta (solución)"
description: "¿El mBot, el mBot2 o el Codey Rocky no se conectan en mBlock? Revisa USB, firmware, Bluetooth del PC, emparejamiento, distancia e interferencias, en ese orden. Primero el cable USB."
updated: "11 de noviembre de 2026"
faqSchema:
  - question: "¿USB o Bluetooth primero?"
    answer: "Valide siempre por USB antes de depurar Bluetooth."
  - question: "¿Perfil de dispositivo incorrecto?"
    answer: "Elija mBot2 o CyberPi si corresponde, no solo mBot mCore."
  - question: "¿Pilas débiles en mBot clásico?"
    answer: "Sustituya las AA y pruebe a un metro del PC."
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="respuesta-en-30-segundos">La respuesta en 30 segundos</h2><p>Si <strong>mBlock</strong> no conecta por <strong>Bluetooth</strong>: <strong>USB</strong> primero, actualice mBlock y <strong>firmware</strong>, compruebe la radio del PC, empareje de nuevo y pruebe cerca del ordenador. Perfil equivocado y pilas gastadas son las causas habituales.</p></div><figure class="gt-answer__media"><img src="/images/models/makeblock-mbot-mcore.webp" alt="mBot mCore" width="960" height="540" loading="eager" decoding="async" /></figure></section>

El **Bluetooth** entre **mBlock** y un robot (**mBot**, **mBot2**, **Codey Rocky**) suele ser el primer tropiezo: con el cable USB funciona, sin cable no. Las causas caben en pocos grupos: **software**, **radio del PC**, **emparejamiento** y **entorno**. El orden de abajo evita mezclarlo todo.

## 1. El orden

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Paso</th>
<th scope="col">Comprobación</th>
<th scope="col">Por qué</th>
</tr></thead><tbody>
<tr>
<td data-label="Paso"><span class="td-val">1</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Probar el robot por USB</strong></span></td>
<td data-label="Por qué"><span class="td-val">si la carga por USB falla, el Bluetooth no es el problema</span></td>
</tr>
<tr>
<td data-label="Paso"><span class="td-val">2</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Actualizar mBlock</strong></span></td>
<td data-label="Por qué"><span class="td-val">hace falta una versión adecuada al sistema</span></td>
</tr>
<tr>
<td data-label="Paso"><span class="td-val">3</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Actualizar el firmware del robot</strong></span></td>
<td data-label="Por qué"><span class="td-val">un firmware antiguo puede bloquear el Bluetooth</span></td>
</tr>
<tr>
<td data-label="Paso"><span class="td-val">4</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Bluetooth del PC</strong></span></td>
<td data-label="Por qué"><span class="td-val">modo avión, tecla Fn, controladores</span></td>
</tr>
<tr>
<td data-label="Paso"><span class="td-val">5</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Emparejar de nuevo</strong></span></td>
<td data-label="Por qué"><span class="td-val">quitar el dispositivo antiguo y emparejar otra vez</span></td>
</tr>
<tr>
<td data-label="Paso"><span class="td-val">6</span></td>
<td data-label="Comprobación"><span class="td-val"><strong>Distancia e interferencias</strong></span></td>
<td data-label="Por qué"><span class="td-val">probar primero a cerca de 1 m</span></td>
</tr>
</tbody>
</table>
</div>

## 2. Software y firmware

Instala mBlock desde el sitio oficial y lee las notas de la versión de tu modelo: [instalar mBlock 5](/es/instalar-mblock-5-windows/). Actualiza el firmware siguiendo la documentación de Makeblock **de tu** robot. Tras una actualización importante, reinicia el robot y el PC.

## 3. Bluetooth en el ordenador

En un portátil, el **modo avión** o una **tecla Fn** pueden apagar la radio sin un aviso claro. Si los intentos siguen vacíos, un adaptador USB Bluetooth reciente puede ser más estable que el chip integrado. Esta página no nombra un modelo.

## 4. Emparejamiento en Windows

Si Windows está en español, abre **Configuración** y luego **Bluetooth y dispositivos**. Quita el dispositivo antiguo y empareja de nuevo. Cierra las otras aplicaciones que puedan retener el robot (mandos, una segunda ventana de mBlock). Los nombres de menú siguen el idioma de Windows.

## 5. Distancia e interferencias

Prueba **cerca del ordenador** (alrededor de 1 m), sin un muro metálico de por medio. Aleja los dispositivos **USB 3.0**: pueden molestar algunos enlaces a 2,4 GHz. No es sistemático.

## 6. ¿USB o Bluetooth?

<div class="tableau empile">
<table>
<thead><tr>
<th scope="col">Situación</th>
<th scope="col">Elección</th>
</tr></thead><tbody>
<tr>
<td data-label="Situación"><span class="td-val">Aula</span></td>
<td data-label="Elección"><span class="td-val">USB para <strong>cargar</strong> el programa; Bluetooth para las pruebas si la sala lo permite</span></td>
</tr>
<tr>
<td data-label="Situación"><span class="td-val">Concurso o demostración</span></td>
<td data-label="Elección"><span class="td-val">USB, o un enlace <strong>probado el día anterior</strong></span></td>
</tr>
<tr>
<td data-label="Situación"><span class="td-val">Búsqueda del fallo</span></td>
<td data-label="Elección"><span class="td-val"><strong>siempre</strong> comprobar por USB antes de culpar al robot</span></td>
</tr>
</tbody>
</table>
</div>

Primero el **USB**, para ver si el robot responde. Después el **Bluetooth**, con mBlock al día y un emparejamiento limpio. El paso siguiente es el [primer programa mBot](/es/primer-programa-mbot/).


**Trampa frecuente:** comprar por precio rebajado sin comprobar la referencia exacta en la ficha Amazon.es del `/go/` del día — modelo, pilas incluidas y compatibilidad con el software que ya usáis.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><p><strong>USB primero</strong>, luego Bluetooth con mBlock actualizado. Cuando funcione a un metro, abra el <a href="/es/primer-programa-mbot/">primer programa</a>; un dongle solo si falla la radio integrada tras los seis pasos.</p></section>
<section class="gt-faq"><h2 id="gt-faq-title">Preguntas frecuentes</h2><details class="gt-fold gt-fold--faq"><summary>¿USB o Bluetooth?</summary><p>USB para firmware y primera carga.</p></details><details class="gt-fold gt-fold--faq"><summary>Robot equivocado en mBlock</summary><p>mBot2/CyberPi vs mCore según hardware.</p></details><details class="gt-fold gt-fold--faq"><summary>Cortes Bluetooth</summary><p>Pilas AA nuevas y <a href="/es/instalar-mblock-5-windows/">mBlock 5</a> al día.</p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">También leer</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/es/primer-programa-mbot/"><div class="ac-cover"><img src="/images/products/mbot2.webp" alt="Primer programa" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Primer programa</h3></div></a><a class="ac" href="/es/instalar-mblock-5-windows/"><div class="ac-cover"><img src="/images/illustrations/installer-mblock-5-sous-windows-10.webp" alt="Instalar mBlock 5" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Instalar mBlock 5</h3></div></a><a class="ac" href="/es/mbot-vs-mbot2/"><div class="ac-cover"><img src="/images/models/makeblock-mbot2.webp" alt="mBot vs mBot2" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>mBot vs mBot2</h3></div></a></div></section>
