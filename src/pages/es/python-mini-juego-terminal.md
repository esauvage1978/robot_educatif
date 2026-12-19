---
layout: ../../layouts/EsPost.astro
title: "Juego Python en terminal: mayor o menor (mini-proyecto)"
description: "Crear un juego Python « mayor o menor » en la terminal: random, while, input, try/except. Código completo, pruebas y variantes."
updated: "31 de octubre de 2026"
faqSchema:
  - question: "¿Cómo crear un juego simple en Python?"
    answer: "Adivina el número: random, input, while y try/except — solo terminal."
  - question: "¿Hace falta un robot?"
    answer: "No — basta Python 3 en el PC."
  - question: "¿Qué lección es?"
    answer: "Lección 10 de la serie Python."
heroImage: "/images/lot2/python-plus-ou-moins-terminal.webp"
---

¿Quieres un **juego en Python** sencillo, jugable al momento en la **terminal** (la ventana de texto donde lanzas `python`)? Este mini-proyecto « mayor o menor » repasa **`input`**, **`int`**, **`while`**, **`if` / `elif` / `else`**, **`random`** y **`try` / `except`** ([gestión de errores con try/except](/python-erreurs-debogage/)).

Guarda el script como `mayor_menor.py` y ejecuta:

<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><strong>Mayor o menor</strong> (1–100) con <code>random</code>, <code>while</code> y <code>try/except</code> — guarda <code>mayor_menor.py</code> y ejecuta <code>python mayor_menor.py</code>.</p>
</div><div class="ans-i"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Mini-juego Python en terminal" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>

<section class="gt-points">
<h2 id="gt-points-title">Lista de comprobación</h2>
<ul>
<li>Capturar ValueError con abc</li>
<li>Probar el contador de intentos</li>
<li>Guardar el script en un .py</li>
</ul>
</section>


```bash
python mayor_menor.py
```


**Recorrido.** Es la **lección 10** de la serie Python. Si lo necesitas, revisa [tipos y entrada](/es/python-tipos-y-entrada/) o [pathlib](/es/python-pathlib/). Visión completa: [curso de Python](/programmation/python/).


## 1. Reglas del juego

- El ordenador elige un **número secreto** entre **1** y **100** (incluidos).
- Propones **enteros**; tras cada intento el programa responde **demasiado bajo**, **demasiado alto** o confirma la victoria.
- Al final muestra **cuántos intentos** han hecho falta.

## 2. Pasos de diseño (antes de codificarlo todo de golpe)

1. Sacar el secreto con **`random.randint(1, 100)`**.
2. Inicializar **`intentos = 0`**.
3. Bucle: leer una propuesta, **incrementar**, comparar, **`break`** al ganar.
4. Si la entrada no es un entero, **no tumbar el programa**: `except ValueError`, mensaje claro, `continue`.

## 3. Solución de referencia

```python
import random

secreto = random.randint(1, 100)
intentos = 0

while True:
    try:
        propuesta = int(input("Tu número (1-100)? "))
    except ValueError:
        print("Introduce un entero.")
        continue

    intentos += 1
    if propuesta < secreto:
        print("Demasiado bajo.")
    elif propuesta > secreto:
        print("Demasiado alto.")
    else:
        print(f"¡Ganado en {intentos} intento(s)!")
        break
```

### Ejemplo de sesión

```text
Tu número (1-100)? 50
Demasiado bajo.
Tu número (1-100)? 75
Demasiado alto.
Tu número (1-100)? abc
Introduce un entero.
Tu número (1-100)? 62
¡Ganado en 3 intento(s)!
```

## 4. Pruebas rápidas a mano

- Ganar en **un** intento: el contador muestra **1**.
- Escribir **`abc`**: mensaje, bucle **sin** fallo.
- Encadenar **demasiado bajo** y luego **demasiado alto**: seguir guiando.

## Ejercicios para ir más lejos

1. **Límite de intentos** (p. ej. **7**): al agotarse, muestra el **secreto** y « perdido ».
2. **Dos niveles**: rango **1–50** o **1–200**.
3. Guardar el **mejor marcador** en **`record.txt`** — ver [leer y escribir archivos de texto](/python-fichiers-texte/).
4. Mostrar una **pista** cada 5 intentos.
5. **Volver a jugar** con pregunta sí/no al final.

## Después de este recorrido

Más juegos de texto: [ahorcado](/programmation/pendu/), [batalla naval](/programmation/bataille-navale/), [cuatro en raya](/programmation/puissance-4/). Vuelve al [curso de Python](/programmation/python/).

*Autor: Emmanuel Sauvage · actualizado el 31 de octubre de 2026.*


**Trampa frecuente:** dejar el `while True` sin condición de salida clara — el jugador no puede terminar la partida con `q`.
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Repasa input, bucles y errores antes de juegos de texto más largos.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Cómo crear un juego simple en Python?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Adivina el número: random, input, while y try/except — solo terminal.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Hace falta un robot?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>No — basta Python 3 en el PC.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Qué lección es?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Lección 10 de la serie Python.</p></div></details></div></section>
