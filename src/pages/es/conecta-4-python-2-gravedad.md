---
heroImage: "/images/illustrations/python-puissance-4-2-affichage-gravite.webp"
faqSchema:
  - question: "¿Textos en francés?"
    answer: "Sí en el archivo descargable, igual que la versión francesa."
  - question: "¿Descarga?"
    answer: "puissance4_chapitre_02.py en /downloads/puissance4/."
  - question: "¿Capítulos previos?"
    answer: "Recomendados para entender; el cap. 6 reúne todo."
layout: ../../layouts/EsPost.astro
title: "Conecta 4 en Python, capítulo 2: pantalla y gravedad"
description: "Imprimir el tablero con . X O y dejar caer una ficha en la casilla libre más baja de una columna."
updated: "11 November 2026"
---
<section id="cat-answer">
<div class="rx"><div class="ans rx-ans"><div class="ans-t">
<h2 id="cat-answer-title">La respuesta en 30 segundos</h2>
<p><code>afficher_grille</code> imprime el tablero; <code>jouer_colonne</code> deja caer la ficha en la celda libre más baja.</p>
</div><div class="ans-i"><img src="/images/illustrations/python-puissance-4-2-affichage-gravite.webp" alt="Tablero Conecta 4 en ASCII con gravedad" width="1200" height="900" loading="eager" decoding="async" data-pagefind-meta="image" /></div></div></div>
</section>
<section class="gt-points"><h2 id="points">Puntos clave</h2><ul><li><strong>SYM</strong> convierte celdas en <code>.</code>, <code>X</code> y <code>O</code>.</li><li>Encabezado de columnas <strong>1–7</strong> para el jugador humano.</li><li><code>colonne_jouable</code> rechaza índices fuera de rango y columnas llenas.</li><li><code>jouer_colonne</code> devuelve <code>False</code> si no hay hueco — el turno no cambia hasta el capítulo 3.</li></ul></section>

El capítulo 1 guarda el tablero. Este capítulo lo hace legible y deja caer una ficha.

`afficher_grille` imprime los números de columna del 1 al 7 y después cada fila. El diccionario `SYM` convierte `0`, `1` y `2` en `.`, `X` y `O`. Las personas cuentan las columnas desde 1. Las listas siguen usando los índices del 0 al 6. El número impreso es el índice más uno.

`colonne_jouable` rechaza una columna fuera de 0–6 y una columna cuya casilla superior (`grille[0][col]`) ya está ocupada. Si arriba no hay sitio, ya no puede caer nada.

`jouer_colonne` recorre las filas desde abajo: `range(LIGNES - 1, -1, -1)` vale 5, 4, 3, 2, 1, 0. Escribe el número del jugador en la primera casilla vacía y devuelve `True`. Si no hay casilla libre, devuelve `False`. Una caída fallida no es una jugada. El capítulo 3, en ese caso, deja al mismo jugador.

La demostración deja caer tres fichas en la columna de índice 3: X, luego O, luego X. En pantalla es la columna 4, apilada desde abajo.

## Qué debes ver

Las tres casillas de abajo de la columna 4 muestran X, O y X, con la X al fondo. El resto sigue en `.`. Si una ficha aparece arriba, el bucle recorre de arriba abajo.

## Ejercicios

1. Añade una cuarta ficha en la misma columna y vuelve a imprimir el tablero.
2. Escribe `hauteur_colonne(grille, col)`: cuántas casillas de esa columna no están vacías.
3. Llama a `jouer_colonne` ocho veces en la misma columna. Las dos últimas llamadas deben devolver `False` y el tablero no debe crecer.

## El script

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Puissance 4 — Chapitre 2/6 : affichage ASCII, gravite, jouer_colonne.
Lancer : python puissance4_chapitre_02.py
"""

VIDE = 0
J1 = 1
J2 = 2
LIGNES = 6
COLONNES = 7
SYM = {0: ".", 1: "X", 2: "O"}


def nouvelle_grille():
    return [[VIDE for _ in range(COLONNES)] for _ in range(LIGNES)]


def afficher_grille(grille):
    print("  " + " ".join(str(c + 1) for c in range(COLONNES)))
    for ligne in grille:
        print("  " + " ".join(SYM[cell] for cell in ligne))


def colonne_jouable(grille, col):
    return 0 <= col < COLONNES and grille[0][col] == VIDE


def jouer_colonne(grille, col, joueur):
    if not colonne_jouable(grille, col):
        return False
    for ligne in range(LIGNES - 1, -1, -1):
        if grille[ligne][col] == VIDE:
            grille[ligne][col] = joueur
            return True
    return False


if __name__ == "__main__":
    g = nouvelle_grille()
    jouer_colonne(g, 3, J1)
    jouer_colonne(g, 3, J2)
    jouer_colonne(g, 3, J1)
    print("Exemple : trois pions dans la colonne 4 (indice 3)\n")
    afficher_grille(g)
```

## Descarga

**[puissance4_chapitre_02.py](/downloads/puissance4/puissance4_chapitre_02.py)**

## Siguiente

[Capítulo 3 — leer una columna y turnarse](/es/conecta-4-python-3-turnos/). [Capítulo 1](/es/conecta-4-python-1-tablero/).
<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title"><h2 id="gsc-intent-conclusion-title">Nuestra conclusión</h2><div class="rx"><article class="cmp-c v"><div class="feat"><p>Ejecute puissance4_chapitre_02.py y apile tres fichas en la columna 4.</p></div></article></div></section>
<section class="gt-faq" aria-labelledby="gt-faq-title"><h2 id="gt-faq-title" class="gt-h2">Preguntas frecuentes</h2><div class="gt-faq__list"><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Textos en francés?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>El <code>.py</code> descargable conserva literales de consola en francés; la lógica coincide con esta guía.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Descarga?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>puissance4_chapitre_02.py en /downloads/puissance4/.</p></div></details><details class="gt-fold gt-fold--faq"><summary><span class="gt-fold__label">¿Capítulos previos?</span><span class="gt-fold__chev" aria-hidden="true"></span></summary><div class="gt-fold__answer"><p>Recomendados para entender; el cap. 6 reúne todo.</p></div></details></div></section>

