---
layout: ../../layouts/EsPost.astro
title: "Conecta 4 en Python: seis capítulos en la terminal"
description: "Conecta 4 en la terminal con Python: seis capítulos, tablero 6×7, gravedad, victoria, tablas y partida completa con rival aleatorio — sin Pygame."
updated: "19 December 2026"
heroImage: "/images/illustrations/python-puissance-4-6-jeu-complet.webp"
faqSchema:
  - question: "¿Hace falta Pygame para esta serie de Conecta 4?"
    answer: "No. Todo funciona en la terminal con listas, bucles e if — solo Python 3."
  - question: "¿En qué idioma están los mensajes de los scripts?"
    answer: "En francés (Grille, Colonne) en los archivos descargables; el código Python es el mismo y estas páginas explican en español."
  - question: "¿Cuánto dura la serie completa?"
    answer: "Cuenta de 20 a 40 minutos por capítulo, seis capítulos en orden."
---

El archivo descargable es el mismo que en la página francesa, así que los mensajes siguen en francés.

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>Seis capítulos</strong> para programar Conecta 4 en la terminal: tablero 6×7, turnos, cuatro en línea, tablas y menú con <strong>rival aleatorio legal</strong> — un script ejecutable tras cada paso.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-6-jeu-complet.webp" alt="Serie Conecta 4 en Python" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

Dos jugadores dejan caer fichas en las columnas. Gana quien alinea cuatro. El juego se escribe en Python 3, en la terminal, sin Pygame y sin bibliotecas extra.

Hacen falta las listas, los bucles `for` y `while`, y `if`. La serie tiene seis capítulos. Cada uno termina con un script que se puede ejecutar, y el siguiente parte de ese script.

Los mensajes de los archivos están en francés (`Grille`, `Colonne`, `Ton choix`). El Python es el mismo en todos los idiomas. Las imágenes de los capítulos 1 y 6 muestran esa salida en francés.

Cuenta de 20 a 40 minutos por capítulo. Al final del capítulo 6 se juega entre dos personas, o una persona contra un rival que elige al azar una columna aún libre. Ese rival no anticipa jugadas.

## Los seis capítulos

1. [El tablero 6×7](/es/conecta-4-python-1-tablero/): casillas vacías, jugadores 1 y 2, y por qué la fila 0 está arriba.
2. [Pantalla y gravedad](/es/conecta-4-python-2-gravedad/): imprimir el tablero y dejar caer la ficha en la casilla libre más baja.
3. [Turnos](/es/conecta-4-python-3-turnos/): leer una columna y cambiar de jugador solo después de una jugada válida.
4. [Cuatro en línea](/es/conecta-4-python-4-cuatro-en-linea/): contar en cuatro direcciones desde la última ficha.
5. [Tablas](/es/conecta-4-python-5-tablas/): tablero lleno, y por qué la victoria se comprueba antes.
6. [La partida completa](/es/conecta-4-python-6-partida-completa/): menú, salir con `q` y rival aleatorio.

## Comprobación

`python puissance4_chapitre_01.py` debe indicar un tablero 6×7, la última fila `[0, 0, 0, 1, 0, 0, 0]` y `False` si el tablero no está lleno. Otra fila significa que la ficha de prueba no está en la columna de índice 3.

Requisito previo: dominar listas y bucles (curso principiante en [inglés](/en/python-course/) si no hay traducción aún). La misma serie existe en [francés](/programmation/puissance-4/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Empieza por el <a href="/es/conecta-4-python-1-tablero/">capítulo 1</a> y sigue hasta la <a href="/es/conecta-4-python-6-partida-completa/">partida completa</a> en orden — cada script es un hito en clase.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Pygame?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — solo terminal y Python 3.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Idioma de salida?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Francés en los archivos; explicación aquí en español.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">Tiempo por capítulo?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Unos 20–40 minutos cada uno.</p></div></details></div></section>

