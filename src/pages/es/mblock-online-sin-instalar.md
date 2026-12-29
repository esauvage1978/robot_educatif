---
layout: ../../layouts/EsPost.astro
title: "mBlock online (ide.mblock.cc): programar sin instalar"
description: "Programa un mBot en ide.mblock.cc sin instalar nada: Chrome o Edge, USB o Bluetooth con mLink, y guarda tu archivo .mblock en el ordenador. Guía gratuita 2026."
updated: "4 de diciembre de 2026"
faqSchema:
  - question: "Paso A — Añadir el robot en la pestaña Dispositivos"
    answer: "1. Abajo a la izquierda bajo el escenario, abre la pestaña Dispositivos."
  - question: "Paso B — Establecer el enlace USB (mLink 2 o conexión web directa)"
    answer: "1. Conecta el mBot por USB al ordenador y pon el interruptor del robot en ON."
  - question: "¿Cómo abrir mBlock online gratis?"
    answer: "Abre https://ide.mblock.cc en Chrome o Edge, haz clic en el icono del globo arriba a la izquierda y elige el idioma."
heroImage: "/images/illustrations/mblock-bluetooth-erreurs-frequentes-depannage.webp"
---


<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>mBlock online (ide.mblock.cc): programar sin instalar</strong> — Programa un mBot en ide.mblock.cc sin instalar nada: Chrome o Edge, USB o Bluetooth con mLink, y guarda tu archivo .mblock en el ordenador. Guía gratuita 2026.</p>
</div><div class="ans-i"><img src="/images/illustrations/activite-scratch-le-carre.webp" alt="mBlock online (ide.mblock.cc): programar sin instalar" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Puntos a comprobar antes de continuar</h2>
<ul>
<li>Usa solo <strong>ide.mblock.cc</strong> o el dominio oficial Makeblock — evita instaladores de terceros.</li>
<li>Prueba USB antes de depender del Bluetooth del portátil en clase.</li>
<li><strong>Trampa:</strong> el modo web no expone todos los bloques del mBot2; instala mBlock 5 en PC si falta un sensor.</li>
</ul>
</section>


Algunos enlaces de esta página son de afiliados. Si compras a través de ellos, podemos recibir una comisión sin coste adicional. Comprueba el precio del día en la ficha de la tienda.

<div class="callout-quick" style="border:2px solid #2563eb;border-radius:12px;padding:1rem 1.25rem;margin:0.75rem 0 1.5rem;background:#eff6ff;color:#1e293b;">
<p style="margin:0 0 0.5rem;font-weight:700;font-size:1.05rem;">Acceso directo a mBlock online (gratis, sin cuenta obligatoria)</p>
<ul style="margin:0 0 0.75rem;padding-left:1.2rem;">
  <li><strong>Editor web oficial:</strong> <a href="https://ide.mblock.cc/" rel="noopener noreferrer" target="_blank" style="font-weight:700;color:#1d4ed8;">Abrir ide.mblock.cc en el navegador</a> (prioriza <strong>Google Chrome</strong> o <strong>Microsoft Edge</strong>).</li>
  <li><strong>Idioma:</strong> haz clic en el icono del <strong>globo</strong> arriba a la izquierda → elige el idioma.</li>
  <li><strong>Guardar sin registro:</strong> menú <strong>Archivo → Guardar en el ordenador</strong> (archivo local <code>.mblock</code>).</li>
  <li><strong>¿Prefieres la aplicación completa sin conexión?</strong> Consulta <a href="/es/descargar-mblock-5-gratis/">Descargar mBlock 5 gratis</a>.</li>
</ul>
</div>

**mBlock online** (gratis en **[ide.mblock.cc](https://ide.mblock.cc/)**) permite programar con **bloques al estilo Scratch 3** y **Python** (en dispositivos compatibles) **directamente en el navegador**, sin instalar el software de escritorio completo (~1 GB). Es la solución ideal en un **Chromebook**, en un **PC de colegio sin derechos de administrador**, o para arrancar un taller en menos de 30 segundos.

![Interfaz de mBlock online: escenario con el panda, pestaña de dispositivos con el mBot seleccionado y categorías de bloques](/images/blog/tutoriels-mblock/mblock-en-ligne-vue-generale-es.webp)

*mBlock online con un proyecto nuevo y el mBot añadido.*

<h2 id="paso-a-paso">1. Guía paso a paso: abrir ide.mblock.cc en Chrome o Edge</h2>

Así puedes iniciar una sesión en **mBlock online** en menos de un minuto:

1. **Abre Chrome o Edge (versión reciente)** — Firefox y Safari suelen limitar el acceso USB serie (**WebSerial** / **WebUSB**). **Google Chrome**, **Microsoft Edge** y **Chromium** gestionan de forma nativa la comunicación con placas robóticas.
2. **Ve a `https://ide.mblock.cc/`** — el espacio de trabajo carga con la mascota Panda.
3. **Configura el idioma de la interfaz** — haz clic en el icono del **globo** arriba a la izquierda de la barra azul y elige **Español** (u otro idioma). Las categorías (*Movimiento, Apariencia, Eventos, Control, Sensores*) cambian al instante.
4. **Elige el objetivo (Objetos o Dispositivos)**:
   - Pestaña **Objetos (Sprites)**: crea un juego o una animación en pantalla al estilo Scratch, sin robot conectado.
   - Pestaña **Dispositivos (Devices)**: programa un **mBot**, **mBot2 (CyberPi)**, **mBot Ranger**, **Codey Rocky**, **Halocode** o una placa **Arduino UNO / Mega**.

<h2 id="conectar-mbot">2. Conectar un mBot o mBot2 por USB con mLink / WebUSB</h2>

Por defecto, un navegador está aislado del hardware del ordenador por seguridad. Para que **mBlock online (`ide.mblock.cc`)** pueda enviar tu programa por el cable USB del robot, coexisten dos modos:

### Paso A — Añadir el robot en la pestaña Dispositivos

1. Abajo a la izquierda bajo el escenario, abre la pestaña **Dispositivos**.
2. Si *CyberPi* aparece por defecto y usas un **mBot clásico (v1.1)**, haz clic en **+ Añadir**, selecciona **mBot** en la biblioteca de dispositivos y confirma con **OK**.
3. Para activar extensiones (matriz LED, servo, sensor ultrasónico…), haz clic en **+ Extensión** al final de la columna de bloques (ver [Instalar los bloques del mBot](/es/instalar-bloques-mbot/)).

### Paso B — Establecer el enlace USB (mLink 2 o conexión web directa)

1. Conecta el **mBot** por USB al ordenador y pon el interruptor del robot en **ON**.
2. Haz clic en el botón azul **Conectar** abajo a la izquierda de `ide.mblock.cc`.
3. Si el servicio **mLink** aún no está activo, mBlock online propone lanzar o descargar **mLink** (puente ligero de unos 60 MB para Windows, Mac, Linux o extensión Chromebook):
   - En **Chromebook**, instala la extensión oficial *mLink* desde Chrome Web Store.
   - En **Windows / Mac**, si mLink ya está presente, marca **Mostrar todos los dispositivos conectables**, selecciona el puerto serie (`COM3`, `COM4` o `/dev/tty.wchusbserial…`) y haz clic en **Conectar**.
4. Elige por último el modo abajo a la izquierda:
   - **Modo En directo (Live)**: el programa corre en tiempo real con el cable conectado (ideal para probar con la bandera verde).
   - **Modo Cargar (Upload)**: el código se compila y se flashea en la memoria del mBot para que funcione de forma autónoma al desconectar el cable.

<h2 id="guardar-sin-cuenta">3. Guardar y reabrir un archivo .mblock sin crear una cuenta</h2>

En clase o en casa **no es obligatorio crear una cuenta Makeblock** (también evita recoger correos de alumnos):

- **Para guardar el trabajo**: haz clic en **Archivo** (arriba a la izquierda) → **Guardar en el ordenador**. El navegador descarga un archivo `.mblock` en *Descargas* o en una memoria USB.
- **Para retomar un proyecto**: en `ide.mblock.cc`, haz clic en **Archivo → Abrir desde el ordenador** y selecciona tu archivo `.mblock`.
- **Compatibilidad total**: un archivo `.mblock` creado en `ide.mblock.cc` se abre igual en la aplicación de escritorio [mBlock 5](/es/descargar-mblock-5-gratis/), y al revés.

![Menú Archivo de mBlock online abierto, con las opciones para abrir y guardar en el ordenador](/images/blog/tutoriels-mblock/mblock-en-ligne-menu-fichier-es.webp)

*El menú Archivo permite guardar y volver a abrir un proyecto sin cuenta.*

<h2 id="comparativa">4. Comparativa: mBlock online vs mBlock 5 de escritorio</h2>

| Criterio | **mBlock online (`ide.mblock.cc`)** | **mBlock 5 escritorio (Windows / Mac)** |
|---|---|---|
| **Instalación requerida** | **Ninguna** (o un pequeño puente mLink ~60 MB para USB) | Instalador completo (~380 MB de descarga, ~1 GB en disco) |
| **Chromebook y PC bloqueados** | **Perfectamente adecuado** | No instalable en Chromebook |
| **Funcionamiento sin Internet** | No (hay que cargar `ide.mblock.cc`) | **100 % sin conexión** una vez instalado |
| **Programación en pantalla (Scratch)** | Inmediata, cero configuración | Inmediata tras la instalación |
| **Carga USB mBot / mBot2** | Sí vía Chrome/Edge + mLink | **Muy estable** (driver CH340 incluido) |
| **Actualización de firmware y Bluetooth** | Más sensible a los ajustes del navegador | **Recomendado** para restaurar el programa por defecto |

Para comparar también la app de tableta **mBlock Blockly** y el editor **Python**, consulta [Qué software mBlock elegir](/es/software-mblock-cual-elegir/).

<h2 id="problemas">5. Solución de problemas: ¿por qué no se detecta mi mBot online?</h2>

1. **No aparece ningún puerto COM en la ventana Conectar**:
   - Comprueba que el interruptor del mBot está en **ON** y que usas un cable USB con datos (algunos cables de carga de teléfono no tienen hilos de datos).
   - Marca **Mostrar todos los dispositivos conectables**.
   - Si falta el driver serie en Windows, instala el driver **CH340** vía mLink o sigue [Instalar mBlock 5 en Windows](/es/instalar-mblock-5-windows/).
2. **Usas Firefox o Safari**:
   - Abre `https://ide.mblock.cc/` en **Google Chrome** o **Microsoft Edge**.
3. **El Bluetooth se corta o rechaza el emparejamiento**:
   - Nunca emparejes el mBot primero en los ajustes Bluetooth de Windows: pasa por el botón **Conectar** de mBlock. Detalles: [Solución Bluetooth mBlock](/es/mblock-bluetooth-solucion/).

<h2 id="robots-compatibles">6. Robots compatibles</h2>

Los robots educativos Makeblock se programan desde `ide.mblock.cc`. Verifica el nombre del anuncio y el precio del día antes de comprar:

- **[Makeblock mBot (aprox. 8–12 años)](/go/az-es-03f6bf6325/)** — clásico de escuelas · bloques Scratch y Arduino · [ver precio en Amazon.es](/go/az-es-03f6bf6325/)
- **[Makeblock mBot2 CyberPi (aprox. 10–14 años)](/go/az-es-05d92338de/)** — pantalla a color, Wi‑Fi, batería · bloques y Python
- **[Makeblock Codey Rocky (aprox. 6–12 años)](/go/az-es-2d1866e64e/)** — listo para jugar, matriz LED · Scratch y Python

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Sigue los pasos en orden, prueba cada cambio y usa los enlaces de abajo.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Paso A — Añadir el robot en la pestaña Dispositivos</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>1. Abajo a la izquierda bajo el escenario, abre la pestaña Dispositivos.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Paso B — Establecer el enlace USB (mLink 2 o conexión web directa)</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>1. Conecta el mBot por USB al ordenador y pon el interruptor del robot en ON.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Cómo abrir mBlock online gratis?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Abre https://ide.mblock.cc en Chrome o Edge, haz clic en el icono del globo arriba a la izquierda y elige el idioma.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Se puede programar un mBot real con mBlock online?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Sí: conecta el mBot por USB, haz clic en Conectar abajo a la izquierda de `ide.mblock.cc` y usa el puente mLink (o la extensión Chromebook) para cargar el código.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Cómo guardar un proyecto sin cuenta?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Usa Archivo → Guardar en el ordenador para obtener tu archivo `.mblock` en local.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Preguntas frecuentes</h2>
<div class="ac-grid">
<a href="/es/mejor-robot-programable-para-ninos/"><img src="/images/illustrations/python-environnement-developpement.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Curso Python</h3></a><a href="/programmation/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a><a href="/es/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domótica</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Mantente en el tema</h3><p>Tutoriales de robótica, Python y domótica en Robot Éducatif.</p></aside>
