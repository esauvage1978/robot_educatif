---
layout: ../../layouts/EsPost.astro
title: "Conecta 4 en Python, capítulo 1: el tablero 6×7"
description: "Capítulo 1: una lista de seis listas de siete números. 0 es vacío, 1 y 2 son los jugadores."
updated: "11 November 2026"
faqSchema:
  - question: "¿Por qué una cuadrícula 6×7 en Conecta 4?"
    answer: "Es el tablero clásico: seis filas y siete columnas antes de la gravedad y las victorias en capítulos posteriores."
  - question: "¿Qué significan 0, 1 y 2 en las celdas?"
    answer: "Constantes para vacío, jugador 1 y jugador 2; los números simplifican la lógica en listas."
  - question: "¿Cómo comprobar el capítulo 1?"
    answer: "Ejecute python puissance4_chapitre_01.py y verifique Grille pleine ? False y un 1 en la última fila."
---

<section class="gt-answer"><div class="gt-answer__body"><h2 id="respuesta-en-30-segundos">La respuesta en 30 segundos</h2><p>En el <strong>capítulo 1</strong> de Conecta 4 en <strong>Python 3</strong> solo construye el <strong>tablero 6×7</strong> (listas de listas, <code>0</code>/<code>1</code>/<code>2</code>) con <code>nouvelle_grille()</code> y <code>grille_pleine()</code>; la gravedad es el capítulo 2.</p></div><figure class="gt-answer__media"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Salida terminal capítulo 1 Conecta 4" width="920" height="520" loading="eager" decoding="async" /></figure></section>

Un tablero de Conecta 4 tiene 6 filas y 7 columnas. Este capítulo solo construye el tablero. Todavía no hay una impresión de juego y nada cae: la gravedad es el capítulo 2.

Una casilla es un entero. `0` está vacía, `1` es el primer jugador, `2` el segundo. Los números se comparan mejor que los textos `"X"` y `"O"`.

`nouvelle_grille` devuelve una lista de 6 listas, cada una con 7 ceros. El índice exterior es la fila. **La fila 0 está arriba** y la fila 5 abajo. En el capítulo 2 la búsqueda empieza por abajo y se detiene en la primera casilla vacía.

`grille_pleine` solo es verdadera cuando en la fila 0 no queda ningún cero. Si la fila de arriba está llena, todas las columnas están llenas, porque las fichas caen siempre lo más abajo posible. El capítulo 5 usará la función para las tablas.

La demostración escribe un `1` en la fila 5, columna de índice 3. Para una persona es la última fila, columna 4, porque el teclado usará las columnas del 1 al 7.

![PowerShell después del capítulo 1: tablero creado, última fila [0, 0, 0, 1, 0, 0, 0], tablero no lleno.](/images/lot10/puissance4-ch1-terminal-output.webp)

*Salida de `puissance4_chapitre_01.py` (mensajes de consola del archivo publicado). El `1` está en la última fila, cuarta columna.*

## Cómo ejecutarlo

Guarda el script como `puissance4_chapitre_01.py` o descarga el archivo. En la carpeta del archivo:

```text
python puissance4_chapitre_01.py
```

Debes leer `Grille 6 x 7 creee.`, luego la última fila `[0, 0, 0, 1, 0, 0, 0]`, luego `Grille pleine ? False`.

## Ejercicios

1. Imprime todo el tablero, una fila por línea, antes de pasar al capítulo 2.
2. Coloca una segunda ficha en la fila 4, misma columna, y comprueba que queda justo encima de la primera.
3. ¿Qué devuelve `grille_pleine` si solo llenas la fila 5? Debe seguir siendo falso: la fila de arriba aún está vacía.

## El script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 1/6 : constantes, grille 6x7, demo pile dans une colonne.
Lancer : python puissance4_chapitre_01.py
"""

VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]


def grille_pleine(grille):
    """True si la ligne du haut est pleine (plus aucun coup possible)."""
    return all(grille[0][c] != VIDE for c in range(COLONNES))


if __name__ == "__main__":
    g = nouvelle_grille()
    print("Grille", LIGNES, "x", COLONNES, "creee.")
    assert len(g) == LIGNES and len(g[0]) == COLONNES

    # Demo : empiler trois J1 dans la colonne d'indice 3 (colonne 4 pour l'humain)
    col_demo = 3
    for _ in range(3):
        for ligne in range(LIGNES - 1, -1, -1):
            if g[ligne][col_demo] == VIDE:
                g[ligne][col_demo] = J1
                break

    print("Derniere ligne (bas de la grille) :", g[-1])
    print("Grille pleine ?", grille_pleine(g))
    print("OK — passe au chapitre 2 pour l'affichage et jouer_colonne.")
```

## Descarga

**[puissance4_chapitre_01.py](/downloads/puissance4/puissance4_chapitre_01.py)**

## Siguiente

[Capítulo 2 — mostrar el tablero y dejar caer una ficha](/es/conecta-4-python-2-gravedad/).

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><p>Valide la grilla vacía y <code>grille_pleine</code> en terminal antes del capítulo 2; imprima todas las filas como en el ejercicio 1.</p></section>
<section class="gt-faq"><h2 id="gt-faq-title">Preguntas frecuentes</h2><details class="gt-fold gt-fold--faq"><summary>¿Por qué 6×7?</summary><p>Tablero estándar de Conecta 4.</p></details><details class="gt-fold gt-fold--faq"><summary>¿Fila 0 arriba?</summary><p>Sí en el código; la gravedad busca desde abajo en el capítulo 2.</p></details><details class="gt-fold gt-fold--faq"><summary>¿Mensajes en francés?</summary><p>El .py publicado conserva los literales de la serie FR.</p></details></section>
<section class="gt-readalso rx rx-ra3" aria-labelledby="gt-readalso-title" data-pagefind-ignore="all"><h2 class="st" id="gt-readalso-title"><span class="st-bubble"><svg viewBox="0 0 24 24" overflow="visible" aria-hidden="true"><use width="24" height="24" href="#rxc-ti-robot" /></svg></span><span class="st-band">También leer</span><svg class="sparks" viewBox="0 0 20 28" aria-hidden="true"><use href="#rxc-ti-sparks" /></svg></h2><div class="ac-grid"><a class="ac" href="/es/conecta-4-python-2-gravedad/"><div class="ac-cover"><img src="/images/lot10/puissance4-ch1-terminal-output.webp" alt="Capítulo 2" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Capítulo 2</h3></div></a><a class="ac" href="/es/python-condiciones-if-else/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Condiciones Python" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Condiciones Python</h3></div></a><a class="ac" href="/programmation/python/"><div class="ac-cover"><img src="/images/lot2/python-plus-ou-moins-terminal.webp" alt="Curso Python" width="1200" height="630" loading="lazy" decoding="async" data-nozoom /></div><div class="ac-body"><h3>Curso Python</h3></div></a></div></section>

