---
layout: ../../layouts/EsPost.astro
title: "Scratch: desplazar un decorado con las flechas"
description: "Parte 1: dibujar un suelo más ancho que el escenario y moverlo 5 píxeles con las flechas, tres variables y un tope."
updated: "12 de noviembre de 2026"
faqSchema:
  - question: "¿Para quién es este tutorial?"
    answer: "Para quienes siguen Scratch: desplazar un decorado con las flechas paso a paso en Robot Éducatif."
  - question: "¿Instalar todo de golpe?"
    answer: "No: valide cada paso antes de continuar."
  - question: "¿Dónde pedir ayuda?"
    answer: "Revise los tutoriales enlazados o use el formulario al final."
heroImage: "/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>Scratch: desplazar un decorado con las flechas</strong> — Parte 1: dibujar un suelo más ancho que el escenario y moverlo 5 píxeles con las flechas, tres variables y un tope.</p>
</div><div class="ans-i"><img src="/images/illustrations/scratch-creer-un-jeu-video-premiere-partie.webp" alt="Ilustración de un niño frente a un videojuego de plataformas" width="960" height="540" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points" aria-labelledby="gt-points-title">
<h2 id="gt-points-title" class="gt-h2">Puntos a comprobar antes de seguir</h2>
<ul>
<li>Lea los requisitos del tutorial</li>
<li>Pruebe una versión mínima antes del proyecto completo</li>
<li>Guarde una copia de sus archivos</li>
</ul>
</section>


Esta es la primera parte de una serie. Construye el suelo de un juego y lo desplaza con las flechas. El personaje, las plataformas y el salto no están en esta página.

## 1. Antes

[Instala mBlock 5](/es/instalar-mblock-5-windows/) o abre [Scratch](https://scratch.mit.edu/). Escenario, objeto y categorías de bloques: [interfaz de mBlock 5](/es/primeros-pasos-mblock-5/). El [cuadrado](/es/actividad-scratch-el-cuadrado/) es un primer programa en un objeto.

Varios programas pueden vivir en el mismo objeto y correr a la vez. La zona de programas muestra el objeto seleccionado.

![Interfaz de mBlock: escenario con el panda, lista de objetos, categorías de bloques y zona de programas](/images/blog/tutoriels-mblock/jeu-video-interface-mblock-es.webp)

*La interfaz de mBlock, con el escenario, los objetos y las categorías de bloques.*

## 2. Un suelo más ancho que el escenario

El suelo es un **objeto**, no un fondo. El fondo no tiene la categoría **Movimiento**, así que no cambia x.

1. En **Objetos**, pulsa **añadir** y luego **Pintar**.
2. Dibuja una losa cuya parte de arriba sea de un solo color en todo el recorrido.
3. Si hay varias piezas, **convertir en mapa de bits** y después el comando que funde la selección en una forma.
4. Duplica (Ctrl+C, Ctrl+V), alinea cinco copias, selecciona todo (Ctrl+A) y vuelve a fundir.
5. Desplaza ese bloque al borde derecho del área de dibujo y añade una losa. En el recorrido original la anchura pasaba entonces a 841 píxeles. Lee el número de tu pantalla.
6. Repite hasta un disfraz de al menos 7 000 píxeles. El escenario de Scratch mide 480 píxeles de ancho.

![Editor de disfraces de mBlock con una parte del suelo que sobresale por ambos lados de la zona del escenario](/images/blog/tutoriels-mblock/jeu-video-sol-editeur-costumes-es.webp)

*El suelo del ejemplo en el editor de disfraces: solo se ve una parte, porque mide 7 000 píxeles de ancho.*

## 3. El programa

El escenario va de x = −240 a x = 240. La x del objeto es el centro del disfraz. Flecha derecha: el suelo se mueve 5 píxeles a la izquierda. Flecha izquierda: al revés.

Crea tres variables **solo para este objeto**: `decor_largeur` (anchura leída), `decor_debut` (x de inicio), `decor_fin` (x de fin).

Cuando se pulsa la bandera verde:

1. pon `decor_largeur` a esa anchura (7 000 en el ejemplo);
2. pon `decor_debut` a `(decor_largeur / 2) − 240`;
3. pon `decor_fin` a `240 − (decor_largeur / 2)`;
4. ve a x: `decor_debut`, y: 0.

Con 7 000, el inicio vale 3 260 y el fin −3 260. El borde izquierdo del disfraz coincide entonces con el borde izquierdo del escenario. Esta cuenta no se ha vuelto a ejecutar en Scratch para esta actualización. Si el suelo no empieza a la izquierda, el signo o la anchura leída no coinciden con el disfraz.

![Programa mBlock de la bandera verde: decor_largeur a 7000, cálculo de decor_debut y decor_fin, y luego ir a x decor_debut y 0](/images/blog/tutoriels-mblock/jeu-video-variables-initialisation-es.webp)

*El programa de inicio del objeto Decor.*

Dentro de **por siempre**:

- si **flecha derecha presionada** y **posición x > decor_fin**, **suma −5 a x**;
- si **flecha izquierda presionada** y **posición x < decor_debut**, **suma 5 a x**.

Comprobación: bandera verde, el suelo está a la izquierda. La flecha derecha lo desplaza y se para en `decor_fin`. La flecha izquierda lo devuelve y se para en `decor_debut`.

![Los dos programas de las flechas derecha e izquierda en mBlock, junto al escenario con el suelo en x 3260](/images/blog/tutoriels-mblock/jeu-video-fleches-bornes-es.webp)

*Tras la bandera verde, el suelo está en su posición inicial. Cada flecha tiene su propio programa.*

Descarga este programa mBlock: [decor-defilement.mblock](/capture/jeu-video-partie1/decor-defilement.mblock)

## 4. Seguir

Ejemplos en [Scratch](https://scratch.mit.edu/). En este sitio: [el cuadrado](/es/actividad-scratch-el-cuadrado/), [instalar mBlock 5](/es/instalar-mblock-5-windows/), [primer programa mBot](/es/primer-programa-mbot/).


**Trampa frecuente:** duplicar el disfraz del fondo sin renombrar capas — el desplazamiento se aplica al personaje en lugar del escenario.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Siga los pasos en orden, pruebe cada cambio y use los enlaces de abajo para continuar.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list">
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Para quién es este tutorial?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Para quienes siguen Scratch: desplazar un decorado con las flechas paso a paso en Robot Éducatif.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Instalar todo de golpe?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No: valide cada paso antes de continuar.</p></div></details>
<details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Dónde pedir ayuda?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Revise los tutoriales enlazados o use el formulario al final.</p></div></details>
</div></section>
<section class="gt-readalso" aria-labelledby="gt-readalso-boost">
<h2 id="gt-readalso-boost" class="visually-hidden">Preguntas frecuentes</h2>
<div class="ac-grid">
<a href="/es/arduino-c/"><img src="/images/lot2/arduino-uno-perspective.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Arduino C</h3></a>
<a href="/es/domotica/"><img src="/images/blog-thumbnails/domotique-hub.png" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Domótica</h3></a>
<a href="/es/marca-makeblock/"><img src="/images/products/mbot.webp" alt="" width="120" height="63" loading="lazy" decoding="async" /><h3>Makeblock</h3></a>
</div>
</section>
<aside class="rx-follow"><h3>Siga el tema</h3><p>Tutoriales de robótica educativa, Python y domótica en Robot Éducatif.</p></aside>

